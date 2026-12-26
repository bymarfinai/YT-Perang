# Aset 053: Buang-Ly dan kapal induk (26 Des 2026)
Generator: `tools/forma/kit-midway.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1 · kokpit sempit | `kokpit-pengamat-75` | `jarum` (bensin), `jendela1`–`2`, `tongkat`; `r_luar` |
| 2 · geladak penuh | `geladak-induk-75`, `heli-angkut-dua-bilah-70` dan `heli-angkut-rotor-ganda-64` (stok; letaknya `titik.helikopter`) | `radar` |
| 3 · berputar | `pengamat-sipil-75` | `baling`, `aill`, `ailr`, `kemudi` |
| 4–5 · kertas | `surat-minta-tolong-75` | - |
| 6 · helikopter didorong | geladak, heli stok | - |
| 7 · geladak kosong | `geladak-induk-75` | `r_kawat` disembunyikan waktu mendarat |
| 8–9 · mendarat | geladak, `pengamat-sipil-75` | `baling` |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Bunyi surat berbeda sedikit antar sumber. Yang ditulis di kertas mengikuti https://news.lettersofnote.com/p/please-rescue-me ; cocokkan ke USS Midway Museum sebelum tayang.
- Kabin pesawat dilebarkan jadi 0,96 m (aslinya sekitar 0,8 m) supaya enam orang terbaca kamera.
- Geladak hanya potongan belakang 150 m; kapal utuh dari jauh memakai kapal induk stok.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: keluarga Vietnam (ayah, ibu, lima anak), awak geladak berjaket warna, nakhoda. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `geladak-induk-75`: helikopter: 12 titik (lihat DATA); jatuh: (27.5, -0.4, 20); mendarat: (11.79, 0, -59.61) (8.4, 0, -29.81) (5, 0, 0); anjungan: (-16.8, 6.3, -8 nakhoda) (-15.1, 9.3, -5 pengawas)
- `kokpit-pengamat-75`: duduk: (0, 0.54, 0 pilot) (0, 0.54, -1.2 ibu) (0.24, 0.54, -0.95 anak) (-0.24, 0.54, -0.95 anak) (0.24, 0.54, -1.4 anak) (-0.24, 0.54, -1.4 anak) (0, 0.62, -1 anak terkecil di pangkuan); pegang: (0, 0.64, 0.34) (0.41, 0.88, 0.25)
- `surat-minta-tolong-75`: pegang: (-0.14, 0.01, 0.03) (0.14, 0.01, 0.03)
- `pengamat-sipil-75`: roda depan: jarak tengah kiri–kanan 2.28 m, lebar 0.15 m; duduk: (0, 1.12, -0.15 pilot) (0, 1.13, -1.25 pengamat)
