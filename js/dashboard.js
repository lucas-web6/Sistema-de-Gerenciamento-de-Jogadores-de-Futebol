function sair() {

    sessionStorage.removeItem("logado");
    window.location.href = "../index.html";
}


function mudarTema() {

    let corpo = document.body;

    corpo.classList.toggle("dark");

    let botao = document.getElementById("btnTema");

    if (corpo.classList.contains("dark")) {

        botao.innerHTML = "☀️ Modo claro";

        localStorage.setItem("tema", "dark");

    } else {

        botao.innerHTML = "🌙 Modo escuro";

        localStorage.setItem("tema", "light");

    }
}

// Recuperar tema salvo
let temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {

    document.body.classList.add("dark");

    document.getElementById("btnTema").innerHTML = "☀️ Modo claro";

}