# 067: papan versi Claude, 50 detik (31 Des 2026)

Dibuat dari nol; versi 067 yang lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator dipotong sesudah "…tell them to turn, right now." (selesai 47,7 dtk), video 51,2 dtk. Berakhir menggantung sebelum torpedonya meledak. Versi sampai ledakan sekitar 62 dtk.
- Benda pengikat: jejak torpedo dan gagang radio. Gagang radio dilihat dari tempat kamera yang sama di adegan 2 (tidak jadi disentuh) dan 15 (direbut).
- Warna: laut kelabu = krisis, siang biru = latihan (6–11), ruang radio kuning (12).
- Gerak lambat satu kali di penutup: 47,8–49,6 dtk, haluan kapal presiden menyapu lewat lensa.
- Jam 4:00 sampai 0:04: hanya "sekitar empat menit" yang ada di sumber, angka di antaranya dramatisasi.
- Presiden sengaja hanya dari belakang.

## Jebakan yang ketemu di sini
- `kt('=its')`: naskah suaranya "It **was** only supposed" dan "You **were** pretending", bukan "it's"/"you're". Hitung ke-n dari `words.json`, jangan dari ingatan; kalau kata ke-n tidak ada, `kt` tidak mengeluh dan urutan adegannya kacau.
- Tabung torpedo: dari depan, perisainya menutup kepala kedua awak. Muka awak hanya kelihatan dari dalam perisai (kamera di titik lokal .40, 2.92, −.56).
- Rak rakit di sisi kiri kapal (z −13 sampai −10) menutup orang; awak adegan 1 dan 11 berdiri di sisi tabung 5.
- `isi-radio`: isinya ada di dalam simpul `Scene`, jadi menyembunyikan badan tanpa gagang harus per mesh (`RDI._sisa`).
- `uTorp` hampir tidak kelihatan kalau kamera dekat air; di penutup ditambah gumpalan putih di sepanjang jejak.
- `ukur-ruang.cjs` mogok (`YTMukaTripo is not defined`) kalau `mukaHidup` menyala; alatnya sudah dibetulkan.
- Kaget: raut 'stern', 'teriak', dan 'sakit' dari dekat terbaca menyeringai; yang terbaca kaget cuma 'shock' sejak frame pertama.
- Pensil: hitung dari ujung huruf dan posisi jari yang sebenarnya (`papanTulis` di `motion/kit/isyarat.js`), jangan ditempel ke tangan.
- `EFEK.air` dilihat dari atas tampak seperti ledakan api dengan cincin; untuk kecipak torpedo dari atas pakai gumpalan putih sendiri.
- Label yang masih menyala saat potong terbawa ke adegan berikutnya: matikan 0,5 dtk sebelum potong.
- `cek-gerak.cjs --lembar` untuk semua adegan sekaligus kehabisan waktu: beri nama adegannya, pakai `--cepat --kerja 4`.
- `C.redam` di `sfx.py` tidak menekan gema (`C.g`). Kalau satu kata tetap kalah walau sudah diredam, kecilkan `C.g` di detik itu.
- Benda di depan lensa pada jarak 1 hilang kalau `dekat` kameranya juga 1 (garis silang adegan 9). `pasang()` di `isyarat.js` sekarang ikut `cam.near`.
