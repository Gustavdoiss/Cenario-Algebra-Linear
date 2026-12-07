package br.unifor.algebralinear.api;

import br.unifor.algebralinear.api.dto.Analise;
import br.unifor.algebralinear.api.dto.Exemplo;
import br.unifor.algebralinear.api.dto.MatrizRequisicao;
import br.unifor.algebralinear.api.dto.TextoRequisicao;
import br.unifor.algebralinear.servico.CatalogoExemplos;
import br.unifor.algebralinear.servico.PageRankService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class PageRankController {

    private final PageRankService service;
    private final CatalogoExemplos exemplos;

    public PageRankController(PageRankService service, CatalogoExemplos exemplos) {
        this.service = service;
        this.exemplos = exemplos;
    }

    @GetMapping("/exemplos")
    public List<Exemplo> listarExemplos() {
        return exemplos.listar();
    }

    @PostMapping("/pagerank")
    public Analise analisar(@RequestBody MatrizRequisicao requisicao) {
        return service.analisar(requisicao.matriz());
    }

    @PostMapping("/pagerank/texto")
    public Analise analisarTexto(@RequestBody TextoRequisicao requisicao) {
        return service.analisarTexto(requisicao.texto());
    }
}
