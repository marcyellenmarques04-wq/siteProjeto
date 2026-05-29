<?php

header('Content-Type: application/json');

include("conexao.php");

// recebe dados
$emailAtual = $_POST['emailAtual'];

$novoNome = $_POST['novoNome'];
$novoEmail = $_POST['novoEmail'];
$novaSenha = $_POST['novaSenha'];

// verifica usuário
$sql = $conexao->prepare("SELECT * FROM usuarios WHERE email=?");

$sql->bind_param("s", $emailAtual);

$sql->execute();

$resultado = $sql->get_result();

if($resultado->num_rows > 0){

    // senha criptografada
    $senhaCriptografada = password_hash($novaSenha, PASSWORD_DEFAULT);

    // atualiza
    $update = $conexao->prepare("
        UPDATE usuarios 
        SET nome=?, email=?, senha=? 
        WHERE email=?
    ");

    $update->bind_param(
        "ssss",
        $novoNome,
        $novoEmail,
        $senhaCriptografada,
        $emailAtual
    );

    if($update->execute()){

        echo json_encode([
            "success" => true
        ]);

    }else{

        echo json_encode([
            "success" => false,
            "message" => "Erro ao atualizar."
        ]);
    }

}else{

    echo json_encode([
        "success" => false,
        "message" => "Usuário não encontrado."
    ]);
}
?>