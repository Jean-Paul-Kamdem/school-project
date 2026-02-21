<?php
// api/students/applications.php
// Get applications for a student

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

$user_id = isset($_GET['user_id']) ? $_GET['user_id'] : null;

if (!$user_id) {
    http_response_code(400);
    echo json_encode(array(
        "success" => false,
        "message" => "User ID is required"
    ));
    exit();
}

try {
    $query = "SELECT 
                a.id,
                a.status,
                a.application_date,
                s.name as school_name,
                s.type,
                s.region
              FROM applications a
              JOIN schools s ON a.school_id = s.id
              WHERE a.student_id = :user_id
              ORDER BY a.application_date DESC";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':user_id', $user_id);
    $stmt->execute();
    
    $applications = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "count" => count($applications),
        "data" => $applications
    ));
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(array(
        "success" => false,
        "message" => "Error: " . $e->getMessage()
    ));
}
?>