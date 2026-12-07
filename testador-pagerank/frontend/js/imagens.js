import { esc } from "./util.js";

export function prepararImagens(raiz = document) {
  raiz.querySelectorAll("figure.imagem[data-src]:not([data-pronta])").forEach(fig => {
    fig.dataset.pronta = "1";
    const src = fig.dataset.src;
    const titulo = fig.dataset.titulo || "";
    const img = new Image();
    img.alt = titulo;
    img.onload = () => {
      fig.innerHTML = "";
      fig.appendChild(img);
      if (titulo) {
        const legenda = document.createElement("figcaption");
        legenda.textContent = titulo;
        fig.appendChild(legenda);
      }
    };
    img.onerror = () => {
      fig.innerHTML = '<div class="espaco"><b>Espaço para imagem</b><span>' + esc(titulo) + "</span>" +
        "<code>frontend/" + esc(src) + "</code></div>";
    };
    img.src = src;
  });
}
