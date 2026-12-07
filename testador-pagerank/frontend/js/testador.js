import { listarExemplos, analisarMatriz, analisarTexto } from "./api.js";
import { $, esc, fmt5, vecInt, vec5, listarSites, matHtml, debounce } from "./util.js";
import { Grafo } from "./grafo.js";

const N_MAX = 15;
const estado = {
  n: 4,
  A: [[0, 0, 1, 1], [1, 0, 0, 0], [1, 0, 0, 1], [1, 1, 1, 0]],
  exemplos: [],
  exemplo: null,
  analise: null,
  k: 0,
  grafo: null,
  animando: false,
  pedido: 0
};

export async function iniciar() {
  estado.grafo = new Grafo($("tr-cena"));
  ligarEventos();
  montarEditor();
  estado.grafo.definirMatriz(estado.A);
  estado.exemplos = await listarExemplos();
  montarExemplos();
  carregarExemplo(estado.exemplos[0].id);
  await calcular();
}

export function mostrar() {}

export async function abrirExemplo(id) {
  if (!estado.exemplos.length) return;
  carregarExemplo(id);
  await calcular();
  window.scrollTo({ top: 0 });
}

export function redimensionar() {}

function montarExemplos() {
  $("tr-exemplos").innerHTML = estado.exemplos.map(e =>
    '<button type="button" data-ex="' + e.id + '">' + esc(e.nome) + "</button>").join("");
  marcarExemplo();
}

function marcarExemplo() {
  document.querySelectorAll("#tr-exemplos button").forEach(b =>
    b.classList.toggle("on", estado.exemplo != null && b.dataset.ex === estado.exemplo.id));
  $("tr-exemplo-desc").textContent = estado.exemplo ? estado.exemplo.descricao : "Matriz montada à mão.";
}

function carregarExemplo(id) {
  const e = estado.exemplos.find(x => x.id === id);
  if (!e) return;
  estado.exemplo = e;
  definirMatriz(e.matriz.map(l => l.map(x => Math.round(x))));
  marcarExemplo();
}

function definirMatriz(A) {
  estado.A = A;
  estado.n = A.length;
  $("tr-n").value = estado.n;
  montarEditor();
  estado.grafo.definirMatriz(A);
}

function redimensionarMatriz(n) {
  n = Math.max(1, Math.min(N_MAX, n | 0));
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (estado.A[i] && estado.A[i][j]) || 0));
  estado.exemplo = null;
  marcarExemplo();
  definirMatriz(A);
  calcularDepois();
}

function montarEditor() {
  const n = estado.n;
  let s = "<table" + (n > 8 ? ' class="compacto"' : "") + "><thead><tr><th></th>";
  for (let j = 1; j <= n; j++) s += "<th>" + j + "</th>";
  s += "</tr></thead><tbody>";
  for (let i = 0; i < n; i++) {
    s += "<tr><th>" + (i + 1) + "</th>";
    for (let j = 0; j < n; j++) {
      const v = estado.A[i][j];
      s += '<td><button type="button" class="celula' + (v ? " um" : "") + (i === j ? " diag" : "") +
        '" data-i="' + i + '" data-j="' + j + '" aria-label="Site ' + (i + 1) + " aponta para o site " + (j + 1) +
        '" aria-pressed="' + (v ? "true" : "false") + '">' + v + "</button></td>";
    }
    s += "</tr>";
  }
  $("tr-editor").innerHTML = s + "</tbody></table>";
}

function textoDaMatriz() {
  return estado.n + "\n" + estado.A.map(l => l.join(" ")).join("\n");
}

async function calcular() {
  const pedido = ++estado.pedido;
  try {
    const analise = await analisarMatriz(estado.A);
    if (pedido !== estado.pedido) return;
    aplicarAnalise(analise);
  } catch (e) {
    if (pedido !== estado.pedido) return;
    mostrarErro(e.message);
  }
}

const calcularDepois = debounce(calcular, 180);

function aplicarAnalise(analise) {
  estado.analise = analise;
  estado.k = Math.max(0, analise.iteracoes.length - 1);
  $("tr-k").max = estado.k;
  $("tr-k").value = estado.k;
  $("tr-k").disabled = analise.iteracoes.length === 0;
  $("tr-animar").disabled = analise.iteracoes.length === 0;
  $("tr-final").disabled = analise.iteracoes.length === 0;
  mostrarResultado();
  mostrarIteracoes();
  $("tr-console").textContent = analise.console || "";
  mostrarK();
}

function mostrarErro(msg) {
  estado.analise = null;
  $("tr-resultado").innerHTML = "<h3>Resultado</h3>" +
    '<div class="mensagens"><p class="erro"><span class="selo erro">matriz inválida</span> ' + esc(msg) + "</p></div>";
  $("tr-iteracoes").innerHTML = "<h3>Iterações</h3><p class=\"mini\">Corrija a matriz para ver as iterações.</p>";
  $("tr-console").textContent = "";
  estado.grafo.definirEstado(null);
}

function confere(exemplo, analise) {
  if (!exemplo) return "";
  const mesma = exemplo.matriz.length === analise.n &&
    exemplo.matriz.every((l, i) => l.every((x, j) => Math.round(x) === estado.A[i][j]));
  if (!mesma) return "";
  if (!exemplo.ordemEsperada) {
    const ok = !!analise.semReferencias;
    return '<div class="comparacao"><b>Esperado:</b> aviso de que nenhum site é referido ' +
      selo(ok) + "</div>";
  }
  const ordemOk = analise.ordem === exemplo.ordemEsperada;
  const irrel = analise.irrelevantes.join(", ");
  const irrelOk = irrel === exemplo.irrelevantesEsperados;
  const iterOk = Math.abs(analise.numeroIteracoes - exemplo.iteracoesEsperadas) <= 1;
  return '<div class="comparacao"><b>Resultado esperado (' + esc(exemplo.nome) + ")</b><br>" +
    "ordem " + esc(exemplo.ordemEsperada) + " " + selo(ordemOk) + "<br>" +
    "irrelevantes: " + (exemplo.irrelevantesEsperados || "nenhum") + " " + selo(irrelOk) + "<br>" +
    exemplo.iteracoesEsperadas + " iterações (± 1) " + selo(iterOk) + "</div>";
}

const selo = ok => '<span class="selo ' + (ok ? "ok" : "erro") + '">' + (ok ? "OK" : "diferente") + "</span>";

function mostrarResultado() {
  const a = estado.analise;
  let msgs = '<p><span class="selo ok">válida</span> Matriz de adjacência ' + a.n + "×" + a.n + "</p>";
  a.avisos.forEach(t => { msgs += '<p class="aviso"><span class="selo aviso">aviso</span> ' + esc(t.replace(/^Aviso:\s*/, "")) + "</p>"; });
  if (a.semReferencias) {
    msgs += '<p class="erro"><span class="selo erro">parou</span> ' + esc(a.semReferencias) + "</p>";
  } else if (a.convergiu) {
    msgs += '<p><span class="selo ok">convergiu</span> em ' + a.numeroIteracoes + " iterações (tol = 1e-6)</p>";
  } else {
    msgs += '<p class="aviso"><span class="selo aviso">não convergiu</span> em ' + a.numeroIteracoes +
      " iterações (limite MAX_ITER = " + a.parametros.maxIter + ")</p>";
  }

  let ranking = "";
  if (!a.semReferencias) {
    const maior = a.ranking.length ? a.ranking[0].peso : 1;
    ranking = "<h3 style=\"margin-top:12px\">Ordem decrescente de autoridade</h3>";
    ranking += a.ranking.length ? '<ol class="ranking">' + a.ranking.map(g =>
      '<li class="' + (g.empate ? "empate" : "") + '"><span class="pos">' + g.posicao + "º</span>" +
      '<span><span class="sites">' + (g.sites.length > 1 ? "sites " : "site ") + listarSites(g.sites) + "</span>" +
      '<div class="barra" style="width:' + (100 * g.peso / maior).toFixed(1) + '%"></div></span>' +
      "<span>" + fmt5(g.peso) + "</span></li>").join("") + "</ol>"
      : '<p class="mini">Nenhum site relevante.</p>';
    ranking += '<p class="mini">Ordem: <b>' + esc(a.ordem || "—") + "</b> · Irrelevantes para a busca: " +
      (a.irrelevantes.length ? (a.irrelevantes.length > 1 ? "sites " : "site ") + listarSites(a.irrelevantes) : "nenhum") +
      " (peso &lt; " + String(a.parametros.limiar).replace(".", ",") + ")</p>";
  }

  let vetores = '<div class="vetores">' +
    "<span>h<sub>0</sub> (somas das linhas, centros): <code>" + vecInt(a.somasLinhas) + "</code></span>" +
    "<span>a<sub>0</sub> sem normalizar (somas das colunas, autoridades): <code>" + vecInt(a.somasColunas) + "</code></span>";
  if (a.pesosCentro) {
    vetores += "<span>Pesos de centro (método das potências em AAᵀ, " + a.iteracoesCentro + " iterações): <code>" +
      vec5(a.pesosCentro) + "</code></span>";
  }
  vetores += "</div>";

  const extra = '<details class="extra"><summary>Ver M = AᵀA (calculada uma vez, fora do laço)</summary>' +
    '<div class="conta">' + matHtml(a.matrizM) + "</div></details>";

  $("tr-resultado").innerHTML = "<h3>Resultado</h3><div class=\"mensagens\">" + msgs + "</div>" + ranking +
    confere(estado.exemplo, a) + vetores + extra;
}

function mostrarIteracoes() {
  const a = estado.analise;
  if (!a.iteracoes.length) {
    $("tr-iteracoes").innerHTML = "<h3>Iterações</h3><p class=\"mini\">Sem iterações: não há vetor autoridade para normalizar.</p>";
    return;
  }
  const n = a.n;
  let s = "<h3>Iterações a<sub>k</sub> = (AᵀA)·a<sub>k−1</sub> / ‖(AᵀA)·a<sub>k−1</sub>‖</h3>" +
    '<p class="mini" style="margin:0 0 8px">Clique numa linha para ver aquela iteração no grafo. ' +
    "A última coluna é max |a<sub>k</sub> − a<sub>k−1</sub>|: o laço para quando fica menor que 1e-6.</p>" +
    '<div class="tabela"><table><thead><tr><th>k</th>';
  for (let i = 1; i <= n; i++) s += "<th>site " + i + "</th>";
  s += "<th>max |Δ|</th></tr></thead><tbody>";
  a.iteracoes.forEach((v, k) => {
    const final = k === a.iteracoes.length - 1;
    s += '<tr data-k="' + k + '" class="' + (final ? "final" : "") + '"><td>a' + k + "</td>";
    v.forEach(x => { s += '<td class="' + (Math.abs(x) < 5e-6 ? "zero" : "") + '">' + fmt5(x) + "</td>"; });
    const d = k > 0 ? a.diferencas[k - 1] : null;
    s += '<td class="' + (d != null && d < a.parametros.tol ? "parou" : "") + '">' +
      (d == null ? "—" : d.toExponential(2).replace(".", ",")) + "</td></tr>";
  });
  $("tr-iteracoes").innerHTML = s + "</tbody></table></div>";
}

function topoDe(a) {
  return a.ranking.length ? a.ranking[0].sites : [];
}

function mostrarK(animar = false) {
  const a = estado.analise;
  if (!a || !a.iteracoes.length) {
    $("tr-k-label").textContent = "Sem iterações";
    estado.grafo.definirEstado(null);
    return;
  }
  const k = estado.k;
  const final = k === a.iteracoes.length - 1;
  $("tr-k-label").textContent = "Iteração k = " + k + (final ? " (final)" : "") + " · a" + k;
  document.querySelectorAll("#tr-iteracoes tbody tr").forEach(tr => tr.classList.toggle("atual", +tr.dataset.k === k));
  const pesos = a.iteracoes[k];
  const irrel = final ? a.irrelevantes : [];
  const topo = final ? topoDe(a) : [];
  if (animar) {
    estado.grafo.irrelevantes = new Set(irrel);
    estado.grafo.topo = new Set(topo);
    return estado.grafo.transicao(estado.grafo.pesos, pesos);
  }
  estado.grafo.definirEstado(pesos, irrel, topo);
}

async function animarIteracoes() {
  const a = estado.analise;
  if (!a || !a.iteracoes.length || estado.animando) return;
  estado.animando = true;
  $("tr-animar").disabled = true;
  try {
    estado.k = 0;
    $("tr-k").value = 0;
    mostrarK();
    for (let k = 1; k < a.iteracoes.length; k++) {
      if (estado.analise !== a) break;
      estado.k = k;
      $("tr-k").value = k;
      await mostrarK(true);
      await new Promise(r => setTimeout(r, 120));
    }
    mostrarK();
  } finally {
    estado.animando = false;
    $("tr-animar").disabled = false;
  }
}

function aleatoria() {
  const n = estado.n;
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i !== j && Math.random() < 0.3 ? 1 : 0)));
  estado.exemplo = null;
  marcarExemplo();
  definirMatriz(A);
  calcular();
}

async function lerTexto() {
  const msg = $("tr-texto-msg");
  try {
    const analise = await analisarTexto($("tr-texto").value);
    estado.exemplo = null;
    definirMatriz(analise.matriz.map(l => l.map(x => Math.round(x))));
    const igual = estado.exemplos.find(e => e.matriz.length === analise.n &&
      e.matriz.every((l, i) => l.every((x, j) => Math.round(x) === estado.A[i][j])));
    if (igual) estado.exemplo = igual;
    marcarExemplo();
    msg.className = "mini";
    msg.textContent = "Matriz " + analise.n + "×" + analise.n + " lida com readAdjacency." +
      (igual ? " É o " + igual.nome + "." : "");
    estado.pedido++;
    aplicarAnalise(analise);
  } catch (e) {
    msg.className = "mini erro";
    msg.textContent = e.message;
  }
}

function ligarEventos() {
  $("tr-exemplos").addEventListener("click", e => {
    const b = e.target.closest("button[data-ex]");
    if (!b) return;
    carregarExemplo(b.dataset.ex);
    calcular();
  });
  $("tr-editor").addEventListener("click", e => {
    const b = e.target.closest("button.celula");
    if (!b) return;
    const i = +b.dataset.i, j = +b.dataset.j;
    estado.A[i][j] = estado.A[i][j] ? 0 : 1;
    b.textContent = estado.A[i][j];
    b.classList.toggle("um", estado.A[i][j] === 1);
    b.setAttribute("aria-pressed", estado.A[i][j] ? "true" : "false");
    estado.exemplo = null;
    marcarExemplo();
    estado.grafo.definirMatriz(estado.A);
    calcularDepois();
  });
  $("tr-n").addEventListener("change", e => redimensionarMatriz(+e.target.value));
  $("tr-menos").addEventListener("click", () => redimensionarMatriz(estado.n - 1));
  $("tr-mais").addEventListener("click", () => redimensionarMatriz(estado.n + 1));
  $("tr-limpar").addEventListener("click", () => {
    estado.exemplo = null;
    marcarExemplo();
    definirMatriz(Array.from({ length: estado.n }, () => Array(estado.n).fill(0)));
    calcular();
  });
  $("tr-aleatoria").addEventListener("click", aleatoria);
  $("tr-copiar").addEventListener("click", async () => {
    const texto = textoDaMatriz();
    $("tr-texto").value = texto;
    try {
      await navigator.clipboard.writeText(texto);
      $("tr-texto-msg").className = "mini";
      $("tr-texto-msg").textContent = "Copiado no formato do Main (cole num arquivo .txt ou no terminal).";
    } catch {
      $("tr-texto-msg").className = "mini";
      $("tr-texto-msg").textContent = "Texto colocado no campo abaixo (a área de transferência não está disponível).";
    }
  });
  $("tr-ler").addEventListener("click", lerTexto);
  $("tr-k").addEventListener("input", e => {
    if (estado.animando) return;
    estado.k = +e.target.value;
    mostrarK();
  });
  $("tr-final").addEventListener("click", () => {
    if (!estado.analise || estado.animando) return;
    estado.k = estado.analise.iteracoes.length - 1;
    $("tr-k").value = estado.k;
    mostrarK();
  });
  $("tr-animar").addEventListener("click", animarIteracoes);
  $("tr-iteracoes").addEventListener("click", e => {
    const tr = e.target.closest("tr[data-k]");
    if (!tr || estado.animando) return;
    estado.k = +tr.dataset.k;
    $("tr-k").value = estado.k;
    mostrarK();
  });
}
