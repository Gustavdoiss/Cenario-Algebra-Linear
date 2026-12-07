export const $ = id => document.getElementById(id);

export const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function fmt5(n) {
  let r = Number(n).toFixed(5);
  if (/^-0\.0+$/.test(r)) r = r.slice(1);
  return r.replace(".", ",");
}

export const fmtInt = n => String(Math.round(n));

export const vecInt = v => "(" + v.map(fmtInt).join(", ") + ")";

export const vec5 = v => "(" + v.map(fmt5).join("; ") + ")";

export function listarSites(sites) {
  if (sites.length === 1) return String(sites[0]);
  return sites.slice(0, -1).join(", ") + " e " + sites[sites.length - 1];
}

export function matHtml(M) {
  const m = M[0].length;
  let s = '<span class="mx" style="grid-template-columns:repeat(' + m + ',auto)">';
  M.forEach(linha => linha.forEach(x => { s += "<i>" + fmtInt(x) + "</i>"; }));
  return s + "</span>";
}

const PALAVRAS = new Set(("public private protected static final class return new if else for while do " +
  "throw throws try catch void double int boolean char long float true false null this import").split(" "));

export function javaHtml(codigo) {
  const re = /(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])')|(\b\d+(?:\.\d+)?(?:e-?\d+)?\b)|([A-Za-z_]\w*)/g;
  let out = "", ultimo = 0, m;
  while ((m = re.exec(codigo))) {
    out += esc(codigo.slice(ultimo, m.index));
    const t = esc(m[0]);
    if (m[1]) out += '<span class="co">' + t + "</span>";
    else if (m[2] || m[3]) out += '<span class="st">' + t + "</span>";
    else if (m[4]) out += '<span class="nu">' + t + "</span>";
    else if (PALAVRAS.has(m[0])) out += '<span class="kw">' + t + "</span>";
    else if (/^[A-Z]/.test(m[0])) out += '<span class="tp">' + t + "</span>";
    else out += t;
    ultimo = re.lastIndex;
  }
  return out + esc(codigo.slice(ultimo));
}

export const blocoJava = trecho =>
  '<span class="arquivo">' + esc(trecho.arquivo) + " · linha " + trecho.linhaInicial + "</span>" +
  '<pre class="java"><code>' + javaHtml(trecho.codigo) + "</code></pre>";

export function debounce(fn, ms = 150) {
  let id = 0;
  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };
}
