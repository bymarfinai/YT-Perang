# Episode 034 — Whiskey / produksi aset
Base Claude 0aa8af8. Naskah dan story: episodes/034-kapal-selam-whiskey. Produksi aset saja.

## Inventaris
- kapal-selam-whiskey-pajangan: 224 part
- barang-miniatur-kapal-selam: 5 part
- barang-motor-mini-klasik: 78 part
- barang-peti-suku-cadang: 50 part
- barang-papan-bengkel-tutup: 12 part
- barang-bollard-dermaga-besi: 14 part

Reuse: fasad-kolonial, kapal-selam (ilustrasi generik modern), kapal-kargo dan kapal-patroli (latar maritim generik), barang-peti-besar, barang-tali, barang-tangga, dermaga-kayu, perabot-meja-kantor, perabot-lampu-meja. Efek air, peta kanvas, tokoh, overlay periskop dan teks angka tetap scene. Tidak membuat torpedo, sistem senjata, sistem propulsi, detail operasional kapal atau replika kelas modern. Model kapal historis hanya eksterior pajangan, bentuk/perletakan detail perkiraan; tidak ada interior atau logo.

## Referensi
- [Monkasel Surabaya](https://monkasel-surabaya.com/), [Indonesia Travel](https://www.indonesia.travel/id/id/destination/java/east-java/monumen-kapal-selam-surabaya), [foto Pasopati 2019](https://commons.wikimedia.org/wiki/File:KRI_Pasopati_(410)_at_Surabaya_in_2019.jpg), [ANTARA](https://www.antarafoto.com/id/view/1984386/wisata-monumen-kapal-selam-pasopati): bentuk eksterior historis pajangan, lambung gelap, menara dan dek. Warna abu dipilih untuk visual era 1960-an, bukan rekonstruksi cat asli. Panjang nominal narasi 76 m; semua dimensi rinci lain interpretasi artistik.
- [Koleksi Tropenmuseum — Tanjung Perak](https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Panorama_in_drie_delen_van_de_haven_Tandjong_Perak_gezien_vanaf_de_Wilhelminatoren_Soerabaja_Oost-Java._TMnr_60007996.jpg): konteks dermaga lama.
- [Solvang Motorcycle Museum](https://motosolvang.com/type/image/page/3/): tangki, rangka, roda berjari-jari dan jok klasik. Motor miniatur generik, bukan merek atau replika mekanik. Peti, papan, bollard dan pion diinterpretasi dari storyboard.

## Build
node tools/forma/kit-whiskey-034.mjs
FORMA=/path/sculta node tools/forma-build.mjs kapal-selam-whiskey-pajangan,barang-miniatur-kapal-selam,barang-motor-mini-klasik,barang-peti-suku-cadang,barang-papan-bengkel-tutup,barang-bollard-dermaga-besi

Final: 6 model, 383 part; strict/reproducible/loader 6/6; 42 setup kamera numerik. Preview Sculta diperiksa; revisi trim menara, dudukan papan dan sambungan lampu motor. Hias via adapter kanvas, bukan verifikasi piksel. Kapal historis statis, tanpa propulsi, sirip atau perlengkapan militer. Menunggu Gerbang 1 visual; potret studio asli belum. [QA](../../qa/asset-034-teknis.md) · [Preview](../../qa/preview-034.md).
