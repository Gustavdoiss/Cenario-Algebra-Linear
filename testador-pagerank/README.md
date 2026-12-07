# Testador do ordenamento por centros e autoridades

Página web para testar o procedimento de ordenamento da Seção 9.3 (o "PageRank" do livro, conhecido como HITS). Front-end em **HTML + CSS + JS**, com o grafo dos sites desenhado em SVG, e back-end em **Spring Boot** que roda as classes do trabalho (`Matrix`, `Vector`, `LinearAlgebra`, `SearchRanking` e `Main`).

```
testador-pagerank/
├── sincronizar-algebra.sh       ← copia as classes de src/ para o back-end
├── backend/                     ← API REST (Spring Boot, Java 17+)
│   ├── pom.xml
│   └── src/main/java/br/unifor/algebralinear/
│       ├── algebra/             ← cópia de src/ (com a linha "package" no topo)
│       ├── servico/             ← análise da matriz, exemplos do livro e leitura do código-fonte
│       ├── api/                 ← controllers REST + DTOs
│       └── config/              ← CORS
└── frontend/
    ├── index.html
    ├── css/style.css
    ├── img/                     ← imagens da apresentação (veja img/LEIAME.md)
    └── js/
        ├── app.js               ← troca de abas (#testador / #passos / #apresentacao)
        ├── api.js               ← fetch para a API
        ├── testador.js          ← aba Testador
        ├── grafo.js             ← grafo dos sites em SVG
        ├── passos.js            ← aba Como funciona (código Java de cada parte)
        ├── apresentacao.js      ← aba Apresentação (fala de cada integrante)
        ├── apresentacao-dados.js ← textos das falas, perguntas e colas
        └── imagens.js, util.js
```

## Como rodar

Precisa de **Java 17+** e **Maven**.

```bash
cd testador-pagerank/backend
mvn spring-boot:run
```

Abra **http://localhost:8080**. O próprio Spring serve o front-end, e a página não depende de internet.

Testes: `mvn test`.

## O que a página faz

**Testador**
- Exemplos do livro com um clique (Exemplo 3, Exemplo 1, Exercícios 1 e 2 e matriz nula), conferidos com o resultado esperado.
- Editor da matriz: clique numa célula para trocar 0 ↔ 1, mude o número de sites, limpe ou gere uma matriz aleatória.
- Campo para colar a matriz do professor (com ou sem o n na primeira linha), lido pelo `readAdjacency` do trabalho.
- Grafo dos sites: o tamanho de cada círculo é o peso de autoridade, e o slider ou o botão "Animar" percorre as iterações a₀, a₁, …
- Ranking com empates e irrelevantes, h₀ e a₀, pesos de centro (AAᵀ), a matriz M = AᵀA e a tabela de todas as iterações com max |Δ|.
- A saída exata do `Main` no terminal para a matriz atual.

**Como funciona**
- Uma etapa por parte do trabalho, com explicação e o código Java lido direto do back-end.
- Espaços reservados para as imagens da apresentação (veja `frontend/img/LEIAME.md`).

**Apresentação**
- Um cartão por parte, na ordem 1 → 5, seguindo a seção 8 do `AGENTS.md`: foco, ponto alto, a fala (250 a 300 palavras) com as ações na tela entre colchetes, a contagem de palavras e o tempo estimado.
- Cronômetro de 2 minutos (fica vermelho depois disso) e um botão que abre a demonstração da parte no testador.
- As 3 perguntas prováveis do professor com respostas curtas e a versão em tópicos para usar como cola.
- Para trocar um nome ou ajustar uma fala, edite `frontend/js/apresentacao-dados.js`. A parte 5 está com `[nome]` para ser preenchido.
- Ao imprimir a página (Ctrl+P), as falas saem sem os botões e com as perguntas e a cola abertas.

## API REST

| Método | Caminho | Corpo | Resposta |
|---|---|---|---|
| GET  | `/api/exemplos` | — | matrizes do livro com o resultado esperado |
| POST | `/api/pagerank` | `{ "matriz": [[0,1],[1,0]] }` | análise completa (validação, iterações, ranking, saída do `Main`) |
| POST | `/api/pagerank/texto` | `{ "texto": "2\n0 1\n1 0" }` | o mesmo, lendo o texto com `readAdjacency` |
| GET  | `/api/codigo?metodos=powerMethod,dot@Vector` | — | o código Java de cada método (`nome@Tipo` escolhe a sobrecarga pelo tipo de retorno) |

Matriz inválida (não quadrada, valor diferente de 0 e 1) responde **400** com `{ "erro": "mensagem" }`. Matriz nula responde 200 com o campo `semReferencias` preenchido.

## Quando o código de `src/` mudar

O back-end usa uma cópia das classes de `src/`, com `package br.unifor.algebralinear.algebra;` no topo. Para atualizar a cópia:

```bash
./testador-pagerank/sincronizar-algebra.sh
```
