<?php
// api/admin/stats.php
// Get statistics for admin dashboard

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

$type = isset($_GET['type']) ? $_GET['type'] : '';

try {
    switch($type) {
        case 'users':
            $query = "SELECT COUNT(*) as count FROM users";
            $activeQuery = "SELECT COUNT(*) as count FROM users WHERE is_active = 1";
            
            $stmt = $db->prepare($query);
            $stmt->execute();
            $total = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $stmt2 = $db->prepare($activeQuery);
            $stmt2->execute();
            $active = $stmt2->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode(array(
                "success" => true,
                "count" => $total['count'],
                "active" => $active['count']
            ));
            break;
            
        case 'schools':
            $query = "SELECT COUNT(*) as count FROM schools WHERE is_active = 1";
            $stmt = $db->prepare($query);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode(array(
                "success" => true,
                "count" => $result['count']
            ));
            break;
            
        case 'jobs':
            $query = "SELECT COUNT(*) as count FROM job_listings WHERE is_active = 1";
            $stmt = $db->prepare($query);
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode(array(
                "success" => true,
                "count" => $result['count']
            ));
            break;
            
        default:
            echo json_encode(array(
                "success" => false,
                "message" => "Invalid type"
            ));
    }
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(array(
        "success" => false,
        "message" => "Error: " . $e->getMessage()
    ));
}
?>