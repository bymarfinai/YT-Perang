# Aset 055: "Snuffy" Smith (26 Des 2026)
Generator: `tools/forma/kit-benteng.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1 · lorong berasap | `lorong-pengebom-43` | `pintuawak`; dinding dan atap bisa disembunyikan |
| 2 · kotak di samping api | lorong, `kotak-peluru-terbakar-43` | `r_kotak1`–`4` |
| 3 · dari luar | `pengebom-benteng-43` (stok) | - |
| 4 · pemadam, perban | lorong | `r_pemadam1`–`2`, `r_obat` |
| 5 · kotak dilempar | `kotak-peluru-terbakar-43`, lorong | - |
| 6–7 · senapan, lari, api | lorong | `mg1`, `mg2`, `palkabola`; `r_hangus` |
| 8 · badan patah | stok ganti ke `pengebom-benteng-patah-43` di balik debu | - |
| 9 · dapur | `dapur-barak-43` | `sikat`, `r_baki`, `pintu` |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Pesawat Mei 1943 masih seri F; stoknya seri G. Menara dagu dibuang di versi patah, tapi di pesawat utuh stok masih ada.
- Letak patahan badan perkiraan. Menara bola juga tidak ada di versi patah.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: awak pengebom berjaket kulit, prajurit dapur. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `lorong-pengebom-43`: duduk: (0.45, 0.1, -4.75 yang terluka); kotak: (-0.42, 0.1, -1.95) (0.4, 0.1, -0.28) (-0.45, 0.1, -2.45) (-0.44, 0.38, -1.97); api: (0.1, 0.1, 1.1) (-0.2, 0.1, 0.7) (0.4, 0.1, 1.7) (-0.1, 0.1, -0.3); berdiri: (0, 0.01, -0.55 Smith menghadap api) (0.35, 0.01, -2.45 di senapan kiri) (-0.35, 0.01, -3.15 di senapan kanan) (-0.5, 0.01, -4.72 di pintu)
- `pengebom-benteng-patah-43`: patah: (0, 1.4, -3.4); berdiri: (2.2, 0, -5.5 awak keluar) (-3.5, 0, -4 orang darat)
- `dapur-barak-43`: berdiri: (-0.36, 0, 0.96 Smith di bak cuci) (1.05, 0, -0.45 juru masak di kompor) (-0.3, 0, -0.75 pengupas kentang)
- `kotak-peluru-terbakar-43`: pegang: (0, 0.2, 0.27) (0, 0.2, -0.27)
