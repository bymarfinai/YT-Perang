# Aset 056: Kapal yang menyamar jadi pulau (26 Des 2026)
Generator: `tools/forma/kit-crijnssen.mjs`, peta `tools/forma/kit-peta-cerita.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1–2 · tiga pulau, di bawah daun | `kapal-pulau-42`; pulau asli dari kit alam | `r_samaran1`–`4` disembunyikan satu per satu |
| 3 · peta | `peta-jawa-australia-42` | garis rute |
| 4 · mengecat, menaikkan dahan | `kapal-pulau-42`, `kaleng-cat-42`, `dahan-potong-42` | `r_kuas` |
| 5–7 · pindah pulau | `kapal-pulau-42`, `pengintai-cepat-dinah-41` (stok) | `prop1`–`2`, `kemudi` |
| 8 · masih berdaun sebagian | `kapal-pulau-42` dengan beberapa `r_samaran` disembunyikan | - |
| 9 · museum | `kapal-pulau-42-bersih` | `r_daun` = satu daun di geladak |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Letak dahan dan bercak cat perkiraan. Warna kapal museum perkiraan.
- Berkas `kapal-pulau-42` besar (20 MB) karena daunnya banyak: pakai `@1024` di `glb.txt` dan cukup satu di adegan.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: pelaut Belanda 1942 seragam tropis. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `kapal-pulau-42`: duduk: 10 titik (lihat DATA); berdiri: (0, 6.04, 19.3 pengintai di haluan) (2.2, 4.25, -8 awak di pagar) (-2.2, 4.25, -14 awak di pagar); air: (0, 2.2, 0)
- `kapal-pulau-42-bersih`: tangga: (3.85, 4.15, -2 ujung tangga kapal); air: (0, 2.2, 0)
- `kaleng-cat-42`: pegang: (-0.2, 0.43, 0)
- `dahan-potong-42`: pegang: (0, 0.25, 0) (0, 0.7, 0)
