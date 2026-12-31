# Aset 075: Pesawat kargo di Baghdad (31 Des 2026)
Generator: `tools/forma/kit-kargo.mjs`, alat bersama `alat-kokpit.mjs` dan `alat-bangkai.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026)**; jangan ubah tampilannya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu sebelum dipasang ke episode.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Pesawat kargo utuh | `pesawat-kargo-dua-mesin` | `roda` bisa disembunyikan waktu terbang |
| Pesawat kargo, sayap kiri robek | `pesawat-kargo-sayap-robek` | sama |
| Kokpit tiga awak | `kokpit-kargo-tiga-awak-03` | `gas1`, `gas2` dua tuas mesin; `setira`, `setirb` setir maju mundur, `setiraroda`, `setirbroda` putarannya; `bensin` jarum bensin (z 0 penuh, -4,363 kosong); `tinggia` jarum panjang dan `tinggib` jarum pendek ketinggian (bensin di papan teknisi); `sakelar1`–`sakelar4`, `trim`, `trim2`, pedal; `awas` lampu peringatan; `atap`, `belakang`, `papan`, `gelas`, `luar` bisa disembunyikan |

**Cek:** berkedip paling tinggi 0,04% (batas 0,5%), tekstur melar 0,0% (batas 1%). Gambar bertekstur sudah dilihat dari beberapa sudut. Tempat duduk dan berdiri belum diuji dengan tokoh.

**Belum pasti**
- Pesawat aslinya A300. Ini dibuat dari badan jet tanker stok yang seukuran tapi dari keluarga A330, jadi hidung, sayap, dan mesinnya sedikit beda. Untuk bidikan dekat cocokkan dulu ke foto.
- Papan teknisi ditaruh di belakang kopilot supaya masuk satu bidikan; aslinya di dinding kanan.
- Letak dan ukuran robekan sayap perkiraan. Api dan bocornya dibuat di adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), semua bagian di posisi nol.

**`pesawat-kargo-dua-mesin`**
- Duduk: (0.6, 5.03, 23.783 pilot) (-0.6, 5.03, 23.783 kopilot)
- Mesin: (9.4, 1.9, 3.8 kiri) (-9.4, 1.9, 3.8 kanan)

**`pesawat-kargo-sayap-robek`**
- Duduk: (0.6, 5.03, 23.783 pilot) (-0.6, 5.03, 23.783 kopilot)
- Mesin: (9.4, 1.9, 3.8 kiri) (-9.4, 1.9, 3.8 kanan)
- Api: (21.8, 5.4, -7.6) (24, 5.7, -8.2) (16.6, 5.1, -3.9)
- Bocor: (20.2, 5.2, -7.2) (22.6, 5.4, -8)

**`kokpit-kargo-tiga-awak-03`**
- Duduk: (0.53, 0.54, -0.13 kapten (kiri)) (-0.53, 0.54, -0.13 kopilot) (-0.8, 0.54, -1.39 teknisi)
- Pegang: (0, 0.825, 0.14) (0.36, 0.74, 0.34) (0.7, 0.74, 0.34) (-0.7, 0.74, 0.34) (-0.36, 0.74, 0.34)
- Kamera (letak lalu arah): (0, 1.55, -1.95, 0, 0.95, 0.6) (0.53, 1.3, -0.1, 0.3, 0.95, 0.8) (0, 1, 0.5, 0, 1.05, -1) (-0.65, 1.25, -1.5, -0.8, 0.95, -0.8)
