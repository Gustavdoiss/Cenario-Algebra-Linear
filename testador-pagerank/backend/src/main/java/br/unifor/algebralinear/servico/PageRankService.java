package br.unifor.algebralinear.servico;

import br.unifor.algebralinear.algebra.LinearAlgebra;
import br.unifor.algebralinear.algebra.Main;
import br.unifor.algebralinear.algebra.Matrix;
import br.unifor.algebralinear.algebra.SearchRanking;
import br.unifor.algebralinear.algebra.Vector;
import br.unifor.algebralinear.api.dto.Analise;
import br.unifor.algebralinear.api.dto.GrupoRanking;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

@Service
public class PageRankService {

    public static final int TAMANHO_MAXIMO = 30;

    public Analise analisarTexto(String texto) {
        if (texto == null || texto.isBlank()) {
            throw new IllegalArgumentException("Cole a matriz de adjacência no campo de texto.");
        }
        Matrix a = SearchRanking.readAdjacency(new Scanner(texto));
        return analisar(paraArray(a));
    }

    public Analise analisar(double[][] dados) {
        Matrix a = paraMatriz(dados);
        int n = a.getRows();

        String saidaValidacao = CapturaConsole.executar(() -> SearchRanking.validate(a));
        List<String> avisos = saidaValidacao.lines().map(String::strip).filter(l -> !l.isEmpty()).toList();

        double[] somasLinhas = paraArray(LinearAlgebra.rowSums(a));
        double[] somasColunas = paraArray(LinearAlgebra.colSums(a));
        double[][] matrizM = paraArray(LinearAlgebra.dot(LinearAlgebra.transpose(a), a));
        String console = CapturaConsole.executar(() -> Main.executar(a)).strip();
        Analise.Parametros parametros = new Analise.Parametros(SearchRanking.TOL, SearchRanking.MAX_ITER,
                SearchRanking.LIMIAR, SearchRanking.TOL_EMPATE);

        List<Vector> its;
        try {
            its = SearchRanking.authorityIterations(a);
        } catch (IllegalArgumentException e) {
            return new Analise(n, dados, avisos, somasLinhas, somasColunas, matrizM, e.getMessage(),
                    List.of(), List.of(), false, 0, null, List.of(), List.of(), "", null, 0, console, parametros);
        }

        List<double[]> iteracoes = its.stream().map(PageRankService::paraArray).toList();
        List<Double> diferencas = new ArrayList<>();
        for (int k = 1; k < its.size(); k++) {
            diferencas.add(LinearAlgebra.maxDifference(its.get(k), its.get(k - 1)));
        }
        int numeroIteracoes = its.size() - 1;
        boolean convergiu = numeroIteracoes > 0 && diferencas.get(numeroIteracoes - 1) < SearchRanking.TOL;

        Vector pesos = its.get(numeroIteracoes);
        List<Integer> irrelevantes = new ArrayList<>();
        List<GrupoRanking> ranking = montarRanking(pesos, irrelevantes);
        String ordem = ranking.stream()
                .map(g -> g.sites().stream().map(String::valueOf).collect(Collectors.joining(" = ")))
                .collect(Collectors.joining(" > "));

        double[] pesosCentro = null;
        int iteracoesCentro = 0;
        Vector h0 = LinearAlgebra.rowSums(a);
        if (LinearAlgebra.norm(h0) >= 1e-10) {
            Matrix mCentro = LinearAlgebra.dot(a, LinearAlgebra.transpose(a));
            List<Vector> itsCentro = LinearAlgebra.powerMethod(mCentro, h0, SearchRanking.TOL, SearchRanking.MAX_ITER);
            pesosCentro = paraArray(itsCentro.get(itsCentro.size() - 1));
            iteracoesCentro = itsCentro.size() - 1;
        }

        return new Analise(n, dados, avisos, somasLinhas, somasColunas, matrizM, null, iteracoes, diferencas,
                convergiu, numeroIteracoes, paraArray(pesos), ranking, irrelevantes, ordem,
                pesosCentro, iteracoesCentro, console, parametros);
    }

    private List<GrupoRanking> montarRanking(Vector pesos, List<Integer> irrelevantes) {
        List<Integer> relevantes = new ArrayList<>();
        for (int site = 1; site <= pesos.getDim(); site++) {
            if (pesos.get(site) < SearchRanking.LIMIAR) {
                irrelevantes.add(site);
            } else {
                relevantes.add(site);
            }
        }
        relevantes.sort((x, y) -> Double.compare(pesos.get(y), pesos.get(x)));

        List<GrupoRanking> grupos = new ArrayList<>();
        int inicio = 0;
        while (inicio < relevantes.size()) {
            double pesoGrupo = pesos.get(relevantes.get(inicio));
            int fim = inicio + 1;
            while (fim < relevantes.size() && pesoGrupo - pesos.get(relevantes.get(fim)) < SearchRanking.TOL_EMPATE) {
                fim++;
            }
            List<Integer> sites = List.copyOf(relevantes.subList(inicio, fim));
            grupos.add(new GrupoRanking(inicio + 1, sites, pesoGrupo, sites.size() > 1));
            inicio = fim;
        }
        return grupos;
    }

    private static Matrix paraMatriz(double[][] dados) {
        if (dados == null || dados.length == 0) {
            throw new IllegalArgumentException("Informe a matriz de adjacência.");
        }
        if (dados.length > TAMANHO_MAXIMO) {
            throw new IllegalArgumentException("O testador aceita até " + TAMANHO_MAXIMO + " sites.");
        }
        int colunas = -1;
        for (int i = 0; i < dados.length; i++) {
            if (dados[i] == null || dados[i].length == 0) {
                throw new IllegalArgumentException("A linha " + (i + 1) + " está vazia.");
            }
            if (colunas == -1) {
                colunas = dados[i].length;
            } else if (dados[i].length != colunas) {
                throw new IllegalArgumentException("A linha " + (i + 1) + " tem " + dados[i].length
                        + " valores, mas a linha 1 tem " + colunas + ".");
            }
        }
        return new Matrix(dados.length, colunas, dados);
    }

    private static double[][] paraArray(Matrix m) {
        double[][] r = new double[m.getRows()][m.getCols()];
        for (int i = 1; i <= m.getRows(); i++) {
            for (int j = 1; j <= m.getCols(); j++) {
                r[i - 1][j - 1] = m.get(i, j);
            }
        }
        return r;
    }

    private static double[] paraArray(Vector v) {
        double[] r = new double[v.getDim()];
        for (int i = 1; i <= v.getDim(); i++) {
            r[i - 1] = v.get(i);
        }
        return r;
    }
}
