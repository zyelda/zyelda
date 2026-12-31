// Pemandangan yang dipakai header dan langit pengunjung.
import { W, T, BENTANG, siluet, jalur, bulan, faseBulan, acak, awan, svg } from "./gambar.mjs";

export function rinjani({ siang = true, tutupan = 40, waktu = Date.now() } = {}) {
  const g = siang ? W : { ...W, oranye: "#b57a22", tua: "#94601a", toska: "#5f9486", krem: "#c9c6bd" }, latar = siang ? W.laut : W.malam;
  const p = siluet(BENTANG.masbagik, 330, 1010, 470, 262), m = Math.max(...BENTANG.masbagik), r = acak(11);
  const lekuk = [[98, 0], [123, 1], [183, 0], [262, 1], [308, 0], [340, 1]].map(([i, k]) => Array.from({ length: k ? 3 : 2 }, (_, j) => {
    const s = j - 1 + (k ? 0 : 0.5), h = (70 + BENTANG.masbagik[i] / m * 95) * (1 - Math.abs(s) * 0.28), X = p[i][0] + s * 13, Y = p[i][1] + 12 + Math.abs(s) * 15, q = s * 30 + (k ? 8 : -6), w = k ? 8 : 6, n = (v) => v.toFixed(1);
    return `<path d="M${n(X)} ${n(Y)}C${n(X + q * 0.2 + w)} ${n(Y + h * 0.3)} ${n(X + q - w)} ${n(Y + h * 0.6)} ${n(X + q * 1.3)} ${n(Y + h)}C${n(X + q - w * 2.4)} ${n(Y + h * 0.62)} ${n(X + q * 0.2 - w)} ${n(Y + h * 0.3)} ${n(X)} ${n(Y)}Z" fill="${latar}"/>`;
  }).join("")).join("");
  const badan = `${jalur(p)}L1340 540L330 540Z`;
  const langit = siang
    ? `<circle cx="805" cy="238" r="205" fill="${W.merah}"/>${[[700, 130], [752, 82], [884, 96], [940, 160]].map(([x, y], i) => `<path class="kl" style="animation-delay:-${i}s" d="M${x} ${y - 8}l3 6 7 2-7 3-3 7-3-7-7-3 7-2Z" fill="${W.laut}"/>`).join("")}`
    : `${Array.from({ length: 90 }, (_, i) => `<circle${i % 5 ? "" : ` class="kl" style="animation-delay:-${i % 7}s"`} cx="${(r() * 1200).toFixed(0)}" cy="${(r() * 330).toFixed(0)}" r="${(0.7 + r() * 1.5).toFixed(1)}" fill="${W.krem}" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`).join("")}${bulan(870, 120, 62, faseBulan(waktu))}`;
  const semuaAwan = [[905, 62, 1.1], [1030, 165, 0.8], [395, 345, 0.8], [560, 60, 0.6], [1000, 250, 0.7]];
  const banyak = tutupan < 12 ? 1 : tutupan < 45 ? 3 : tutupan < 80 ? 4 : 5;
  return { latar, isi: `${langit}${semuaAwan.slice(0, banyak).filter((_, i) => i !== 2).map((a, i) => awan(...a, i, g.krem)).join("")}
<path d="M-10 540L-10 466Q200 466 330 ${p[0][1]}${jalur(p).replace("M", "L")}L1340 540Z" fill="${g.oranye}"/><clipPath id="gn"><path d="${badan}"/></clipPath><g clip-path="url(#gn)"><path transform="translate(58 34)" d="${badan}" fill="${g.tua}"/>${lekuk}</g>
<path d="M-10 480L-10 430Q230 392 470 436T860 424T1210 412L1210 480Z" fill="${latar}"/>
${[[560, 1], [636, 1.35], [716, 1]].map(([x, s]) => `<g transform="translate(${x} 446) scale(${s})"><path d="M-46 14Q-14-26 0-62Q16-26 46 14Z" fill="${g.toska}"/><path d="M-17-24Q-6-40 0-62Q8-40 18-24L8-31 0-20-8-31Z" fill="${g.krem}"/></g>`).join("")}${banyak > 2 ? awan(395, 345, 0.8, 3, g.krem) : ""}` };
}
export const GERAK_LANGIT = ".aw{animation:aw 26s ease-in-out infinite alternate}@keyframes aw{to{transform:translateX(46px)}}.kl{animation:kl 3.4s ease-in-out infinite alternate}@keyframes kl{from{opacity:.25}}";

export function header(k) {
  const a = rinjani(k), nama = (s, y, i) => T(s, 60, y, 78, { f: "judul", attr: ` class="nm" pathLength="1" stroke="${W.krem}" stroke-width="1.6" style="animation-delay:${i}s"` });
  return svg(1200, 460, `${a.isi}${nama("Aditias", 112, 0.2)}${nama("Zulmatoriq", 192, 0.9)}`, { judul: "Aditias Zulmatoriq", latar: a.latar,
    css: `${GERAK_LANGIT}.nm{animation:nm 2.6s ease-out backwards}@keyframes nm{from{stroke-dasharray:1;stroke-dashoffset:1;fill-opacity:0}70%{stroke-dasharray:1;stroke-dashoffset:0;fill-opacity:0}to{stroke-dasharray:1;stroke-dashoffset:0;fill-opacity:1}}` });
}
