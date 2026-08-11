//Procura o campo de email pelo id.
let email = document.getElementById("Email");
//Procura o campo de senha pelo id
let senha = document.getElementById("Senha");
//Procura o parágrafo da mensagem do email
let mensagemEmail = document.getElementById("mensagemEmail");
//Procura o parágrafo da mensagem da senha
let mensagemSenha = document.getElementById("mensagemSenha");
//Fica observando o campo email (Vai receber uma entrada do usuário)
email.addEventListener("input", function(){
    //Verifica se existe um "@" no texto digitado
    if(email.value.includes("@")){ 

        mensagemEmail.innerHTML = "Email válido"; //Se possuir um "@"
        mensagemEmail.style.color = "green";
    }
    else {
        mensagemEmail.innerHTML = "Email Inválido"; //SENÃO possuir um "@"
        mensagemEmail.style.color = "red";
    }
});
//Fica observando o campo senha (Vai receber uma entrada do usuário)
senha.addEventListener("input", function(){
    //Se os caracteres forem maior ou igual a 8..
    if(senha.value.length >= 8){

        mensagemSenha.innerHTML = "Senha forte"; //Mostre esta mensagem se for maior ou igual a 8
        mensagemSenha.style.color = "green";
    }
    else {
        mensagemSenha.innerHTML = "A senha precisa ter pelo menos 8 caracteres"; //SENÃO mostre esta.
        mensagemSenha.style.color = "red";
    }
});
