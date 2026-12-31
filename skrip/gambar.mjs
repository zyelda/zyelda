// Alat gambar bersama. Teks diubah menjadi bentuk (path) karena SVG di README tidak bisa memuat font.
import { readFileSync } from "node:fs";
const baca = (n) => JSON.parse(readFileSync(new URL(n, import.meta.url)));
const HURUF = baca("huruf.json"), IKON = baca("ikon.json");
export const BENTANG = baca("bentang.json"), LOGO = baca("logo.json");

export const W = { laut: "#16305a", malam: "#0b1a36", krem: "#f0e6cf", oranye: "#dd931f", tua: "#c67a17", merah: "#b23a35", toska: "#7db8a4", redup: "#b9bfc4", sela: "#24406e" };
export const aman = (s) => String(s).replace(/[<>&"']/g, (c) => `&#${c.charCodeAt(0)};`);
const b = (n) => Math.round(n * 10) / 10;

export function lebar(s, ukuran, f = "teks") {
  const H = HURUF[f]; let x = 0;
  [...s].forEach((c, i, a) => { x += (H.g[c]?.[0] ?? 600) + (H.k[c + a[i + 1]] ?? 0); });
  return x * ukuran / 1000;
}
export function potong(s, ukuran, f, maks) {
  if (lebar(s, ukuran, f) <= maks) return s;
  let t = [...s]; while (t.length && lebar(t.join("").trimEnd() + "...", ukuran, f) > maks) t.pop();
  return t.join("").trimEnd() + "...";
}
export function T(s, x, y, ukuran, { f = "teks", w = W.krem, a = "awal", maks = 0, attr = "" } = {}) {
  s = String(s); if (maks) s = potong(s, ukuran, f, maks);
  const H = HURUF[f], k = ukuran / 1000, L = lebar(s, ukuran, f);
  if (a === "akhir") x -= L; if (a === "tengah") x -= L / 2;
  // Aksara di luar Latin (misalnya judul lagu Jepang) memakai font bawaan perangkat.
  if ([...s].some((c) => !H.g[c])) return `<text x="${b(x)}" y="${b(y)}" font-size="${ukuran}" font-family="sans-serif" font-weight="${f === "teks" ? 500 : 700}" fill="${w}">${aman(s)}</text>`;
  let d = "", p = 0;
  [...s].forEach((c, i, r) => {
    d += H.g[c][1].replace(/(-?\d+) (-?\d+)/g, (_, u, v) => `${b(x + (p + +u) * k)} ${b(y - v * k)}`);
    p += H.g[c][0] + (H.k[c + r[i + 1]] ?? 0);
  });
  return `<path d="${d}" fill="${w}"${attr}/>`;
}
export const ikon = (n, x, y, u, w) => { const [v, d] = IKON[n], [a, c, l] = v.split(" ").map(Number), k = u / l; return `<path transform="translate(${b(x - a * k)} ${b(y - c * k)}) scale(${(k).toFixed(4)})" d="${d}" fill="${w}"/>`; };
export const logo = (n, x, y, u, w) => `<path transform="translate(${b(x)} ${b(y)}) scale(${(u / 24).toFixed(3)})" d="${LOGO.logo[n].p}" fill="${w}"/>`;

const DIAM = "@media(prefers-reduced-motion:reduce){*{animation:none!important}}";
export const svg = (l, t, isi, { judul, latar = W.laut, css = "", r = 10 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${t}" width="${l}" height="${t}" role="img" aria-label="${aman(judul)}"><title>${aman(judul)}</title><style>${css}${DIAM}</style><clipPath id="tepi"><rect width="${l}" height="${t}" rx="${r}"/></clipPath><g clip-path="url(#tepi)"><rect width="${l}" height="${t}" fill="${latar}"/>${isi}</g></svg>\n`;

export const siluet = (a, x0, l, dasar, tinggi) => { const m = Math.max(...a); return a.map((v, i) => [b(x0 + i * l / (a.length - 1)), b(dasar - v / m * tinggi)]); };
export const jalur = (p) => "M" + p.map((q) => q.join(" ")).join("L");

/* Fase bulan dari bulan baru 6 Januari 2000 18.14 UTC. 0 baru, 0,5 purnama. */
export const faseBulan = (t) => { const f = ((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1; return f < 0 ? f + 1 : f; };
export function bulan(cx, cy, r, f, terang = W.krem, gelap = "#1c3158") {
  const k = Math.cos(2 * Math.PI * f), naik = f < 0.5, s = naik ? 1 : 0;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${gelap}"/><path d="M${cx} ${cy - r}A${r} ${r} 0 0 ${s} ${cx} ${cy + r}A${b(Math.abs(k) * r)} ${r} 0 0 ${(k > 0) === naik ? 0 : 1} ${cx} ${cy - r}Z" fill="${terang}"/>`;
}
export const acak = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const awan = (x, y, s, i, w = W.krem) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="aw" style="animation-delay:-${i * 7}s" d="M0 40C-26 40-30 8-4 6C-2-20 34-28 48-8C62-34 108-28 110 0C140-6 156 34 126 40Z" fill="${w}"/></g>`;
