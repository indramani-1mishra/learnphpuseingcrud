<?php
$host = "localhost";
$username = "root";
$password = ""; 
$database = "php_login3"; 

$conn = mysqli_connect($host, $username, $password, $database, 3307);


if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error());
}
?>

