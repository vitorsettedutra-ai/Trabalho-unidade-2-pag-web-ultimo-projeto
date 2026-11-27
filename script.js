let botoes = document.querySelectorAll(".botao-curtir");

botoes.forEach(function (botao) {
    let curtiu = false;
    let texto = botao.querySelector(".contador");

    botao.addEventListener("click", function () {
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    });
});

let botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
        botaoTema.textContent = "☀️ Modo Claro";
    } else {
        botaoTema.textContent = "🌙 Modo Escuro";
    }
});