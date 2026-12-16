# P11 — Episode 028 Turtle (1775–1776), produksi aset

Base Claude: 68d3b683381ed71bdfdaa3897ec8305d21d00bb0. Aset saja, tidak mengubah naskah, storyboard, scene episode, renderer, palet atau efek layar.

## Inventaris
Enam aset baru: kapal-selam-turtle, kapal-layar-inggris-abad18, fasad-kolonial-new-york, perabot-meja-kerja-kayu, perabot-lemari-kayu, barang-sepeda-statis.
Reuse yang diperiksa di pustaka: kapal-selam (warisan modern), dermaga-kayu, barang-peti, barang-peti-kecil, barang-tong, barang-tali, barang-lentera, barang-bangku, barang-rak, perabot-lampu-meja, mr-028-0. Air, pantai, karakter, maquette komposisi dan efek tetap tugas penata scene. Lemari dan sepeda statis dipisah agar dapat disusun sebagai analogi modern; sepeda dapat diputar 90 derajat untuk ditempatkan di lemari, ukuran diatur oleh penata scene.

## Referensi visual dan batas rekonstruksi
| Aset | Ciri terlihat / referensi | Batas perkiraan |
|---|---|---|
| Turtle | [Foto replika Handshouse Studio](https://www.handshouse.org/bushnell-turtle-submarine), [International Spy Museum](https://www.spymuseum.org/exhibition-experiences/about-the-collection/collection-highlights/bushnell-submarine-turtle/), [Smithsonian](https://americanhistory.si.edu/collections/object/nmah_1063162), [Connecticut River Museum](https://ctrivermuseum.org/exhibition/an-effort-of-genius-innovations-of-the-american-revolution/) — badan kayu membulat, garis papan, pita logam, kubah dengan port kecil, siluet prop dan kemudi | Solid nonfungsional sebagai pajangan; ukuran, sambungan, warna dan permukaan tersembunyi adalah perkiraan artistik. Tidak ada sistem internal, komponen peledak, perangkat pengebor atau rancangan mekanisme. |
| Kapal layar Inggris | [Royal Museums Greenwich: katalog Eagle 1774](https://www.rmg.co.uk/collections/objects/rmgc-object-81199) untuk identitas jenis, [foto model buritan kapal abad 18](https://prints.rmg.co.uk/products/ship-of-60-guns-dead-astern-galleries-and-rudder-detail-f5791-006) untuk galeri berbingkai dan ornamen, foto model museum untuk layar dan tali | Kapal representatif, bukan replika persis HMS Eagle; tidak memakai gambar teknik untuk pemodelan; tanpa persenjataan, lambang atau detail internal. |
| Rumah | [Gotham Center: foto Luykas van Alen House dan arsitektur Netherlandic](https://www.gothamcenter.org/blog/new-amsterdam-and-old-new-york-remnants-of-netherlandic-architecture-in-late-17th-century-new-york-city) — bata, atap curam, shutter, cerobong dan besi jangkar dekoratif | Rumah pengisi pelabuhan generik, bukan alamat New York terukur. |
| Meja kerja | [Colonial Williamsburg: Joiner's Workbench](https://emuseum.colonialwilliamsburg.org/objects/33491/joiners-workbench), [Winterthur: Bench and Vise](https://dominycollections.winterthur.org/tools-of-the-trade/woodworking/bench-and-vise/) — meja tebal, kaki kokoh, penguat dan ragum | Bentuk umum, bukan meja asli Bushnell. |
| Lemari dan sepeda statis | Analogi dalam naskah episode, bentuk perabot panel dan sepeda olahraga yang umum | Desain generik modern, bukan artefak 1776. |

## Rebuild
    node tools/forma/kit-turtle1776.mjs
    FORMA=/path/to/sculta node tools/forma-build.mjs kapal-selam-turtle,kapal-layar-inggris-abad18,fasad-kolonial-new-york,perabot-meja-kerja-kayu,perabot-lemari-kayu,barang-sepeda-statis

Sculta 0.4.7; x lebar, y panjang/depan negatif, z atas. Engine x,z,-y. Kapal layar lunas z=0; garis permukaan air artistik sekitar 5.1 m. Turtle model padat visual, tanpa sarat operasional. Poros animasi ilustratif tercantum dalam motion/pustaka/uji-turtle1776.js. Material linear nama pustaka. Tidak ada tulisan/logo dalam mesh.

## Status
Produksi 6 aset selesai; menunggu Gerbang 1 visual oleh reviewer. Preview Sculta empat sudut, bukan studio motion-format. Fixture 41 setup bidikan disiapkan; validasi numerik menggunakan loader asli tanpa renderer. Laporan qa/asset-028-teknis.md.
