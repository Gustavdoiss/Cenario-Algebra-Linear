import { fmt5 } from "./util.js";

const NS = "http://www.w3.org/2000/svg";
const LADO = 560;
const CENTRO = LADO / 2;

function novo(tag, atributos = {}, pai) {
  const el = document.createElementNS(NS, tag);
  Object.entries(atributos).forEach(([k, v]) => el.setAttribute(k, v));
  if (pai) pai.appendChild(el);
  return el;
}

const raioDoPeso = peso => (peso == null ? 17 : 11 + 26 * Math.max(0, peso));
const corDoPeso = peso => (peso == null ? "hsl(220, 20%, 35%)" : "hsl(220, 75%, " + (28 + 34 * Math.max(0, peso)) + "%)");

export class Grafo {
  constructor(el) {
    this.el = el;
    this.svg = novo("svg", { viewBox: "0 0 " + LADO + " " + LADO, role: "img" });
    el.innerHTML = "";
    el.appendChild(this.svg);

    const defs = novo("defs", {}, this.svg);
    [["seta", "#8a8a82"], ["seta-sai", "#f87171"], ["seta-entra", "#4ade80"]].forEach(([id, cor]) => {
      const m = novo("marker", {
        id, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse"
      }, defs);
      novo("path", { d: "M0,0 L10,5 L0,10 z", fill: cor }, m);
    });

    this.camadaArestas = novo("g", {}, this.svg);
    this.camadaNos = novo("g", {}, this.svg);
    this.A = [[0]];
    this.pesos = null;
    this.irrelevantes = new Set();
    this.topo = new Set();
    this.foco = null;
  }

  definirMatriz(A) {
    this.A = A;
    const n = A.length;
    const raio = n <= 4 ? 170 : n <= 8 ? 195 : 215;
    this.pos = A.map((_, i) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return { x: CENTRO + raio * Math.cos(ang), y: CENTRO + raio * Math.sin(ang), ang };
    });
    if (n === 1) this.pos = [{ x: CENTRO, y: CENTRO, ang: -Math.PI / 2 }];

    this.camadaNos.innerHTML = "";
    this.nos = this.pos.map((p, i) => {
      const g = novo("g", { class: "no", tabindex: "0" }, this.camadaNos);
      const titulo = novo("title", {}, g);
      const circulo = novo("circle", { cx: p.x, cy: p.y, r: 17 }, g);
      const rotulo = novo("text", { x: p.x, y: p.y }, g);
      rotulo.textContent = i + 1;
      const peso = novo("text", { class: "peso", x: p.x, y: p.y }, g);
      const focar = () => { this.foco = i; this.desenhar(); };
      const soltar = () => { this.foco = null; this.desenhar(); };
      g.addEventListener("mouseenter", focar);
      g.addEventListener("mouseleave", soltar);
      g.addEventListener("focus", focar);
      g.addEventListener("blur", soltar);
      return { g, titulo, circulo, rotulo, peso };
    });
    this.pesos = null;
    this.desenhar();
  }

  definirEstado(pesos, irrelevantes = [], topo = []) {
    this.pesos = pesos;
    this.irrelevantes = new Set(irrelevantes);
    this.topo = new Set(topo);
    this.desenhar();
  }

  raio(i) {
    return raioDoPeso(this.pesos ? this.pesos[i] : null);
  }

  desenhar() {
    const n = this.A.length;
    this.nos.forEach((no, i) => {
      const peso = this.pesos ? this.pesos[i] : null;
      const r = this.raio(i);
      const p = this.pos[i];
      no.circulo.setAttribute("r", r.toFixed(2));
      no.circulo.setAttribute("fill", corDoPeso(peso));
      no.g.classList.toggle("irrelevante", this.irrelevantes.has(i + 1));
      no.g.classList.toggle("topo", this.topo.has(i + 1));
      const cos = Math.cos(p.ang), sin = Math.sin(p.ang);
      const px = p.x + (r + 8) * cos;
      const py = p.y + (r + 8) * sin + (Math.abs(sin) > 0.5 ? 6 * Math.sign(sin) : 0);
      no.peso.style.textAnchor = (cos > 0.35 ? "start" : cos < -0.35 ? "end" : "middle");
      no.peso.setAttribute("x", px.toFixed(1));
      no.peso.setAttribute("y", py.toFixed(1));
      no.peso.textContent = peso == null ? "" : fmt5(peso);
      const sai = this.A[i].reduce((s, x) => s + x, 0);
      const entra = this.A.reduce((s, linha) => s + linha[i], 0);
      no.titulo.textContent = "Site " + (i + 1) + ": faz " + sai + " link(s), recebe " + entra + " link(s)" +
        (peso == null ? "" : " · peso " + fmt5(peso));
    });

    this.camadaArestas.innerHTML = "";
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (!this.A[i][j]) continue;
        let classe = "aresta", marcador = "seta";
        if (this.foco != null) {
          if (this.foco === i) { classe += " sai"; marcador = "seta-sai"; }
          else if (this.foco === j) { classe += " entra"; marcador = "seta-entra"; }
          else classe += " apagada";
        }
        const d = i === j ? this.laco(i) : this.curva(i, j, this.A[j][i] === 1);
        novo("path", { d, class: classe, "marker-end": "url(#" + marcador + ")" }, this.camadaArestas);
      }
    }
  }

  curva(i, j, mutua) {
    const a = this.pos[i], b = this.pos[j];
    const dx = b.x - a.x, dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist, uy = dy / dist;
    const curvar = mutua ? 26 : 0;
    const mx = (a.x + b.x) / 2 - uy * curvar;
    const my = (a.y + b.y) / 2 + ux * curvar;
    const dirIni = Math.atan2(my - a.y, mx - a.x);
    const dirFim = Math.atan2(b.y - my, b.x - mx);
    const ri = this.raio(i) + 2, rf = this.raio(j) + 4;
    const x1 = a.x + ri * Math.cos(dirIni), y1 = a.y + ri * Math.sin(dirIni);
    const x2 = b.x - rf * Math.cos(dirFim), y2 = b.y - rf * Math.sin(dirFim);
    return "M" + x1.toFixed(1) + "," + y1.toFixed(1) + " Q" + mx.toFixed(1) + "," + my.toFixed(1) +
      " " + x2.toFixed(1) + "," + y2.toFixed(1);
  }

  laco(i) {
    const p = this.pos[i];
    const r = this.raio(i);
    const ang = p.ang + Math.PI / 2;
    const a1 = ang - 0.55, a2 = ang + 0.55;
    const x1 = p.x + r * Math.cos(a1), y1 = p.y + r * Math.sin(a1);
    const x2 = p.x + (r + 4) * Math.cos(a2), y2 = p.y + (r + 4) * Math.sin(a2);
    const alcance = r + 42;
    const c1x = p.x + alcance * Math.cos(a1 - 0.3), c1y = p.y + alcance * Math.sin(a1 - 0.3);
    const c2x = p.x + alcance * Math.cos(a2 + 0.3), c2y = p.y + alcance * Math.sin(a2 + 0.3);
    return "M" + x1.toFixed(1) + "," + y1.toFixed(1) + " C" + c1x.toFixed(1) + "," + c1y.toFixed(1) + " " +
      c2x.toFixed(1) + "," + c2y.toFixed(1) + " " + x2.toFixed(1) + "," + y2.toFixed(1);
  }

  transicao(de, para, duracao = 420) {
    return new Promise(resolve => {
      const inicio = performance.now();
      const passo = agora => {
        const t = Math.min(1, (agora - inicio) / duracao);
        const s = t * t * (3 - 2 * t);
        this.pesos = para.map((x, i) => (de ? de[i] + (x - de[i]) * s : x));
        this.desenhar();
        if (t < 1) requestAnimationFrame(passo); else resolve();
      };
      requestAnimationFrame(passo);
    });
  }
}
