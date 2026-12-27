> **ARSIP (27 Des 2026), aturannya tidak berlaku lagi.** Yang berlaku: `motion/PANDUAN.md`. Disimpan sebagai jejak dan rujukan catatan episode lama.

# Pesan pembuka sesi episode motion (055 ke atas)

Sesi yang membuat satu episode motion membaca berkas ini **utuh** sebelum mulai. Ini pesan yang dulu ditulis sesi induk untuk 054, ditambah koreksi user, supaya sesi baru tidak perlu sesi pengawas.
Diperiksa `motion/tools/cek-resep.py`: mulai.sh, juri.py siap, dan gerbang.sh berhenti kalau berkas ini belum dibaca utuh.
Cara user memakainya: buka sesi baru, tulis "kerjakan 0NN, ikuti motion/PESAN-SESI.md".
Kalau ada pelajaran baru, tambahkan di bagian terakhir, jangan di chat.

## Tugas

Buat satu episode motion seri Opa Jenderal (`<NNN>-<kunci>`) **sekali jadi**. Jawab user dalam bahasa Indonesia santai.

1. Baca `AGENTS.md`, lalu kerjakan persis menurut `motion/PRODUKSI-CEPAT.md`, jangan disingkat:
   - §1 siapkan container, termasuk mengambil skill motion-format dari titipan privat user;
   - §2 bacaan;
   - §3 urutan kerja 1–11.
2. **Panggil skill motion-format lewat alat Skill**, lalu baca `references/gaya/sejarah-3d.md` di folder skill itu **utuh** dengan alat Read. Keduanya sebelum menulis rencana. Isi skill jangan dikutip ke repo.
   **Baca `motion/POLA-9.md` utuh** (alat Read), juga sebelum menulis rencana: kesalahan yang berulang di episode lama, perbaikan yang terbukti, dan contoh adegan bernilai 2. Lalu isi dua kolom periksa diri di `rencana.md` (bagian 5 berkas itu; wajib 056 ke atas). Jangan berikan berkas ini ke juri. Folder `motion/episodes/<EP>/juri/` ikut di-commit.
3. **Langkah persetujuan di alur skill dilewati.** Gaya, gambar uji, naskah, dan suara sudah diputuskan di repo, jadi jangan berhenti menunggu user di tengah jalan. Yang ditunjukkan ke user: lembar kasar (dikirim, lanjut tanpa menunggu) dan pratinjau akhir. Berhenti di tengah hanya kalau lembar kasar masih di bawah 9 sesudah 2 revisi.
4. **Pakai yang sudah ada dulu, wajib.** Yang benar-benar tidak ada baru dibuat. **Mulai dari katalog pusat**: `node katalog/katalog.cjs cari <kata>` (Indonesia atau Inggris, mis. `cari kapal selam`, `cari --jenis kamera kokpit`, `cari --jenis suasana malam`) sebelum membuat sudut kamera, suasana, gerak, atau benda. Pencarian tercatat di `dist/katalog/cari.log` dan diperiksa `cek-resep.py` (055 ke atas). Daftar yang dicek ada di `PRODUKSI-CEPAT.md` §4:
   - **Sudut kamera:** `motion/kit/resep-kamera.js` (21 resep dari 039–053, `RK.<nama>({a, b, …})`, nilainya di katalog). Satu resep paling banyak 3 adegan per episode.
   - **Suasana:** `motion/kit/resep-suasana.js` (25 resep: cahaya, cuaca, warna, kabut, `bunyi` untuk `suasana.py`). Efek layar tidak diubah.
   - **Bunyi:** `node katalog/katalog.cjs cari --jenis suara <kata>` → `motion/kit/racikan.py` (89 kejadian berlapis: `tembok_runtuh(C, t)`, `pintu_jebol(C, t)`, `detak(C, a, z)`, …), `suasana.py` (latar), `suara.py` (bunyi tunggal), `bahan.py` (derit, gesekan, peluru kena pelat, suara orang; pengganti `erang`, `kena`, `sorak`, `corong` yang dinilai user kurang). Racikan baru yang bisa dipakai lagi ditulis sebagai fungsi di `racikan.py`, bukan langsung di `sfx.py`.
   - **Benda:** `qa/eps<NNN>/ASET-<NNN>.md` dan `lembar.jpg` (disetujui user, jangan diubah) → `stok-cerita.mjs`, `stok-alutsista.mjs`, `stok-perang.mjs` → `ls assets/forma`. Aset baru mengikuti `tools/forma/PANDUAN-ASET.md`.
   - **Dunia:** kit `laut`, `langit`, `alam`, `medan`, `vegetasi`, `lingkungan`, `efek`, `genang`, `bawahlaut` (air dalam 046), `salju` (ladang salju 044).
   - **Orang:** tentara stok, `orang-tripo` (20), `orang-tambahan` (62), `barang-tangan`.
   - **Gerak:** kembangkan dari yang sudah ada, urut seperti ini (user, 27 Des; 039–053 rata-rata memutar tulang sendiri ±20 kali per episode, hasilnya kaku dan mirip):
     1. cari di katalog (`cari --jenis gerak <kata>`) dan `motion/PUSTAKA-GERAK.md` (145 gerak);
     2. hampir cocok → racik di `tentara.json`: potong `dari`/`sampai`, ubah kecepatan (`fps`), opsi `{duduk}` / `{pegang}`;
     3. menyentuh benda → `motion/kit/raih.js` (`pegang()`, `tekuk()`, `nunduk()`, `pijak()`, `rangkak()`) di atas gerak pustaka;
     4. masih kurang → putar tulang **di atas gerak pustaka**, jangan dari pose diam;
     5. benar-benar tidak ada → gerak baru dari teks di Tripo: **makan kredit, tanya user dulu**;
     6. hasil langkah 2–5 **wajib dipanen**: klip racikan diberi nama yang jelas di `tentara.json` (katalog mencatatnya); putaran tulang yang bisa dipakai lagi disalin jadi fungsi bernama di `motion/kit/` (kalimat pertama komentar = keterangannya, supaya masuk katalog), asalnya dicatat di kepala berkas.
5. **Bahan yang sudah jadi, jangan diubah tanpa izin user:**
   - suara narator dan waktu per kata di `episodes/<NNN>-<kunci>/`;
   - naskah dan fakta di `docs/NASKAH-053-059.md`;
   - catatan khusus di `motion/TUGAS-047-059.md`.
   Kalimat naskah jangan dipotong atau ditulis ulang.
6. **Mutu:**
   - kartu skor `motion/KARTU-SKOR.md` minimal 9. **Alur juri baru (user, 27 Des):** rencana tulisan tidak dinilai; lembar kasar dinilai juri dengan paling banyak 2 revisi; versi jadi dinilai penuh satu kali dengan 1 revisi (hanya adegan yang diubah). Masih di bawah 9 = tutup, lapor ke user adegan mana dan kurang berapa;
   - **kejadian kunci wajib sudah terlihat di lembar kasar**, walau bentuknya kasar: api mengecil sampai padam, perban terpasang, benda patah dua, orang roboh. Yang boleh menyusul hanya efek halus. Sebelum memanggil juri, sebutkan sendiri apa yang berubah dari gambar awal ke akhir tiap adegan; tidak bisa disebut = belum siap;
   - tiap revisi didahului `juri.py jalan <EP> --pilih …` dengan perkiraan **≥ 9,3** dan **paling banyak 8 adegan**; perkiraannya memakai nilai yang dijanjikan juri di usulnya, jadi kerjakan persis yang diusulkan; yang besar dulu (adegan bernilai 0, sudut berani 50%, kejadian lemah, adegan mirip), bukan yang murah;
   - **yang sudah bagus dikunci** (user, 27 Des): adegan ≥ 9 tidak disentuh, dan di adegan yang direvisi butir di daftar JAGA (sudah 2 dari kedua juri) tidak ikut berubah, terutama sudut kamera. Simpan dan commit sebelum merevisi. Yang mundur dikembalikan (`KARTU-SKOR.md`, "Yang sudah bagus dikunci");
   - **muka tokoh bernama boleh tampil** di jalur B, juga dari depan, seperti Audie Murphy di 044 (disetujui user). Jangan disembunyikan: di 054 muka Lightoller disembunyikan dan kedua juri menurunkan nilainya. Catatan lama yang melarangnya sudah tidak berlaku;
   - tangan menggenggam lewat `pegang()`, `cek-tembus.cjs <EP> --tangan 48` tanpa NEMBUS;
   - **cegah tembus sejak rencana (user, 27 Des 2026):** isi tabel "Orang dan jarak" di `rencana.md` (`PRODUKSI-CEPAT.md` §3b; wajib 056 ke atas): gerak, tempat, benda terdekat, jaraknya. Di ruang sempit pakai titik stok (`node motion/tools/titik.mjs <kunci>`) dengan gerak duduk atau pegang. Sebelum juri lembar kasar, `cek-tembus.cjs <EP> --potret 16` harus **NEMBUS 0** (055 ke atas; `juri.py siap` menolak kalau belum). Perban dan benda empuk ditandai `userData.empuk = true`, permukaan air dinamai `air…`; jangan menandai benda keras supaya lolos. `tembus.json` di folder episode ikut di-commit;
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
   - **beri nama (wajib)**: gerak racikan baru di `tentara.json` ditulis nama Indonesianya di `katalog/nama.json` bagian `racikan` (`"056:klip": ["Duduk memutar katup", "kata cari lain"]`); benda baru cukup punya `nama`, `acuan`, dan `tahun` di `DATA` kit-nya. Yang terlewat ditunjukkan `node katalog/katalog.cjs cek`
   - **panen (wajib)**: jalankan `python3 motion/tools/cek-panen.py <EP>` (juga ikut di `gerbang.sh`). Kode yang bisa dipakai ulang (benda dibangun di kode, shader, bunyi di `sfx.py`, gerak racikan, sudut atau suasana baru) **disalin** ke `motion/kit/` (catat asalnya di kepala berkas), resep baru ditambah di `resep-kamera.js` / `resep-suasana.js` dan dicatat di `motion/resep/asal.json`, lalu `node katalog/katalog.cjs` dijalankan. Kolom 'Resep kamera' dan 'Resep suasana' di `rencana.md` terisi (nama resep atau '-');
   - lapor ke user: link pratinjau, durasi video, nilai juri, jumlah gerak pustaka dan resep yang dipakai, apa yang dipanen.

## Pelajaran terbaru (tambah di sini)

- 27 Des, 055: skill dan resep saja, tanpa kartu skor dan juri, dinilai user 4 (Opus 5.5, ±40 menit, 19 temuan tembus dibiarkan). Kartu skor dan juri jangan dilewati.
- 27 Des, 054: rencana tulisan lulus 9,3, videonya 8,0 lalu 8,2. Revisinya cuma membetulkan tangan di adegan 2 dan 10, sedangkan kejadian adegan 16, kemiripan adegan 18 dengan 7, dan sudut berani 42% dibiarkan. Karena itu ada juri lembar kasar dan "jalan ke 9".
- 27 Des, 055 alur baru: lembar kasar 6,8, lalu 8,1, lalu 8,1. Perkiraan `jalan` 9,53 dan 10,67 meleset karena menganggap semua pilihan jadi 2, dan putaran terakhir memilih hampir semua adegan. Juri tetap mencatat luka, api padam, dan patah dua tidak terlihat. Karena itu perkiraan sekarang dari usul juri, batasnya 8 adegan, dan kejadian kunci wajib ada di lembar kasar.
- **055 (dibuat ulang) adalah uji ukur alur juri baru.** Catat `/token` di awal dan akhir tiap tahap (juri lembar kasar, juri penuh, revisi), jalankan `juri.py banding <EP>` sesudah juri penuh, lalu isi tabelnya di `motion/STATUS-NILAI.md`. Juri penuh jangan dikurangi sebelum ada buktinya.
- 27 Des, 054: sesi memotong naskah sendiri dan membuat ulang narator (70 → 58,7 dtk). User membiarkannya untuk 054, tapi episode berikutnya jangan begitu (lihat no. 5).
