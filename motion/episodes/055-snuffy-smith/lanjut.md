# Lanjut 055 Snuffy Smith (34 dtk), dari Tahap 1 ke Tahap 2

Branch `claude/eps-055-dua-tahap`. Tahap 1 selesai 27 Des 2026. Tahap 2 cukup membaca `motion/PANDUAN.md`, berkas ini, dan `rencana.md`. Di container baru: PANDUAN §1, lalu `motion/tools/siapkan.sh 055-snuffy-smith`. 055 yang lama (branch lain) jangan dibuka atau disalin (permintaan user).

## Sudah jadi
- 10 adegan di `scene.ed`, semua kejadian kunci kelihatan di lembar potret. Durasi 34,3 dtk, suara sudah digeser 0,4 dtk.
- `cek-tembus`: NEMBUS 0, TAKSAMPAI 0. `ukur-ruang`: 12/12 muat, ukuran badan 100% (sm 1,62 m, lk 1,68 m). `cek-alur`: cocok.
- Putaran betulkan Tahap 1: 2 dari 2 (habis), ditambah 3 koreksi kecil khusus nembus sebelum potret terakhir.

## Belum
- Semua isi Tahap 2: suara dan efek bunyi, `gerbang.sh`, pratinjau HTML. User baru dikirimi lembar potret Tahap 1; belum ada jawaban.
- Sisa `cek-tembus` di luar NEMBUS: MELAYANG di `menara` (kaki menggantung di dalam bola, jok bola disembunyikan karena dibelah), SILANG di `api` dan `meletus` (bawaan klip `scared_02`, lengan didekap), KAKU di `balut`.

## Yang masih lemah di gambar (urut dari yang paling perlu)
1. `menara` (21,2): api kurang mengisi ruang tengah, dan tiang gantungan bola menutup muka Smith di 16,4–18,6. Geser kamera sedikit ke depan (+z) atau besarkan api di z −0,3..0,6.
2. `meletus`: letupannya kurang meledak di potret 31,2 dan 33,2; perbesar kilat dan garis peluru.
3. `pemadam`: semprotan masih abu-abu, harusnya putih; tangan kanan menempel di dagu waktu menyemprot.
4. `balut`: gulungan perban ketutup tangan; muka yang luka sudah masuk bingkai.
5. `lompat`: parasut ketiga menutupi yang pertama di 4,6.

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
