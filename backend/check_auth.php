<?php
session_start();
header('Content-Type: application/json');

if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    echo json_encode(['status' => 'success', 'logged_in' => true]);
} else {
    echo json_encode(['status' => 'error', 'logged_in' => false, 'message' => 'Unauthorized']);
}
?>
