# P10 — Episode 026: Yogyakarta 1949 (produksi aset)

Base: 68d3b683381ed71bdfdaa3897ec8305d21d00bb0 (branch Claude). Aset saja, tidak mengubah storyboard, narasi, animasi, palet atau efek layar.

## Inventaris berdasarkan naskah dan story.js
- Kota: tugu-pal-putih, gedung-hotel-toegoe, gedung-kantor-pos-yogya, fasad-toko-malioboro, lampu-jalan-kolonial, kendaraan-sepeda-onthel.
- Sirene: menara-sirene-kota.
- Radio: rumah-limasan-jawa, perabot-radio-perjuangan, barang-kunci-morse.
- Reuse: fasad-kolonial, fasad-belanda, fasad-belanda-kecil, truk-30, barang-peti, barang-karung, barang-lentera, perabot-meja-kantor, perabot-kursi, perabot-telepon, perabot-mesin-tik, map-rahasia, map-terbuka, mr-026-0, ruang-aula, perabot-meja-rapat. Vegetasi, peta, karakter dan efek tetap kit engine; tidak dimodifikasi. Tata letak kota/ruang PBB bukan tugas aset.

## Referensi yang diperiksa
| Aset | Ciri yang tampak | Perkiraan / batas |
|---|---|---|
| Tugu | [Foto De Witte Paal](https://kolonialemonumenten.nl/2017/07/21/de-witte-paal-djokjakarta-1889/) — undakan, badan persegi, bidang plakat, shaft meruncing, mahkota | Dimensi detail dan warna; plakat kosong, tanpa simbol; tinggi sekitar 15 m |
| Hotel | [Foto KITLV Hotel Toegoe via IDN Times](https://jogja.idntimes.com/news/jogja/sejarah-hotel-tugu-jogja-dulu-berjaya-kini-terlupa-00-w513j-6x6kzh) — dua menara persegi, arkade, balkon, kanopi genteng, gable bertingkat | Volume samping/belakang/atap, jumlah bukaan, ukuran dan material; bukan replika survei. Nama historis tekstual, bukan logo |
| Kantor pos | [Foto BPCB via Medcom](https://osc.medcom.id/community/melihat-lebih-dekat-kantor-pos-4629), [Dinas Kebudayaan DIY](https://budaya.jogjaprov.go.id/artikel/detail/117-kawasan-malioboro) — atap limas, dormer, deret jendela lengkung, lis dan kanopi | Foto modern hanya acuan bentuk; fasad generik periode kolonial, tanpa logo modern; bagian belakang dan dimensi inferensi |
| Toko | [Foto Malioboro tempo dulu](https://www.tinemu.com/temu-lawas/31715334244/malioboro-bukan-sekadar-nama-ia-panggung-rakyat) — kanopi, papan, gable dan deret bukaan | Toko generik untuk analogi, bukan alamat tertentu; interior dan pintu lipat artistik |
| Limasan | [Foto situs PC-2](https://jogja.suara.com/read/2021/11/16/145927/cerita-di-balik-serangan-umum-1-maret-1949-disebar-dari-rumah-petani-hingga-terdengar-pbb), [cagar budaya](https://jogjacagar.jogjaprov.go.id/detail/2390/stasiun-radio-pc-2-auri) — genteng, atap miring, tiang, panel kayu/bambu | Rumah generik Jawa, bukan penggambaran lokasi penyiaran terukur; bangunan kini pernah direnovasi |
| Radio, Morse | [Koleksi Museum Dharma Wiratama](https://m.kumparan.com/museumdharmawiratama/alat-komunikasi-masa-perjuangan-kemerdekaan-1ytU6kWMXSg), [perangkat radio dan kunci Morse](https://da.co.id/blog/sejarah-teknologi-yang-mengubah-dunia-dari-inovasi-awal-hingga-era-digital), [Dinas Kebudayaan PC-2](https://budaya.jogjaprov.go.id/berita/detail/1013-peran-stasiun-radio-phb-auri-pc2-dalam-memperjuangkan-kedaulatan-negara) — meter, knop, panel logam, tuas Morse | Prop era 1940-an, bukan replika PC-2, tidak berfungsi dan tidak ada skema internal |
| Sepeda | [Foto Malioboro 1948](https://onthelise.blogspot.com/2016/05/yogyakarta-sebagai-kota-sepeda-pada.html) — sepeda roadster, spatbor, sadel tinggi | Rangka dan komponen generik, bukan model bermerek |
| Lampu dan sirene | [Foto Hotel Toegoe](https://jogja.idntimes.com/news/jogja/sejarah-hotel-tugu-jogja-dulu-berjaya-kini-terlupa-00-w513j-6x6kzh) dan [foto Tugu](https://kolonialemonumenten.nl/2017/07/21/de-witte-paal-djokjakarta-1889/) — tiang dan lampu era kolonial | Bentuk lampu generik; sirene merupakan prop eksternal generik, jenis dan lokasi asli tidak diverifikasi. |

## Rebuild dan kontrak
    node tools/forma/kit-yogya49.mjs
    FORMA=/path/to/sculta node tools/forma-build.mjs tugu-pal-putih,gedung-hotel-toegoe,gedung-kantor-pos-yogya,fasad-toko-malioboro,rumah-limasan-jawa,perabot-radio-perjuangan,barang-kunci-morse,menara-sirene-kota,lampu-jalan-kolonial,kendaraan-sepeda-onthel

Sculta 0.4.7. Koordinat x,y,z -> engine x,z,-y; semua ukuran meter perkiraan. Material linear nama pustaka. Pintu toko: poros dan hierarki anak di uji-yogya49.js; gunakan yogyaBukaToko(g,k). Radio knob0–2 rotasi z, Morse key rotasi x, sepeda depan/belakang rotasi x. Lampu: yogyaNyala(g,k). Tulisan dan meter radio melalui FORMA_HIAS saja.
## Status
Produksi aset selesai, menunggu Gerbang 1 visual oleh Claude/user. Preview Sculta bukan potret studio. Fixture asli disediakan untuk 70 setup bidikan; belum dirender di template asli karena skill tidak tersedia di workspace. QA teknis menggunakan loader dan material asli tanpa renderer. Lihat qa/asset-026-teknis.md.
