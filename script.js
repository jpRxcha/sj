const telaFoto = document.getElementById("telaFoto");
const video = document.getElementById("videoIntro");

let iniciado = false;

telaFoto.addEventListener("click", async () => {

    if (iniciado) return;

    iniciado = true;

    // Esconde a foto
    telaFoto.style.display = "none";

    // Mostra o vídeo
    document.getElementById("musica-fundo").play();
    const musica = document.getElementById("musica-fundo");
    musica.volume = 0.15;
    musica.play();
    video.style.display = "block";

    // Começa a reprodução
    try {
        await video.play();
    } catch (erro) {
        console.log("Não foi possível iniciar o vídeo:", erro);

        // Se falhar, permite tentar novamente
        video.style.display = "none";
        telaFoto.style.display = "block";
        iniciado = false;
    }

});

// Quando o vídeo terminar
video.addEventListener("ended", () => {

    document.getElementById("conteudo").scrollIntoView({
        behavior: "smooth"
    });

});



function atualizarContador(prefixo, dataInicio) {
    const inicio = new Date(...dataInicio);
    const agora = new Date();

    let meses =
        (agora.getFullYear() - inicio.getFullYear()) * 12 +
        (agora.getMonth() - inicio.getMonth());

    let referencia = new Date(inicio);
    referencia.setMonth(inicio.getMonth() + meses);

    if (referencia > agora) {
        meses--;
        referencia = new Date(inicio);
        referencia.setMonth(inicio.getMonth() + meses);
    }

    let diferenca = agora - referencia;

    const dia = 86400000;
    const hora = 3600000;
    const minuto = 60000;

    const dias = Math.floor(diferenca / dia);
    diferenca %= dia;

    const horas = Math.floor(diferenca / hora);
    diferenca %= hora;

    const minutos = Math.floor(diferenca / minuto);
    diferenca %= minuto;

    const segundos = Math.floor((diferenca % minuto) / 1000);

    document.getElementById(prefixo + "-meses").textContent = meses;
    document.getElementById(prefixo + "-dias").textContent = dias;
    document.getElementById(prefixo + "-horas").textContent = horas;
    document.getElementById(prefixo + "-minutos").textContent = minutos;
    document.getElementById(prefixo + "-segundos").textContent = segundos;
}

function atualizarTodosContadores() {
    atualizarContador("namoro", [2026, 5, 6, 0, 0, 0]);
    atualizarContador("juntos", [2026, 1, 13, 0, 0, 0]);
}

atualizarTodosContadores();
setInterval(atualizarTodosContadores, 1000);

function mostrarMensagem() {
    const mensagem = document.getElementById("mensagem-surpresa");

    mensagem.classList.toggle("visivel");
}

function abrirCarta() {
    const envelope = document.querySelector(".envelope-botao");
    const carta = document.getElementById("carta-aberta");

    envelope.classList.add("sumindo");

    setTimeout(() => {
        envelope.style.display = "none";
        carta.classList.add("visivel");
    }, 1300);
}

function abrirCarta() {
    const envelope = document.querySelector(".envelope-botao");
    const carta = document.getElementById("carta-aberta");
    const miniatura = document.querySelector(".envelope-miniatura");

    envelope.classList.add("sumindo");

    setTimeout(() => {
        envelope.style.display = "none";
        carta.classList.add("visivel");
        miniatura.classList.add("visivel");
    }, 1300);
}

function alternarCarta() {
    const carta = document.getElementById("carta-aberta");

    carta.classList.toggle("visivel");
}