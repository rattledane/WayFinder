<?php
require_once 'db.php';

header('Content-Type: application/json');

try {
    // Fetch all pending reports, ordered by newest first
    $stmt = $pdo->prepare("SELECT * FROM reports WHERE status = 'Pending' ORDER BY created_at DESC");
    $stmt->execute();
    
    $reports = $stmt->fetchAll();
    
    echo json_encode(['status' => 'success', 'data' => $reports]);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
