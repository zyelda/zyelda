<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header-light.svg" width="1200" alt="Aditias Zulmatoriq">
  </picture>
</h1>

I design interfaces and write the code behind them. I study Informatics at the University of Mataram in Lombok, Indonesia. Friends call me Toriq.

[Portfolio](https://zulmatoriq.vercel.app/en) · [CV](https://zulmatoriq.vercel.app/en/cv) · [LinkedIn](https://www.linkedin.com/in/aditias-zulmatoriq-5174752a6) · [Email](mailto:zulmatoriq123@gmail.com) · [Bahasa Indonesia](README.id.md)

## Selected work

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/bisindo-lens-dark.svg"><img src="assets/bisindo-lens-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> BISINDO Lens

A practice tool for the Indonesian Sign Language (BISINDO) alphabet. It reads your hand through the camera and runs entirely in the browser, so no camera frame is sent to a server.

MediaPipe finds 21 points on the hand, and a Random Forest exported to ONNX classifies the letter. The model read 91 of 104 test photos correctly, all from one signer. I have not tested it on other signers, backgrounds, or cameras.

[Open BISINDO Lens](https://bisindo-lens.vercel.app) · [Model evaluation](https://bisindo-lens.vercel.app/model) · [Source code](https://github.com/zyelda/BISINDO-Lens)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/garis-rinjani-dark.svg"><img src="assets/garis-rinjani-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> Garis Rinjani

A 3D web map of Lombok that follows the island's actual time and weather, with an interface in Indonesian.

The browser loads earthquakes and warnings directly from BMKG, Indonesia's weather agency. A Cloudflare Worker collects forecasts and the sources that block browser access, and keeps a 30-day archive. The flood estimate has not been checked against real events, so the map never presents it as a warning.

[Open the map](https://garis-rinjani.pages.dev) · [Source code](https://github.com/zyelda/garis-rinjani)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/berkas-dark.svg"><img src="assets/berkas-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> Berkas

A workspace for open-source investigation. It arranges public traces into a graph, and every finding carries its source, evidence weight, and confidence level.

The Python backend streams results to a React interface as each tool finishes. I left out lookups for phone number owners and national IDs on purpose. The public demo shows the interface only, and the backend has to be run separately.

[Open the interface demo](https://nexus-osint-lyart.vercel.app) · [Source code](https://github.com/zyelda/nexus-osint)

### <picture><source media="(prefers-color-scheme: dark)" srcset="assets/gis-sppg-dark.svg"><img src="assets/gis-sppg-light.svg" width="48" height="48" align="absmiddle" alt=""></picture> GIS SPPG Mataram

A map of schools and public nutrition kitchens (SPPG) in Mataram. It shows which schools are within 1, 2, or 3 km of a kitchen and draws the fastest road route between them.

Three of us built it for a university course. It has no public demo yet.

[Source code](https://github.com/zyelda/gis-sppg-sekolah)

## Experience

**Full-stack intern, PT Abi Group**, January to February 2026<br>I worked on the company website from interface to server, using Next.js and Prisma. [Source code](https://github.com/zyelda/abigroup-travel)

**National PKM-GFT incentive**, 2026<br>Our team of three received it for *Artificial Climate Shield 2050*, a written proposal for a nanosatellite constellation that monitors Indonesia's atmosphere. PKM is the national student creativity program of the Ministry of Higher Education, Science, and Technology. [Official announcement](https://simbelmawa.kemdiktisaintek.go.id/portal/pengumuman-insentif-program-kreativitas-mahasiswa-pkm-skema-insentif-tahun-2026/) (entry 117 in the attached list)

## Tools

The projects above use TypeScript, React, Next.js, Tailwind CSS, MapLibre, Leaflet, Python, MediaPipe, ONNX Runtime, Prisma, PostgreSQL, and Cloudflare Workers. I am currently learning Swift.
