// Membuat gambar tetap: tech stack, tombol, dan kartu karya serta sertifikat. Jalankan hanya kalau isinya berubah: node skrip/statis.mjs
import { writeFileSync, readFileSync } from "node:fs";
import { W, T, svg, lebar, ikon, logo, LOGO, aman, acak } from "./gambar.mjs";
const tulis = (n, s) => writeFileSync(new URL(`../assets/${n}.svg`, import.meta.url), s);

const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const kontras = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Warna resmi merek. Yang tidak terbaca di atas biru laut memakai warna teks.
const warna = (s) => kontras(LOGO.logo[s].h, W.laut) >= 2.6 ? LOGO.logo[s].h : W.krem;

const NAMA = ["Interface", "Server and data", "AI and data", "Apps and tooling"];
const semua = Object.values(LOGO.grup).flat().map((s) => LOGO.logo[s].n).join(", ");
function stack(hp) {
  const L = hp ? 600 : 1200, tepi = hp ? 32 : 48, kiri = hp ? tepi : 268, u = hp ? 25 : 24, g = hp ? 32 : 30, baris = hp ? 54 : 52;
  let y = hp ? 62 : 74, isi = "", k = 0;
  Object.values(LOGO.grup).forEach((s, i) => {
    isi += T(NAMA[i], tepi, y, hp ? 22 : 21, { w: W.redup }); if (hp) y += 50;
    let x = kiri;
    for (const n of s) {
      const nama = LOGO.logo[n].n, l = g + 12 + lebar(nama, u, "tebal");
      if (x + l > L - tepi) { x = kiri; y += baris; }
      isi += `<g class="lg" style="animation-delay:${(k++ * 0.035).toFixed(2)}s">${logo(n, x, y - g * 0.77, g, warna(n))}${T(nama, x + g + 12, y, u, { f: "tebal" })}</g>`;
      x += l + (hp ? 28 : 34);
    }
    y += hp ? 70 : 76;
  });
  return svg(L, y - (hp ? 34 : 40), isi, { judul: `Tech stack: ${semua}`, css: ".lg{animation:lg .7s ease-out backwards}@keyframes lg{from{opacity:.35;transform:translateY(14px)}}" });
}
tulis("stack", stack(false)); tulis("stack-hp", stack(true));

const UTAMA = { latar: W.oranye, w: "#101f3a" };
/* Tombol mengisi 1/bagi lebar halaman. Celahnya ada di dalam gambar, jadi tepi kiri dan kanan selalu rata dengan kartu. */
function tombol(n, teks, ik, bagi, urut, { latar = W.laut, w = W.krem } = {}) {
  const buat = (hp) => {
    const P = (hp ? 600 : 1200) / bagi, t = hp ? 104 : 72, celah = hp ? 12 : 10, l = P - celah * (bagi - 1) / bagi, x = urut * celah / bagi, u = hp ? 25 : 26, tl = lebar(teks, u, "tebal"), tumpuk = hp && bagi > 1;
    const isi = tumpuk ? ikon(ik, x + l / 2 - 16, 14, 32, w) + T(teks, x + l / 2, 82, u, { f: "tebal", w, a: "tengah" }) : ikon(ik, x + (l - tl - 44) / 2, t / 2 - 16, 32, w) + T(teks, x + (l - tl - 44) / 2 + 44, t / 2 + 9, u, { f: "tebal", w });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${P} ${t}" width="${P}" height="${t}" role="img" aria-label="${teks}"><title>${teks}</title><rect x="${x.toFixed(2)}" width="${l.toFixed(2)}" height="${t}" rx="10" fill="${latar}"/>${isi}</svg>\n`;
  };
  tulis(`tombol-${n}`, buat(false)); tulis(`tombol-${n}-hp`, buat(true));
}
tombol("lihat-cv", "View CV", "visibility", 2, 0, UTAMA); tombol("unduh-cv", "Download CV", "download", 2, 1);
tombol("lihat-portfolio", "View portfolio", "visibility", 2, 0, UTAMA); tombol("unduh-portfolio", "Download portfolio", "download", 2, 1);
tombol("situs", "Open website", "language", 3, 0); tombol("linkedin", "LinkedIn", "open_in_new", 3, 1); tombol("email", "Send email", "mail", 3, 2);
tombol("bintang", "Add my star", "star", 1, 0, UTAMA);

/* Pita keterangan: nama karya, satu baris fungsi, dan gambar kecil yang menjelaskan isinya. */
const pasang = (...n) => (x, y) => `<g transform="translate(${x} ${y})">${n.map((s, i) => logo(s, -78 + i * 92, -32, 64, W.krem)).join("")}</g>`;
const GAMBAR = {
  gis: (x, y) => `<g transform="translate(${x} ${y})">${[76, 52, 28].map((r, i) => `<circle class="rd" style="animation-delay:${i * -0.8}s" r="${r}" fill="none" stroke="${W.toska}" stroke-width="3"/>`).join("")}<path class="rt" pathLength="1" d="M0 0L18-20L40-14L58-44" fill="none" stroke="${W.oranye}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle r="9" fill="${W.krem}"/><circle cx="58" cy="-44" r="8" fill="${W.oranye}"/></g>`,
  pkm: (x, y) => { const r = acak(9); return `<g transform="translate(${x} ${y})">${Array.from({ length: 16 }, () => `<circle cx="${(r() * 260 - 130).toFixed(0)}" cy="${(r() * 150 - 78).toFixed(0)}" r="1.4" fill="${W.krem}" opacity=".6"/>`).join("")}<circle r="44" fill="${W.toska}"/>${[-28, 28].map((d, i) => `<g transform="rotate(${d}) scale(1 .42)"><circle r="88" fill="none" stroke="${W.krem}" stroke-width="1.5" opacity=".55"/><g class="or" style="animation-duration:${9 + i * 4}s">${[0, 120, 240].map((q) => `<circle cx="${(88 * Math.cos(q * Math.PI / 180)).toFixed(1)}" cy="${(88 * Math.sin(q * Math.PI / 180)).toFixed(1)}" r="7" fill="${W.oranye}"/>`).join("")}</g></g>`).join("")}</g>`; },
  abi: pasang("nextdotjs", "prisma"),
  bisindo: pasang("mediapipe", "onnx"),
  berkas: pasang("react", "flask"),
};
/* Semua kartu 1200 x 300, dan 600 x 300 di ponsel, sama dengan panel langsung. */
function pita(n, nama, baris) {
  const css = ".rd{animation:rd 2.4s ease-in-out infinite alternate}@keyframes rd{from{opacity:.3}}.rt{stroke-dasharray:1;animation:rt 4s ease-in-out infinite alternate}@keyframes rt{from{stroke-dashoffset:1}}.or{animation:or 9s linear infinite}@keyframes or{to{transform:rotate(360deg)}}", judul = `${nama}. ${baris.join(" ")}`;
  const g = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${GAMBAR[n](0, 0)}</g>`;
  tulis(`pita-${n}`, svg(1200, 300, `${T(nama, 48, 128, 52, { f: "judul" })}${baris.map((s, i) => T(s, 48, 180 + i * 38, 28, { maks: 800 })).join("")}${g(1006, 150, 1.45)}`, { judul, css }));
  tulis(`pita-${n}-hp`, svg(600, 300, `${T(nama, 32, 58, 33, { f: "judul", maks: 540 })}${baris.map((s, i) => T(s, 32, 98 + i * 32, 23.5, { maks: 540 })).join("")}${g(480, 214, 0.9)}`, { judul, css }));
}
pita("bisindo", "BISINDO Lens", ["A camera tool for the Indonesian Sign", "Language alphabet. Runs in the browser."]);
pita("berkas", "Berkas", ["A workspace that arranges public traces", "into a graph. Interface demo."]);
pita("gis", "GIS SPPG Mataram", ["A map of schools and public nutrition kitchens", "in Mataram. Team of three."]);
pita("abi", "Internship, PT Abi Group", ["The company website, from interface to server.", "January to February 2026."]);
pita("pkm", "PKM-GFT incentive 2026", ["A written proposal for nanosatellites", "that monitor Indonesia's atmosphere."]);

/* Nama kelas diterjemahkan. Gambar sertifikatnya tetap asli. */
[["Beginner Back-End", "with JavaScript", "7 November 2025", "0LZ05J3D3X65"], ["AWS Cloud and", "Gen AI Basics", "27 September 2025", "KEXL2LQ4WZG2"], ["JavaScript", "Programming Basics", "2 October 2025", "QLZ96N187Z5D"], ["Web Programming", "Basics", "15 March 2025", "MRZMNRY1LPYQ"]].forEach(([a, b, tgl, id], i) => {
  const g = `data:image/webp;base64,${readFileSync(new URL(`../assets/sertifikat/${i + 1}.webp`, import.meta.url)).toString("base64")}`, judul = `${a} ${b}, Dicoding, ${tgl}, ${id}`;
  const foto = (x, y, l) => `<image href="${g}" x="${x}" y="${y}" width="${l}" height="${(l * 0.7075).toFixed(1)}"/>`;
  tulis(`sertifikat-${i + 1}`, svg(1200, 300, `${foto(48, 32, 333.6)}${T(a, 424, 104, 46, { f: "judul" })}${T(b, 424, 156, 46, { f: "judul" })}${T(`Dicoding, ${tgl}`, 424, 208, 28)}${T(id, 424, 246, 24, { w: W.redup })}`, { judul }));
  tulis(`sertifikat-${i + 1}-hp`, svg(600, 300, `${T(a, 32, 56, 32, { f: "judul" })}${T(b, 32, 92, 32, { f: "judul" })}${foto(32, 116, 220)}${T("Dicoding", 276, 168, 24, { f: "tebal" })}${T(tgl, 276, 200, 24)}${T(id, 276, 232, 22, { w: W.redup })}`, { judul }));
});
console.log(aman(`${Object.keys(LOGO.logo).length} logo`));
