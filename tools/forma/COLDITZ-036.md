# Episode 036 — Colditz / produksi aset
Base Claude 0aa8af8. Naskah/story: episodes/036-pesawat-colditz; aset saja.

## Inventaris
- gedung-sayap-kastil-colditz: 649 bagian
- gedung-kapel-renaisans-colditz: 240 bagian
- pesawat-layang-colditz-pajangan: 19 bagian
- barang-rangka-sayap-pameran: 23 bagian
- barang-bak-mandi-enamel: 7 bagian
- barang-panci-enamel-klasik: 7 bagian
- barang-kuas-kayu-klasik: 15 bagian
- barang-tumpuk-papan-ranjang: 24 bagian
- perabot-meja-bengkel-kayu: 35 bagian

Reuse: fasad-eropa, fasad-eropa2, mr-036-0, barang-lentera, barang-tali, barang-tangga, barang-bangku, barang-rak, perabot-meja-kantor. Karakter, tebing, padang rumput, maquette dan animasi tetap scene. Modul kastil bukan denah situs. Glider merupakan solid pajangan nonfungsional; fragmen kayu terpisah bukan rangka pesawat lengkap. Tidak membuat perangkat peluncuran, rig, pemberat atau struktur teknik. Bak mandi kosong.

## Referensi
- [Schloss Colditz resmi](https://www.schloesserland-sachsen.de/en/schloss-colditz), [foto eksterior](https://commons.wikimedia.org/wiki/Category:Exterior_of_Schloss_Colditz), [kapel](https://commons.wikimedia.org/wiki/Category:Schlosskapelle_Colditz): dinding putih, atap merah, gable, portal, menara. Bentuk/dimensi detail artistik.
- [Foto glider 1945](https://commons.wikimedia.org/wiki/File:Colditz_glider.jpg), [replika museum](https://commons.wikimedia.org/wiki/File:Colditz_glider_replica.jpg), [foto replika 2012](https://www.airhistory.net/aircraft/14398/Colditz-Cock-replica): siluet, sayap tinggi, motif kain. Tidak menggunakan gambar teknik atau merekonstruksi aerodinamika.
- [Museum enamel bathtub](https://www.museum.com/audioguide/62/18/EN), [London Museum workbench](https://www.londonmuseum.org.uk/collections/v/object-269398/workbench-tinmans-wooden-bench-6-legs-tool-attachments/): bentuk generik. Panci, kuas, papan berdasarkan storyboard.

## Build
node tools/forma/kit-colditz-036.mjs
FORMA=/path/sculta node tools/forma-build.mjs gedung-sayap-kastil-colditz,gedung-kapel-renaisans-colditz,pesawat-layang-colditz-pajangan,barang-rangka-sayap-pameran,barang-bak-mandi-enamel,barang-panci-enamel-klasik,barang-kuas-kayu-klasik,barang-tumpuk-papan-ranjang,perabot-meja-bengkel-kayu

Fixture 56 setup numerik: depan, belakang, atas, senja, dua detail, samping dan rendah glider. Final: 9 model / 1019 bagian; strict/reproducible/loader 9/9, 56 setup kamera numerik. Preview Sculta semua aset diperiksa. Revisi siluet glider, bingkai kokpit, skala motif kain dan tapak kastil/kapel/kuas. Motif tersedia melalui hias dengan UV engine; verifikasi piksel dan potret studio asli belum. Menunggu Gerbang 1 visual. [QA](../../qa/asset-036-teknis.md) · [Preview](../../qa/preview-036.md).
