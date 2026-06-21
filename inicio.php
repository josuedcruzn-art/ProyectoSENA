<?php

$conn = new mysqli("sql211.infinityfree.com", "if0_38439124", "Juliansofia5", "if0_38439124_vitra");

if ($conn->connect_error) {
    die("Error de conexion: " . $conn->connect_error);
}

$correo   = $conn->real_escape_string($_POST['correo']   ?? '');
$password = $conn->real_escape_string($_POST['password'] ?? '');

$sql = "SELECT * FROM acceso WHERE correo='$correo' AND contraseña='$password'";
$resultado = $conn->query($sql);

if ($resultado && $resultado->num_rows > 0) {
    header("Location: index.html");
    exit();
} else {
    header("Location: login.html?error=1");
    exit();
}

$conn->close();
?>
