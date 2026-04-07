<?php
// Database connection parameters
$host = 'localhost';
$db   = 'chess_db';
$user = 'db_user';
$pass = '';
$charset = 'utf8mb4';

// Data Source Name
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

// Options for PDO
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    // Create PDO instance
    $pdo = new PDO($dsn, $user, $pass, $options);

    // Retrieve POST data
    $moves = $_POST['moves']; // Expecting a JSON string of moves
    $player_side = $_POST['player_side'];
    $result = $_POST['result'];

    // Prepare and execute insert statement
    $stmt = $pdo->prepare('INSERT INTO games (moves, player_side, result, played_at) VALUES (?, ?, ?, NOW())');
    $stmt->execute([$moves, $player_side, $result]);

    echo json_encode(['status' => 'success']);
} catch (\PDOException $e) {
    // Handle error
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
