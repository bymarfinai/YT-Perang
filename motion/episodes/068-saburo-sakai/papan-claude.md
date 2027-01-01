# 068: papan versi Claude, 48 detik, 15 adegan (31 Des 2026)

Dibuat dari nol; versi 068 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Angka 640 MILES muncul di adegan 3 dan dibalas di gambar penutup, waktu Sakai tertunduk di balik lubang kaca.
- Kaca kabur (selubung putih di depan kamera) = mata Sakai. Muncul di adegan 2, gelap di adegan 13, lalu tersapu air mata.
- Pesawat tanpa bulatan merah atau tanda lain. Luka tidak diperlihatkan: hanya kaca pecah, muka, dan tangan kiri yang terkulai.

## Jebakan yang ketemu di sini
- **Poros senapan belakang pesawat penukik ada di (0; 2,981; -2,33), bukan di gagangnya.** Titik gagang di adegan dihitung dari `m.position` benda aslinya. `ukur-ruang` tetap bilang MUAT karena mengukur senapan waktu diam; yang menangkapnya `cek-tembus` (TAKSAMPAI).
- Senapan itu jangan didongakkan lebih dari sekitar 15 derajat: tangan penembak tidak sampai.
- `ukur-ruang.cjs` dulu berhenti dengan galat kalau `mukaHidup` menyala; sudah dibetulkan di alatnya.
- Adegan kokpit dari samping (`kaca`): kulit luar pesawat disembunyikan dan badan pesawat dipotong lewat jarak dekat kamera.
- Pesawat yang mendekat dari jauh harus dijajarkan ke garis mata lewat kaca bidik, bukan ke sumbu pesawat; kalau tidak, semuanya di luar lingkaran bidik.
- Sesudah kilat gerak lambat, langit adegan 12 terlalu putih kalau palet siang dipakai penuh; terangnya diturunkan 0,5 detik pertama.
- Resep kamera jangan dibungkus fungsi (`t => { return RK.x(…)(t); }`): `cek-alur` tidak mengenalinya. Nilai yang berubah ditulis sebagai getter di dalam pilihannya (contoh: adegan `peta`).
