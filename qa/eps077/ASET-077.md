# Aset 077: Scott O'Grady (31 Des 2026)
Generator: `tools/forma/kit-jet-belah.mjs`, alat bersama `alat-kokpit.mjs` dan `alat-bangkai.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026)**; jangan ubah tampilannya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu sebelum dipasang ke episode.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| F-16 terbelah, bagian depan | `jet-ringan-terbelah-depan-95` | tidak ada, benda mati |
| F-16 terbelah, bagian belakang | `jet-ringan-terbelah-belakang-95` | tidak ada, benda mati |
| Kokpit F-16 | `kokpit-jet-gelembung-95` | `bensin` jarum bensin (z 0 penuh, -4,363 kosong); `tinggia` jarum panjang dan `tinggib` jarum pendek ketinggian; `gas1` di kiri, `tongkat` di kanan; `r_awas_nyala` lampu bensin, `r_layar_nyala` dan `r_hud_garis` layar menyala; `kanopi` (x sampai -0,55); pedal; `luar` |
| Spons | `spons-kecil` | tidak ada |
| Kantong plastik berisi air | `kantong-plastik-bening` | `air` disembunyikan = kosong |

**Cara memasang F-16:** kedua belahan memakai titik nol yang sama, jadi waktu dipasang di tempat yang sama pesawatnya tampak hampir utuh. Pisahkan dengan memutar masing-masing di `titik.pusat`.

**Cek:** berkedip paling tinggi 0,02% (batas 0,5%), tekstur melar 0,0% (batas 1%). Gambar bertekstur sudah dilihat dari beberapa sudut. Tempat duduk dan berdiri belum diuji dengan tokoh.

**Belum pasti**
- Letak patahan (di belakang kokpit), bentuk robekan, dan letak lubang perkiraan.
- Letak jam dan layar kokpit perkiraan. Kanopinya tidak punya bingkai depan, sesuai F-16.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), semua bagian di posisi nol.

**`jet-ringan-terbelah-depan-95`**
- Duduk: (0, 1.7, 3.1 pilot)
- Pusat putar: (0, 1.85, 3.6)
- Api: (0, 1.8, 1)

**`jet-ringan-terbelah-belakang-95`**
- Pusat putar: (0, 1.85, -2.6)
- Api: (0, 1.9, 0.7) (2.1, 1.95, -1.3)

**`kokpit-jet-gelembung-95`**
- Duduk: (0, 0.5, -0.25 pilot)
- Pegang: (0.33, 0.825, 0.03) (-0.33, 0.85, 0.04 tongkat, tangan kanan)
- Kamera (letak lalu arah): (0, 1.3, -0.2, 0, 0.97, 1) (0.27, 1.33, -0.3, -0.12, 0.85, 0.7) (0, 1.2, 0.5, 0, 1.2, -0.5)
