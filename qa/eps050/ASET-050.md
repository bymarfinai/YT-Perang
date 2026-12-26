# Aset 050: USS Tang (26 Des 2026)
Generator: `tools/forma/kit-tang.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1–2 · jejak melengkung | `torpedo-listrik-44`; jejak dari kit laut | `baling1`–`2` |
| 3–4 · kapal di laut malam | `kapal-selam-armada-42` (stok), `anjungan-selam-armada-44` untuk jarak dekat | `palka`, `teropong`, `kemudi`, `meriam` |
| 5 · buritan kena | kapal selam stok | - |
| 6 · ruang torpedo | `ruang-torpedo-selam-armada-44` | `pintub`, `daun1`–`6`, `palka` |
| 7 · lubang keluar | `lubang-keluar-selam-44`, `alat-napas-44`, `pelampung-tali-44` | `pintu`, `palkaatas`, `palkabawah`; sembunyikan `r_bukaa` untuk melihat isinya |
| 8 · pagi | `pelampung-tali-44`, kapal perusak stok | - |
| 9 · laut kosong | - | - |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- **Bertentangan dengan naskah:** torpedo terakhir Tang jenis listrik (Mark 18), yang hampir tidak meninggalkan jejak. Naskah menggambarkan jejak putih yang jelas.
- Bentuk ekor torpedo dan susunan ruang torpedo perkiraan.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: awak kapal selam Amerika. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `ruang-torpedo-selam-armada-44`: duduk: (1.4, 1.1, 0.3 yang dirawat di ranjang) (-1.4, 1.1, 2.3 awak di ranjang kiri); berdiri: (0, 0, -4 penahan pintu) (-0.4, 0, -1.4 pembagi alat 1) (0.45, 0, -1.9 pembagi alat 2) (0, 0, -2.75 yang naik ke lubang)
- `lubang-keluar-selam-44`: berdiri: (-0.18, 0, -0.12 pemutar katup) (0.2, 0, 0 yang keluar) (-0.05, 0, 0.35 yang menunggu); tali: (0.83, 1.4, 0); air: (0, 0, 0) (0, 1.55, 0)
- `alat-napas-44`: pasang: (0, 0, 0); mulut: (0, 0.37, 0.07)
- `anjungan-selam-armada-44`: ujung laras `meriam` 0, 0.93, -6.07; berdiri: (-0.35, 0.06, 0.72 pembidik di teropong malam) (0.32, 0.06, 0.82 juru mudi) (-0.5, 0.06, -0.2 kapten) (0.62, 2.17, -1.85 pengawas kanan) (-0.62, 2.17, -1.85 pengawas kiri) (0, 0.06, -3.5 penembak); dudukan: (0, -2.3, 0)
- `pelampung-tali-44`: pegang: 12 titik (lihat DATA)
