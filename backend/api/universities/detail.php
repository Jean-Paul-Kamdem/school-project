<?php
header("Content-Type: application/json");
require_once __DIR__ . '/../../../config/database.php';
require_once __DIR__ . '/../../../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
    $lang = isset($_GET['lang']) ? sanitizeInput($_GET['lang']) : 'en';
    
    if ($id === 0) {
        sendResponse(false, 'University ID is required', null, 400);
    }
    
    // Get university details
    $query = "SELECT * FROM universities WHERE id = :id AND status = 'active'";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    
    if ($stmt->rowCount() === 0) {
        sendResponse(false, 'University not found', null, 404);
    }
    
    $university = $stmt->fetch(PDO::FETCH_ASSOC);
    
    // Get departments
    $deptQuery = "SELECT * FROM departments WHERE university_id = :id";
    $deptStmt = $db->prepare($deptQuery);
    $deptStmt->bindParam(':id', $id);
    $deptStmt->execute();
    $departments = $deptStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get programs
    $progQuery = "SELECT p.*, d.name_en as dept_name_en, d.name_fr as dept_name_fr 
                  FROM programs p 
                  LEFT JOIN departments d ON p.department_id = d.id 
                  WHERE p.university_id = :id AND p.status = 'active'";
    $progStmt = $db->prepare($progQuery);
    $progStmt->bindParam(':id', $id);
    $progStmt->execute();
    $programs = $progStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get fees
    $feesQuery = "SELECT * FROM fees WHERE university_id = :id ORDER BY academic_year DESC LIMIT 1";
    $feesStmt = $db->prepare($feesQuery);
    $feesStmt->bindParam(':id', $id);
    $feesStmt->execute();
    $fees = $feesStmt->fetch(PDO::FETCH_ASSOC);
    
    // Get deadlines
    $deadlineQuery = "SELECT * FROM deadlines WHERE university_id = :id AND status IN ('upcoming', 'ongoing') ORDER BY start_date ASC";
    $deadlineStmt = $db->prepare($deadlineQuery);
    $deadlineStmt->bindParam(':id', $id);
    $deadlineStmt->execute();
    $deadlines = $deadlineStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get facilities
    $facilityQuery = "SELECT * FROM facilities WHERE university_id = :id AND is_available = 1";
    $facilityStmt = $db->prepare($facilityQuery);
    $facilityStmt->bindParam(':id', $id);
    $facilityStmt->execute();
    $facilities = $facilityStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get images
    $imageQuery = "SELECT * FROM university_images WHERE university_id = :id ORDER BY display_order ASC";
    $imageStmt = $db->prepare($imageQuery);
    $imageStmt->bindParam(':id', $id);
    $imageStmt->execute();
    $images = $imageStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Format response
    $response = [
        'university' => $university,
        'departments' => $departments,
        'programs' => $programs,
        'fees' => $fees,
        'deadlines' => $deadlines,
        'facilities' => $facilities,
        'images' => $images
    ];
    
    sendResponse(true, 'University details retrieved successfully', $response, 200);
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}
?>