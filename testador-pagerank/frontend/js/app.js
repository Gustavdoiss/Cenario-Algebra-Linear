import * as Testador from "./testador.js";
import * as Passos from "./passos.js";
import * as Apresentacao from "./apresentacao.js";
import { prepararImagens } from "./imagens.js";
import { $, debounce } from "./util.js";

const PAGINAS = { testador: Testador, passos: Passos, apresentacao: Apresentacao };
const TITULOS = { testador: "Testador", passos: "Como funciona", apresentacao: "Apresentação" };

function irPara(chamarMostrar = true) {
  const nome = PAGINAS[location.hash.slice(1)] ? location.hash.slice(1) : "testador";
  Object.keys(PAGINAS).forEach(n => { $("pg-" + n).hidden = n !== nome; });
  document.querySelectorAll("nav a").forEach(a => {
    if (a.dataset.p === nome) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  document.title = TITULOS[nome] + " | Ordenamento por centros e autoridades";
  if (chamarMostrar) PAGINAS[nome].mostrar();
}

async function iniciar() {
  irPara(false);
  Apresentacao.iniciar();
  prepararImagens();
  try {
    await Promise.all([Testador.iniciar(), Passos.iniciar()]);
    $("api-status").textContent = "API: conectada";
    $("api-status").className = "api ok";
  } catch (e) {
    console.error(e);
    $("api-status").textContent = "API: desligada";
    $("api-status").className = "api erro";
    $("aviso").hidden = false;
    $("aviso").innerHTML = "Não consegui falar com a API Spring Boot (" + e.message + "). " +
      "Abra um terminal em <code>testador-pagerank/backend</code> e rode <code>mvn spring-boot:run</code>, depois recarregue a página.";
  }
  window.addEventListener("hashchange", () => irPara());
  window.addEventListener("resize", debounce(() => Testador.redimensionar(), 200));
  irPara();
}

iniciar();
