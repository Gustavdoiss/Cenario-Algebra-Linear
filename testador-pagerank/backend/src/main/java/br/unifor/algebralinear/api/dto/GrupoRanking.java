package br.unifor.algebralinear.api.dto;

import java.util.List;

public record GrupoRanking(int posicao, List<Integer> sites, double peso, boolean empate) {
}
