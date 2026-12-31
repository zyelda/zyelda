// Membuat gambar tetap: tech stack, tombol, dan pilihan bahasa. Jalankan hanya kalau isinya berubah: node skrip/statis.mjs
import { writeFileSync } from "node:fs";
import { W, T, svg, lebar, ikon, logo, LOGO, aman, acak } from "./gambar.mjs";
const tulis = (n, s) => writeFileSync(new URL(`../assets/${n}.svg`, import.meta.url), s);

const lum = (h) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const kontras = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Warna resmi merek. Yang tidak terbaca di atas biru laut memakai warna teks.
const warna = (s) => kontras(LOGO.logo[s].h, W.laut) >= 2.6 ? LOGO.logo[s].h : W.krem;

const NAMA = { id: Object.keys(LOGO.grup), en: ["Interface", "Server and data", "AI and data", "Apps and tooling"] };
const semua = Object.values(LOGO.grup).flat().map((s) => LOGO.logo[s].n).join(", ");
function stack(b, hp) {
  const L = hp ? 600 : 1200, tepi = hp ? 32 : 48, kiri = hp ? tepi : 268, u = hp ? 25 : 24, g = hp ? 32 : 30, baris = hp ? 54 : 52;
  let y = hp ? 62 : 74, isi = "", k = 0;
  Object.values(LOGO.grup).forEach((s, i) => {
    isi += T(NAMA[b][i], tepi, y, hp ? 22 : 21, { w: W.redup }); if (hp) y += 50;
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
for (const b of ["id", "en"]) { tulis(`stack-${b}`, stack(b, false)); tulis(`stack-${b}-hp`, stack(b, true)); }

function tombol(n, teks, ik, { latar = W.laut, w = W.krem } = {}) {
  const l = Math.round((ik ? 54 : 22) + lebar(teks, 20, "tebal") + 22);
  tulis(`tombol-${n}`, svg(l, 52, `${ik ? ikon(ik, 20, 14, 24, w) : ""}${T(teks, ik ? 54 : 22, 33, 20, { f: "tebal", w })}`, { judul: teks, latar, r: 7 }));
}
const UTAMA = { latar: W.oranye, w: "#101f3a" };
for (const [b, t] of Object.entries({
  id: ["Lihat CV", "Unduh CV", "Lihat Portfolio", "Unduh Portfolio", "Buka situs", "Kirim email", "Tambahkan bintang saya"],
  en: ["View CV", "Download CV", "View portfolio", "Download portfolio", "Open website", "Send email", "Add my star"] })) {
  tombol(`lihat-cv-${b}`, t[0], "visibility", UTAMA); tombol(`unduh-cv-${b}`, t[1], "download");
  tombol(`lihat-portfolio-${b}`, t[2], "visibility", UTAMA); tombol(`unduh-portfolio-${b}`, t[3], "download");
  tombol(`situs-${b}`, t[4], "language"); tombol(`email-${b}`, t[5], "mail"); tombol(`bintang-${b}`, t[6], "star", UTAMA);
}
tombol("linkedin", "LinkedIn", "open_in_new"); tombol("bahasa-id", "ID  Bahasa Indonesia", "translate"); tombol("bahasa-en", "EN  English", "translate");

/* Pita keterangan: nama karya, satu baris fungsi, dan gambar kecil yang menjelaskan isinya. */
const GAMBAR = {
  garis: "",
  gis: (x, y) => `<g transform="translate(${x} ${y})">${[76, 52, 28].map((r, i) => `<circle class="rd" style="animation-delay:${i * -0.8}s" r="${r}" fill="none" stroke="${W.toska}" stroke-width="3"/>`).join("")}<path class="rt" pathLength="1" d="M0 0L18-20L40-14L58-44" fill="none" stroke="${W.oranye}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle r="9" fill="${W.krem}"/><circle cx="58" cy="-44" r="8" fill="${W.oranye}"/></g>`,
  pkm: (x, y) => { const r = acak(9); return `<g transform="translate(${x} ${y})">${Array.from({ length: 16 }, () => `<circle cx="${(r() * 260 - 130).toFixed(0)}" cy="${(r() * 150 - 78).toFixed(0)}" r="1.4" fill="${W.krem}" opacity=".6"/>`).join("")}<circle r="44" fill="${W.toska}"/>${[-28, 28].map((d, i) => `<g transform="rotate(${d}) scale(1 .42)"><circle r="88" fill="none" stroke="${W.krem}" stroke-width="1.5" opacity=".55"/><g class="or" style="animation-duration:${9 + i * 4}s">${[0, 120, 240].map((q) => `<circle cx="${(88 * Math.cos(q * Math.PI / 180)).toFixed(1)}" cy="${(88 * Math.sin(q * Math.PI / 180)).toFixed(1)}" r="7" fill="${W.oranye}"/>`).join("")}</g></g>`).join("")}</g>`; },
  abi: (x, y) => `<g transform="translate(${x} ${y})">${["nextdotjs", "prisma"].filter((s) => LOGO.logo[s]).map((s, i) => logo(s, -78 + i * 92, -32, 64, W.krem)).join("")}</g>`,
};
function pita(n, b, nama, baris) {
  const g = GAMBAR[n], css = ".rd{animation:rd 2.4s ease-in-out infinite alternate}@keyframes rd{from{opacity:.3}}.rt{stroke-dasharray:1;animation:rt 4s ease-in-out infinite alternate}@keyframes rt{from{stroke-dashoffset:1}}.or{animation:or 9s linear infinite}@keyframes or{to{transform:rotate(360deg)}}", judul = `${nama}. ${baris.join(" ")}`;
  const t = g ? 176 : 124;
  tulis(`pita-${n}-${b}`, svg(1200, t, `${T(nama, 40, g ? 70 : 54, 34, { f: "judul" })}${T(baris.join(" "), 40, g ? 116 : 94, 24, { maks: g ? 880 : 1120 })}${g ? g(1070, 88) : ""}`, { judul, css }));
  tulis(`pita-${n}-${b}-hp`, svg(600, g ? 348 : 158, `${T(nama, 32, 58, 32, { f: "judul", maks: 540 })}${baris.map((s, i) => T(s, 32, 98 + i * 32, 23.5, { maks: 540 })).join("")}${g ? g(170, 240) : ""}`, { judul, css }));
}
pita("garis", "id", "Garis Rinjani", ["Peta 3D Lombok dengan cuaca dan gempa", "dari BMKG."]); pita("garis", "en", "Garis Rinjani", ["A 3D map of Lombok with weather", "and earthquakes from BMKG."]);
pita("gis", "id", "GIS SPPG Mataram", ["Peta sekolah dan dapur gizi di Mataram.", "Dikerjakan bertiga."]); pita("gis", "en", "GIS SPPG Mataram", ["A map of schools and public nutrition kitchens", "in Mataram. Team of three."]);
pita("abi", "id", "Magang, PT Abi Group", ["Situs perusahaan dari tampilan sampai server.", "Januari sampai Februari 2026."]); pita("abi", "en", "Internship, PT Abi Group", ["The company website, from interface to server.", "January to February 2026."]);
pita("pkm", "id", "Insentif PKM-GFT 2026", ["Gagasan tertulis tentang konstelasi nanosatelit", "yang memantau atmosfer Indonesia."]); pita("pkm", "en", "PKM-GFT incentive 2026", ["A written proposal for nanosatellites", "that monitor Indonesia's atmosphere."]);
console.log(aman(`${Object.keys(LOGO.logo).length} logo`));
