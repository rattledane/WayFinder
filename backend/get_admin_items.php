<?php
// Mengirim data barang status 'Pending' ke Dashboard Admin

require 'db.php';

header('Content-Type: application/json');

$query = "SELECT * FROM items WHERE status = 'Pending' ORDER BY created_at DESC";
$result = mysqli_query($conn, $query);

$items = [];
while ($row = mysqli_fetch_assoc($result)) {
    $items[] = $row;
}

echo json_encode($items);
?>
