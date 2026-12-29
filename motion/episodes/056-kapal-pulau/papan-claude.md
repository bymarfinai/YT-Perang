# 056: papan versi Claude, 50 detik (Tahap 1 dan 2, 29 Des 2026)

Dibuat dari nol; versi 056 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "Where's the island?" (kata ke-139), suara 50,7 detik, video 54,2 detik termasuk ekor gerak lambat. **Titik berhentinya disetujui user (29 Des 2026).** Pilihan lain yang tidak dipakai: berhenti di "…another island to hide next to", total sekitar 50 detik, adegan 15 dan 16 dibuang. Suara lengkap ada di riwayat git `episodes/056-kapal-pulau/`.
- Benda pengikat: kapal berdaun di antara dua pulau. Gambar pembuka (tiga "pulau", satu kapal) dibalas gambar penutup (kapal mencari pulau di garis fajar).
- Warna: siang hijau = diam, malam biru = jalan.
- Gerak lambat satu kali: 50,9–53,1 detik, paling lambat 17%, sesudah kata terakhir.

## Jebakan yang ketemu di sini
- Dua bahan turunan dari bahan yang sama wajib punya `customProgramCacheKey` berbeda. Tanpa itu three.js memakai program yang pertama: di sini cat tidak merambat dan belangnya sudah penuh sejak awal, tanpa pesan salah. Sekarang lewat `bahanTurunan()` di `motion/kit/samar.js`.
- Lambung yang membelakangi matahari jadi abu-abu gelap dan catnya tidak terbaca: adegan cat memakai palet sendiri (`pantai-cat`, matahari di sisi lambung, terangnya dikurangi).
- `ukur-ruang.cjs` mencari lantai dari ketinggian 0. Geladak kapal ada di 4–6 m, jadi `lantai` wajib diisi per orang di `ruang.json`; tanpa itu pencariannya berjalan lebih dari 4 menit tanpa hasil.
- Kamera dihitung sebelum dunia digambar: benda yang jadi patokan resep kamera (`benda: KP`) harus ditaruh dulu di `BIDIK` (`siapKapal`), kalau tidak kamera memakai letak dari adegan sebelumnya.
- Rimbun haluan asli (`samaran1`) menutup muka dan cakrawala dari dekat. Di adegan 12, 13, 15, 16 diganti dahan yang ditancap di pagar (`haluanDaun`).
- Pohon papan memutih kalau dilihat dari jauh sekali: disembunyikan di adegan 1, 9, 14.
- Teropong yang diturunkan ke pinggang menembus paha: tangannya ditahan di depan dada.
