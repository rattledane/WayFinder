<?php
// Mengirim data barang status 'Active' ke Halaman Utama

require 'db.php';

header('Content-Type: application/json');

$query = "SELECT * FROM items WHERE status = 'Active' ORDER BY created_at DESC";
$result = mysqli_query($conn, $query);

$items = [];
while ($row = mysqli_fetch_assoc($result)) {
    $items[] = $row;
}

echo json_encode($items);
?>
