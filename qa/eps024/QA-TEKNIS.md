# QA teknis 024 — loader asli, tanpa render

20/20 strict compile; 20/20 sumber reproducible; 20/20 loader; 141 setup bidikan finite. Adapter kanvas hanya untuk tekstur/teks.

| Aset | Tapak Y (m) | Tinggi (m) | Mesh engine | Vertex | Part |
|---|---:|---:|---:|---:|---|
| bioskop-rialto | 0.0000 | 13.6100 | 22 | 117520 | lamps |
| fasad-kafetaria-broadway | 0.0000 | 13.1300 | 21 | 153664 | lamps |
| gedung-sudut-moderne | 0.0000 | 15.6400 | 25 | 102644 | lamps |
| fasad-toko-foto-deco | 0.0000 | 7.1550 | 19 | 26392 | lamps, lensa |
| gedung-hotel-bata | 0.0000 | 19.4700 | 19 | 177028 | lamps |
| gedung-menara-deco-la | 0.0000 | 58.1000 | 19 | 368620 | lamps |
| gedung-komersial-prewar-la | 0.0000 | 21.8200 | 20 | 253334 | lamps |
| fasad-rumah-spanish-la42 | 0.0000 | 5.5950 | 12 | 5748 | — |
| fasad-rumah-craftsman-la42 | 0.0000 | 5.2650 | 13 | 5988 | — |
| barang-lampu-jalan-la42 | 0.0000 | 4.8500 | 4 | 5040 | lamps |
| barang-lampu-jalan-ganda-la42 | 0.0000 | 5.1350 | 4 | 5916 | lamps |
| barang-sirene-kota-la42 | 0.0000 | 6.9750 | 5 | 3480 | — |
| gedung-gudang-kilang-la42 | 0.0000 | 7.7500 | 15 | 10356 | — |
| barang-lampu-sorot-la42 | 0.0000 | 2.4325 | 9 | 26868 | head |
| kendaraan-radio-la42 | 0.0000 | 2.9300 | 10 | 17616 | lamps |
| perabot-konsol-radar-la42 | 0.0000 | 1.6600 | 7 | 14076 | lamps, screen |
| barang-tangki-industri-la42 | 0.0000 | 5.3600 | 3 | 38592 | — |
| barang-tiang-utilitas-la42 | 0.0000 | 6.2000 | 3 | 60612 | — |
| barang-kamera-pers-la42 | 0.0000 | 1.8800 | 5 | 4824 | — |
| barang-siluet-meriam-la42 | 0.0000 | 1.8563 | 2 | 1692 | — |

Kontrol lampu 4 prop diuji 0 → 2,1, pivot kepala dekoratif valid secara numerik. Semua posisi vertex finite. Hasil tidak menggantikan potret native, uji interseksi visual atau persetujuan Gerbang 1.
