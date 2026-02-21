<?php
header("Content-Type: application/json");
require_once __DIR__ . '/../../../config/database.php';
require_once __DIR__ . '/../../../utils/helpers.php';

$database = new Database();
$db = $database->getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $type = isset($_GET['type']) ? sanitizeInput($_GET['type']) : null;
    $region = isset($_GET['region']) ? sanitizeInput($_GET['region']) : null;
    $search = isset($_GET['search']) ? sanitizeInput($_GET['search']) : null;
    $lang = isset($_GET['lang']) ? sanitizeInput($_GET['lang']) : 'en';
    
    $query = "SELECT 
                id,
                name_en,
                name_fr,
                type,
                region,
                city,
                address,
                latitude,
                longitude,
                phone,
                email,
                website,
                logo_url,
                cover_image,
                description_en,
                description_fr,
                established_year,
                status
              FROM universities 
              WHERE status = 'active'";
    
    $conditions = [];
    $params = [];
    
    if ($type) {
        $conditions[] = "type = :type";
        $params[':type'] = $type;
    }
    
    if ($region) {
        $conditions[] = "region = :region";
        $params[':region'] = $region;
    }
    
    if ($search) {
        $conditions[] = "(name_en LIKE :search OR name_fr LIKE :search OR city LIKE :search)";
        $params[':search'] = "%$search%";
    }
    
    if (!empty($conditions)) {
        $query .= " AND " . implode(" AND ", $conditions);
    }
    
    $query .= " ORDER BY name_en ASC";
    
    $stmt = $db->prepare($query);
    
    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    
    $stmt->execute();
    $universities = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Format response based on language
    foreach ($universities as &$university) {
        $university['name'] = $lang === 'fr' ? $university['name_fr'] : $university['name_en'];
        $university['description'] = $lang === 'fr' ? $university['description_fr'] : $university['description_en'];
    }
    
    sendResponse(true, 'Universities retrieved successfully', [
        'universities' => $universities,
        'count' => count($universities)
    ], 200);
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}
?>