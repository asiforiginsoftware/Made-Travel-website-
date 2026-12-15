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
        "message" => "Login request origin is not allowed"
    ]);
}

session_set_cookie_params([
    "httponly" => true,
    "secure" => !empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off",
    "samesite" => "Lax"
]);
session_start();

$data = json_decode(file_get_contents("php://input"), true);
if (!is_array($data)) {
    send_json(400, [
        "success" => false,
        "message" => "Invalid form data"
    ]);
}

$email = strtolower(trim(is_string($data["email"] ?? null) ? $data["email"] : ""));
$password = is_string($data["password"] ?? null) ? $data["password"] : "";

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === "" || strlen($password) > 72) {
    send_json(401, [
        "success" => false,
        "message" => "Email or password is incorrect."
    ]);
}

$conn = new mysqli("localhost", "root", "", "mumbaimadetour");
if ($conn->connect_error) {
    error_log("Login database connection failed: " . $conn->connect_error);
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
    ]);
}

if (!$conn->set_charset("utf8mb4")) {
    error_log("Login database charset setup failed: " . $conn->error);
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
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
    error_log("Login table setup failed: " . $conn->error);
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
    ]);
}

$statement = $conn->prepare(
    "SELECT id, first_name, last_name, password_hash
     FROM customer_accounts
     WHERE email = ?
     LIMIT 1"
);

if (!$statement) {
    error_log("Login query preparation failed: " . $conn->error);
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
    ]);
}

$statement->bind_param("s", $email);
if (!$statement->execute()) {
    error_log("Login query failed: " . $statement->error);
    $statement->close();
    $conn->close();
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
    ]);
}

$statement->bind_result($userId, $firstName, $lastName, $passwordHash);
$accountFound = $statement->fetch();
$statement->close();
$conn->close();

if (!$accountFound || !password_verify($password, $passwordHash)) {
    send_json(401, [
        "success" => false,
        "message" => "Email or password is incorrect."
    ]);
}

if (!session_regenerate_id(true)) {
    error_log("Could not regenerate session ID after login");
    send_json(500, [
        "success" => false,
        "message" => "Sign in is temporarily unavailable."
    ]);
}

$_SESSION["customer_account_id"] = $userId;
$_SESSION["customer_account_name"] = trim($firstName . " " . $lastName);

send_json(200, [
    "success" => true,
    "message" => "Welcome back, " . $_SESSION["customer_account_name"] . "."
]);

?>
