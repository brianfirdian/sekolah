<?php
try {
    $pdo = new PDO('pgsql:host=127.0.0.1;port=5432;dbname=postgres', 'postgres', 'postgres');
    echo "Connected successfully!\n";
    $pdo->exec("CREATE SCHEMA IF NOT EXISTS sekolah;");
    echo "Schema sekolah created/ready!\n";
} catch(Exception $e) {
    echo "Connection Error: " . $e->getMessage() . "\n";
}
