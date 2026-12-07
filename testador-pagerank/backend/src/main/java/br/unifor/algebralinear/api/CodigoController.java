package br.unifor.algebralinear.api;

import br.unifor.algebralinear.api.dto.TrechoCodigo;
import br.unifor.algebralinear.servico.CodigoFonteService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/codigo")
public class CodigoController {

    private final CodigoFonteService service;

    public CodigoController(CodigoFonteService service) {
        this.service = service;
    }

    @GetMapping
    public List<TrechoCodigo> buscar(@RequestParam List<String> metodos) {
        return metodos.stream().map(service::buscarMetodo).toList();
    }
}
