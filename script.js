const camerasInput = document.getElementById("cameras");
const alarmeInput = document.getElementById("alarme");
const acessoInput = document.getElementById("acesso");
const intertravamentoInput = document.getElementById("intertravamento");
const totalEstimadoEl = document.getElementById("total-estimado");
const btnEnviarSimulador = document.getElementById("btn-enviar-simulador");
const mensagemTextarea = document.getElementById("mensagem");
const formContato = document.getElementById("form-contato");
const statusEnvio = document.getElementById("status-envio");

const PRECO_CAMERA = 370;
const PRECO_ALARMA = 1350;
const PRECO_ACESSO = 980;
const PRECO_INTERTRAVAMENTO = 5250;

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function calcularEstimativa() {
  const qtdCameras = Math.max(0, Number(camerasInput.value) || 0);
  let total = qtdCameras * PRECO_CAMERA;

  if (alarmeInput.checked) total += PRECO_ALARMA;
  if (acessoInput.checked) total += PRECO_ACESSO;
  if (intertravamentoInput.checked) total += PRECO_INTERTRAVAMENTO;

  totalEstimadoEl.textContent = formatarMoeda(total);
  return { qtdCameras, total };
}

[camerasInput, alarmeInput, acessoInput, intertravamentoInput].forEach((el) => {
  el.addEventListener("input", calcularEstimativa);
  el.addEventListener("change", calcularEstimativa);
});

btnEnviarSimulador.addEventListener("click", () => {
  const { qtdCameras, total } = calcularEstimativa();
  const itens = [`${qtdCameras} câmera(s) IP`];
  if (alarmeInput.checked) itens.push("central de alarme + sensores");
  if (acessoInput.checked) itens.push("controle de acesso");
 if (intertravamentoInput.checked) itens.push("intertravamento para 2 portas");

  mensagemTextarea.value = `Olá! Simulei no site: ${itens.join(", ")} (estimativa de ${formatarMoeda(total)}). Gostaria de agendar uma visita técnica.`;
});

formContato.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  statusEnvio.textContent = `Obrigado, ${nome}. Sua solicitação foi registrada localmente para teste.`;
  formContato.reset();
  calcularEstimativa();
});

calcularEstimativa();