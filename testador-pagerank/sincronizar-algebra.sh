#!/usr/bin/env bash
set -euo pipefail
raiz="$(cd "$(dirname "$0")/.." && pwd)"
destino="$raiz/testador-pagerank/backend/src/main/java/br/unifor/algebralinear/algebra"
for arquivo in Matrix Vector LinearAlgebra SearchRanking Main TesteMatrizVetor; do
  { echo "package br.unifor.algebralinear.algebra;"; echo; cat "$raiz/src/$arquivo.java"; } > "$destino/$arquivo.java"
done
echo "Classes copiadas de src/ para $destino"
