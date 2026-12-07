# Ordenamento de sites por centros e autoridades

Trabalho da disciplina **T168: Álgebra e Geometria Computacional** (UNIFOR).

Implementação em **Java** do procedimento de ordenamento da Seção 9.3 ("Serviços de busca na Internet") do livro *Álgebra Linear com Aplicações* (Anton & Rorres, 10ª ed.). O programa recebe a matriz de adjacência de um conjunto de sites e os ordena pelo peso de autoridade, usando o método das potências aplicado a AᵀA.

## Como rodar

Compile a partir da raiz do repositório:

```bash
javac -encoding UTF-8 -d out src/*.java
```

Depois escolha uma das formas:

| Comando | O que faz |
|---|---|
| `java -cp out Main exemplos/exemplo3.txt` | Lê a matriz de um arquivo e mostra o procedimento completo. |
| `java -cp out Main` | Pede a matriz no teclado: é só colar a matriz do professor e apertar Enter. |
| `java -cp out Main --testes` | Roda os testes de todas as partes. |

No IntelliJ, rode a classe `Main`. Sem argumentos, ela lê a matriz pelo console.

### Formato da entrada

A primeira linha é o número `n` de sites, e depois vêm `n` linhas com `n` valores 0 ou 1:

```
4
0 0 1 1
1 0 0 0
1 0 0 1
1 1 1 0
```

A linha do `n` é opcional: se a primeira linha já tiver vários números, o programa deduz `n` pelo tamanho dela. Os valores podem ser separados por espaço, vírgula ou ponto e vírgula, e linhas em branco são ignoradas.

### O que o programa mostra

1. Validação da matriz e a matriz lida.
2. Vetor centro inicial (somas das linhas) e vetor autoridade inicial (somas das colunas).
3. As iterações a0, a1, …, ak com 5 casas decimais e se o método convergiu.
4. O ranking em ordem decrescente de autoridade, com empates e sites irrelevantes.

### Casos especiais tratados

| Situação | Comportamento |
|---|---|
| Matriz não quadrada ou linha com valores a mais/menos | Recusa e indica a linha. |
| Valor diferente de 0 e 1 | Recusa e indica a posição (linha, coluna). |
| Diagonal com 1 | Só avisa e continua (caso do Exercício 1). |
| Matriz toda nula | Avisa que nenhum site é referido e para. |
| Não estabiliza em `MAX_ITER` | Mostra a última iteração e avisa que não convergiu. |

## Exemplos prontos (`exemplos/`)

| Arquivo | Resultado esperado |
|---|---|
| `exemplo3.txt` | 5 > 8 > 2 > 10 > 3 = 4, irrelevantes 1, 6, 7 e 9, 14 iterações |
| `exemplo1.txt` | 1 > 3 > 4 > 2, 11 iterações |
| `exercicio1.txt` | 3 > 1, irrelevante 2, aviso de diagonal, 6 iterações |
| `exercicio2.txt` | 1 > 4 > 2 > 3, 8 iterações |
| `matriz-nula.txt` | Aviso: nenhum site é referido |

## Parâmetros (`SearchRanking`)

| Constante | Valor | Uso |
|---|---|---|
| `TOL` | `1e-6` | Critério de parada |
| `MAX_ITER` | `100` | Limite de iterações |
| `LIMIAR` | `1e-3` | Peso abaixo disso = site irrelevante |
| `TOL_EMPATE` | `1e-6` | Diferença abaixo disso = empate |

## Divisão das partes

| # | Parte | Onde está |
|---|---|---|
| 1 | Operações de vetor: `norm`, `normalize`, `maxDifference` | `LinearAlgebra` |
| 2 | Matriz × vetor: `dot(Matrix, Vector)`, `colSums`, `rowSums` | `LinearAlgebra`, `TesteMatrizVetor` |
| 3 | Método das potências: `powerMethod`, `authorityIterations`, constantes | `LinearAlgebra`, `SearchRanking` |
| 4 | Ranking e saída: `printIterations`, `printRanking` | `SearchRanking` |
| 5 | Entrada, validação e testes: `readAdjacency`, `validate`, `Main` | `SearchRanking`, `Main` |

## Base do projeto

As classes `Matrix`, `Vector`, `LinearAlgebra` (transposta, soma, produtos, eliminação gaussiana e `solve`) e `Transformations` vêm das etapas anteriores da disciplina. Os índices de matrizes e vetores começam em 1.
