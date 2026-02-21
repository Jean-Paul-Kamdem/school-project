<?php
// api/admin/delete-user.php
// Delete a user from the system

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->user_id)) {
    try {
        // Delete user (cascade will handle related records)
        $query = "DELETE FROM users WHERE id = :user_id AND user_type != 'admin'";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $data->user_id);
        
        if ($stmt->execute()) {
            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "message" => "User deleted successfully"
            ));
        } else {
            http_response_code(503);
            echo json_encode(array(
                "success" => false,
                "message" => "Unable to delete user"
            ));
        }
    } catch(PDOException $e) {
        http_response_code(500);
        echo json_encode(array(
            "success" => false,
            "message" => "Error: " . $e->getMessage()
        ));
    }
} else {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "User ID is required"
    ));
}
?>