// 1. Controle das Abas
function mostrarAba(id, botao) {
    document.querySelectorAll(".aba").forEach(aba => {
        aba.classList.remove("ativa");
    });
    document.getElementById(id).classList.add("ativa");

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("ativo");
    });
    botao.classList.add("ativo");
}

// 2. Banco de Horas dos Objetivos
const temposDosObjetivos = {
    "html-css": 0,
    "javascript": 0,
    "calculadora": 0,
    "lista-tarefas": 0
};

function adicionarTempo(idObjetivo) {
    temposDosObjetivos[idObjetivo]++;
    const cardAlvo = document.querySelector(`[data-objetivo="${idObjetivo}"]`);
    if (cardAlvo) {
        cardAlvo.querySelector(".tempo").textContent = temposDosObjetivos[idObjetivo];
    }
}

// 3. Analisador de Dedicação
function checarStatusEstudos(horas) {
    if (horas <= 0) return "❌ Você ainda não começou a estudar este objetivo.";
    if (horas < 10) return "🌱 Modo Iniciante: Você está no começo da jornada.";
    if (horas < 30) return "🚀 Modo Intermediário: Ótimo ritmo! Continue assim.";
    return "🔥 Modo Avançado: Impressionante! Muita bagagem acumulada.";
}

function ejecutarAnalise() {
    const inputHoras = document.getElementById("horasEstudadas").value;
    const horasConvertidas = parseInt(inputHoras) || 0;
    document.getElementById("resultadoAnalise").textContent = checarStatusEstudos(horasConvertidas);
}