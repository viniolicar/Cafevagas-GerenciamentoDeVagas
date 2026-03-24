<?php
include('bd_connection.php');

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Receber dados do formulário
    $razao_social = $_POST['razao_social'];
    $nome_fantasia = $_POST['nome_fantasia'];
    $cnpj = preg_replace('/[^0-9]/', '', $_POST['cnpj']);  // Limpar CNPJ
    $email = $_POST['email'];
    $senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);

    // Iniciar transação para garantir que tudo seja inserido corretamente
    $conn->begin_transaction();

    try {
        // Inserir usuário na tabela usuario com tipo PJ
        $stmt = $conn->prepare("INSERT INTO usuario (tipo, email, senha) VALUES (?, ?, ?)");
        $tipo = 'PJ';
        $stmt->bind_param("sss", $tipo, $email, $senha);
        $stmt->execute();

        // Recuperar ID do usuário inserido
        $id_usuario = $conn->insert_id;

        // Inserir dados na tabela pessoa_juridica
        $stmt_pj = $conn->prepare("INSERT INTO pessoa_juridica (id_usuario, razao_social, nome_fantasia, cnpj) VALUES (?, ?, ?, ?)");
        $stmt_pj->bind_param("isss", $id_usuario, $razao_social, $nome_fantasia, $cnpj);
        $stmt_pj->execute();

        // Commit da transação
        $conn->commit();

        // Redirecionar para a página de "empregador"
        header("Location: cadastro3.html");
        exit();
    } catch (Exception $e) {
        // Caso ocorra algum erro, reverter a transação
        $conn->rollback();
        echo "Erro ao cadastrar: " . $e->getMessage();
    }

    // Fechar a conexão
    $conn->close();
}
?>
