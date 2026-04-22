<?php
require_once 'db.php';
session_start();

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('HTTP/1.1 401 Unauthorized');
    exit('Unauthorized');
}

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename=wayfinder_reports_' . date('Y-m-d') . '.csv');

$output = fopen('php://output', 'w');
fputcsv($output, array('ID', 'Ticket Number', 'Reporter Name', 'Type', 'Item Name', 'Description', 'Status', 'Created At'));

try {
    $stmt = $pdo->query("SELECT id, ticket_number, reporter_name, report_type, item_name, description, status, created_at FROM reports ORDER BY created_at DESC");
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        fputcsv($output, $row);
    }
} catch (PDOException $e) {
    // Silent fail for CSV output
}

fclose($output);
exit();
?>
