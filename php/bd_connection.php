<?php
$servername = "127.0.0.1";  // Nome do servidor (no caso, está localmente)
$username = "root";         // Nome de usuário do MySQL (em sistemas locais geralmente é 'root')
$password = "";             // Senha do MySQL (em sistemas locais, muitas vezes não há senha)
$dbname = "bd_sistema";     // Nome do seu banco de dados

// Criando a conexão
$conn = new mysqli($servername, $username, $password, $dbname);

// Verificando a conexão
if ($conn->connect_error) {
    die("Conexão falhou: " . $conn->connect_error);
}
echo "Conectado com sucesso!";
?>
