<?php
include('bd_connection.php');

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nome = $_POST['nome'];
    $cpf = preg_replace('/[^0-9]/', '', $_POST['cpf']);
    $data_nascimento = $_POST['datanascimento'];
    $email = $_POST['email'];
    $senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);

    $conn->begin_transaction();

    try {
        $stmt = $conn->prepare("INSERT INTO usuario (tipo, email, senha) VALUES (?, ?, ?)");
        $tipo = 'PF';
        $stmt->bind_param("sss", $tipo, $email, $senha);
        $stmt->execute();

        $id_usuario = $conn->insert_id;

        $stmt_pf = $conn->prepare("INSERT INTO pessoa_fisica (id_usuario, nome, cpf, data_nascimento) VALUES (?, ?, ?, ?)");
        $stmt_pf->bind_param("isss", $id_usuario, $nome, $cpf, $data_nascimento);
        $stmt_pf->execute();

        $conn->commit();

        header("Location: ../html/cadastro3.html?sucesso=1");
exit();

    } catch (Exception $e) {
        $conn->rollback();
        echo "Erro ao cadastrar: " . $e->getMessage();
    }

    $conn->close();
}
?>
