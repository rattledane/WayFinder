<?php
session_start();
require_once 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    echo json_encode(['status' => 'error', 'message' => 'Unauthorized access.']);
    exit;
}

$ticket_number = $_POST['ticket_number'] ?? null;
$status = $_POST['status'] ?? null;

if (!$ticket_number || !$status) {
    echo json_encode(['status' => 'error', 'message' => 'Missing parameters.']);
    exit;
}

try {
    $stmt = $pdo->prepare("UPDATE reports SET status = ? WHERE ticket_number = ?");
    $stmt->execute([$status, $ticket_number]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['status' => 'success', 'message' => 'Status updated successfully.']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Item not found or status already set.']);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error.']);
}
?>
