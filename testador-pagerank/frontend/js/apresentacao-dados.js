export const PARTES = [
  {
    "numero": 1,
    "nome": "Enzo",
    "titulo": "Operações de vetor",
    "foco": "Abre a apresentação: o problema, a matriz de adjacência e por que normalizamos vetores.",
    "ponto": "norm e normalize; por que maxDifference decide quando parar.",
    "metodos": [
      "norm",
      "normalize",
      "maxDifference"
    ],
    "demo": "exemplo3",
    "perguntas": [
      [
        "Por que normalizar a cada iteração?",
        "Sem normalizar, os números crescem a cada multiplicação e podem estourar o double. A normalização só muda o tamanho do vetor, não a direção, e é a direção que dá os pesos."
      ],
      [
        "Por que não comparar double com ==?",
        "Números com vírgula acumulam pequenos erros de arredondamento, então dois valores que deveriam ser iguais podem diferir na 15ª casa. Por isso comparamos a diferença com uma tolerância bem pequena."
      ],
      [
        "E se tentar normalizar o vetor nulo?",
        "A norma é zero e não dá para dividir por ela. O normalize lança uma IllegalArgumentException com uma mensagem em português em vez de devolver um resultado sem sentido."
      ]
    ],
    "topicos": [
      "Apresentar o grupo e o problema: ordenar os sites de uma busca",
      "Matriz de adjacência: linha aponta, coluna é apontada",
      "norm = raiz da soma dos quadrados",
      "normalize = v / ‖v‖, vetor novo, erro se for nulo",
      "maxDifference decide quando parar; tolerância, nunca ==",
      "‖(4, 3, 5, 6)‖ = 9,27362 = √86 → passar para o Henry"
    ],
    "fala": [
      {
        "secao": "Abertura",
        "tempo": "",
        "texto": "Boa tarde. Nós somos o grupo [nomes do grupo], e o nosso trabalho implementa em Java o procedimento de ordenamento da Seção 9.3, que ordena os sites de uma busca do mais importante para o menos importante. Eu sou o Enzo e fiquei com a parte 1, as operações de vetor."
      },
      {
        "secao": "Ideia",
        "tempo": "≈ 40 s",
        "texto": "[mostrar slide com a matriz de adjacência] Tudo começa numa matriz de zeros e uns: a linha i, coluna j vale 1 quando o site i tem um link para o site j. A partir dela, o programa calcula vetores de pesos e vai refinando esses vetores várias vezes. Para isso funcionar, eu precisei de três ferramentas. A primeira é a norma euclidiana, que é o tamanho do vetor: a raiz da soma dos quadrados das entradas. A segunda é normalizar, que é dividir o vetor pela norma dele, deixando o tamanho igual a 1. Sem isso, os números cresceriam sem controle a cada iteração."
      },
      {
        "secao": "Como implementei",
        "tempo": "≈ 40 s",
        "texto": "Eu fiz três métodos. O norm soma os quadrados e tira a raiz. O normalize devolve um vetor novo, sem alterar o original, e lança um erro se a norma for praticamente zero, porque não dá para dividir por zero. A terceira ferramenta é o maxDifference, que mede a maior diferença entre dois vetores, entrada por entrada. É ele que decide quando o programa para: quando duas iterações seguidas quase não mudam, o resultado estabilizou. Uma decisão importante foi nunca comparar números com vírgula usando igual, e sim com uma tolerância bem pequena, por causa dos erros de arredondamento."
      },
      {
        "secao": "Prova de que funciona",
        "tempo": "≈ 20 s",
        "texto": "[rodar os testes da parte 1] A norma de (4, 3, 5, 6) deu 9,27362, que é a raiz de 86. E normalizar o vetor de somas do Exemplo 3 deu um vetor de tamanho 1, igual ao do livro."
      },
      {
        "secao": "Passagem",
        "tempo": "",
        "texto": "Agora o Henry vai mostrar de onde vem o vetor inicial: as somas das linhas e das colunas da matriz."
      }
    ]
  },
  {
    "numero": 2,
    "nome": "Henry",
    "titulo": "Matriz × vetor e vetores iniciais",
    "foco": "Centros e autoridades: o que significam e por que somar colunas dá a₀ (e somar linhas dá h₀).",
    "ponto": "colSums do Exemplo 3: (0, 2, 1, 1, 5, 3, 1, 3, 0, 2).",
    "metodos": [
      "colSums",
      "rowSums",
      "dot@Vector"
    ],
    "demo": "exemplo3",
    "perguntas": [
      [
        "Por que somar as colunas dá o vetor autoridade?",
        "A coluna j guarda todos os links que chegam no site j. Somar a coluna conta quantas vezes ele é referido, que é a ideia de autoridade."
      ],
      [
        "O que o produto matriz × vetor representa aqui?",
        "Cada entrada do resultado soma os pesos dos sites ligados a ele. É uma ponderação: um link passa a valer o peso de quem o fez, e não só 1."
      ],
      [
        "E se as dimensões não baterem?",
        "O dot confere se o número de colunas da matriz é igual ao tamanho do vetor. Se não for, lança uma IllegalArgumentException em vez de calcular algo errado."
      ]
    ],
    "topicos": [
      "Centro (hub) = aponta para muitos; autoridade = recebe muitos",
      "rowSums = h₀ (links feitos); colSums = a₀ (links recebidos)",
      "Contar links não basta: link de bom centro vale mais",
      "dot(Matrix, Vector): linha × vetor, multiplica e soma = ponderação",
      "Confere colunas = tamanho do vetor, senão erro",
      "Exemplo 3: a₀ = (0, 2, 1, 1, 5, 3, 1, 3, 0, 2) → passar para o Gustavo"
    ],
    "fala": [
      {
        "secao": "Abertura",
        "tempo": "",
        "texto": "Eu sou o Henry e fiquei com a parte 2: o produto de matriz por vetor e os vetores iniciais, que são o ponto de partida do procedimento."
      },
      {
        "secao": "Ideia",
        "tempo": "≈ 40 s",
        "texto": "[mostrar slide com centros e autoridades] O livro separa os sites em dois papéis. Um centro, em inglês hub, é um site que aponta para muitos outros, como uma página de links. Uma autoridade é um site que recebe muitos links, como uma referência no assunto. Na matriz de adjacência, somar a linha de um site conta quantos links ele faz: é o vetor centro inicial, h zero. Somar a coluna conta quantos links ele recebe: é o vetor autoridade inicial, a zero. Mas contar links não basta, porque um link vindo de um bom centro deveria valer mais. É aí que entra o produto de matriz por vetor."
      },
      {
        "secao": "Como implementei",
        "tempo": "≈ 40 s",
        "texto": "Eu fiz o colSums e o rowSums, que percorrem a matriz somando colunas e linhas. E fiz uma nova versão do dot, que multiplica uma matriz por um vetor: cada entrada do resultado é uma linha da matriz vezes o vetor, multiplicando e somando. Isso funciona como uma ponderação: cada link passa a valer o peso de quem o fez. O dot confere antes se o número de colunas da matriz é igual ao tamanho do vetor e, se não for, lança um erro com uma mensagem em português, em vez de calcular algo errado."
      },
      {
        "secao": "Prova de que funciona",
        "tempo": "≈ 20 s",
        "texto": "[mostrar as somas do Exemplo 3 no testador] No Exemplo 3, as somas das colunas dão 0, 2, 1, 1, 5, 3, 1, 3, 0, 2, exatamente como no livro. O site 5 já aparece na frente, com 5 links recebidos."
      },
      {
        "secao": "Passagem",
        "tempo": "",
        "texto": "Com o vetor inicial pronto, o Gustavo vai mostrar como ele é refinado até chegar nos pesos finais."
      }
    ]
  },
  {
    "numero": 3,
    "nome": "Gustavo",
    "titulo": "Método das potências (núcleo)",
    "foco": "O núcleo: por que as fórmulas viram o método das potências em AᵀA, o critério de parada e o limite de iterações.",
    "ponto": "As iterações estabilizando de a₀ até a₁₄.",
    "metodos": [
      "authorityIterations",
      "powerMethod"
    ],
    "demo": "exemplo3",
    "perguntas": [
      [
        "Por que AᵀA e não só A?",
        "A autoridade depende dos centros e os centros dependem das autoridades. Juntando as duas fórmulas aparece AᵀA, que é simétrica, e isso garante a convergência pelo Teorema 9.2.1."
      ],
      [
        "Por que calcular M = AᵀA fora do laço?",
        "A matriz não muda entre as iterações. Recalcular a cada passo daria o mesmo resultado, só que muito mais lento, porque multiplicar matrizes é a conta mais cara do procedimento."
      ],
      [
        "Por que o livro para em a₁₀ e o programa em a₁₄?",
        "Com 5 casas decimais, a₉ e a₁₀ já parecem iguais. O programa usa a tolerância de 0,000001, mais exigente, e por isso faz mais algumas iterações."
      ]
    ],
    "topicos": [
      "Parte 3 = o núcleo: vetor inicial → pesos finais",
      "Centro ↔ autoridade, uma depende da outra → fórmula 7 com AᵀA",
      "Método das potências → autovetor dominante (Teorema 9.2.1)",
      "powerMethod: multiplica e normaliza, para com max |Δ| < 1e-6 ou 100 iterações, devolve todas",
      "authorityIterations: M fora do laço, a₀ = somas das colunas, vetor nulo = aviso",
      "Exemplo 3: a₁ = 0,40056 no site 2, para em a₁₄ → passar para o Arthur"
    ],
    "fala": [
      {
        "secao": "Abertura",
        "tempo": "",
        "texto": "Eu sou o Gustavo e fiquei com a parte 3, o núcleo do trabalho. É aqui que os vetores iniciais viram os pesos finais de autoridade."
      },
      {
        "secao": "Ideia",
        "tempo": "≈ 40 s",
        "texto": "O livro usa duas ideias que dependem uma da outra. Um site é um bom centro quando aponta para boas autoridades. E é uma boa autoridade quando recebe links de bons centros. [mostrar slide com a fórmula 7] Quando eu substituo uma fórmula na outra, sobra uma só, a fórmula 7: o próximo vetor é A transposta vezes A, vezes o vetor anterior, dividido pela norma. Isso é o método das potências: multiplicar o vetor pela mesma matriz várias vezes. Como essa matriz é simétrica, o Teorema 9.2.1 garante que a sequência converge para o autovetor dominante, que é a direção que a matriz só estica, sem girar. As entradas desse vetor são os pesos de autoridade."
      },
      {
        "secao": "Como implementei",
        "tempo": "≈ 40 s",
        "texto": "No código, eu fiz dois métodos. O powerMethod normaliza o vetor inicial e repete \"multiplica e normaliza\" até a maior diferença entre duas iterações seguidas ficar menor que um milionésimo. Ou até cem iterações, que é o limite de segurança para o laço nunca rodar para sempre. Ele devolve todas as iterações, não só a última, porque o professor quer ver o procedimento inteiro. O authorityIterations prepara tudo: calcula A transposta vezes A uma vez só, fora do laço, usa as somas das colunas como vetor inicial e, se esse vetor for nulo, avisa que nenhum site é referido em vez de dividir por zero."
      },
      {
        "secao": "Prova de que funciona",
        "tempo": "≈ 20 s",
        "texto": "[rodar o Exemplo 3 e apontar para as iterações] Aqui dá para ver os vetores estabilizando. O a1 bate com o livro: 0,40056 no site 2. E o laço para na iteração 14, com os mesmos pesos do livro."
      },
      {
        "secao": "Passagem",
        "tempo": "",
        "texto": "Com os pesos prontos, o Arthur vai mostrar como eles viram o ranking, com empates e sites irrelevantes."
      }
    ]
  },
  {
    "numero": 4,
    "nome": "Arthur",
    "titulo": "Ranking e saída",
    "foco": "Leitura do resultado: como o ranking é montado a partir dos pesos, com empates e sites irrelevantes.",
    "ponto": "Ranking do Exemplo 3: 5 > 8 > 2 > 10 > 3 = 4.",
    "metodos": [
      "printIterations",
      "printRanking"
    ],
    "demo": "exemplo3",
    "perguntas": [
      [
        "Por que comparar cada site com o primeiro do grupo de empate?",
        "Se comparasse só com o vizinho, várias diferenças pequenas poderiam se somar e juntar sites que não estão empatados. Comparando com o primeiro, o grupo nunca se estende além da tolerância."
      ],
      [
        "Por que 0,001 como limite de site irrelevante?",
        "Os pesos dos sites que ninguém cita tendem a zero, mas na prática ficam em valores minúsculos. Abaixo de 0,001 o site não influencia o resultado, então ele sai do ranking."
      ],
      [
        "Como o programa sabe se convergiu?",
        "Compara as duas últimas iterações com o maxDifference. Se a diferença ficou menor que a tolerância, convergiu; se não, o laço parou no limite de 100 iterações e o programa avisa."
      ]
    ],
    "topicos": [
      "Peso maior = site mais importante para a busca",
      "Irrelevante: peso < 0,001, lista separada",
      "Empate: diferença < 1e-6 (sites 3 e 4)",
      "printIterations: a₀ … aₖ com 5 casas e se convergiu",
      "printRanking: compara com o 1º do grupo, não com o vizinho",
      "Exemplo 3: 5 > 8 > 2 > 10 > 3 = 4, irrelevantes 1, 6, 7 e 9 → passar para a parte 5"
    ],
    "fala": [
      {
        "secao": "Abertura",
        "tempo": "",
        "texto": "Eu sou o Arthur e fiquei com a parte 4: transformar os números do método das potências numa resposta que qualquer pessoa entende, o ranking dos sites."
      },
      {
        "secao": "Ideia",
        "tempo": "≈ 40 s",
        "texto": "No final das iterações, cada site tem um peso de autoridade. Quanto maior o peso, mais importante o site é para a busca. Então basta ordenar do maior para o menor? Quase. Tem dois cuidados. O primeiro são os sites irrelevantes: quando o peso fica abaixo de 0,001, o site praticamente não importa e aparece numa lista separada. O segundo são os empates: como números com vírgula têm pequenos erros de arredondamento, dois pesos que diferem menos de um milionésimo contam como iguais. É o caso dos sites 3 e 4 no Exemplo 3."
      },
      {
        "secao": "Como implementei",
        "tempo": "≈ 40 s",
        "texto": "Eu fiz dois métodos. O printIterations mostra cada vetor, de a0 até o último, com cinco casas decimais e vírgula, como no livro, e diz se convergiu ou se chegou no limite de iterações. O printRanking separa os irrelevantes, ordena o resto pelo peso e junta os empates. Uma decisão que vale citar: para formar um grupo de empate, eu comparo cada site com o primeiro do grupo, e não com o vizinho. Assim, várias diferenças pequenas não vão se somando até juntar sites que não estão empatados."
      },
      {
        "secao": "Prova de que funciona",
        "tempo": "≈ 20 s",
        "texto": "[mostrar o ranking do Exemplo 3] O resultado é 5, 8, 2, 10, e os sites 3 e 4 empatados em quinto. Os sites 1, 6, 7 e 9 são irrelevantes. É exatamente a resposta do livro."
      },
      {
        "secao": "Passagem",
        "tempo": "",
        "texto": "Para fechar, [nome da parte 5] vai juntar tudo e rodar o programa ao vivo com a matriz do professor."
      }
    ]
  },
  {
    "numero": 5,
    "nome": "[nome]",
    "titulo": "Entrada, validação e testes",
    "foco": "Demonstração ao vivo: a entrada, a validação e o programa rodando com a matriz do professor. Fecha a apresentação.",
    "ponto": "Rodar a matriz do professor e ler a saída.",
    "metodos": [
      "readAdjacency",
      "validate",
      "executar"
    ],
    "demo": "exercicio1",
    "perguntas": [
      [
        "Por que a diagonal com 1 só gera aviso?",
        "O livro supõe a diagonal nula, mas o Exercício 1 tem a₃₃ = 1 e o resultado esperado existe. Por isso o programa avisa e continua, em vez de recusar."
      ],
      [
        "E se a matriz tiver um 2 ou não for quadrada?",
        "O validate recusa com uma IllegalArgumentException e a mensagem diz o problema, inclusive a linha e a coluna do valor errado. O programa mostra o erro em vez de travar."
      ],
      [
        "Por que ler de um arquivo?",
        "Digitar uma matriz 10×10 na hora é lento e fácil de errar. Com o arquivo, basta copiar a matriz do professor e rodar; o mesmo método também lê do teclado."
      ]
    ],
    "topicos": [
      "A matriz vem na hora: validar antes de calcular",
      "Quadrada, só 0 e 1; diagonal com 1 só avisa (Exercício 1)",
      "readAdjacency: arquivo ou teclado, n opcional, erro com a linha",
      "validate: mostra a posição do valor inválido",
      "Main encadeia tudo; --testes roda os testes das 5 partes",
      "Rodar a matriz do professor e agradecer"
    ],
    "fala": [
      {
        "secao": "Abertura",
        "tempo": "",
        "texto": "Eu sou [seu nome] e fiquei com a parte 5: a entrada, a validação e o programa principal, que junta todas as partes. E agora vamos rodar ao vivo."
      },
      {
        "secao": "Ideia",
        "tempo": "≈ 40 s",
        "texto": "Na apresentação, a matriz vem do professor na hora, então o programa não pode travar com uma entrada inesperada. Por isso ele valida a matriz antes de calcular. Ela precisa ser quadrada, porque cada site é ao mesmo tempo uma linha e uma coluna, e só pode ter zeros e uns. Existe um caso especial: um 1 na diagonal significa um site com link para si mesmo. O livro supõe que isso não acontece, mas o Exercício 1 tem esse caso, então o programa só avisa e continua."
      },
      {
        "secao": "Como implementei",
        "tempo": "≈ 40 s",
        "texto": "O readAdjacency lê o número de sites e depois as linhas da matriz, de um arquivo ou do teclado. Se a primeira linha já tiver vários números, ele descobre o tamanho sozinho, então dá para colar a matriz direto. Quando algo está errado, ele diz em qual linha. O validate confere a matriz e, se achar um valor inválido, mostra a posição, linha e coluna. Por fim, a classe Main encadeia tudo: lê, valida, calcula as iterações e imprime o ranking. Também fiz um modo que roda os testes de todas as partes."
      },
      {
        "secao": "Prova de que funciona",
        "tempo": "≈ 20 s",
        "texto": "[colar a matriz do professor e rodar] Aqui está a matriz do professor, validada. Dá para acompanhar o vetor inicial, as iterações até estabilizar e, no final, o ranking com empates e sites irrelevantes."
      },
      {
        "secao": "Passagem",
        "tempo": "",
        "texto": "Esse foi o nosso trabalho. Muito obrigado pela atenção, e ficamos à disposição para perguntas."
      }
    ]
  }
];
