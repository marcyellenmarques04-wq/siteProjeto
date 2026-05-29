<?php

include("conexao.php");

$email = $_POST['email'];
$senha = $_POST['senha'];

$sql = $conexao->prepare("SELECT * FROM usuarios WHERE email=?");

$sql->bind_param("s", $email);

$sql->execute();

$resultado = $sql->get_result();

if($resultado->num_rows > 0){

    $usuario = $resultado->fetch_assoc();

    if(password_verify($senha, $usuario['senha'])){

       echo json_encode([
        "success" => true,
        "nome" => $usuario['nome'],
        "email" => $usuario['email']
]);

    }else{

        echo json_encode([
            "success" => false,
            "message" => "Senha incorreta!"
        ]);

    }

}else{

    echo json_encode([
        "success" => false,
        "message" => "Usuário não encontrado!"
    ]);

}
?>