<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// Database connection
$conn = new mysqli(
    "localhost",
    "root",
    "",
    "mumbaimadetour"
);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);
    exit;
}

// Get React form data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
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
$travelers = (int)($data["travelers"] ?? 1);
$packageType = trim($data["packageType"] ?? "");

if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Please enter a valid name and email"
    ]);
    exit;
}

// Insert into MySQL
$sql = "INSERT INTO tourdata
(id,Full_Name, Email, Phone, Destination, Traveldate, travelers, packagetype)
VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssssis",
    $id,
    $Full_Name,
    $Email,
    $Phone,
    $Destination,
    $Traveldate,
    $travelers,
    $packagetype
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Booking submitted successfully!"
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to save booking"
    ]);
}

$stmt->close();
$conn->close();

?>
