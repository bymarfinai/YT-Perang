# 059: papan versi Claude, 50 detik (Tahap 1, 29 Des 2026)

Dibuat dari nol; versi 059 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "…push them out the gate." (kata ke-127), suara 48,2 detik, video sekitar 51,5 detik termasuk ekor. User melihat potret Tahap 1 lalu menyuruh lanjut ke Tahap 2 tanpa mengubah titik berhentinya. Versi lengkap suara, kata, dan narasi ada di riwayat git sebelum commit Tahap 1.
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

## Tahap 2: jebakan yang ketemu
- **Potret diam meloloskan empat cacat yang baru kelihatan di lembar gerak**: lentera menutup muka ranger (14), layar silau putih di "It gets dark" (12), serpihan gembok jadi lempengan putih besar (15), mulut komandan bergerigi (4).
- Berpindah palet (`campurPal`) ikut memutar arah matahari. Kalau lintasannya lewat depan kamera, layarnya putih. Samakan arah kedua palet (`remang` → `malam-padang`).
- Asap hitam: `putih` harus sekitar 0. Angka minus berarti warna tanah, jadi `-1.4` malah pucat.
- `lempar('kaca')` mengabaikan `skala` kecil: serpihannya besar dari dekat. Untuk logam pakai percikan (`kecil.js:percikLogam`).
- Bayangan pesawat berukuran asli lebih lebar daripada layar dan cuma terbaca sebagai gelap. Diperkecil jadi 46%.
- Pesawat di adegan pilot diam di tempat: di luar kaca hanya ada langit, jadi lajunya tidak kelihatan.
- Pasangan memapah digeser 11–15 cm ke samping, bopong 11–15 cm ke depan dengan tangan kanan orang yang dibopong disambung lagi ke bahu penolongnya.
- Tanda ✓ di `rencana.md` ditaruh sesudah kalimat, jangan di kolom nomor: `cek-alur.py` cuma mengenali nomor polos.
- Gerbang dipanggil dengan folder pratinjau yang sudah dirakit ulang, sesudah suara. Tanpa itu yang dicek versi lama.
- `suara.sh` cuma membuat dan mengukur berkas efek, tidak memasangnya. Pasang sendiri di `SCENE.audio.sfx` (`{src: 'assets/audio/sfx-059.mp3', at: 0, vol: 1}`). Pratinjau 29 Des keluar tanpa efek karena ini.
- **Penonton melihat ranger, penjaga tidak.** Penjaga yang satu gambar dengan ranger jangan menatap ke arahnya. Dari menara ranger cuma 7 orang (`SMR`), muka ke tanah, di rumpun rumput sendiri, makin rendah selama gelap. Topi gelap di ladang terang terbaca seperti bulatan hitam.
- **Rumput tempat orang sembunyi sekitar 1 m** (permintaan user, 30 Des). Kepala tokoh stok yang tiarap sampai hampir 1 m, jadi rumput 17 cm tidak menyembunyikan apa-apa. `padang()` di adegan menata rumpun per adegan lewat `AL.rumput({titik})`: kosong di sekitar kamera, badan, dan muka utama. Lebar helai diatur di `titik` (angka keempat), bukan `lebar`: programnya dipakai bersama, jadi `lebar` kedua diabaikan.
- Orang yang merayap sudah bergeser waktu adegannya mulai (`rayapDi` memakai waktu dunia): adegan 7 sekitar 3,3–3,8 m, adegan 8 sekitar 3,3 m.
