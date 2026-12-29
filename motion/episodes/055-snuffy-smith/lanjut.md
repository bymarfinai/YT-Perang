# Lanjut 055 Snuffy Smith (penuh, 72,9 dtk)

## KEADAAN SEKARANG: dipakai sebagai dua video, sudah di `main` (29 Des, permintaan user)
Revisi berikutnya mulai dari `main`. `scene.ed` tetap satu berkas utuh; dua bagiannya dibuat dari situ dengan `bagi-pub.py` (lihat di bawah). Belum diberi nilai user. Pratinjau utuh (sebelum revisi adegan 16), privat: https://claude.ai/artifact/HkFzS3g85bYpgeYFaKay1T (pratinjau 34 detik yang disetujui tidak ditimpa).
- Gerbang: GAGAL 0, LEMAH 6 (empat dari adegan terkunci 2, 2, 3, 7; dua baru: 14 awal mirip akhir, 16 berhenti mendadak di 46,3). Putaran gerbang: 1.
- Suara lengkap: median 12,9 dB, 10 dari 206 kata di bawah 0 dB (batasnya 1 dari 15), tidak pecah. `PLAFON=.90 motion/tools/suara.sh 055-snuffy-smith`.
- Adegan 1–10 dibandingkan lagi di 16 titik: sama (beda paling besar 0,006 dari 255). Suara adegan 10 disambung ke adegan 11, tidak lagi ditutup ledakan.
- Tiga yang lemah di Tahap 1 (12, 21, 25) sudah dibetulkan atas permintaan user: muka Smith kelihatan di atas peti, perut pesawat diterangi, barisan bergerak.
- Belum dicek: kelancaran di HP user. Belum didengar manusia: campuran suara adegan 11–26.
- `W['letup2']` untuk suara adegan 11: waktu layar letupan di gerak lambat dibalik lewat `JW` di `WAKTU()`.

## Revisi user 29 Des: adegan 16 (adegan 4 di bagian 2), ikut masuk `main`; user belum berkomentar khusus soal sudut barunya
- Keluhan: pesawatnya bergoyang, bikin pusing; gerakan orangnya sudah ok. Kamera diganti dari `tegakLurus` ke atas belakang lorong (diam), kabel dan pipa langit-langit disembunyikan di adegan ini. Gerak Smith, suara, dan adegan lain tidak berubah. Gerbang tetap GAGAL 0, LEMAH 6.
- Pratinjau: https://claude.ai/artifact/ErxZX5wsj5MLUim7YB7CoV (bagian 2). Pratinjau gabungan dan bagian 2 yang lama masih versi sebelum revisi; `scene.ed` sudah versi baru.
- Pelajaran: `RK.tegakLurus` di jarak dekat (tinggi 5 m) berputar bolak-balik sampai 40°, karena goyang kameranya lebih besar daripada geseran 1 cm yang menentukan arah atas. Pakai hanya dari jauh (adegan 24, tinggi 24 m: aman).

## Dibagi dua (permintaan user, 27 Des): ini yang dipakai (29 Des)
Versi utuh tidak diubah. `python3 motion/tools/bagi-pub.py 055-snuffy-smith output/pub/055-bagian 38.11`
- Bagian 1 (0–38,1 dtk, adegan 1–12): https://claude.ai/artifact/FCzKs73MswBK4SYuVxEG8t. Hanya 0,5 dtk sesudah kata terakhir (aturan ending 3–4 dtk).
- Bagian 2 (38,1–72,9 dtk, adegan 13–26): https://claude.ai/artifact/ErxZX5wsj5MLUim7YB7CoV (versi sebelum revisi adegan 16: https://claude.ai/artifact/ABySDf7piP4LdWepAKe6Ei). Belum punya pembuka yang mengenalkan Smith dan apinya.
- User minta detik 37; digeser ke 38,11 karena detik 37 di tengah kata "the". `cek-pub.cjs` salah menghitung jeda di halaman bagian (memakai daftar kata penuh); shader baru 0, putar jalan, tanpa galat.

## Catatan Tahap 1 untuk 37 detik sisanya
**Sudah jadi**
- Adegan 11–26 di `scene.ed`; narator penuh terpasang; kata kunci dan hitungan 0–90 MIN ada.
- Adegan 1–10 dikunci: 16 potret dibandingkan dengan versi yang disetujui, sama (beda rata-rata paling besar 0,006 dari 255). Ekornya dipotong di 31,17 dtk.
- `cek-tembus` seluruh episode: NEMBUS 0, TAKSAMPAI 0. `cek-alur`: cocok. Gerak lambat 32,9–35,0 dtk (peti dibopong).
- Ukuran badan 100%: sm/sj/sk 1,62 m, lk 1,68 m, pw 1,76 m, br dan mk sekitar 1,70 m.
- Putaran betulkan: 2 dari 2, ditambah 4 koreksi kecil (pegangan peti, papahan, muka di adegan 17, noda di laut adegan 24).
- Beda dari `ruang.json` sesudah cek tembus: 11 Smith z −1,00 dan tangan 34 cm dari tengah peti; 15 berhenti di z −1,34; 23 lk 52 cm di samping Smith.

**Gerak yang kurang** (sudah dicari di katalog dan `PUSTAKA-GERAK.md`; adegannya tetap jalan dengan pengganti)

| KURANG | Dipakai di | Badan | Tangan | Benda | Tempat |
|---|---|---|---|---|---|
| Menepuk api dengan dua telapak | 18 | berlutut, membungkuk ke depan | bergantian, dari setinggi dada ke setinggi lutut | tidak ada | lantai lorong pesawat |
| Melempar peti berat dengan dua tangan | 12 | berdiri, ayun dari pinggul | dua tangan di sisi peti, lepas di depan | peti 28 × 56 cm | di depan lubang dinding |

Penggantinya: 18 `tripo:berlutut` + `raih`; 12 `tripo:idle` + `pegang`.

**Pelajaran teknis**
- `LAUTU.uK1–uK3`, `uTorp`, `uSosok` bawaannya w = 1, jadi ada kotak buih dan noda di titik nol. Kalau laut dilihat dari atas, nolkan semuanya.
- Pesawat patah: tampilkan `pengebom-benteng-43` utuh sampai detik patah, baru ganti ke versi patah, supaya retaknya tidak kelihatan duluan.
- Smith berjelaga (`sj`): kulit jangan digelapkan, terbaca sebagai orang lain. Pakai `wajah.cekung/soket/kantung`.

---
# Catatan 34 detik pertama

Branch `claude/eps-055-dua-tahap`. Kedua tahap selesai 27 Des 2026. Revisi cukup membaca `motion/PANDUAN.md`, berkas ini, dan `rencana.md`. Di container baru: PANDUAN §1, lalu `motion/tools/siapkan.sh 055-snuffy-smith`. 055 yang lama (branch lain) jangan dibuka atau disalin (permintaan user).

## Sudah jadi
- 10 adegan di `scene.ed`, semua kejadian kunci kelihatan di lembar potret. Durasi 34,3 dtk, suara sudah digeser 0,4 dtk.
- `cek-tembus`: NEMBUS 0, TAKSAMPAI 0. `ukur-ruang`: 12/12 muat, ukuran badan 100% (sm 1,62 m, lk 1,68 m). `cek-alur`: cocok.
- Putaran betulkan Tahap 1: 2 dari 2 (habis), ditambah 3 koreksi kecil khusus nembus sebelum potret terakhir.

## Tahap 2 selesai, pratinjau disetujui user (27 Des)
Sisa cerita: `episodes/055-snuffy-smith/LEMBAR-LANJUTAN.md`.
Gerbang: GAGAL 0, LEMAH 4 (adegan 2: orang kecil dan isinya sedikit berubah; adegan 3: awal mirip akhir; adegan 7: berdiri lalu berhenti mendadak). Suara: median 12,5 dB, 4 dari 89 kata di bawah 0 dB, tidak pecah; dibuat dengan `PLAFON=.90 motion/tools/suara.sh 055-snuffy-smith`, waktunya dari `waktu.json`. Belum dicek: kelancaran di HP user.

## Yang lemah, sudah dibetulkan sebelum Tahap 2 (permintaan user, 27 Des)
Parasut tidak bertumpuk, tiang bola disembunyikan dan api memenuhi ruang tengah, semprotan putih (`putih: 2.3` di PUF: di atas 1 = lebih terang), gulungan perban kelihatan, letupan peluru diberi kilat dan garis peluru. NEMBUS tetap 0.

## Gerak dari library yang dipakai (laporan "kurang" di awal sesi SALAH)
Ketiga gerak yang gua laporkan kurang ternyata sudah ada; masuk `main` 9 menit sesudah branch ini dimulai. Tidak ada adegan yang menunggu gerak baru.
- 6: `tripo:naik_tangga_tegak` (klip `keluar`), tangan dipindah ke cincin menara dengan `raih`.
- 7: `tripo:ambil_lantai` (klip `ambil`), tangan memegang gagang tabung dengan `pegang`.
- 8 dan 10: `tripo:balut_a` / `tripo:balut_b` (klip `balut`, `dibalut`).

## Pelajaran teknis
- **Klip berpasangan**: `panggang-tokoh.cjs` menaruh pinggul tiap klip di titik nol, jadi "pasang di titik asal yang sama" (docs/GERAK-3D.md) tidak berlaku di jalur B. Untuk `balut`, lk digeser (+0,31; +0,735) m dari sm, hadap sama, lalu tangan kirinya disambung `raih`.
- `dibalut` menghadap −z di klipnya sendiri: tanda `tengok` atas-bawah dan `tekuk` terbalik.
- `formaAktor(…, {pisah: {bola: /^bola_…/}})` (opsi baru `motion/kit/forma.js`): simpul tanpa `r_` ikut jadi bagian sendiri. Dipakai membelah bola menara dan menyembunyikan kursi radio.
- Dibelah dari sisi kiri: matahari harus di belakang kamera (`kabin-belah`), kalau tidak sinarnya menutup gambar.
- Tabung pemadam: corongnya menembus lengan kalau menghadap Smith; diputar supaya corong di depan, gagang melintang.
