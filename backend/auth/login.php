<?php


include __DIR__ . "/../config/db.php";


header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}


$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['email'], $data['password'])) {
    echo json_encode([
        "status" => false,
        "message" => "Email and password required"
    ]);
    exit;
}

$email = trim($data['email']);
$password = $data['password'];

$stmt = $conn->prepare(
    "SELECT id, name, password FROM users WHERE email = ?"
);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

// ❌ User not found
if ($result->num_rows === 0) {
    echo json_encode([
        "status" => false,
        "message" => "User not found"
    ]);
    exit;
}

$user = $result->fetch_assoc();

// ✅ Password verify
if (password_verify($password, $user['password'])) {

    echo json_encode([
        "status" => true,
        "message" => "Login success",
        "user" => [
            "id" => $user['id'],
            "name" => $user['name'],
            "email" => $email
        ]
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Wrong password"
    ]);
}
