# 058: papan versi Claude, 47 detik (dipotong user sampai adegan 15, 30 Des 2026)

Dibuat dari nol; versi 058 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Gambar pembuka (juru mudi, dua perusak mendekat di belakangnya) dibalas gambar penutup: dua perusak yang sama sekarang tepat di depan haluan.
- Sebab Matjan Tutul terus berbelok masih diperdebatkan: gambar tidak memihak. Tidak ada tangan yang memutar kemudi dan tidak ada kemudi rusak.
- Yos Sudarso hanya dari belakang; seragam polos tanpa tanda. Warna seragamnya perkiraan.

## Jebakan yang ketemu di sini
- **Klip duduk `lantai` (`tripo:sit` + `duduk.lantai`) menaruh badan sekitar 42 cm di atas titik letaknya.** Untuk duduk di geladak, y = tinggi geladak dikurangi 0,42 (di sini 4,03 → 3,61), juga di `lantai` pada `ruang.json`. `ukur-ruang` tetap bilang MUAT kalau ini lupa; yang menangkapnya `cek-tembus` (MELAYANG).
- Kapal cepat diturunkan 2,1 m supaya sarat airnya pas: semua titik kamera wajib lewat `MT.localToWorld`, bukan angka lokal kapal.
- `ruang.json` untuk orang di kapal wajib berisi `lantai`; tanpa itu `ukur-ruang` berjalan lebih dari 6 menit.
- Pegangan penembak dibuat di kode (`PGG`), ikut bagian meriam yang mendongak; aset meriamnya sendiri tidak diubah.
- Pita jejak melengkung (`EKR[i].userData.jalur`) mengikuti rumus lintasan apa pun: calon panen ke kit.
- Gerak lambat dari haluan yang berputar: putarannya diperlambat menuju akhir (`YAW_P`), supaya lawan sudah masuk gambar di sepertiga pertama. Versi yang putarannya merata cuma memperlihatkan laut selama dua detik.
- Badan kaku di kapal: `goyang()` memiringkan akar badan mengikuti kapal, arahnya dibatasi per tempat (`GOY`) supaya tidak masuk dinding dan tangan tetap sampai.
