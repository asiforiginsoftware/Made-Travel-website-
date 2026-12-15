<?php

// CORS settings
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Allow browser preflight
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// Only allow POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "POST method required"
    ]);
    exit;
}

// Database connection
$conn = new mysqli("localhost", "root", "", "mumbaimadetour");

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);
    exit;
}

// Receive React data
$data = json_decode(file_get_contents("php://input"), true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid form data"
    ]);
    exit;
}

// Get form fields
$name = trim($data["name"] ?? "");
$email = trim($data["email"] ?? "");
$phone = trim($data["phone"] ?? "");
$destination = trim($data["destination"] ?? "");
$travelDate = $data["travelDate"] ?? "";
$travelers = $data["travelers"] ?? "1";
$packageType = trim($data["packageType"] ?? "");

// Validate fields
if (
    $name === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $phone === "" ||
    $destination === "" ||
    $travelDate === "" ||
    $packageType === ""
) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Please fill all required fields"
    ]);
    exit;
}

// Save booking
$sql = "INSERT INTO tourdata
(Full_Name, Email, Phone, Destination, Traveldate, travelers, packagetype)
VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "SQL error: " . $conn->error
    ]);
    exit;
}

$stmt->bind_param(
    "sssssss",
    $name,
    $email,
    $phone,
    $destination,
    $travelDate,
    $travelers,
    $packageType
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Booking saved successfully!"
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Insert failed: " . $stmt->error
    ]);
}

$stmt->close();
$conn->close();

?>