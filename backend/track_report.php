<?php
require_once 'db.php';

header('Content-Type: application/json');

if (!isset($_GET['ticket'])) {
    echo json_encode(['status' => 'error', 'message' => 'Ticket number is required.']);
    exit;
}

$ticket = $_GET['ticket'];

try {
    $stmt = $pdo->prepare("SELECT ticket_number, reporter_name, report_type, item_name, description, status, created_at, image_path FROM reports WHERE ticket_number = ?");
    $stmt->execute([$ticket]);
    $report = $stmt->fetch();

    if ($report) {
        echo json_encode(['status' => 'success', 'data' => $report]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Ticket not found.']);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
?>
