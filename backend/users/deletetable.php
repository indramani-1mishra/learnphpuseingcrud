<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
include("../config/db.php");
$data = json_decode(file_get_contents("php://input"), true);
$userId = $data['id'] ?? null;
if (!$userId) {
    echo json_encode([
        "status" => false,
        "message" => "User ID is required"
    ]);
    exit;
}
$stmt = $conn->prepare("DELETE FROM users WHERE id = ?");
$stmt->bind_param("i", $userId);
if ($stmt->execute()) {
    echo json_encode([
        "status" => true,
        "message" => "User deleted successfully"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "User deletion failed"
    ]);
}
$stmt->close();
$conn->close();
?>
