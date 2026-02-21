<?php
// api/admin/saved-schools-stats.php
// Get statistics about saved schools

include_once '../../config/cors.php';
include_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    // Get count of saved schools
    $countQuery = "SELECT COUNT(*) as count FROM saved_schools";
    $countStmt = $db->prepare($countQuery);
    $countStmt->execute();
    $countResult = $countStmt->fetch(PDO::FETCH_ASSOC);
    
    // Get most saved schools
    $query = "SELECT 
                s.id,
                s.name as school_name,
                s.region,
                s.type,
                COUNT(ss.id) as save_count
              FROM saved_schools ss
              JOIN schools s ON ss.school_id = s.id
              GROUP BY s.id, s.name, s.region, s.type
              ORDER BY save_count DESC
              LIMIT 10";
    
    $stmt = $db->prepare($query);
    $stmt->execute();
    $schools = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    http_response_code(200);
    echo json_encode(array(
        "success" => true,
        "count" => $countResult['count'],
        "data" => $schools
    ));
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(array(
        "success" => false,
        "message" => "Error: " . $e->getMessage()
    ));
}
?>