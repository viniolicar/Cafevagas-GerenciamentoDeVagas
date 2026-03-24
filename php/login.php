<?php
header('Content-Type: application/json');
session_start();

$servername = "127.0.0.1";
$username = "root";
$password = "";
$dbname = "bd_sistema";

// Cria conexão
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Falha na conexão: ' . $conn->connect_error]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $conn->real_escape_string($_POST['email'] ?? '');
    $senha = $_POST['senha'] ?? '';

    if (!$email || !$senha) {
        echo json_encode(['sucesso' => false, 'mensagem' => 'Email e senha são obrigatórios']);
        exit;
    }

    // Buscar usuário na tabela usuario
    $sql = "SELECT id_usuario, email, senha, tipo FROM usuario WHERE email = '$email' LIMIT 1";
    $result = $conn->query($sql);

    if ($result && $result->num_rows === 1) {
        $usuario = $result->fetch_assoc();
        if (password_verify($senha, $usuario['senha'])) {
            $_SESSION['usuario_id'] = $usuario['id_usuario'];
            $_SESSION['tipo_usuario'] = strtolower($usuario['tipo']); // pf ou pj
            echo json_encode(['sucesso' => true, 'tipo' => strtolower($usuario['tipo'])]);
        } else {
            echo json_encode(['sucesso' => false, 'mensagem' => 'Senha incorreta']);
        }
    } else {
        echo json_encode(['sucesso' => false, 'mensagem' => 'Usuário não encontrado']);
    }
} else {
    echo json_encode(['sucesso' => false, 'mensagem' => 'Método inválido']);
}

$conn->close();
