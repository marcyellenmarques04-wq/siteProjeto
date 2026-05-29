<?php

include("conexao.php");

$nome = $_POST['nome'];
$email = $_POST['email'];
$senha = $_POST['senha'];
$repita_senha = $_POST['repita_senha'];

if($senha != $repita_senha){
    echo "As senhas não coincidem!";
    exit();
}


$senhaCriptografada = password_hash($senha, PASSWORD_DEFAULT);

/* verifica email existente */
$verifica = $conexao->prepare("SELECT id FROM usuarios WHERE email = ?");
$verifica->bind_param("s", $email);
$verifica->execute();
$resultado = $verifica->get_result();

if($resultado->num_rows > 0){
    echo "Este e-mail já está cadastrado!";
    exit();
}

/* cadastra usuário */
$sql = $conexao->prepare("INSERT INTO usuarios(nome,email,senha) VALUES (?,?,?)");

$sql->bind_param("sss", $nome, $email, $senhaCriptografada);

if($sql->execute()){
    header("Location: login.html");
}else{
    echo "Erro ao cadastrar!";
}

?>