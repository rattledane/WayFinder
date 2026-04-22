<?php
require_once 'db.php';

header('Content-Type: application/json');

$status = isset($_GET['status']) ? $_GET['status'] : 'Pending';

try {
    if ($status === 'all') {
        $stmt = $pdo->query("SELECT * FROM reports ORDER BY created_at DESC");
    } else {
        $stmt = $pdo->prepare("SELECT * FROM reports WHERE status = ? ORDER BY created_at DESC");
        $stmt->execute([$status]);
    }
    
    $reports = $stmt->fetchAll();
    
    echo json_encode(['status' => 'success', 'data' => $reports]);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
