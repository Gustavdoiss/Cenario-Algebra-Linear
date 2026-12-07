package br.unifor.algebralinear;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.closeTo;
import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.startsWith;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ApiTest {

    private static final String EXEMPLO_3 = "{\"matriz\":[[0,1,0,0,1,0,0,1,0,0],[0,0,0,0,1,0,0,0,0,0],"
            + "[0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,1,0,0],[0,1,1,1,1,0,0,1,0,1],"
            + "[0,0,0,0,0,0,0,0,0,1],[0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0],[0,0,0,0,0,1,0,0,0,0]]}";

    @Autowired
    MockMvc mvc;

    @Test
    void listaOsExemplosDoLivro() throws Exception {
        mvc.perform(get("/api/exemplos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].id").value("exemplo3"))
                .andExpect(jsonPath("$[0].ordemEsperada").value("5 > 8 > 2 > 10 > 3 = 4"));
    }

    @Test
    void exemplo3DaSecao93() throws Exception {
        mvc.perform(post("/api/pagerank").contentType(MediaType.APPLICATION_JSON).content(EXEMPLO_3))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.n").value(10))
                .andExpect(jsonPath("$.somasColunas", contains(0.0, 2.0, 1.0, 1.0, 5.0, 3.0, 1.0, 3.0, 0.0, 2.0)))
                .andExpect(jsonPath("$.numeroIteracoes").value(14))
                .andExpect(jsonPath("$.convergiu").value(true))
                .andExpect(jsonPath("$.iteracoes[1][1]", closeTo(0.40056, 1e-5)))
                .andExpect(jsonPath("$.pesos[4]", closeTo(0.62597, 1e-5)))
                .andExpect(jsonPath("$.ordem").value("5 > 8 > 2 > 10 > 3 = 4"))
                .andExpect(jsonPath("$.ranking[4].empate").value(true))
                .andExpect(jsonPath("$.irrelevantes", contains(1, 6, 7, 9)))
                .andExpect(jsonPath("$.console", containsString("Convergiu em 14 iterações")));
    }

    @Test
    void leMatrizColadaSemON() throws Exception {
        mvc.perform(post("/api/pagerank/texto").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"texto\":\"0 0 1\\n1 0 1\\n1 0 1\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.n").value(3))
                .andExpect(jsonPath("$.avisos[0]", containsString("diagonal com 1")))
                .andExpect(jsonPath("$.ordem").value("3 > 1"))
                .andExpect(jsonPath("$.irrelevantes", contains(2)));
    }

    @Test
    void matrizNulaAvisaSemErro() throws Exception {
        mvc.perform(post("/api/pagerank").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"matriz\":[[0,0],[0,0]]}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.semReferencias", containsString("Nenhum site")))
                .andExpect(jsonPath("$.iteracoes", hasSize(0)));
    }

    @Test
    void valorInvalidoDa400() throws Exception {
        mvc.perform(post("/api/pagerank").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"matriz\":[[0,2],[1,0]]}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erro", containsString("posição (1, 2)")));
        mvc.perform(post("/api/pagerank/texto").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"texto\":\"3\\n0 1 0\\n1 0\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void devolveCodigoJava() throws Exception {
        mvc.perform(get("/api/codigo").param("metodos", "powerMethod,authorityIterations,readAdjacency,dot@Vector"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].codigo", startsWith("public static List<Vector> powerMethod(")))
                .andExpect(jsonPath("$[0].arquivo").value("src/LinearAlgebra.java"))
                .andExpect(jsonPath("$[1].arquivo").value("src/SearchRanking.java"))
                .andExpect(jsonPath("$[2].codigo", containsString("proximaLinha")))
                .andExpect(jsonPath("$[3].codigo", startsWith("public static Vector dot(Matrix a, Vector v)")));
    }
}
