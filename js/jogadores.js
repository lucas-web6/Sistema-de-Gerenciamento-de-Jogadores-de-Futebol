let formulario = document.getElementById("formjogador");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let time = document.getElementById("time").value;
  let jogador = `{
        "nome": "${nome}",
        "idade": ${idade},
        "time": "${time}"
    }`;

  let outrodados = JSON.parse(jogador);

  console.log(outrodados);
});


