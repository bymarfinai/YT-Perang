# Aset 063: Pardo's Push (31 Des 2026)
Generator: `tools/forma/kit-phantom.mjs`, alat bersama `alat-kokpit.mjs` dan `alat-bangkai.mjs`. Lembar gambar: `lembar.jpg` (kokpit), `lembar-2.jpg` (sisanya). **Disetujui user sebagai stok (31 Des 2026)**; jangan ubah tampilannya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu sebelum dipasang ke episode.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Kokpit Phantom dari dalam | `kokpit-jet-dua-awak-67` | `bensin` jarum bensin (z 0 penuh, -4,363 kosong); `tinggia` jarum panjang dan `tinggib` jarum pendek ketinggian; `gas1`, `gas2`; `mesin1`, `mesin2` tuas pemutus mesin; `tongkat`, `pedal1`, `pedal2`; `kaitgagang` tuas kait ekor; `kanopi`, `kanopib` (x sampai -0,95); `retak` disembunyikan = kaca utuh; `r_api1_nyala`, `r_api2_nyala`, `r_awas_nyala` lampu peringatan; `luar` kulit luar |
| Phantom Aman, bocor | `jet-dua-awak-kait-ekor-67` | `kait` kait ekor (x 0 terlipat, -0,85 turun); `parasutrem`; `kanopi`, `kanopib`; sirip ekor. Lubang di perut dan sayap |
| Phantom Pardo, mesin kiri hangus | `jet-dua-awak-mesin-hangus-67` | `kanopi`, `kanopib`; sirip ekor |
| Medali dalam kotak | `medali-kotak-beludru` | `tutup` (x 0 terbuka, 1,87 tertutup). Medalinya polos, tanpa gambar |

**Cek:** berkedip paling tinggi 0,01% (batas 0,5%), tekstur melar 0,0% (batas 1%). Gambar bertekstur sudah dilihat dari beberapa sudut. Tempat duduk dan berdiri belum diuji dengan tokoh.

**Belum pasti**
- Letak jam, lampu, dan tuas kokpit disederhanakan dari ingatan, belum dibandingkan dengan foto kokpit F-4C.
- Bentuk retak kaca, letak lubang tembakan, dan bekas hangusnya perkiraan. Kait ekor menempel di kaca tengah (`titik.kaca`).
- Phantom stok dibuat dari versi bermeriam; meriam di bawah hidungnya dibuang untuk 063, tapi bentuk hidungnya masih versi itu.
- Dari luar, sedikit lantai kokpit terlihat di bawah hidung. Untuk bidikan luar pakai model pesawatnya.
- Kait ekor dan kaca belum dicoba bertemu di satu adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), semua bagian di posisi nol.

**`kokpit-jet-dua-awak-67`**
- Duduk: (0, 0.54, -0.06 pilot) (0, 0.58, -1.7 awak belakang)
- Kait di kaca: (0, 1.184, 0.88 kait menempel di sini) (0, 1.268, 0.772 kait menempel di sini)
- Pegang: (0, 0.628, 0.24) (0.325, 0.895, 0.13)
- Kamera (letak lalu arah): (0, 1.27, -0.28, 0, 0.98, 1.2) (0.26, 1.34, -0.35, -0.15, 0.85, 0.7) (0, 1.3, 0.52, 0, 1.15, -0.8) (0.05, 1.02, 0.25, -0.28, 0.87, 0.62)

**`jet-dua-awak-kait-ekor-67`**
- Duduk: (0, 2.15, 4.55 pilot) (0, 2.16, 2.88 pilot)
- Bocor: (0.12, 1.6, -2.05 semburan utama, ke belakang) (-1.6, 1.52, -2.6 tetes sayap) (1.9, 1.52, -3 tetes sayap)
- Kait ekor: (0, 2.02, -8.5 ujung kait terlipat) (0, 0.33, -7.45 ujung kait turun −0,85)
- Parasut rem: (0, 2.54, -8.72)

**`jet-dua-awak-mesin-hangus-67`**
- Duduk: (0, 2.15, 4.55 pilot) (0, 2.16, 2.88 pilot)
- Api: (0.6, 1.78, -6.65 nosel kiri) (1.35, 1.95, -4.2 lubang di sisi mesin)
- Kait di kaca: (0, 2.9, 5.8 tempat kait bersandar)
