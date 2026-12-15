<?php

header("Content-Type: application/json");
header("Vary: Origin");

$allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
];
$origin = $_SERVER["HTTP_ORIGIN"] ?? "";

if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: " . $origin);
    header("Access-Control-Allow-Credentials: true");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

function send_json($status, $payload)
{
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

$method = $_SERVER["REQUEST_METHOD"] ?? "";
if ($method === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($method !== "POST") {
    send_json(405, [
        "success" => false,
        "message" => "POST method required"
    ]);
}

if (!in_array($origin, $allowedOrigins, true)) {
    send_json(403, [
        "success" => false,
        "message" => "Registration request origin is not allowed"
    ]);
}

$data = json_decode(file_get_contents("php://input"), true);
if (!is_array($data)) {
    send_json(400, [
        "success" => false,
        "message" => "Invalid form data"
    ]);
}

$firstName = trim(is_string($data["firstName"] ?? null) ? $data["firstName"] : "");
$lastName = trim(is_string($data["lastName"] ?? null) ? $data["lastName"] : "");
$email = strtolower(trim(is_string($data["email"] ?? null) ? $data["email"] : ""));
$mobile = trim(is_string($data["mobile"] ?? null) ? $data["mobile"] : "");
$password = is_string($data["password"] ?? null) ? $data["password"] : "";

if (
    $firstName === "" ||
    $lastName === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !preg_match('/^\+?[0-9\s().-]{7,20}$/', $mobile) ||
    strlen(preg_replace('/\D/', '', $mobile)) < 7 ||
    strlen(preg_replace('/\D/', '', $mobile)) > 15 ||
    strlen($password) < 8 ||
    strlen($password) > 72
) {
    send_json(422, [
        "success" => false,
        "message" => "Enter valid details. Passwords must be 8 to 72 characters."
    ]);
}

$conn = new mysqli("localhost", "root", "", "mumbaimadetour");
if ($conn->connect_error) {
    error_log("Registration database connection failed: " . $conn->connect_error);
    send_json(500, [
        "success" => false,
        "message" => "Registration is temporarily unavailable."
    ]);
}

if (!$conn->set_charset("utf8mb4")) {
    error_log("Registration database charset setup failed: " . $conn->error);
    send_json(500, [
        "success" => false,
        "message" => "Registration is temporarily unavailable."
    ]);
}

$createTable = "CREATE TABLE IF NOT EXISTS customer_accounts (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL UNIQUE,
    mobile VARCHAR(20) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4";

if (!$conn->query($createTable)) {
    error_log("Registration table setup failed: " . $conn->error);
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Registration is temporarily unavailable."
    ]);
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);
$statement = $conn->prepare(
    "INSERT INTO customer_accounts (first_name, last_name, email, mobile, password_hash)
     VALUES (?, ?, ?, ?, ?)"
);

if (!$statement) {
    error_log("Registration query preparation failed: " . $conn->error);
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Registration is temporarily unavailable."
    ]);
}

$statement->bind_param("sssss", $firstName, $lastName, $email, $mobile, $passwordHash);
if (!$statement->execute()) {
    $duplicateEmail = $statement->errno === 1062;
    if (!$duplicateEmail) {
        error_log("Registration insert failed: " . $statement->error);
    }

    $statement->close();
    $conn->close();

    if ($duplicateEmail) {
        send_json(409, [
            "success" => false,
            "message" => "An account with this email already exists."
        ]);
    }

    send_json(500, [
        "success" => false,
        "message" => "Registration is temporarily unavailable."
    ]);
}

$statement->close();
$conn->close();

send_json(201, [
    "success" => true,
    "message" => "Your account has been created successfully."
]);

?>
