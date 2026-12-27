# Lanjut 055 Snuffy Smith (34 dtk)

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
