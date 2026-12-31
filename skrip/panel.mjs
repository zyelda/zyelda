// Membuat semua panel langsung untuk README. Dijalankan GitHub Actions: node skrip/panel.mjs <folder hasil>
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { W, T, svg, lebar, siluet, jalur, bulan, faseBulan, acak, BENTANG, aman } from "./gambar.mjs";
import { header, GERAK_LANGIT } from "./adegan.mjs";

const keluar = process.argv[2] ?? "dist";
mkdirSync(keluar, { recursive: true });
const AKUN = "zyelda", SEKARANG = new Date();
const json = async (u, o = {}) => { const r = await fetch(u, { signal: AbortSignal.timeout(12000), headers: { "user-agent": "readme-panel", ...o } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.json(); };

/* ---------- Data. Kalau satu sumber gagal, data terakhir yang berhasil dipakai lagi. ---------- */
const lama = existsSync(`${keluar}/data.json`) ? JSON.parse(readFileSync(`${keluar}/data.json`, "utf8")) : {};
const sampul = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); const t = r.headers.get("content-type") ?? ""; if (!r.ok || !/^image\/(jpeg|png|webp)/.test(t)) return null; const d = Buffer.from(await r.arrayBuffer()); return d.length < 300000 ? `data:${t.split(";")[0]};base64,${d.toString("base64")}` : null; };
const sumber = {
  async musik() { const { lagu } = await json("https://zulmatoriq.vercel.app/api/musik"); if (!lagu?.judul) throw new Error("belum ada lagu"); return { judul: lagu.judul, artis: lagu.artis, gambar: lagu.sampul?.startsWith("https://") ? await sampul(lagu.sampul).catch(() => null) : null }; },
  async kode() { const k = await json("https://zulmatoriq.vercel.app/api/kode"); if (!k.bahasa?.length) throw new Error("belum ada data coding"); return k; },
  async cuaca() { const c = (await json("https://api.open-meteo.com/v1/forecast?latitude=-8.5833&longitude=116.1167&current=temperature_2m,cloud_cover,is_day,weather_code,relative_humidity_2m&timezone=Asia%2FMakassar")).current; return { suhu: c.temperature_2m, awan: c.cloud_cover, siang: c.is_day === 1, kode: c.weather_code, lembap: c.relative_humidity_2m }; },
  async hari() { const h = (await json(`https://github-contributions-api.jogruber.de/v4/${AKUN}?y=last`)).contributions, akhir = new Date(+SEKARANG + 8 * 36e5).toISOString().slice(0, 10); return h.filter((d) => d.date <= akhir).map((d) => [d.date, d.count]); },
  async repo() { return (await json(`https://api.github.com/users/${AKUN}`, process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})).public_repos; },
};
const data = {};
await Promise.all(Object.entries(sumber).map(async ([n, f]) => {
  try { data[n] = await f(); } catch (e) { console.warn(`${n}: ${e.message}. ${lama[n] ? "Memakai data terakhir." : "Belum ada data."}`); if (lama[n]) data[n] = lama[n]; }
}));
writeFileSync(`${keluar}/data.json`, JSON.stringify(data));
const tamu = JSON.parse(readFileSync(new URL("../data/bintang.json", import.meta.url)));

/* ---------- Bahasa ---------- */
const ID = { kode: "id", angka: "id-ID", putar: "Terakhir diputar", ngoding: "Bahasa coding, 7 hari terakhir", jam: "jam", menit: "menit", lombok: "Mataram, Lombok", lembap: "Lembap", setahun: "kontribusi dalam setahun", runtun: "hari beruntun terpanjang", aktif: "hari aktif", repo: "repo publik", kota: "Setahun kontribusi", kotaKet: "Satu balok adalah satu hari", langit: "Langit pengunjung", kosong: "Belum ada bintang tamu. Tempat pertama masih terbuka.", tamu: (n) => `${n} bintang tamu`, gagal: "Data belum terbaca", lain: "Lainnya",
  fase: ["Bulan baru", "Sabit awal", "Kuartal awal", "Cembung awal", "Purnama", "Cembung akhir", "Kuartal akhir", "Sabit akhir"], cuaca: ["Cerah", "Berawan sebagian", "Berawan", "Kabut", "Gerimis", "Hujan", "Hujan deras", "Badai petir"] };
const EN = { kode: "en", angka: "en-GB", putar: "Last played", ngoding: "Coding languages, last 7 days", jam: "h", menit: "min", lombok: "Mataram, Lombok", lembap: "Humidity", setahun: "contributions in a year", runtun: "day longest streak", aktif: "active days", repo: "public repos", kota: "A year of contributions", kotaKet: "Each block is one day", langit: "Visitors' sky", kosong: "No guest stars yet. The first spot is open.", tamu: (n) => `${n} guest ${n === 1 ? "star" : "stars"}`, gagal: "Data not available yet", lain: "Other",
  fase: ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"], cuaca: ["Clear", "Partly cloudy", "Cloudy", "Fog", "Drizzle", "Rain", "Heavy rain", "Thunderstorm"] };
const jenisCuaca = (k) => k === 0 ? 0 : k <= 2 ? 1 : k === 3 ? 2 : k <= 48 ? 3 : k <= 57 ? 4 : [65, 67, 82].includes(k) ? 6 : k >= 95 ? 7 : 5;
const waktu = (L) => new Intl.DateTimeFormat(L.angka, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Makassar" }).format(SEKARANG).replace(",", "").replace(/ pukul /, " ") + " WITA";
const kosong = (L, judul) => svg(600, 300, T(judul, 32, 54, 24, { f: "tebal" }) + T(L.gagal, 32, 160, 24, { w: W.redup }), { judul: `${judul}: ${L.gagal}` });

/* ---------- Panel ---------- */
function musik(L) {
  const m = data.musik; if (!m) return kosong(L, L.putar);
  const r = acak(23), x = m.gambar ? 262 : 32, l = 568 - x, u = lebar(m.judul, 34, "judul") > l ? 27 : 34;
  const batang = Array.from({ length: Math.floor(l / 14) }, (_, i) => { const h = 18 + r() * 52; return `<rect class="eq" style="animation-delay:-${(r() * 1.4).toFixed(2)}s;animation-duration:${(0.7 + r() * 0.7).toFixed(2)}s" x="${x + i * 14}" y="${(252 - h).toFixed(1)}" width="9" height="${h.toFixed(1)}" fill="${W.oranye}"/>`; }).join("");
  return svg(600, 300, `${m.gambar ? `<image href="${m.gambar}" x="32" y="48" width="204" height="204" preserveAspectRatio="xMidYMid slice"/>` : ""}${T(L.putar, x, 66, 20, { w: W.redup })}${T(m.judul, x, 110, u, { f: "judul", maks: l })}${T(m.artis, x, 144, 23, { maks: l })}${batang}`,
    { judul: `${L.putar}: ${m.judul}, ${m.artis}`, css: ".eq{transform-box:fill-box;transform-origin:bottom;animation:eq 1s ease-in-out infinite alternate}@keyframes eq{from{transform:scaleY(.3)}}" });
}
function ngoding(L) {
  const k = data.kode; if (!k) return kosong(L, L.ngoding);
  const lima = k.bahasa.slice(0, 5), maks = lima[0].persen, p = (v) => `${Math.round(v)}%`, lama = k.menit ? `${Math.floor(k.menit / 60)} ${L.jam} ${k.menit % 60} ${L.menit}` : "";
  return svg(600, 300, `${T(L.ngoding, 32, 54, 20, { w: W.redup })}${lama ? T(lama, 568, 54, 20, { f: "tebal", a: "akhir" }) : ""}${lima.map((b, i) => { const y = 98 + i * 41; return `${T(b.nama, 32, y + 7, 22, { f: "tebal", maks: 150 })}<rect x="196" y="${y - 10}" width="304" height="20" fill="${W.sela}"/><rect class="tb" style="animation-delay:${i * 0.12}s" x="196" y="${y - 10}" width="${(304 * b.persen / maks).toFixed(1)}" height="20" fill="${W.oranye}"/>${T(p(b.persen), 568, y + 7, 22, { a: "akhir" })}`; }).join("")}`,
    { judul: `${L.ngoding}: ${lima.map((b) => `${b.nama} ${p(b.persen)}`).join(", ")}`, css: ".tb{transform-box:fill-box;transform-origin:left;animation:tb 1.2s cubic-bezier(.2,.8,.2,1) backwards}@keyframes tb{from{transform:scaleX(.25)}}" });
}
function lombok(L) {
  const c = data.cuaca; if (!c) return kosong(L, L.lombok);
  const f = faseBulan(+SEKARANG), n = jenisCuaca(c.kode), fase = L.fase[Math.round(f * 8) % 8], suhu = `${Math.round(c.suhu)}°`, r = acak(5);
  const p = siluet(BENTANG.mataram, -4, 608, 296, 66), hujan = n >= 4 ? Array.from({ length: 26 }, () => `<path class="hj" style="animation-delay:-${(r() * 1.2).toFixed(2)}s" d="M${(320 + r() * 270).toFixed(0)} ${(176 + r() * 60).toFixed(0)}l-5 20" stroke="${W.toska}" stroke-width="2.4" stroke-linecap="round"/>`).join("") : "";
  const benda = c.siang ? `<circle cx="486" cy="138" r="54" fill="${W.merah}"/>` : bulan(486, 138, 52, f);
  return svg(600, 300, `${c.siang ? "" : Array.from({ length: 30 }, () => `<circle cx="${(r() * 600).toFixed(0)}" cy="${(r() * 210).toFixed(0)}" r="1.4" fill="${W.krem}" opacity=".6"/>`).join("")}${benda}${n ? `<g transform="translate(${n === 1 ? 505 : 446} 156) scale(.86)"><path class="aw" d="M0 40C-26 40-30 8-4 6C-2-20 34-28 48-8C62-34 108-28 110 0C140-6 156 34 126 40Z" fill="${c.siang ? W.krem : "#8f99a8"}"/></g>` : ""}${hujan}<path d="${jalur(p)}L600 310L0 310Z" fill="${W.oranye}"/>
${T(L.lombok, 32, 54, 20, { w: W.redup })}${T(suhu, 30, 136, 82, { f: "judul" })}${T(L.cuaca[n], 32, 172, 24, { f: "tebal" })}${T(`${fase}. ${L.lembap} ${c.lembap}%`, 32, 202, 20)}${T(waktu(L), 568, 54, 20, { a: "akhir" })}`,
    { judul: `${L.lombok}: ${suhu}C, ${L.cuaca[n]}, ${fase}, ${waktu(L)}`, latar: c.siang ? W.laut : W.malam, css: `${GERAK_LANGIT.replace("46px", "18px")}.hj{animation:hj 1.1s linear infinite}@keyframes hj{from{transform:translate(12px,-46px);opacity:0}30%{opacity:1}to{transform:translate(-8px,32px);opacity:0}}` });
}
function hitung() {
  const h = data.hari ?? []; let r = 0, maks = 0;
  for (const [, n] of h) { r = n ? r + 1 : 0; maks = Math.max(maks, r); }
  const pekan = []; h.forEach(([, n], i) => { pekan[Math.floor(i / 7)] = (pekan[Math.floor(i / 7)] ?? 0) + n; });
  return { total: h.reduce((s, d) => s + d[1], 0), aktif: h.filter((d) => d[1]).length, runtun: maks, pekan };
}
function github(L) {
  if (!data.hari) return kosong(L, "GitHub");
  const s = hitung(), mx = Math.max(...s.pekan, 1), l = 536 / s.pekan.length, angka = s.total.toLocaleString(L.angka);
  const kecil = [[s.runtun, L.runtun], [s.aktif, L.aktif], ...(data.repo ? [[data.repo, L.repo]] : [])];
  let x = 32; const baris = kecil.map(([n, t]) => { const a = T(n, x, 282, 24, { f: "judul" }), w = lebar(String(n), 24, "judul") + 7, b = T(t, x + w, 281, 16.5, { w: W.krem }); x += w + lebar(t, 16.5) + 20; return a + b; }).join("");
  return svg(600, 300, `${T(angka, 30, 108, 82, { f: "judul" })}${T(L.setahun, 44 + lebar(angka, 82, "judul"), 106, 22)}${s.pekan.map((n, i) => { const h = n ? 8 + 96 * n / mx : 3; return `<rect class="pk" style="animation-delay:${(i * 0.018).toFixed(2)}s" x="${(32 + i * l).toFixed(1)}" y="${(240 - h).toFixed(1)}" width="${(l - 2.5).toFixed(1)}" height="${h.toFixed(1)}" fill="${n ? W.oranye : W.sela}"/>`; }).join("")}${baris}`,
    { judul: `GitHub: ${angka} ${L.setahun}, ${kecil.map((k) => k.join(" ")).join(", ")}`, css: ".pk{transform-box:fill-box;transform-origin:bottom;animation:pk .9s cubic-bezier(.2,.8,.2,1) backwards}@keyframes pk{from{transform:scaleY(.25)}}" });
}
function kota(L, hp) {
  if (!data.hari) return kosong(L, L.kota);
  const h = data.hari, mx = Math.max(...h.map((d) => d[1]), 1), a = 17.4, b = 5.1, n = (v) => +v.toFixed(1), geser = new Date(h[0][0]).getUTCDay();
  const kotak = h.map(([, v], i) => ({ w: Math.floor((i + geser) / 7), d: (i + geser) % 7, v })).sort((p, q) => p.w + p.d - q.w - q.d || p.w - q.w);
  const isi = kotak.map(({ w, d, v }) => {
    const x = 126 + (w - d) * a, y = 150 + (w + d) * b, t = v ? 16 + 150 * Math.sqrt(v / mx) : 0, g = 0.88, A = a * g, B = b * g;
    const atas = (z) => `M${n(x)} ${n(y - B - z)}L${n(x + A)} ${n(y - z)}L${n(x)} ${n(y + B - z)}L${n(x - A)} ${n(y - z)}Z`;
    if (!v) return `<path d="${atas(0)}" fill="${W.sela}"/>`;
    const salju = v / mx > 0.45, s = salju ? t * 0.3 : 0;
    const sisi = (z0, z1, k, c) => `<path d="M${n(x)} ${n(y + B - z1)}L${n(x + k * A)} ${n(y - z1)}L${n(x + k * A)} ${n(y - z0)}L${n(x)} ${n(y + B - z0)}Z" fill="${c}"/>`;
    return `<g class="bl" style="animation-delay:${(w * 0.03).toFixed(2)}s">${sisi(0, t - s, -1, W.tua)}${sisi(0, t - s, 1, "#94590f")}${s ? sisi(t - s, t, -1, "#d9ceb4") + sisi(t - s, t, 1, "#b8ad94") : ""}<path d="${atas(t)}" fill="${salju ? W.krem : W.oranye}"/></g>`;
  }).join("");
  return svg(1200, hp ? 620 : 500, `<circle cx="1010" cy="150" r="118" fill="${W.merah}"/>${isi}${T(L.kota, 48, hp ? 510 : 408, hp ? 70 : 38, { f: "judul" })}${T(`${hitung().total.toLocaleString(L.angka)} ${L.setahun}. ${L.kotaKet}.`, 48, hp ? 572 : 446, hp ? 41 : 24, { maks: 1110 })}`,
    { judul: `${L.kota}: ${hitung().total}`, css: ".bl{transform-box:fill-box;transform-origin:bottom;animation:bl 1.1s cubic-bezier(.2,.9,.25,1) backwards}@keyframes bl{from{transform:scaleY(.3);opacity:.6}}" });
}

/* Tiap tamu mendapat tempat tetap di kisi 4 x 8, jadi nama tidak bertumpuk dan tidak berpindah saat tamu baru datang. */
const TEMPAT = 32, tempat = (k) => { const n = (k * 13 + 5) % TEMPAT, kol = n % 4, bar = Math.floor(n / 4); return [62 + kol * 206 + (bar % 2) * 44, 142 + bar * 25]; };
const ROWOT = [[56.87, 24.105, 7], [57.29, 24.053, 5.6], [57.297, 24.137, 3.6], [56.58, 23.948, 5], [56.219, 24.113, 5.4], [56.457, 24.368, 5.4], [56.302, 24.467, 4.6], [56.201, 24.289, 3.4], [56.477, 24.555, 3]].map(([a, d, r]) => [1120 - (a - 56.2) * 190, 262 - (d - 23.9) * 250, r * 0.8]);
function langit(L, hp) {
  const l = hp ? 600 : 1200, t = hp ? 640 : 460, muat = hp ? 16 : TEMPAT;
  const r = acak(31), p = siluet(BENTANG.mataram, -10, l + 20, t + 10, hp ? 84 : 120), akhir = tamu.slice(-muat), mulai = tamu.length - akhir.length;
  const bintang = akhir.map((t, i) => {
    const k = i + mulai, [x, y] = hp ? [40 + (k % 2) * 278, 300 + Math.floor((k % 16) / 2) * 33] : tempat(k), u = 5 + (k % 3);
    return `<path class="kl" style="animation-delay:-${(k * 0.9) % 6}s" d="M${x.toFixed(0)} ${(y - u * 2).toFixed(0)}l${u * 0.6} ${u * 1.4} ${u * 1.4} ${u * 0.6}-${u * 1.4} ${u * 0.6}-${u * 0.6} ${u * 1.4}-${u * 0.6}-${u * 1.4}-${u * 1.4}-${u * 0.6} ${u * 1.4}-${u * 0.6}Z" fill="${W.oranye}"/>${T(t.nama, x + 18, y + 6, hp ? 23 : 19, { maks: hp ? 236 : 142 })}`;
  }).join("");
  return svg(l, t, `${Array.from({ length: hp ? 90 : 150 }, () => `<circle cx="${(r() * l).toFixed(0)}" cy="${(r() * (t - 80)).toFixed(0)}" r="${(0.6 + r() * 1.2).toFixed(1)}" fill="${W.krem}" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`).join("")}
<g${hp ? ' transform="translate(-566 46)"' : ""}><path class="gr" pathLength="1" d="${jalur([2, 1, 0, 3, 4, 7, 6, 8, 5, 0].map((i) => ROWOT[i].slice(0, 2).map((v) => +v.toFixed(0))))}" fill="none" stroke="${W.krem}" stroke-width="2" stroke-linejoin="round"/>${ROWOT.map(([x, y, s], i) => `<circle class="kl" style="animation-delay:-${i * 0.7}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(s * 1.2).toFixed(1)}" fill="${W.krem}"/>`).join("")}${T("Rowot", ROWOT[4][0] + 4, ROWOT[4][1] + 82, 22, { f: "tebal", a: "akhir" })}</g>
<path d="${jalur(p)}L${l + 10} ${t + 20}L-10 ${t + 20}Z" fill="${W.laut}"/>${T(L.langit, hp ? 32 : 48, 66, hp ? 34 : 38, { f: "judul" })}${T(tamu.length ? L.tamu(tamu.length) : L.kosong, hp ? 32 : 48, 100, hp ? 20.5 : 23)}${bintang}`,
    { judul: `${L.langit}: ${tamu.length ? tamu.map((t) => t.nama).join(", ") : L.kosong}`, latar: W.malam, css: `${GERAK_LANGIT}.gr{stroke-dasharray:1;animation:gr 6s ease-in-out backwards}@keyframes gr{from{stroke-dashoffset:1}}` });
}

/* ---------- Snake: warna disamakan, lalu diberi latar panel. ---------- */
function snake(s) {
  const [x, y, l, t] = s.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  return s.replace(/:root\{[^}]*\}/, `:root{--cb:#0000;--cs:${W.krem};--ce:${W.sela};--c0:${W.sela};--c1:#7a5a2c;--c2:#a9742a;--c3:${W.oranye};--c4:#f6c15b}`)
    .replace(/<desc>/, `<title>Snake</title><desc>`).replace("</style>", `</style><rect x="${x}" y="${y}" width="${l}" height="${t}" rx="8" fill="${W.laut}"/>`);
}

const tulis = (n, s) => writeFileSync(`${keluar}/${n}.svg`, s);
tulis("header", header({ siang: data.cuaca?.siang, tutupan: data.cuaca?.awan, waktu: +SEKARANG }));
for (const L of [ID, EN]) for (const [n, f] of Object.entries({ musik, coding: ngoding, lombok, github, kota, langit })) { tulis(`${n}-${L.kode}`, f(L)); if (n === "kota" || n === "langit") tulis(`${n}-${L.kode}-hp`, f(L, true)); }
if (existsSync(`${keluar}/snake-mentah.svg`)) tulis("snake", snake(readFileSync(`${keluar}/snake-mentah.svg`, "utf8")));
console.log(`Selesai ${aman(waktu(ID))}. Tamu: ${tamu.length}.`);
