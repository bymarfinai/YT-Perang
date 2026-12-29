# 059: papan versi Claude, 50 detik (Tahap 1, 29 Des 2026)

Dibuat dari nol; versi 059 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "…push them out the gate." (kata ke-127), suara 48,2 detik, video sekitar 51,5 detik termasuk ekor. **Titik berhentinya belum disetujui user.** Versi lengkap suara, kata, dan narasi ada di riwayat git sebelum commit Tahap 1.
- Benda pengikat: hitungan 30:00 yang mulai turun di tembakan pertama. Gambar pembuka (penjaga di depan gerbang tertutup) dibalas gambar penutup (gerbang yang sama terbuka, orang keluar).
- Warna: sore emas = menunggu, senja = pengalih, malam = bergerak.
- Gerak lambat satu kali: 38,8–40,9 detik, paling lambat 17%, normal lagi tepat di tembakan.

## Jebakan yang ketemu di sini
- **Klip pasangan (`_a`/`_b`) yang berulang dulu dipanggang bertumpuk.** `panggang-tokoh.cjs` menggeser tiap klip berulang ke tengah pinggulnya sendiri, jadi jarak antar dua orang hilang. Sekarang ada opsi `{"pasangan": true}` per klip di `tentara.json`. Tidak otomatis, karena 055 sudah menggeser pasangannya manual di adegan.
- `bidik` jongkok: moncongnya cuma sekitar 7 cm di atas tanah. Kamera `susurLaras` tepat di moncong jatuh ke bawah tanah dan bagian bawah layar memutih. Titik `moncong` diberi tinggi .24.
- Kaca kokpit P-61 memutihkan muka pilot dari dekat: kacanya disembunyikan khusus di adegan 10 (`KCP`).
- Muka jam ada 9 cm di depan titik asalnya (skala 2). Kamera jam mengikuti arah muka jam yang sebenarnya (`JAM_N`), bukan arah tetap.
- Klip `duduk_kursi`: berdiri di awal, sudah duduk sesudah detik 4,2. Untuk "mencoba bangun lalu jatuh" diputar mundur lalu maju.
- `kt('=and', n)` menghitung semua kata yang sama persis sejak awal; "it's" tidak bisa dicari dengan `=it's` karena tanda petiknya dibuang.
- `raut: 'tegang'` di tentara stok terbaca seperti menyeringai: dipakai `stern`, `neutral`, atau `worried`.
