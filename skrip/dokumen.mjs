// Membuat CV dan portfolio PDF dalam dua bahasa.
// node skrip/dokumen.mjs <folder hasil> <folder yang punya node_modules/playwright>
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { W } from "./gambar.mjs";
import { rinjani } from "./adegan.mjs";

const keluar = resolve(process.argv[2]); mkdirSync(keluar, { recursive: true });
const { chromium } = createRequire(join(resolve(process.argv[3]), "x.js"))("playwright");
const url = (p) => new URL(p, import.meta.url).href;
const adegan = rinjani({ siang: true, tutupan: 30 });
const gambar = (n) => url(`../assets/karya/${n}-diam.webp`);
const a = (u, t = u.replace(/^https:\/\/(www\.)?/, "")) => `<a href="${u}">${t}</a>`;
const SITUS = "https://zoelmatoriq.vercel.app", GH = "https://github.com/zyelda", LI = "https://www.linkedin.com/in/aditias-zulmatoriq-5174752a6", SUREL = "zulmatoriq123@gmail.com";
const kontak = [`<a href="mailto:${SUREL}">${SUREL}</a>`, a(SITUS), a(GH), a(LI)];
const DICODING = ["0LZ05J3D3X65", "KEXL2LQ4WZG2", "QLZ96N187Z5D", "MRZMNRY1LPYQ"], KELAS = ["Belajar Back-End Pemula dengan JavaScript", "Belajar Dasar Cloud dan Gen AI di AWS", "Belajar Dasar Pemrograman JavaScript", "Belajar Dasar Pemrograman Web"];

const ISI = {
  id: { peran: "Desainer UI/UX dan pengembang web", kota: "Mataram, Lombok", ringkas: "Mahasiswa S1 Teknik Informatika Universitas Mataram, angkatan 2023, yang merancang antarmuka dan menulis kodenya sendiri.",
    j: ["Pengalaman dan pendidikan", "Karya", "Alat kerja", "Sertifikat Dicoding", "Karya lain", "Kontak"],
    alami: [["2023 sampai sekarang", "S1 Teknik Informatika", "Universitas Mataram. Aktif di himpunan mahasiswa informatika (HMIF)."], ["Jan sampai Feb 2026", "Magang fullstack, PT Abi Group", "Mengerjakan situs perusahaan dari tampilan sampai server, dengan Next.js dan Prisma."], ["2026", "Insentif nasional PKM-GFT", "Tim tiga orang, untuk gagasan tertulis Artificial Climate Shield 2050 tentang konstelasi nanosatelit yang memantau atmosfer Indonesia."]],
    karya: { garis: ["Garis Rinjani", "Peta 3D Lombok dengan cuaca dan gempa dari BMKG.", "Browser memuat gempa dan peringatan langsung dari BMKG. Cloudflare Worker mengumpulkan prakiraan dan menyimpan arsip 30 hari."], bisindo: ["BISINDO Lens", "Alat latihan abjad Bahasa Isyarat Indonesia lewat kamera.", "Berjalan seluruhnya di browser, jadi gambar kamera tidak dikirim ke server. Model membaca benar 91 dari 104 foto uji, semuanya dari satu peraga."], berkas: ["Berkas", "Ruang kerja yang menyusun jejak publik menjadi graf.", "Setiap temuan membawa sumber, bobot bukti, dan tingkat keyakinannya. Pencarian pemilik nomor telepon dan NIK sengaja tidak dibuat."], gis: ["GIS SPPG Mataram", "Peta sekolah dan dapur gizi (SPPG) di Mataram.", "Menunjukkan sekolah dalam jarak 1, 2, atau 3 km dari dapur, dan rute jalan tercepatnya. Dikerjakan bertiga untuk mata kuliah."] },
    alat: [["Antarmuka", "JavaScript, TypeScript, React, Next.js, Tailwind CSS, Astro, Vite, Leaflet"], ["Server dan data", "PHP, Laravel, Hapi, PostgreSQL, Prisma, Neon, Supabase, AWS"], ["Lainnya", "Python, MediaPipe, ONNX, Java, Swift (sedang dipelajari), Git, Docker"]],
    tgl: ["7 November 2025", "27 September 2025", "2 Oktober 2025", "15 Maret 2025"], porto: "Portfolio", uji: "foto uji terbaca benar, dari satu peraga", contoh: "Contoh kasus memakai example.com" },
  en: { peran: "UI/UX designer and web developer", kota: "Mataram, Lombok, Indonesia", ringkas: "Informatics undergraduate at the University of Mataram, class of 2023, who designs interfaces and writes the code behind them.",
    j: ["Experience and education", "Work", "Tools", "Dicoding certificates", "Other work", "Contact"],
    alami: [["2023 to present", "Bachelor's degree in Informatics", "University of Mataram. Active in the informatics student association (HMIF)."], ["Jan to Feb 2026", "Full-stack intern, PT Abi Group", "Worked on the company website from interface to server, using Next.js and Prisma."], ["2026", "National PKM-GFT incentive", "Team of three, for Artificial Climate Shield 2050, a written proposal for a nanosatellite constellation that monitors Indonesia's atmosphere."]],
    karya: { garis: ["Garis Rinjani", "A 3D map of Lombok with weather and earthquakes from BMKG.", "The browser loads earthquakes and warnings directly from BMKG, Indonesia's weather agency. A Cloudflare Worker collects forecasts and keeps a 30-day archive."], bisindo: ["BISINDO Lens", "A camera practice tool for the Indonesian Sign Language alphabet.", "It runs entirely in the browser, so no camera frame is sent to a server. The model read 91 of 104 test photos correctly, all from one signer."], berkas: ["Berkas", "A workspace that arranges public traces into a graph.", "Every finding carries its source, evidence weight, and confidence level. Lookups for phone number owners and national IDs were left out on purpose."], gis: ["GIS SPPG Mataram", "A map of schools and public nutrition kitchens in Mataram.", "It shows which schools are within 1, 2, or 3 km of a kitchen, and the fastest road route between them. Built by a team of three for a university course."] },
    alat: [["Interface", "JavaScript, TypeScript, React, Next.js, Tailwind CSS, Astro, Vite, Leaflet"], ["Server and data", "PHP, Laravel, Hapi, PostgreSQL, Prisma, Neon, Supabase, AWS"], ["Other", "Python, MediaPipe, ONNX, Java, Swift (learning), Git, Docker"]],
    tgl: ["7 November 2025", "27 September 2025", "2 October 2025", "15 March 2025"], porto: "Portfolio", uji: "test photos read correctly, from one signer", contoh: "Example case using example.com" },
};
const LINK = { garis: ["https://garis-rinjani.pages.dev", `${GH}/garis-rinjani`], bisindo: ["https://bisindo-lens.vercel.app", `${GH}/BISINDO-Lens`], berkas: ["https://nexus-osint-lyart.vercel.app", `${GH}/nexus-osint`], gis: [`${GH}/gis-sppg-sekolah`] };
const PAKAI = { garis: "TypeScript, MapLibre, Cloudflare Workers", bisindo: "React, TypeScript, MediaPipe, ONNX, Python", berkas: "React, TypeScript, Python, Flask", gis: "Next.js, TypeScript, Leaflet, Prisma, PostgreSQL" };

const dasar = `@font-face{font-family:J;src:url(${url("font/judul-latin.ttf")})}@font-face{font-family:T;src:url(${url("font/teks-latin.ttf")})}@font-face{font-family:B;src:url(${url("font/tebal-latin.ttf")})}
*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font-family:T;color:#13284a}a{color:inherit;text-underline-offset:.18em;text-decoration-thickness:1px}h1,h2{font-family:J;font-weight:400}h3{font-family:B;font-weight:400}ul{list-style:none}`;
const kotak = (gaya, vb) => `<svg viewBox="${vb}" style="${gaya}" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${adegan.isi}</svg>`;

const cv = (b) => { const t = ISI[b]; return `<!doctype html><html lang="${b}"><meta charset="utf-8"><title>CV Aditias Zulmatoriq</title><style>${dasar}@page{size:210mm 297mm;margin:0}
body{width:210mm;height:297mm;font-size:9pt;line-height:1.38;background:#fff}header{position:relative;height:47mm;background:${W.laut};color:${W.krem};overflow:hidden}header svg{position:absolute;right:0;bottom:0;width:114mm;height:47mm}header::after{content:"";position:absolute;inset:auto 0 0;height:.5mm;background:${W.laut}}header div{position:absolute;left:16mm;top:9mm}h1{font-size:23pt;line-height:1.08}header p{margin-top:3mm;font-size:10.5pt}
main{padding:6.5mm 16mm 0}.k{display:flex;flex-wrap:wrap;gap:1mm 7mm;font-family:B;margin-top:2.5mm}section{margin-top:4.8mm}h2{font-size:12pt;margin-bottom:1.8mm;color:${W.merah}}li{display:grid;grid-template-columns:40mm 1fr;gap:5mm;margin-bottom:1.6mm}li>span{color:#4a5a75}h3{font-size:10pt}</style>
<header>${kotak("", "130 0 1070 443")}<div><h1>Aditias<br>Zulmatoriq</h1><p>${t.peran}<br>${t.kota}</p></div></header><main><p style="font-size:10.5pt">${t.ringkas}</p><div class="k">${kontak.join("")}</div>
<section><h2>${t.j[0]}</h2><ul>${t.alami.map(([w, n, d]) => `<li><span>${w}</span><div><h3>${n}</h3><p>${d}</p></div></li>`).join("")}</ul></section>
<section><h2>${t.j[1]}</h2><ul>${Object.entries(t.karya).map(([k, [n, s, d]]) => `<li><div><h3>${n}</h3></div><div><p>${s} ${d}</p><p style="color:#4a5a75">${PAKAI[k]}. ${a(LINK[k][0])}</p></div></li>`).join("")}</ul></section>
<section><h2>${t.j[2]}</h2><ul>${t.alat.map(([n, d]) => `<li><span>${n}</span><p>${d}</p></li>`).join("")}</ul></section>
<section><h2>${t.j[3]}</h2><ul>${KELAS.map((n, i) => `<li><span>${t.tgl[i]}</span><p>${n}, ${a(`https://www.dicoding.com/certificates/${DICODING[i]}`, DICODING[i])}</p></li>`).join("")}</ul></section></main></html>`; };

const porto = (b) => { const t = ISI[b], K = t.karya; const teks = (k) => `<h2>${K[k][0]}</h2><p class="s">${K[k][1]}</p><p>${K[k][2]}</p><p class="p">${PAKAI[k]}</p><p class="l">${LINK[k].map((u) => a(u)).join("<br>")}</p>`;
  return `<!doctype html><html lang="${b}"><meta charset="utf-8"><title>Portfolio Aditias Zulmatoriq</title><style>${dasar}@page{size:1280px 720px;margin:0}
body{color:${W.krem};font-size:19px;line-height:1.45}section{position:relative;width:1280px;height:720px;background:${W.laut};overflow:hidden;break-after:page}section:last-child{break-after:auto}h1{font-size:84px;line-height:1.02}h2{font-size:46px;line-height:1.08}.s{font-family:B;font-size:23px;line-height:1.35;margin:14px 0 12px}.p{margin-top:14px;color:#c3c9cd}.l{margin-top:12px;font-family:B}
.lebar img{position:absolute;inset:0 0 auto 0;width:1280px;height:720px;object-fit:cover}.lebar div{position:absolute;left:0;bottom:0;width:560px;background:${W.laut};padding:36px 44px 38px 56px}
.sisi{display:grid;grid-template-columns:392px 1fr;gap:44px;padding:0 0 0 56px;align-items:center}.sisi img{width:788px;height:auto;display:block}.angka{font-family:J;font-size:66px;line-height:1;color:${W.oranye};margin-bottom:4px}
.lain{padding:56px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:44px;align-content:center}.lain h2{font-size:30px}.lain .j{grid-column:1/-1;font-size:46px}.akhir{background:${W.merah};padding:56px;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-content:center}.akhir li{margin-bottom:12px}.akhir h2{margin-bottom:22px}.akhir .b{font-family:B;font-size:22px}</style>
<section>${kotak("position:absolute;inset:0;width:1280px;height:720px", "0 -215 1200 675")}<div style="position:absolute;left:64px;top:60px"><h1>Aditias<br>Zulmatoriq</h1><p class="s" style="font-size:27px">${t.peran}<br>${t.kota}</p></div></section>
<section class="lebar"><img src="${gambar("garis-rinjani")}" alt=""><div>${teks("garis")}</div></section>
<section class="sisi"><div>${teks("bisindo").replace("<h2>", `<p class="angka">91/104</p><p style="margin-bottom:26px">${t.uji}</p><h2>`)}</div><img src="${gambar("bisindo-lens")}" alt=""></section>
<section class="sisi" style="background:#24406e"><div>${teks("berkas")}<p class="p" style="font-size:16px">${t.contoh}</p></div><img src="${gambar("berkas")}" alt=""></section>
<section class="lain"><h2 class="j">${t.j[4]}</h2><div>${teks("gis")}</div>${t.alami.slice(1).map(([w, n, d]) => `<div><h2>${n}</h2><p class="s">${w}</p><p>${d}</p></div>`).join("")}</section>
<section class="akhir"><div><h2>${t.j[5]}</h2><ul class="b">${kontak.map((x) => `<li>${x}</li>`).join("")}</ul></div><div><h2>${t.j[2]}</h2><ul>${t.alat.map(([n, d]) => `<li><span style="font-family:B">${n}</span><br>${d}</li>`).join("")}</ul></div></section></html>`; };

const peramban = await chromium.launch(), hal = await peramban.newPage({ reducedMotion: "reduce" });
for (const [n, f] of [["CV", cv], ["Portfolio", porto]]) for (const b of ["id", "en"]) {
  const html = join(keluar, `${n}-${b}.html`), pdf = join(keluar, `${n}-Aditias-Zulmatoriq-${b.toUpperCase()}.pdf`);
  writeFileSync(html, f(b)); await hal.goto(pathToFileURL(html).href); await hal.evaluate(() => document.fonts.ready);
  await hal.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, tagged: true });
  console.log(pdf.split(/[\\/]/).pop(), Math.round(readFileSync(pdf).length / 1024), "KB");
}
await peramban.close();
