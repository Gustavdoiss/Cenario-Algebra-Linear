package br.unifor.algebralinear.api.dto;

import java.util.List;

public record Analise(
        int n,
        double[][] matriz,
        List<String> avisos,
        double[] somasLinhas,
        double[] somasColunas,
        double[][] matrizM,
        String semReferencias,
        List<double[]> iteracoes,
        List<Double> diferencas,
        boolean convergiu,
        int numeroIteracoes,
        double[] pesos,
        List<GrupoRanking> ranking,
        List<Integer> irrelevantes,
        String ordem,
        double[] pesosCentro,
        int iteracoesCentro,
        String console,
        Parametros parametros) {

    public record Parametros(double tol, int maxIter, double limiar, double tolEmpate) {
    }
}
