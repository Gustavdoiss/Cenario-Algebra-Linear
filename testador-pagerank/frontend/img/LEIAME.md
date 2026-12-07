# Imagens do testador

Salve as imagens nesta pasta com exatamente estes nomes. Enquanto um arquivo não existir, a página mostra um quadro tracejado com o nome esperado no lugar dele.

| Arquivo | Onde aparece | Sugestão de conteúdo |
|---|---|---|
| `capa.png` | Como funciona, topo | Capa da apresentação ou logo do grupo |
| `grupo.png` | Como funciona, topo | Integrantes do grupo |
| `matriz-adjacencia.png` | Etapa 1 | Grafo de links ao lado da matriz de adjacência |
| `centros-autoridades.png` | Etapa 2 | Diferença entre centro (hub) e autoridade |
| `normalizacao.png` | Etapa 3 | Um vetor antes e depois de normalizar |
| `metodo-potencias.png` | Etapa 5 | Fórmula (7) do livro / método das potências |
| `ranking-exemplo3.png` | Etapa 6 | Tabela ou ranking do Exemplo 3 no livro |
| `terminal.png` | Etapa 7 | Print do programa rodando no terminal |
| `parte-1.png` … `parte-5.png` | Apresentação, cartão de cada parte | Slide ou foto do integrante daquela parte |

Formatos aceitos pelo navegador: `.png`. Para usar outro formato (`.jpg`, `.svg`), troque a extensão em `frontend/index.html` (capa e grupo) em `frontend/js/passos.js` (etapas) ou em `frontend/js/apresentacao.js` (partes).

Depois de adicionar ou trocar uma imagem, rode `mvn compile` (ou reinicie o `mvn spring-boot:run`) para o Spring copiar os arquivos.
