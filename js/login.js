function validacao() {
  let nome = document.getElementById("nome").value
  let senha = document.getElementById("senha").value
  if(nome == "" || senha == "") {
    alert("Preencha todos os Campos")
  } else {
    alert("Login realizado com Sucesso")
    window.location.href = "html/dashboard.html";
  }
}




function mostrarSenha() {

    let senha = document.getElementById("senha");
    let botao = document.getElementById("btnSenha");

    if (senha.type === "password") {

        senha.type = "text";
        botao.innerText = "Ocultar";

    } else {

        senha.type = "password";
        botao.innerText = "Mostrar";

    }

}