<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header-light.svg" width="1200" alt="Aditias Zulmatoriq">
  </picture>
</h1>

Saya merancang antarmuka dan menulis kodenya. Saat ini saya menempuh studi S1 Teknik Informatika di Universitas Mataram, Lombok. Panggilan saya Toriq.

[Portofolio](https://zulmatoriq.vercel.app) · [CV](https://zulmatoriq.vercel.app/cv) · [LinkedIn](https://www.linkedin.com/in/aditias-zulmatoriq-5174752a6) · [Email](mailto:zulmatoriq123@gmail.com) · [English](README.md)

## Karya pilihan

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/bisindo-lens-dark.svg"><img src="assets/bisindo-lens-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> BISINDO Lens

Alat latihan abjad Bahasa Isyarat Indonesia (BISINDO). Aplikasi ini membaca bentuk tangan melalui kamera dan berjalan sepenuhnya di browser, sehingga gambar kamera tidak dikirim ke server.

MediaPipe menentukan 21 titik pada tangan, lalu Random Forest yang diekspor ke ONNX mengenali hurufnya. Model membaca 91 dari 104 foto uji dengan benar, semuanya dari satu peraga. Saya belum mengujinya pada peraga, latar, atau kamera lain.

[Buka BISINDO Lens](https://bisindo-lens.vercel.app) · [Evaluasi model](https://bisindo-lens.vercel.app/model) · [Kode sumber](https://github.com/zyelda/BISINDO-Lens)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/garis-rinjani-dark.svg"><img src="assets/garis-rinjani-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> Garis Rinjani

Peta web 3D Pulau Lombok yang mengikuti waktu dan cuaca sebenarnya di pulau itu.

Browser mengambil data gempa dan peringatan dini langsung dari BMKG. Cloudflare Worker mengumpulkan prakiraan cuaca dan sumber yang tidak dapat diakses dari browser, serta menyimpan arsip 30 hari. Perkiraan genangan belum dicocokkan dengan kejadian nyata, sehingga peta tidak pernah menampilkannya sebagai peringatan.

[Buka petanya](https://garis-rinjani.pages.dev) · [Kode sumber](https://github.com/zyelda/garis-rinjani)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/berkas-dark.svg"><img src="assets/berkas-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> Berkas

Ruang kerja untuk investigasi sumber terbuka. Berkas menyusun jejak publik menjadi graf, dan setiap temuan memuat sumber, bobot bukti, serta tingkat keyakinannya.

Backend Python mengirim hasil ke antarmuka React setiap kali satu alat selesai bekerja. Pencarian pemilik nomor telepon dan NIK sengaja tidak saya sediakan. Demo publiknya hanya menampilkan antarmuka, dan backend perlu dijalankan sendiri.

[Buka demo antarmuka](https://nexus-osint-lyart.vercel.app) · [Kode sumber](https://github.com/zyelda/nexus-osint)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/gis-sppg-dark.svg"><img src="assets/gis-sppg-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> GIS SPPG Mataram

Peta sekolah dan dapur gizi (SPPG) di Mataram. Peta ini menunjukkan sekolah yang berada dalam jarak 1, 2, atau 3 km dari dapur dan menggambar rute jalan tercepat di antara keduanya.

Kami mengerjakannya bertiga untuk tugas kuliah. Demo publiknya belum tersedia.

[Kode sumber](https://github.com/zyelda/gis-sppg-sekolah)

## Pengalaman

**Magang full-stack, PT Abi Group**, Januari sampai Februari 2026<br>Saya mengerjakan situs perusahaan dari antarmuka sampai server dengan Next.js dan Prisma. [Kode sumber](https://github.com/zyelda/abigroup-travel)

**Insentif nasional PKM-GFT**, 2026<br>Tim kami yang beranggotakan tiga orang menerimanya untuk *Artificial Climate Shield 2050*, gagasan tertulis tentang konstelasi nanosatelit yang memantau atmosfer Indonesia. [Pengumuman resmi Simbelmawa](https://simbelmawa.kemdiktisaintek.go.id/portal/pengumuman-insentif-program-kreativitas-mahasiswa-pkm-skema-insentif-tahun-2026/) (nomor 117 dalam lampiran)

## Alat kerja

Karya di atas memakai TypeScript, React, Next.js, Tailwind CSS, MapLibre, Leaflet, Python, MediaPipe, ONNX Runtime, Prisma, PostgreSQL, dan Cloudflare Workers. Saat ini saya sedang mempelajari Swift.
