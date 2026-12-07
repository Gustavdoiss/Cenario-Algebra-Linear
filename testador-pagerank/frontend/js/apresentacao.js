import { PARTES } from "./apresentacao-dados.js";
import { $, esc } from "./util.js";
import { prepararImagens } from "./imagens.js";
import * as Testador from "./testador.js";

const PALAVRAS_POR_MINUTO = 140;
const LIMITE_SEGUNDOS = 120;
const cronometros = new Map();

const semAcoes = texto => texto.replace(/\[[^\]]*\]/g, " ");
const contarPalavras = parte => parte.fala.reduce((s, b) => s + semAcoes(b.texto).split(/\s+/).filter(Boolean).length, 0);

function textoHtml(texto) {
  return esc(texto).replace(/\[([^\]]*)\]/g, '<span class="acao">[$1]</span>');
}

function cartao(p) {
  const palavras = contarPalavras(p);
  const segundos = Math.round((palavras / PALAVRAS_POR_MINUTO) * 60);
  const tempo = Math.floor(segundos / 60) + " min " + String(segundos % 60).padStart(2, "0") + " s";
  const proxima = PARTES.find(x => x.numero === p.numero + 1);
  return '<article class="codigo-card fala" id="ap-parte-' + p.numero + '">' +
    '<div class="fala-topo"><span class="numero">' + p.numero + "</span><div><h3>Parte " + p.numero + " · " +
    esc(p.titulo) + '</h3><p class="mini" style="margin:0">' + esc(p.nome) +
    (proxima ? " · passa para a parte " + proxima.numero + " (" + esc(proxima.nome) + ")" : " · fecha a apresentação") +
    "</p></div></div>" +
    '<p><b>Foco:</b> ' + esc(p.foco) + "<br><b>Ponto alto:</b> " + esc(p.ponto) + "</p>" +
    '<p class="mini">Métodos: ' + p.metodos.map(m => "<code>" + esc(m.replace("@Vector", "(Matrix, Vector)")) + "</code>").join(" ") + "</p>" +
    '<figure class="imagem" data-src="img/parte-' + p.numero + '.png" data-titulo="Slide ou foto da parte ' + p.numero +
    " (" + esc(p.nome) + ')"></figure>' +
    '<div class="fala-texto">' + p.fala.map(b =>
      '<p><span class="secao">' + esc(b.secao) + (b.tempo ? " · " + esc(b.tempo) : "") + "</span>" + textoHtml(b.texto) + "</p>"
    ).join("") + "</div>" +
    '<div class="fala-rodape"><span class="mini">' + palavras + " palavras · cerca de " + tempo + " em ritmo calmo</span>" +
    '<span class="chips"><button type="button" data-cron="' + p.numero + '">▶ Cronômetro</button>' +
    '<span class="cronometro" id="ap-cron-' + p.numero + '">0:00</span>' +
    '<button type="button" data-demo="' + p.demo + '">Abrir demonstração no testador</button></span></div>' +
    '<details class="extra"><summary>3 perguntas prováveis do professor</summary><ol class="perguntas">' +
    p.perguntas.map(([q, r]) => "<li><b>" + esc(q) + "</b><br>" + esc(r) + "</li>").join("") + "</ol></details>" +
    '<details class="extra"><summary>Versão em tópicos (cola)</summary><ol class="cola">' +
    p.topicos.map(t => "<li>" + esc(t) + "</li>").join("") + "</ol></details>" +
    "</article>";
}

export function iniciar() {
  $("ap-indice").innerHTML = PARTES.map(p =>
    '<a class="indice" href="#apresentacao" data-ir="' + p.numero + '"><b>' + p.numero + "</b> " + esc(p.nome) +
    "<span>" + esc(p.titulo) + "</span></a>").join("");
  $("ap-cartoes").innerHTML = PARTES.map(cartao).join("");
  prepararImagens($("pg-apresentacao"));

  $("ap-indice").addEventListener("click", e => {
    const a = e.target.closest("[data-ir]");
    if (!a) return;
    e.preventDefault();
    $("ap-parte-" + a.dataset.ir).scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("ap-cartoes").addEventListener("click", e => {
    const cron = e.target.closest("[data-cron]");
    if (cron) alternarCronometro(+cron.dataset.cron, cron);
    const demo = e.target.closest("[data-demo]");
    if (demo) {
      location.hash = "#testador";
      Testador.abrirExemplo(demo.dataset.demo);
    }
  });
}

export function mostrar() {}

function alternarCronometro(numero, botao) {
  const atual = cronometros.get(numero);
  const visor = $("ap-cron-" + numero);
  if (atual) {
    clearInterval(atual.id);
    cronometros.delete(numero);
    botao.textContent = "▶ Cronômetro";
    return;
  }
  const inicio = Date.now();
  visor.textContent = "0:00";
  visor.classList.remove("passou");
  const id = setInterval(() => {
    const s = Math.floor((Date.now() - inicio) / 1000);
    visor.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    visor.classList.toggle("passou", s > LIMITE_SEGUNDOS);
  }, 250);
  cronometros.set(numero, { id });
  botao.textContent = "■ Parar";
}
