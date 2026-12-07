package br.unifor.algebralinear.algebra;

import java.io.File;
import java.io.FileNotFoundException;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        if (args.length > 0 && args[0].equals("--testes")) {
            rodarTestes();
            return;
        }

        Matrix a;
        try {
            if (args.length > 0) {
                try (Scanner arquivo = new Scanner(new File(args[0]), "UTF-8")) {
                    a = SearchRanking.readAdjacency(arquivo);
                }
            } else {
                System.out.println("Cole ou digite a matriz de adjacência e pressione Enter.");
                System.out.println("Pode começar pelo número n de sites ou colar direto as n linhas da matriz:");
                a = SearchRanking.readAdjacency(new Scanner(System.in));
            }
        } catch (FileNotFoundException e) {
            System.out.println("Erro: arquivo não encontrado: " + args[0]);
            return;
        } catch (IllegalArgumentException e) {
            System.out.println("Erro na leitura da matriz: " + e.getMessage());
            return;
        }

        executar(a);
    }

    public static void executar(Matrix a) {
        System.out.println();
        System.out.println("=== Procedimento de ordenamento (Seção 9.3) ===");

        try {
            SearchRanking.validate(a);
        } catch (IllegalArgumentException e) {
            System.out.println("Matriz de adjacência inválida: " + e.getMessage());
            return;
        }
        System.out.println("Matriz de adjacência " + a.getRows() + "x" + a.getCols() + ": válida");
        imprimirMatriz(a);

        System.out.println();
        System.out.println("Vetor centro inicial (somas das linhas): " + formatarInteiros(LinearAlgebra.rowSums(a)));
        System.out.println("Vetor autoridade inicial (somas das colunas): " + formatarInteiros(LinearAlgebra.colSums(a)));

        List<Vector> its;
        try {
            its = SearchRanking.authorityIterations(a);
        } catch (IllegalArgumentException e) {
            System.out.println("Aviso: " + e.getMessage());
            return;
        }

        SearchRanking.printIterations(its);
        SearchRanking.printRanking(its.get(its.size() - 1));
    }

    private static void imprimirMatriz(Matrix a) {
        int largura = String.valueOf(a.getCols()).length();
        StringBuilder cabecalho = new StringBuilder(" ".repeat(largura + 3));
        for (int j = 1; j <= a.getCols(); j++) {
            cabecalho.append(String.format("%" + largura + "d ", j));
        }
        System.out.println(cabecalho.toString().stripTrailing());
        for (int i = 1; i <= a.getRows(); i++) {
            StringBuilder linha = new StringBuilder(String.format("%" + largura + "d | ", i));
            for (int j = 1; j <= a.getCols(); j++) {
                linha.append(String.format("%" + largura + "d ", Math.round(a.get(i, j))));
            }
            System.out.println(linha.toString().stripTrailing());
        }
    }

    private static String formatarInteiros(Vector v) {
        StringBuilder sb = new StringBuilder("(");
        for (int i = 1; i <= v.getDim(); i++) {
            if (i > 1) {
                sb.append(", ");
            }
            sb.append(Math.round(v.get(i)));
        }
        return sb.append(")").toString();
    }

    private static void rodarTestes() {
        LinearAlgebra.parte1EnzoTeste();
        System.out.println();
        System.out.println("============== TESTES DA PARTE 2 (MATRIZ x VETOR) ==============");
        TesteMatrizVetor.main(new String[0]);
        System.out.println();
        SearchRanking.gustavoTeste();
        System.out.println();
        System.out.println("============== TESTE DA PARTE 4 (RANKING E SAÍDA) ==============");
        SearchRanking.arthurTeste();
        System.out.println();
        SearchRanking.parte5Teste();
    }
}
