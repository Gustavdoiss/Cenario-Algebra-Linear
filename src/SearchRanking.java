import java.util.List;

public class SearchRanking {
    //Gustavo - Parte 3: constantes do procedimento (Seção 3 do enunciado)
    public static final double TOL = 1e-6;        // critério de parada
    public static final int MAX_ITER = 100;       // limite de segurança do laço
    public static final double LIMIAR = 1e-3;     // peso abaixo disso = site irrelevante
    public static final double TOL_EMPATE = 1e-6; // diferença abaixo disso = empate

    //Gustavo - Parte 3: núcleo do procedimento (fórmula 7 da Seção 9.3)
    // a_k = (AᵀA)·a_(k-1) / ‖(AᵀA)·a_(k-1)‖, começando em a0 = somas das colunas de A.
    // Devolve todas as iterações a0, a1, ..., a_k (a última é o vetor de pesos).
    public static List<Vector> authorityIterations(Matrix a) {
        Matrix m = LinearAlgebra.dot(LinearAlgebra.transpose(a), a); // M = AᵀA, calculada uma vez só
        Vector a0 = LinearAlgebra.colSums(a);                        // vetor autoridade inicial

        if (LinearAlgebra.norm(a0) < 1e-10) {
            throw new IllegalArgumentException("Nenhum site é referido (todas as colunas da matriz são nulas): não há vetor autoridade para normalizar.");
        }

        return LinearAlgebra.powerMethod(m, a0, TOL, MAX_ITER);
    }

    //Gustavo - testes da parte 3 (valores da Seção 6 do AGENTS.md / Seção 8 do enunciado)
    public static void gustavoTeste() {
        System.out.println("============== TESTES DA PARTE 3 (MÉTODO DAS POTÊNCIAS) ==============");

        System.out.println("\n1. powerMethod em M = [[2, 0], [0, 1]] com v0 = (1, 1): esperado (1; 0)");
        Matrix diag = new Matrix(2, 2, new double[][]{{2, 0}, {0, 1}});
        List<Vector> itsDiag = LinearAlgebra.powerMethod(diag, new Vector(new double[]{1, 1}, 2), TOL, MAX_ITER);
        Vector fimDiag = itsDiag.get(itsDiag.size() - 1);
        System.out.println("   obtido " + formatarTeste(fimDiag) + " em " + (itsDiag.size() - 1) + " iterações");
        conferir(fimDiag, new double[]{1, 0});

        System.out.println("\n2. Exemplo 3 do livro (10 sites)");
        double[][] ex3 = {
                {0, 1, 0, 0, 1, 0, 0, 1, 0, 0},
                {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                {0, 0, 0, 0, 0, 1, 1, 0, 0, 0},
                {0, 0, 0, 0, 0, 0, 0, 1, 0, 0},
                {0, 1, 1, 1, 1, 0, 0, 1, 0, 1},
                {0, 0, 0, 0, 0, 0, 0, 0, 0, 1},
                {0, 0, 0, 0, 1, 0, 0, 0, 0, 0},
                {0, 0, 0, 0, 0, 1, 0, 0, 0, 0},
                {0, 0, 0, 0, 0, 1, 0, 0, 0, 0}
        };
        testarCaso(new Matrix(10, 10, ex3),
                new double[]{0, 0.40056, 0.23366, 0.23366, 0.65090, 0.16690, 0.06676, 0.45063, 0, 0.26704},
                new double[]{0, 0.41990, 0.25337, 0.25337, 0.62597, 0, 0, 0.47165, 0, 0.28460}, 14);

        System.out.println("\n3. Exemplo 1 do livro (4 sites)");
        double[][] ex1 = {{0, 0, 1, 1}, {1, 0, 0, 0}, {1, 0, 0, 1}, {1, 1, 1, 0}};
        testarCaso(new Matrix(4, 4, ex1),
                new double[]{0.68889, 0.29524, 0.49207, 0.44286},
                new double[]{0.68456, 0.31208, 0.50496, 0.42308}, 11);

        System.out.println("\n4. Exercício 1 (3 sites, diagonal com 1)");
        double[][] exer1 = {{0, 0, 1}, {1, 0, 1}, {1, 0, 1}};
        testarCaso(new Matrix(3, 3, exer1), null, new double[]{0.61541, 0, 0.78821}, 6);

        System.out.println("\n5. Exercício 2 (4 sites)");
        double[][] exer2 = {{0, 1, 0, 1}, {1, 0, 0, 1}, {1, 0, 0, 1}, {1, 1, 1, 0}};
        testarCaso(new Matrix(4, 4, exer2), null, new double[]{0.65465, 0.39089, 0.21822, 0.60911}, 8);

        System.out.println("\n6. Erro esperado: matriz toda nula -> authorityIterations lança exceção");
        try {
            authorityIterations(new Matrix(3, 3, new double[3][3]));
            System.out.println("   FALHOU: nenhuma exceção foi lançada");
        } catch (IllegalArgumentException e) {
            System.out.println("   OK -> Erro: " + e.getMessage());
        }

        System.out.println("\n7. Erro esperado: powerMethod com vetor de dimensão errada");
        try {
            LinearAlgebra.powerMethod(diag, new Vector(new double[]{1, 1, 1}, 3), TOL, MAX_ITER);
            System.out.println("   FALHOU: nenhuma exceção foi lançada");
        } catch (IllegalArgumentException e) {
            System.out.println("   OK -> Erro: " + e.getMessage());
        }
    }

    // Roda authorityIterations e compara a1, o vetor final e o número de iterações com o esperado.
    private static void testarCaso(Matrix a, double[] a1Esperado, double[] finalEsperado, int iterEsperadas) {
        List<Vector> its = authorityIterations(a);
        Vector fim = its.get(its.size() - 1);
        int iteracoes = its.size() - 1;

        if (a1Esperado != null) {
            System.out.println("   a1     obtido   " + formatarTeste(its.get(1)));
            System.out.print("          esperado " + formatarTeste(new Vector(a1Esperado, a1Esperado.length)) + "  ");
            conferir(its.get(1), a1Esperado);
        }
        System.out.println("   final  obtido   " + formatarTeste(fim));
        System.out.print("          esperado " + formatarTeste(new Vector(finalEsperado, finalEsperado.length)) + "  ");
        conferir(fim, finalEsperado);
        System.out.println("   iterações: obtido " + iteracoes + ", esperado " + iterEsperadas
                + (Math.abs(iteracoes - iterEsperadas) <= 1 ? "  OK" : "  FALHOU"));
    }

    // Compara com 5 casas decimais (a precisão dos valores da tabela).
    private static void conferir(Vector obtido, double[] esperado) {
        for (int i = 1; i <= obtido.getDim(); i++) {
            if (Math.abs(obtido.get(i) - esperado[i - 1]) > 1e-5) {
                System.out.println("FALHOU (entrada " + i + ")");
                return;
            }
        }
        System.out.println("OK");
    }

    // Formato só para os testes; a saída oficial é da parte 4 (printIterations).
    private static String formatarTeste(Vector v) {
        StringBuilder sb = new StringBuilder("(");
        for (int i = 1; i <= v.getDim(); i++) {
            sb.append(String.format("%.5f", v.get(i)));
            if (i < v.getDim()) sb.append("; ");
        }
        return sb.append(")").toString();
    }
}
