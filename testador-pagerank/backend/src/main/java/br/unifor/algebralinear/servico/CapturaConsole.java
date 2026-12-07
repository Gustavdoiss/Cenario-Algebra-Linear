package br.unifor.algebralinear.servico;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

public final class CapturaConsole {

    private static final Object TRAVA = new Object();

    private CapturaConsole() {
    }

    public static String executar(Runnable acao) {
        synchronized (TRAVA) {
            PrintStream original = System.out;
            ByteArrayOutputStream buffer = new ByteArrayOutputStream();
            try (PrintStream captura = new PrintStream(buffer, true, StandardCharsets.UTF_8)) {
                System.setOut(captura);
                acao.run();
            } finally {
                System.setOut(original);
            }
            return buffer.toString(StandardCharsets.UTF_8);
        }
    }
}
