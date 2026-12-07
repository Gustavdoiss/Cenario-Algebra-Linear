import { buscarCodigo } from "./api.js";
import { $, esc, blocoJava } from "./util.js";
import { prepararImagens } from "./imagens.js";

const CARTOES = [
  {
    titulo: "1. Entrada e validação da matriz (Parte 5)",
    texto: "A matriz de adjacência A tem <b>a<sub>ij</sub> = 1</b> quando o site <i>i</i> faz referência ao site <i>j</i>. " +
      "<b>Linha = quem aponta, coluna = quem é apontado.</b> O programa lê a matriz de um arquivo ou do teclado e confere se ela é válida.",
    passos: [
      "<code>readAdjacency</code> lê n e as n linhas. Se a primeira linha já tiver vários números, deduz o n por ela.",
      "<code>validate</code> recusa matriz não quadrada ou com valor diferente de 0 e 1 (e diz a posição).",
      "Diagonal com 1 (site citando a si mesmo) só gera um aviso: é o caso do Exercício 1, com a<sub>33</sub> = 1."
    ],
    imagem: { src: "img/matriz-adjacencia.png", titulo: "Grafo de links e a matriz de adjacência correspondente" },
    metodos: ["readAdjacency", "validate"]
  },
  {
    titulo: "2. Centros e autoridades: os vetores iniciais (Parte 2)",
    texto: "Um <b>centro</b> (hub) é um site que aponta para muitos outros; uma <b>autoridade</b> é um site apontado por muitos. " +
      "Somar a linha <i>i</i> conta quantos links o site <i>i</i> faz (h<sub>0</sub>); somar a coluna <i>j</i> conta quantos links o site <i>j</i> recebe (a<sub>0</sub>).",
    passos: [
      "<code>colSums</code> dá o vetor autoridade inicial. No Exemplo 3: (0, 2, 1, 1, 5, 3, 1, 3, 0, 2).",
      "<code>rowSums</code> dá o vetor centro inicial h<sub>0</sub>.",
      "Contar links não basta: um link vindo de um bom centro deve valer mais. Por isso os vetores são refinados."
    ],
    imagem: { src: "img/centros-autoridades.png", titulo: "Centro (hub) × autoridade" },
    metodos: ["colSums", "rowSums"]
  },
  {
    titulo: "3. Norma, normalização e critério de parada (Parte 1)",
    texto: "A norma euclidiana ‖v‖ = √(v<sub>1</sub>² + … + v<sub>n</sub>²) mede o tamanho do vetor. Dividir por ela " +
      "deixa o vetor com tamanho 1 e impede que os números cresçam sem controle a cada iteração.",
    passos: [
      "<code>normalize</code> devolve um vetor novo (não altera o original) e recusa o vetor nulo.",
      "<code>maxDifference</code> mede a maior diferença entre duas iterações seguidas: é ela que decide quando parar.",
      "Comparações de <code>double</code> usam tolerância, nunca <code>==</code>, por causa dos erros de arredondamento."
    ],
    imagem: { src: "img/normalizacao.png", titulo: "Normalização: o vetor mantém a direção e passa a ter tamanho 1" },
    metodos: ["norm", "normalize", "maxDifference"]
  },
  {
    titulo: "4. Produto matriz × vetor (Parte 2)",
    texto: "Cada entrada de M·v é a linha <i>i</i> de M vezes o vetor v (multiplica e soma). É a operação repetida " +
      "a cada passo do método das potências.",
    passos: [
      "É uma sobrecarga do <code>dot</code> que já existia para matriz × matriz.",
      "Lança exceção se o número de colunas da matriz for diferente da dimensão do vetor."
    ],
    metodos: ["dot@Vector"]
  },
  {
    titulo: "5. O núcleo: método das potências em AᵀA (Parte 3)",
    texto: "Substituindo h<sub>k</sub> = A·a<sub>k−1</sub> em a<sub>k</sub> = Aᵀ·h<sub>k</sub> chega-se à fórmula (7): " +
      "<b>a<sub>k</sub> = (AᵀA)·a<sub>k−1</sub> / ‖(AᵀA)·a<sub>k−1</sub>‖</b>. É o método das potências, que converge para o " +
      "autovetor dominante de AᵀA (Teorema 9.2.1). As entradas desse autovetor são os pesos de autoridade.",
    passos: [
      "<code>authorityIterations</code> calcula M = AᵀA uma única vez, fora do laço.",
      "Se ‖a<sub>0</sub>‖ = 0 nenhum site é referido: lança exceção em vez de dividir por zero.",
      "<code>powerMethod</code> repete v ← normalize(M·v) até max |Δ| &lt; 1e-6 ou 100 iterações, e devolve <b>todas</b> as iterações."
    ],
    imagem: { src: "img/metodo-potencias.png", titulo: "Fórmula (7) e o método das potências" },
    metodos: ["authorityIterations", "powerMethod"]
  },
  {
    titulo: "6. Ranking: empates e sites irrelevantes (Parte 4)",
    texto: "Com os pesos finais, os sites são ordenados do maior para o menor. Peso abaixo de 0,001 é irrelevante para a " +
      "busca; pesos que diferem menos de 1e-6 contam como empate.",
    passos: [
      "<code>printIterations</code> mostra a<sub>0</sub>, a<sub>1</sub>, … com 5 casas decimais e se convergiu.",
      "<code>printRanking</code> compara cada site com o primeiro do grupo, para diferenças pequenas não se encadearem.",
      "No Exemplo 3: 5 > 8 > 2 > 10 > 3 = 4, e os sites 1, 6, 7 e 9 são irrelevantes."
    ],
    imagem: { src: "img/ranking-exemplo3.png", titulo: "Ranking do Exemplo 3 no livro" },
    metodos: ["printIterations", "printRanking"]
  },
  {
    titulo: "7. Juntando tudo: a classe Main (Parte 5)",
    texto: "O <code>main</code> lê a matriz (do arquivo em <code>args[0]</code> ou do teclado) e chama <code>executar</code>, " +
      "que encadeia todas as partes. É o que roda na apresentação com a matriz do professor.",
    passos: [
      "<code>java -cp out Main exemplos/exemplo3.txt</code> lê de um arquivo.",
      "<code>java -cp out Main</code> pede a matriz no terminal: é só colar.",
      "<code>java -cp out Main --testes</code> roda os testes de todas as partes."
    ],
    imagem: { src: "img/terminal.png", titulo: "O programa rodando no terminal" },
    metodos: ["executar", "main"]
  }
];

export async function iniciar() {
  const alvo = $("ps-cartoes");
  alvo.innerHTML = CARTOES.map(cartao).join("");
  prepararImagens(alvo);
  try {
    const todos = await buscarCodigo(CARTOES.flatMap(c => c.metodos));
    const porNome = Object.fromEntries(todos.map(t => [t.metodo, t]));
    CARTOES.forEach((c, i) => {
      $("ps-codigo-" + i).innerHTML = c.metodos.map(m => blocoJava(porNome[m])).join("");
    });
  } catch (e) {
    CARTOES.forEach((_, i) => { $("ps-codigo-" + i).innerHTML = '<p class="mini erro">' + esc(e.message) + "</p>"; });
    throw e;
  }
}

export function mostrar() {}

function cartao(c, i) {
  return '<article class="codigo-card"><h3>' + c.titulo + "</h3><p>" + c.texto + "</p>" +
    (c.passos.length ? "<ol>" + c.passos.map(s => "<li>" + s + "</li>").join("") + "</ol>" : "") +
    (c.imagem ? '<figure class="imagem" data-src="' + c.imagem.src + '" data-titulo="' + esc(c.imagem.titulo) + '"></figure>' : "") +
    '<div id="ps-codigo-' + i + '"><p class="mini">Carregando o código Java…</p></div></article>';
}
