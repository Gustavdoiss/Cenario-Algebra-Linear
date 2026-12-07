package br.unifor.algebralinear.servico;

import br.unifor.algebralinear.api.dto.Exemplo;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class CatalogoExemplos {

    private static final List<Exemplo> EXEMPLOS = List.of(
            new Exemplo("exemplo3", "Exemplo 3 do livro",
                    "Teste principal: 10 sites, com empate entre os sites 3 e 4 e quatro sites irrelevantes.",
                    new double[][]{
                            {0, 1, 0, 0, 1, 0, 0, 1, 0, 0},
                            {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                            {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                            {0, 0, 0, 0, 0, 1, 1, 0, 0, 0},
                            {0, 0, 0, 0, 0, 0, 0, 1, 0, 0},
                            {0, 1, 1, 1, 1, 0, 0, 1, 0, 1},
                            {0, 0, 0, 0, 0, 0, 0, 0, 0, 1},
                            {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                            {0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
                            {0, 0, 0, 0, 0, 1, 0, 0, 0, 0}},
                    "5 > 8 > 2 > 10 > 3 = 4", "1, 6, 7, 9", 14),
            new Exemplo("exemplo1", "Exemplo 1 do livro",
                    "4 sites, todos relevantes.",
                    new double[][]{{0, 0, 1, 1}, {1, 0, 0, 0}, {1, 0, 0, 1}, {1, 1, 1, 0}},
                    "1 > 3 > 4 > 2", "", 11),
            new Exemplo("exercicio1", "Exercício 1",
                    "3 sites, com a33 = 1 (diagonal não nula: gera aviso) e o site 2 nunca referido.",
                    new double[][]{{0, 0, 1}, {1, 0, 1}, {1, 0, 1}},
                    "3 > 1", "2", 6),
            new Exemplo("exercicio2", "Exercício 2",
                    "4 sites, todos relevantes.",
                    new double[][]{{0, 1, 0, 1}, {1, 0, 0, 1}, {1, 0, 0, 1}, {1, 1, 1, 0}},
                    "1 > 4 > 2 > 3", "", 8),
            new Exemplo("nula", "Matriz nula",
                    "Caso especial: nenhum site é referido, então não há vetor autoridade para normalizar.",
                    new double[][]{{0, 0, 0}, {0, 0, 0}, {0, 0, 0}},
                    "", "", 0)
    );

    public List<Exemplo> listar() {
        return EXEMPLOS;
    }
}
