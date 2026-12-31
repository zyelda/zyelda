// Menambahkan bintang tamu setelah pemilik repo menyetujui Issue-nya.
import { readFileSync, writeFileSync } from "node:fs";
const nama = process.env.NAMA ?? "", berkas = new URL("../data/bintang.json", import.meta.url);
if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(nama)) throw new Error("Nama akun GitHub tidak sah.");
const semua = JSON.parse(readFileSync(berkas, "utf8"));
if (semua.some((t) => t.nama.toLowerCase() === nama.toLowerCase())) console.log("Bintang tamu ini sudah ada.");
else { semua.push({ nama, tanggal: new Date().toISOString().slice(0, 10) }); writeFileSync(berkas, JSON.stringify(semua, null, 1) + "\n"); console.log(`Bintang ${nama} ditambahkan.`); }
