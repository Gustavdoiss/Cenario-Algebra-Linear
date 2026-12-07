package br.unifor.algebralinear.api.dto;

public record Exemplo(String id, String nome, String descricao, double[][] matriz,
                      String ordemEsperada, String irrelevantesEsperados, int iteracoesEsperadas) {
}
