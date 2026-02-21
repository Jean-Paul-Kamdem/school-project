<?php
// api/contact/send.php
// Send contact message to admin

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

// Create contact_messages table if not exists
$createTable = "CREATE TABLE IF NOT EXISTS contact_messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'replied') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

try {
    $db->exec($createTable);
} catch(PDOException $e) {
    // Table might already exist
}

// Get posted data
$data = json_decode(file_get_contents("php://input"));

if (
    !empty($data->name) &&
    !empty($data->email) &&
    !empty($data->subject) &&
    !empty($data->message)
) {
    try {
        $query = "INSERT INTO contact_messages 
                  SET name = :name,
                      email = :email,
                      subject = :subject,
                      message = :message";
        
        $stmt = $db->prepare($query);
        
        $name = htmlspecialchars(strip_tags($data->name));
        $email = htmlspecialchars(strip_tags($data->email));
        $subject = htmlspecialchars(strip_tags($data->subject));
        $message = htmlspecialchars(strip_tags($data->message));
        
        $stmt->bindParam(':name', $name);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':subject', $subject);
        $stmt->bindParam(':message', $message);
        
        if ($stmt->execute()) {
            // Log activity
            try {
                $activityQuery = "INSERT INTO user_activities (user_id, user_name, type, description) 
                                 VALUES (NULL, :name, 'contact', :description)";
                $activityStmt = $db->prepare($activityQuery);
                $activityStmt->bindParam(':name', $name);
                $desc = $name . ' sent a contact message: ' . $subject;
                $activityStmt->bindParam(':description', $desc);
                $activityStmt->execute();
            } catch(Exception $e) {
                // Continue even if activity logging fails
            }
            
            http_response_code(201);
            echo json_encode(array(
                "success" => true,
                "message" => "Your message has been sent successfully! We'll get back to you soon."
            ));
        } else {
            http_response_code(503);
            echo json_encode(array(
                "success" => false,
                "message" => "Unable to send message. Please try again later."
            ));
        }
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Server error: " . $e->getMessage()
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "All fields are required."
    ));
}
?>