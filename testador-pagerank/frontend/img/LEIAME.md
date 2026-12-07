# Imagens do testador

As ilustrações desta pasta aparecem na aba **Como funciona**. Todas foram desenhadas com os dados reais do trabalho: a matriz do Exemplo 1, as iterações e o ranking do Exemplo 3 e a saída do `Main`.

| Arquivo | Onde aparece | Conteúdo |
|---|---|---|
| `capa.png` | topo | Título do trabalho e a fórmula (7) |
| `grupo.png` | topo | Divisão do trabalho entre as 5 partes e os métodos de cada uma |
| `matriz-adjacencia.png` | Etapa 1 | Grafo do Exemplo 1 ao lado da matriz de adjacência, destacando a₁₃ = 1 |
| `centros-autoridades.png` | Etapa 2 | Centro (faz muitos links) × autoridade (recebe muitos links) |
| `normalizacao.png` | Etapa 3 | O vetor (4 ; 3) e a versão normalizada (0,8 ; 0,6) |
| `metodo-potencias.png` | Etapa 5 | Os pesos de cada site do Exemplo 3 estabilizando de a₀ até a₁₄ |
| `ranking-exemplo3.png` | Etapa 6 | Ranking final do Exemplo 3 com empate e irrelevantes |
| `terminal.png` | Etapa 7 | Saída do `java -cp out Main exemplos/exemplo3.txt` |

Para trocar uma imagem, salve a nova com o mesmo nome e rode `mvn compile` (ou reinicie o `mvn spring-boot:run`) para o Spring copiar os arquivos. Para usar outro formato (`.jpg`, `.svg`), troque a extensão em `frontend/index.html` (capa e grupo) ou em `frontend/js/passos.js` (etapas).
