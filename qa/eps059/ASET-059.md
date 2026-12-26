# Aset 059: Penyelamatan Cabanatuan (26 Des 2026)
Generator: `tools/forma/kit-cabanatuan.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1 · pagar dan ladang | `gerbang-kamp-45`, `menara-jaga-kayu`, `kawat-berduri-tiang` (stok) | - |
| 2 · jam tangan | `jam-tangan-45` | `jam`, `menit`, `detik` |
| 3 · di barak | `barak-bambu-45` | `tingkap1`–`8`, `pintu`; atap dan dinding bisa disembunyikan |
| 4–5 · merayap, pesawat | `pemburu-malam-janda-hitam-44` (stok), menara stok | - |
| 6 · gerbang terbuka | `gerbang-kamp-45`, barak | `daunl`, `daunr`; `r_gembok` |
| 7 · jembatan, pedati | `jembatan-kayu-darurat` (stok), `pedati-kerbau-45`, `kerbau-lumpur` | `rodal`, `rodar`; kaki kerbau `kakidl`, `kakidlb`, dan seterusnya, `kepala`, `ekor` |
| 8 · fajar, dua helm | `helm-baja-45` dua buah, pedati | - |
| 9 · kamp kosong | `tempat-cukur-45`, `gerbang-kamp-45`, barak | `cermin`, `r_baju` |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Ukuran barak, bentuk gerbang, dan pedati perkiraan.
- Tempat bercukur karangan untuk baris penutup.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: Ranger Amerika, tawanan kurus, gerilyawan dan warga Filipina, penjaga Jepang. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `kerbau-lumpur`: pegang: (0.46, 1, 0.3) (0, 1.33, 0.62)
- `pedati-kerbau-45`: duduk: (-0.28, 0.95, 0.45 penumpang) (0.28, 0.95, 0.1 penumpang) (-0.28, 0.95, -0.35 penumpang) (0.28, 0.95, -0.7 penumpang) (-0.2, 0.95, 0.85 kusir); kerbau: (0, 0, 2.35 titik nol kerbau); berdiri: (0.95, 0, 2.7 penuntun kerbau)
- `barak-bambu-45`: duduk: 14 titik (lihat DATA); berbaring: (-1.9, 0.95, 3.75 berbaring, kepala ke dinding) (-1.9, 0.95, 1.25 berbaring, kepala ke dinding) (-1.9, 0.95, -1.25 berbaring, kepala ke dinding) (-1.9, 0.95, -3.75 berbaring, kepala ke dinding) (1.9, 0.95, 3.75 berbaring, kepala ke dinding) (1.9, 0.95, 1.25 berbaring, kepala ke dinding) (1.9, 0.95, -1.25 berbaring, kepala ke dinding) (1.9, 0.95, -3.75 berbaring, kepala ke dinding); berdiri: (0, 0.47, -3.5 lorong) (0, 0.47, 0 lorong) (0.55, 0.47, 4.1 pembagi air) (0, 0.47, 5.6 ambang pintu)
- `gerbang-kamp-45`: berdiri: (-3.2, 0, 1.2 penjaga) (3.2, 0, 1.2 penjaga) (0, 0, 1 pembuka gembok); lewat: (0, 0, -4) (0, 0, 4)
- `tempat-cukur-45`: berdiri: (0, 0, 0.75 yang bercukur)
