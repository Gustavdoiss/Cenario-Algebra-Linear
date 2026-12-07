package br.unifor.algebralinear.algebra;

public class TesteMatrizVetor {

    static Matrix matriz(double[][] d) {
        return new Matrix(d.length, d[0].length, d);
    }

    static Vector vetor(double... x) {
        return new Vector(x, x.length);
    }

    static boolean bate(Vector r, double... esperado) {
        if (r.getDim() != esperado.length) return false;
        for (int i = 1; i <= esperado.length; i++)
            if (Math.abs(r.get(i) - esperado[i - 1]) > 1e-9) return false;
        return true;
    }

    static void mostra(String nome, boolean ok) {
        System.out.println((ok ? "OK      " : "FALHOU  ") + nome);
    }

    public static void main(String[] args) {
        Matrix exemplo1 = matriz(new double[][]{{0,0,1,1},{1,0,0,0},{1,0,0,1},{1,1,1,0}});
        Matrix exercicio1 = matriz(new double[][]{{0,0,1},{1,0,1},{1,0,1}});
        Matrix exercicio2 = matriz(new double[][]{{0,1,0,1},{1,0,0,1},{1,0,0,1},{1,1,1,0}});
        Matrix exemplo3 = matriz(new double[][]{
            {0,1,0,0,1,0,0,1,0,0},
            {0,0,0,0,1,0,0,0,0,0},
            {0,0,0,0,1,0,0,0,0,0},
            {0,0,0,0,0,1,1,0,0,0},
            {0,0,0,0,0,0,0,1,0,0},
            {0,1,1,1,1,0,0,1,0,1},
            {0,0,0,0,0,0,0,0,0,1},
            {0,0,0,0,1,0,0,0,0,0},
            {0,0,0,0,0,1,0,0,0,0},
            {0,0,0,0,0,1,0,0,0,0}});
        Matrix retangular = matriz(new double[][]{{1,2,3},{4,5,6}});

        mostra("colSums exemplo 1",     bate(LinearAlgebra.colSums(exemplo1), 3,1,2,2));
        mostra("rowSums exemplo 1",     bate(LinearAlgebra.rowSums(exemplo1), 2,1,2,3));
        mostra("colSums exercicio 1",   bate(LinearAlgebra.colSums(exercicio1), 2,0,3));
        mostra("rowSums exercicio 1",   bate(LinearAlgebra.rowSums(exercicio1), 1,2,2));
        mostra("colSums exercicio 2",   bate(LinearAlgebra.colSums(exercicio2), 3,2,1,3));
        mostra("rowSums exercicio 2",   bate(LinearAlgebra.rowSums(exercicio2), 2,2,2,3));
        mostra("colSums exemplo 3",     bate(LinearAlgebra.colSums(exemplo3), 0,2,1,1,5,3,1,3,0,2));
        mostra("colSums retangular",    bate(LinearAlgebra.colSums(retangular), 5,7,9));
        mostra("rowSums retangular",    bate(LinearAlgebra.rowSums(retangular), 6,15));

        mostra("dot com (1,1,1,1)",     bate(LinearAlgebra.dot(exemplo1, vetor(1,1,1,1)), 2,1,2,3));
        mostra("dot com (1,0,0,0)",     bate(LinearAlgebra.dot(exemplo1, vetor(1,0,0,0)), 0,1,1,1));
        mostra("dot com (1,2,3,4)",     bate(LinearAlgebra.dot(exemplo1, vetor(1,2,3,4)), 7,1,5,6));
        mostra("dot retangular",        bate(LinearAlgebra.dot(retangular, vetor(1,0,-1)), -2,-2));

        try {
            LinearAlgebra.dot(exemplo1, vetor(1,2,3));
            mostra("dot com dimensão errada", false);
        } catch (IllegalArgumentException e) {
            mostra("dot com dimensão errada", true);
        }
    }
}
