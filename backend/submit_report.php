<?php
require_once 'db.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Collect and sanitize input
    $reporter_name = trim($_POST['reporter_name'] ?? '');
    $report_type = trim($_POST['report_type'] ?? '');
    $item_name = trim($_POST['item_name'] ?? '');
    $description = trim($_POST['description'] ?? '');

    // Basic validation
    if (empty($reporter_name) || empty($report_type) || empty($item_name) || empty($description)) {
        echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
        exit;
    }

    if (!in_array($report_type, ['Lost', 'Found'])) {
        echo json_encode(['status' => 'error', 'message' => 'Invalid report type.']);
        exit;
    }

    $image_path = null;
    if (isset($_FILES['item_image']) && $_FILES['item_image']['error'] === UPLOAD_ERR_OK) {
        $fileTmpPath = $_FILES['item_image']['tmp_name'];
        $fileName = $_FILES['item_image']['name'];
        $fileSize = $_FILES['item_image']['size'];
        $fileType = $_FILES['item_image']['type'];
        $fileNameCmps = explode(".", $fileName);
        $fileExtension = strtolower(end($fileNameCmps));

        $allowedExtensions = ['jpg', 'jpeg', 'png', 'gif'];
        if (in_array($fileExtension, $allowedExtensions)) {
            // New file name to avoid collisions
            $newFileName = md5(time() . $fileName) . '.' . $fileExtension;
            
            // Directory where file will be moved
            $uploadFileDir = '../uploads/';
            if (!is_dir($uploadFileDir)) {
                mkdir($uploadFileDir, 0755, true);
            }
            $dest_path = $uploadFileDir . $newFileName;

            if(move_uploaded_file($fileTmpPath, $dest_path)) {
                $image_path = 'uploads/' . $newFileName;
            } else {
                echo json_encode(['status' => 'error', 'message' => 'There was some error moving the file to upload directory.']);
                exit;
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Upload failed. Allowed file types: ' . implode(',', $allowedExtensions)]);
            exit;
        }
    }

    try {
        // Generate unique ticket number (e.g., WF-2026-XXXX)
        $year = date('Y');
        $random_suffix = str_pad(mt_rand(1, 9999), 4, '0', STR_PAD_LEFT);
        $ticket_number = "WF-{$year}-{$random_suffix}";

        // Ensure ticket number is unique
        $stmt_check = $pdo->prepare("SELECT COUNT(*) FROM reports WHERE ticket_number = ?");
        $stmt_check->execute([$ticket_number]);
        while ($stmt_check->fetchColumn() > 0) {
            $random_suffix = str_pad(mt_rand(1, 9999), 4, '0', STR_PAD_LEFT);
            $ticket_number = "WF-{$year}-{$random_suffix}";
            $stmt_check->execute([$ticket_number]);
        }

        // Insert into database
        $stmt = $pdo->prepare("INSERT INTO reports (ticket_number, reporter_name, report_type, item_name, description, image_path) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$ticket_number, $reporter_name, $report_type, $item_name, $description, $image_path]);

        echo json_encode(['status' => 'success', 'ticket' => $ticket_number]);
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
}
?>