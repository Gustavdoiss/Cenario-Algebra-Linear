package br.unifor.algebralinear.servico;

import br.unifor.algebralinear.api.dto.TrechoCodigo;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

@Service
public class CodigoFonteService {

    private static final List<String> ARQUIVOS = List.of(
            "SearchRanking.java", "LinearAlgebra.java", "Main.java", "Matrix.java", "Vector.java");

    public TrechoCodigo buscarMetodo(String metodo) {
        if (!metodo.matches("[A-Za-z0-9_]+(@[A-Za-z0-9_<>\\[\\]]+)?")) {
            throw new IllegalArgumentException("Nome de método inválido: " + metodo);
        }
        String[] partes = metodo.split("@");
        String retorno = partes.length > 1 ? Pattern.quote(partes[1]) : "[\\w\\[\\]<>]+";
        Pattern assinatura = Pattern.compile("^\\s*(public|private|protected)\\s+static\\s+" + retorno + "\\s+"
                + partes[0] + "\\s*\\(");

        for (String arquivo : ARQUIVOS) {
            List<String> linhas = ler(arquivo);
            for (int i = 0; i < linhas.size(); i++) {
                if (assinatura.matcher(linhas.get(i)).find()) {
                    return recortar(arquivo, linhas, i, metodo);
                }
            }
        }
        throw new IllegalArgumentException("Método não encontrado no código-fonte: " + metodo);
    }

    private TrechoCodigo recortar(String arquivo, List<String> linhas, int inicio, String metodo) {
        int profundidade = 0;
        boolean abriu = false;
        int ultima = inicio;
        for (int i = inicio; i < linhas.size(); i++) {
            for (char ch : linhas.get(i).toCharArray()) {
                if (ch == '{') {
                    profundidade++;
                    abriu = true;
                }
                if (ch == '}') {
                    profundidade--;
                }
            }
            if (abriu && profundidade == 0) {
                ultima = i;
                break;
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int i = inicio; i <= ultima; i++) {
            String l = linhas.get(i);
            sb.append(l.startsWith("    ") ? l.substring(4) : l).append('\n');
        }
        return new TrechoCodigo(metodo, "src/" + arquivo, inicio - 1, sb.toString().stripTrailing());
    }

    private List<String> ler(String arquivo) {
        try (InputStream in = new ClassPathResource("codigo-fonte/" + arquivo).getInputStream()) {
            String texto = new String(in.readAllBytes(), StandardCharsets.UTF_8);
            return new ArrayList<>(texto.lines().toList());
        } catch (IOException e) {
            throw new IllegalStateException("Não foi possível ler " + arquivo, e);
        }
    }
}
