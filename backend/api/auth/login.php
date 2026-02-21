<?php
// api/auth/login.php
// User login endpoint

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate required fields
if (!empty($data->email) && !empty($data->password)) {
    
    // Prepare query
    $query = "SELECT id, full_name, email, phone, password, user_type, profile_image, is_active 
              FROM users 
              WHERE email = :email 
              LIMIT 1";

    $stmt = $db->prepare($query);
    
    // Bind email
    $email = htmlspecialchars(strip_tags($data->email));
    $stmt->bindParam(":email", $email);
    
    // Execute query
    $stmt->execute();
    $num = $stmt->rowCount();

    if ($num > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Check if account is active
        if (!$row['is_active']) {
            http_response_code(403);
            echo json_encode(array(
                "success" => false,
                "message" => "Account is inactive. Please contact support."
            ));
            exit();
        }
        
        // Verify password
        if (password_verify($data->password, $row['password'])) {
            
            // Log activity
            try {
                $activityQuery = "INSERT INTO user_activities (user_id, user_name, type, description) 
                                 VALUES (:user_id, :user_name, 'login', :description)";
                $activityStmt = $db->prepare($activityQuery);
                $activityStmt->bindParam(':user_id', $row['id']);
                $activityStmt->bindParam(':user_name', $row['full_name']);
                $desc = $row['full_name'] . ' logged in as ' . $row['user_type'];
                $activityStmt->bindParam(':description', $desc);
                $activityStmt->execute();
            } catch(Exception $e) {
                // Continue even if activity logging fails
            }
            
            // Login successful
            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "message" => "Login successful.",
                "user" => array(
                    "id" => $row['id'],
                    "full_name" => $row['full_name'],
                    "email" => $row['email'],
                    "phone" => $row['phone'],
                    "user_type" => $row['user_type'],
                    "profile_image" => $row['profile_image']
                )
            ));
        } else {
            // Invalid password
            http_response_code(401);
            echo json_encode(array(
                "success" => false,
                "message" => "Invalid email or password."
            ));
        }
    } else {
        // User not found
        http_response_code(401);
        echo json_encode(array(
            "success" => false,
            "message" => "Invalid email or password."
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "Email and password are required."
    ));
}
?>