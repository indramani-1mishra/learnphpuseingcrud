<?php 
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
include("../config/db.php");
$data = json_decode(file_get_contents("php://input"), true);
$userId = $data['id'] ?? null;  
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
if (!$userId || !$name || !$email) {
    echo json_encode([
        "status" => false,
        "message" => "All fields are required"
    ]);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => false,
        "message" => "Invalid email format"
    ]);
    exit;
}
$stmt = $conn->prepare("UPDATE users SET name = ?, email = ? WHERE id = ?");
$stmt->bind_param("ssi", $name, $email, $userId);
if ($stmt->execute()) {
    echo json_encode([
        "status" => true,
        "message" => "User updated successfully"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "User update failed"
    ]);
}
$stmt->close();
$conn->close();
?>