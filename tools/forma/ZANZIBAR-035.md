# Episode 035 — Zanzibar / produksi aset
Base Claude 0aa8af8. Naskah/story: episodes/035-perang-zanzibar; aset saja.

## Inventaris
- gedung-istana-swahili: 683 bagian
- fasad-beranda-swahili: 856 bagian
- fasad-kantor-kolonial-zanzibar: 378 bagian
- menara-jam-pesisir-klasik: 164 bagian
- perabot-kursi-takhta-ukir: 62 bagian
- barang-tagihan-klasik: 2 bagian
- barang-papan-banding-sepakbola: 8 bagian

Reuse: fasad-kolonial, fasad-eropa, dermaga-kayu, barang-peti, barang-tong, barang-tali, perabot-meja-kantor, perabot-lampu-meja. Karakter, air, pohon, pasir, narasi, efek, animasi tetap scene. Tidak membuat model persenjataan, amunisi atau kapal perang spesifik; tidak merekonstruksi serangan, kerusakan atau letak bangunan historis.

## Referensi
- [UNESCO Stone Town](https://whc.unesco.org/en/urban-heritage-atlas/stone-town), [Metropolitan Museum carved door](https://www.metmuseum.org/art/collection/search/930571), [Vatican Museums traditional door](https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/museo-etnologico/collezione/porta-tradizionale.html): dinding kapur, pintu ukir, teras, parapet. Massa bangunan fiktif; dimensi/sisi lain perkiraan.
- [Archnet Old Dispensary restoration](https://www.archnet.org/sites/2702), [foto Old Dispensary](https://www.lonelyplanet.com/points-of-interest/old-dispensary/1438098): fretwork, kolom, balustrade, fascia. Modul beranda generik; bukan replika struktur historis.
- [Kajian House of Wonders](https://www.tandfonline.com/doi/full/10.1080/17531055.2023.2295188): menara jam ditambahkan 1897, jadi aset menara jam hanya ilustrasi waktu terpisah, tidak diposisikan sebagai rekonstruksi 1896.
- Kursi takhta, papan sepak bola, dokumen tagihan adalah properti generik. Tagihan fiktif tidak menyatakan jumlah biaya historis.

## Build
node tools/forma/kit-zanzibar-035.mjs
FORMA=/path/sculta node tools/forma-build.mjs gedung-istana-swahili,fasad-beranda-swahili,fasad-kantor-kolonial-zanzibar,menara-jam-pesisir-klasik,perabot-kursi-takhta-ukir,barang-tagihan-klasik,barang-papan-banding-sepakbola

Fixture 45 setup numerik; depan/belakang/atas/senja, dua detail, nyala/padam, pose khusus. Final: 7 model / 2153 bagian; strict/reproducible/loader 7/7; 45 setup numerik. Semua preview Sculta diperiksa. Revisi pegangan pintu, teras rooftop, bezel jam dan ukiran belakang takhta. Hias dimuat dengan adapter kanvas; verifikasi piksel/studio asli belum. Menunggu Gerbang 1 visual. [QA](../../qa/asset-035-teknis.md) · [Preview](../../qa/preview-035.md).
