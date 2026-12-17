# Episode 038 — Dead Hand / properti dekoratif
Base Claude 0aa8af8. Naskah/story: episodes/038-dead-hand. Produksi aset saja, tidak mengubah scene.

## Inventaris
- perabot-terminal-crt-retro: 123 bagian
- barang-lampu-peringatan-merah-retro: 31 bagian
- barang-kandang-anjing-kayu: 85 bagian
- barang-rantai-longgar: 23 bagian
- barang-papan-awas-anjing: 12 bagian
- barang-koran-sejarah-1993: 10 bagian

Reuse tersedia: ruang-bunker, perabot-kursi, fasad-ceko, perabot-meja-kantor, perabot-lampu-meja, map-rahasia, perabot-peta-dinding. Dog dan lingkungan dari kit engine. CRT sipil fiktif, bukan antarmuka Perimeter. Tidak membuat roket komando, silo, perangkat peluncuran, sensor jaringan atau mekanisme kendali nuklir. Pintu bunker dan sistem operasi tidak direkonstruksi. Lampu hanya efek visual terisolasi.

## Referensi
- [Foto terminal vintage](https://commons.wikimedia.org/wiki/File:DEC_VT100_terminal.jpg), [Computer History Museum keyboard](https://www.computerhistory.org/revolution/input-output/14/349/1849): casing krem, bezel gelap, keyboard. Dimensi dan desain belakang artistik; tulisan arsip fiktif.
- [Foto lampu industri vintage](https://estatesales.org/online-auctions/vintage-wallace-tiernan-red-obstruction-120047449): lensa merah berusuk, penjaga, badan besi. Bentuk dan ukuran generik; hanya lampu dekoratif.
- [Foto kandang kayu](https://www.tooveys.com/lots/231527/a-late-19thearly-20th-century-grey-painted-wooden-dogs-kennel/): atap pelana dan pintu lengkung. Papan, rantai dan ukuran artistik; tidak merekonstruksi lokasi nyata.
- [Cleveland Museum of Art — newsprint 1991](https://www.clevelandart.org/print/art/2020.242): kertas koran, lipatan dan kolom. Headline generik diberi label ilustrasi, bukan salinan arsip atau bukti tanggal pengungkapan.

## Build
node tools/forma/kit-deadhand-038.mjs
FORMA=/path/sculta node tools/forma-build.mjs perabot-terminal-crt-retro,barang-lampu-peringatan-merah-retro,barang-kandang-anjing-kayu,barang-rantai-longgar,barang-papan-awas-anjing,barang-koran-sejarah-1993

Fixture 37 setup numerik: depan, belakang, atas, senja, dua detail, tambahan lampu menyala. Final: 6 model / 284 bagian, strict/reproducible/loader 6/6, 37 setup kamera numerik. Preview Sculta semua aset diperiksa; revisi orientasi mata rantai dan detail belakang CRT. Tapak lima model 0, rantai -0,00182 m (lulus toleransi QA 0,02 m). Hias dimuat via adapter kanvas; piksel/studio asli belum diperiksa. Menunggu Gerbang 1 visual. [QA](../../qa/asset-038-teknis.md) · [Preview](../../qa/preview-038.md).
