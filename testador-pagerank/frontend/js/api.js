const BASE = location.port === "8080" ? "" : "http://localhost:8080";

async function pedir(caminho, opcoes) {
  const resp = await fetch(BASE + caminho, opcoes);
  const dados = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    throw new Error(dados.erro || "Erro " + resp.status + " na API");
  }
  return dados;
}

const postJson = (caminho, corpo) =>
  pedir(caminho, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo)
  });

export const listarExemplos = () => pedir("/api/exemplos");

export const analisarMatriz = matriz => postJson("/api/pagerank", { matriz });

export const analisarTexto = texto => postJson("/api/pagerank/texto", { texto });

const cacheCodigo = new Map();
export async function buscarCodigo(metodos) {
  const faltando = metodos.filter(m => !cacheCodigo.has(m));
  if (faltando.length) {
    const trechos = await pedir("/api/codigo?metodos=" + encodeURIComponent(faltando.join(",")));
    trechos.forEach(t => cacheCodigo.set(t.metodo, t));
  }
  return metodos.map(m => cacheCodigo.get(m));
}
