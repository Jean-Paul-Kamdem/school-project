<?php
// api/admin/toggle-school-status.php
// Toggle school active/inactive status

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->school_id)) {
    try {
        $query = "UPDATE schools 
                  SET is_active = :is_active
                  WHERE id = :school_id";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':school_id', $data->school_id);
        $stmt->bindParam(':is_active', $data->is_active);
        
        if ($stmt->execute()) {
            http_response_code(200);
            echo json_encode(array(
                "success" => true,
                "message" => "School status updated"
            ));
        } else {
            http_response_code(503);
            echo json_encode(array(
                "success" => false,
                "message" => "Unable to update status"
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
        "message" => "School ID is required"
    ));
}
?>