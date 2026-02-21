<?php
// api/auth/register.php
// User registration endpoint

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

// Get posted data
$data = json_decode(file_get_contents("php://input"));

// Validate required fields
if (
    !empty($data->full_name) &&
    !empty($data->email) &&
    !empty($data->password) &&
    !empty($data->user_type)
) {
    
    // Check if email already exists
    $check_query = "SELECT id FROM users WHERE email = :email";
    $check_stmt = $db->prepare($check_query);
    $check_stmt->bindParam(":email", $data->email);
    $check_stmt->execute();
    
    if ($check_stmt->rowCount() > 0) {
        http_response_code(400);
        echo json_encode(array(
            "success" => false,
            "message" => "Email already exists."
        ));
        exit();
    }

    // Prepare insert query
    $query = "INSERT INTO users 
              SET full_name = :full_name,
                  email = :email,
                  phone = :phone,
                  password = :password,
                  user_type = :user_type";

    $stmt = $db->prepare($query);

    // Sanitize and bind values
    $full_name = htmlspecialchars(strip_tags($data->full_name));
    $email = htmlspecialchars(strip_tags($data->email));
    $phone = !empty($data->phone) ? htmlspecialchars(strip_tags($data->phone)) : null;
    $password = password_hash($data->password, PASSWORD_BCRYPT);
    $user_type = htmlspecialchars(strip_tags($data->user_type));

    $stmt->bindParam(":full_name", $full_name);
    $stmt->bindParam(":email", $email);
    $stmt->bindParam(":phone", $phone);
    $stmt->bindParam(":password", $password);
    $stmt->bindParam(":user_type", $user_type);

    // Execute query
    if ($stmt->execute()) {
        $user_id = $db->lastInsertId();
        
        // Log activity for admin dashboard
        try {
            $activityQuery = "INSERT INTO user_activities (user_id, user_name, type, description) 
                             VALUES (:user_id, :user_name, 'register', :description)";
            $activityStmt = $db->prepare($activityQuery);
            $activityStmt->bindParam(':user_id', $user_id);
            $activityStmt->bindParam(':user_name', $full_name);
            $desc = $full_name . ' registered as ' . $user_type;
            $activityStmt->bindParam(':description', $desc);
            $activityStmt->execute();
        } catch(Exception $e) {
            // Continue even if activity logging fails
        }
        
        http_response_code(201);
        echo json_encode(array(
            "success" => true,
            "message" => "User registered successfully.",
            "user" => array(
                "id" => $user_id,
                "full_name" => $full_name,
                "email" => $email,
                "phone" => $phone,
                "user_type" => $user_type
            )
        ));
    } else {
        http_response_code(503);
        echo json_encode(array(
            "success" => false,
            "message" => "Unable to register user."
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "Unable to register. Data is incomplete."
    ));
}
?>