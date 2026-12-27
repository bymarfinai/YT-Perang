# Pesan pembuka sesi episode motion (056 ke atas)

Sesi yang membuat satu episode motion membaca berkas ini **utuh** sebelum mulai. Ini pesan yang dulu ditulis sesi induk untuk 054, ditambah koreksi user, supaya sesi baru tidak perlu sesi pengawas.
Diperiksa `motion/tools/cek-resep.py`: mulai.sh, juri.py --rencana, dan gerbang.sh berhenti kalau berkas ini belum dibaca utuh.
Cara user memakainya: buka sesi baru, tulis "kerjakan 0NN, ikuti motion/PESAN-SESI.md".
Kalau ada pelajaran baru, tambahkan di bagian terakhir, jangan di chat.

## Tugas

Buat satu episode motion seri Opa Jenderal (`<NNN>-<kunci>`) **sekali jadi**. Jawab user dalam bahasa Indonesia santai.

1. Baca `AGENTS.md`, lalu kerjakan persis menurut `motion/PRODUKSI-CEPAT.md`, jangan disingkat:
   - §1 siapkan container, termasuk mengambil skill motion-format dari titipan privat user;
   - §2 bacaan;
   - §3 urutan kerja 1–11.
2. **Panggil skill motion-format lewat alat Skill**, lalu baca `references/gaya/sejarah-3d.md` di folder skill itu **utuh** dengan alat Read. Keduanya sebelum menulis rencana. Isi skill jangan dikutip ke repo.
3. **Langkah persetujuan di alur skill dilewati.** Gaya, gambar uji, naskah, dan suara sudah diputuskan di repo, jadi jangan berhenti menunggu user di tengah jalan. Satu-satunya yang ditunjukkan ke user adalah pratinjau akhir.
4. **Pakai yang sudah ada dulu, wajib.** Yang benar-benar tidak ada baru dibuat. **Mulai dari katalog pusat**: `node katalog/katalog.cjs cari <kata>` (Indonesia atau Inggris, mis. `cari kapal selam`, `cari --jenis kamera kokpit`, `cari --jenis suasana malam`) sebelum membuat sudut kamera, suasana, gerak, atau benda. Pencarian tercatat di `dist/katalog/cari.log` dan diperiksa `cek-resep.py` (057 ke atas). Daftar yang dicek ada di `PRODUKSI-CEPAT.md` §4:
   - **Sudut kamera:** `motion/kit/resep-kamera.js` (21 resep dari 039–053, `RK.<nama>({a, b, …})`, nilainya di katalog). Satu resep paling banyak 3 adegan per episode.
   - **Suasana:** `motion/kit/resep-suasana.js` (25 resep: cahaya, cuaca, warna, kabut, `bunyi` untuk `suasana.py`). Efek layar tidak diubah.
   - **Benda:** `qa/eps<NNN>/ASET-<NNN>.md` dan `lembar.jpg` (disetujui user, jangan diubah) → `stok-cerita.mjs`, `stok-alutsista.mjs`, `stok-perang.mjs` → `ls assets/forma`. Aset baru mengikuti `tools/forma/PANDUAN-ASET.md`.
   - **Dunia:** kit `laut`, `langit`, `alam`, `medan`, `vegetasi`, `lingkungan`, `efek`, `genang`, `bawahlaut` (air dalam 046), `salju` (ladang salju 044).
   - **Orang:** tentara stok, `orang-tripo` (20), `orang-tambahan` (62), `barang-tangan`.
   - **Gerak:** `motion/PUSTAKA-GERAK.md` (145 gerak) → `motion/kit/raih.js` → memutar tulang sendiri hanya kalau tidak ada.
5. **Bahan yang sudah jadi, jangan diubah tanpa izin user:**
   - suara narator dan waktu per kata di `episodes/<NNN>-<kunci>/`;
   - naskah dan fakta di `docs/NASKAH-053-059.md`;
   - catatan khusus di `motion/TUGAS-047-059.md`.
   Kalimat naskah jangan dipotong atau ditulis ulang.
6. **Mutu:**
   - kartu skor `motion/KARTU-SKOR.md` minimal 9, rencana dinilai sebelum dibangun, **paling banyak dua putaran juri**;
   - tangan menggenggam lewat `pegang()`, `cek-tembus.cjs <EP> --tangan 48` tanpa NEMBUS;
   - setengah adegan bersudut berani (`motion/SUDUT.md`);
   - SFX setara 041 dan 042;
   - aturan tetap `AGENTS.md` §10.
7. **Hemat token:**
   - cek **per adegan** waktu adegan itu jadi atau diubah, beri ✓ di `rencana.md`, dan jangan potret ulang adegan yang sudah ✓ (`PRODUKSI-CEPAT.md` §3, aturan pengecekan no. 3–4); gerbang akhir cukup dibaca teksnya;
   - jangan membaca dokumen utuh kalau cukup sebagiannya (kecuali resep di no. 2 dan berkas ini);
   - potret pakai `intip.sh` banyak detik sekaligus;
   - jangan cetak berkas data atau `index.html` ke chat.
8. **Selesai:**
   - pratinjau artefak privat sampai ke user dan `motion/tools/simpan.sh <EP>`;
   - `AGENTS.md` §6 diperbarui: lama sesi berjalan, model yang dipakai, nilai juri;
   - commit dan push di branch sesi ini, tanpa merge ke `main` dan tanpa PR;
   - **panen (wajib)**: jalankan `python3 motion/tools/cek-panen.py <EP>` (juga ikut di `gerbang.sh`). Kode yang bisa dipakai ulang (benda dibangun di kode, shader, bunyi di `sfx.py`, gerak racikan, sudut atau suasana baru) **disalin** ke `motion/kit/` (catat asalnya di kepala berkas), resep baru ditambah di `resep-kamera.js` / `resep-suasana.js` dan dicatat di `motion/resep/asal.json`, lalu `node katalog/katalog.cjs` dijalankan. Kolom 'Resep kamera' dan 'Resep suasana' di `rencana.md` terisi (nama resep atau '-');
   - lapor ke user: link pratinjau, durasi video, nilai juri, jumlah gerak pustaka dan resep yang dipakai, apa yang dipanen.

## Pelajaran terbaru (tambah di sini)

- 27 Des, 055: skill dan resep saja, tanpa kartu skor dan juri, dinilai user 4 (Opus 5.5, ±40 menit, 19 temuan tembus dibiarkan). Kartu skor dan juri jangan dilewati.
- 27 Des, 054: sesi memotong naskah sendiri dan membuat ulang narator (70 → 58,7 dtk). User membiarkannya untuk 054, tapi episode berikutnya jangan begitu (lihat no. 5).
