public static Vector dot(Matrix a, Vector v) {
    if (a.getCols() != v.getDim())
        throw new IllegalArgumentException("Dimensões incompatíveis: " + a.getCols()
                + " colunas e vetor de dimensão " + v.getDim());
    int linhas = a.getRows();
    double[] res = new double[linhas];
    for (int i = 1; i <= linhas; i++) {
        double soma = 0;
        for (int j = 1; j <= a.getCols(); j++) soma += a.get(i, j) * v.get(j);
        res[i - 1] = soma;
    }
    return new Vector(res, linhas);
}

public static Vector colSums(Matrix a) {
    int colunas = a.getCols();
    double[] res = new double[colunas];
    for (int j = 1; j <= colunas; j++) {
        double soma = 0;
        for (int i = 1; i <= a.getRows(); i++) soma += a.get(i, j);
        res[j - 1] = soma;
    }
    return new Vector(res, colunas);
}

public static Vector rowSums(Matrix a) {
    int linhas = a.getRows();
    double[] res = new double[linhas];
    for (int i = 1; i <= linhas; i++) {
        double soma = 0;
        for (int j = 1; j <= a.getCols(); j++) soma += a.get(i, j);
        res[i - 1] = soma;
    }
    return new Vector(res, linhas);
}
