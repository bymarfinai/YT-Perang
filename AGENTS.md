# Peta repo YT-Perang (seri *Opa Jenderal*): baca ini dulu

Berlaku untuk semua asisten (Claude, ChatGPT/Codex, dan lainnya) dan manusia. Disusun 22 Des 2026 saat semua jalur kerja digabung ke `main`.
Kalau isi dokumen lain bertentangan dengan file ini, ikuti file ini. Kalau keadaan repo berubah, perbarui file ini di commit yang sama.

## 1. Mulai dari mana

- **`main` adalah sumber utama.** Setiap pekerjaan baru dimulai dari `main` terbaru, di branch baru (satu topik/episode per branch).
- Jangan memulai dari branch lama. Branch selain `main` adalah jejak kerja: isinya sudah digabung, atau diarsipkan (lihat §9).
- Selesai bekerja: commit, push ke branch sendiri, lalu laporkan ke user. Penggabungan ke `main` hanya atas permintaan user.
- Setelah sesuatu diperbaiki, catat di file ini (§6 status, §3–§5 yang dipakai), supaya chat berikutnya tahu.

## 2. Dua jalur produksi video

| Jalur | Folder | Alat | Keadaan |
|---|---|---|---|
| **A. Engine lama ("STANDAR 819")** | `episodes/NNN-*/story.js`, `engine/`, `tools/*.mjs` | `npm run build NNN`, `npm run gate`, `npm run render` | 001–038 sudah ada. Acuan mutu: `docs/STYLE-GUIDE.md` |
| **B. Sejarah 3D Sinematik (motion)** | `motion/` | skill **motion-format** (lihat §4) + kit kita `motion/kit/` | **Jalur yang sedang dikembangkan.** **Membuat episode: mulai dari `motion/PRODUKSI-CEPAT.md`** (satu halaman; satu episode = satu sesi baru) |

Kedua jalur memakai sumber yang sama:
- VO: `episodes/NNN/voice.mp3` + `words.json`. Untuk 024–038 masih VO perkiraan (bisu), VO asli menyusul.
- Karakter: `engine/chars*.js`.
- Aset: `assets/`.

## 3. Aset 3D

- **Daftar pusat semua bahan (27 Des 2026): `node katalog/katalog.cjs cari <kata>`.** Isinya benda (`assets/forma`, stok-cerita/alutsista/perang, `motion/pustaka`), tokoh dan barang, gerak, kit, suara, tekstur, serta resep kamera dan suasana, dari semua branch (yang belum di `main` ditandai). Cari di sini dulu sebelum membuat apa pun. `node katalog/katalog.cjs` membuat `katalog/KATALOG.md` + `katalog.json`; `cek` mencari yang tanpa nama, kembar, atau tanpa nilai. Boleh mencari dengan kalimat biasa ("tentara lari", "kapal selam jerman", "Su-35"); kalau tidak ada yang cocok semua katanya, yang terdekat ditampilkan. Nama benda diambil sendiri dari `DATA.nama` di generatornya (`katalog/nama-benda.json`, jangan diedit); nama gerak racikan episode dan benda lama ditulis di `katalog/nama.json`, kata padanan di `katalog/kata.json`. Negara dari tipe acuan hanya tebakan untuk pencarian, bukan fakta. Hook awal sesi menjalankan `mulai` (sekitar 3 detik, hanya membaca berkas yang berubah).
- **Membuat atau merevisi aset: ikuti `tools/forma/PANDUAN-ASET.md` persis.** Berlaku untuk semua episode.
  - Generator: `tools/forma/kit-*.mjs`, satu fungsi per aset.
  - Hasil generator: `assets/forma/src/<kunci>.forma` (jangan diedit langsung).
  - Hasil kompilasi: `assets/forma/<kunci>.glb`, lewat `node tools/forma-build.mjs <kunci>`.
- Program **Sculta** (npm `sculta-3d`, dulu Forma) dipakai untuk kompilasi tapi **tidak di-commit**.
- **Langkah tekstur (baru, 24 Des 2026):** `tools/forma/tanam-tekstur.py <kunci>` menanam tekstur ke dalam `.glb` sesudah kompilasi. Berlaku untuk aset **kelas A** (dilihat dari dekat atau mau dijual), patokannya `assets/tokoh/senapan-tripo.glb`; aturannya di PANDUAN-ASET §3b.
  - Sudah kelas A: 45 `genggam-*`, `senapan-bolt`, `pesawat-pengebom-40an`, dan seluruh stok aset perang (107 berkas, selesai 24 Des 2026). Cek cepat: GLB tanpa gambar di dalamnya = belum bertekstur. Aset lain masih warna polos + tekstur bersama dari engine.
  - **Kompilasi ulang menghapus teksturnya**, jadi sesudah `forma-build` wajib jalankan `tanam-tekstur` lagi untuk aset itu.
- **Cek berkedip** (dua warna menempel di bidang yang sama): `node tools/forma/cek-kedip.mjs <kunci…>`, dijalankan sesudah kompilasi dan **sebelum** tanam tekstur. Di atas 0,5% wajib dibetulkan di generatornya.
- **Stok alutsista**: 2.156 berkas (kendaraan, pesawat, kapal, drone, senjata, amunisi, dan interior), **semua bertekstur kelas A (25 Des 2026)**, ada di `main` (`.glb` + `.forma`, atas izin user walau repo publik). Hasil cek dan daftar kelompok: `qa/alutsista/CEK-24DES.md`. Bentuknya sudah disetujui user. Versi bertekstur masuk `main` 25 Des 2026 atas permintaan user, tapi tampilan bertekstur ini belum disetujui user.
  - **Gelombang 2 juga sudah bertekstur (25 Des 2026)**: 1.589 berkas (1.483 alutsista dan 106 komponen `isi-*`), sudah di `main` (digabung 26 Des 2026 atas permintaan user). Hasil cek, catatan, dan temuan terbuka: `qa/alutsista/TEKSTUR-GELOMBANG-2.md`; alat massal dan jebakannya: `tools/forma/massal/README.md`.
  - **Empat temuan dibetulkan (26 Des 2026, atas permintaan user)**: rantai menembus spatbor (231 kendaraan), urutan bagian adegan bongkar gelombang 1 (1.493 aset), kedip gelombang 1 (35 aset), kaca depan 65 truk dan pikap. Semuanya sudah di `main`. Kendaraan baru berkaca depan miring: pakai `mukaBebas: true` atau `buang: mukaMiring(...)` supaya daun pintu tidak menutup kaca.
  - **Kaca bening dan kabin berisi (26 Des 2026, atas permintaan user)**: 61 mobil lapis baja, jip, pikap, dan truk; interiornya kelihatan dari luar. Kendaraan baru lewat `laps()` dengan `kacaDepan` otomatis begitu. Sesudahnya cek `cek-awak.mjs` dan `cek-isi.mjs`. Rincian: `qa/alutsista/TEKSTUR-GELOMBANG-2.md`. Sudah di `main` atas permintaan user.
  - **31 kendaraan rudal, radar, dan meriam gerak juga berkaca bening dan berisi (26 Des 2026, atas permintaan user)**: lewat `tools/forma/kaca-ruang.mjs`, dipanggil di akhir resep aset. Sudah di `main` atas permintaan user. Lensa, layar, dan periskop sengaja tetap gelap.
  - Sesudah tanam tekstur wajib jalankan `tools/forma/massal/urut.py`: tanpa itu urutan simpul teracak dan adegan bongkar salah kelompok.
  - **Cacat bentuk senjata dan aset berkedip sudah dibetulkan (25 Des 2026)**: 9 senjata/amunisi, dan 88 aset yang wajib (sekarang 0).
  - Perubahan generatornya (`tools/forma/perbaikan-alutsista-25des.patch`) **sudah dipasang** (ada di `main`); jangan dipasang lagi.
- **Aset khusus cerita 042–048** (bukan stok alutsista; **disetujui user 26 Des 2026**, jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu): satu kit per episode, `kit-old666`, `kit-johnston`, `kit-holtzwihr`, `kit-stnazaire`, `kit-venturer`, `kit-raseiniai`, `kit-wake`, plus peta kertas `kit-peta-cerita`. Data poros, gerak, dan titiknya digabung di `tools/forma/stok-cerita.mjs`; alat bersamanya `tools/forma/alat-cerita.mjs` (pohon, lubang peluru, `hancur()` untuk versi rusak).
  - Disesuaikan dengan naskah versi urgensi (26 Des 2026): 10 benda baru (pita foto, rakit penolong, alat set film, pita peluru, lampu isyarat, tangga, jam dinding, truk terbakar), ledakan Kisaragi pindah ke buritan. Total 89 aset baru, semua bertekstur. Titik ujung laras, jarak roda, dan tempat awak ada di `qa/eps0NN/ASET-0NN.md` bagian "Titik untuk adegan".
  - **Kit 039 (`kit-argonne`) dan 041 (`kit-malta`) ikut terdaftar di `stok-cerita.mjs` (27 Des 2026)**, supaya kelihatan sebagai aset bersama; statusnya tetap belum disetujui sebagai stok. Sisanya yang dipakai 039–053 sudah ada di pustaka lain: barang genggam (`engine/barang-tangan.js`), senapan dan tangan pahatan (`assets/tokoh/`, `pahat-tangan.py`), pohon papan (`papan-pohon.mjs`), dan pustaka benda lama (`motion/pustaka/glb-*.txt`). Yang belum jadi aset bersama: benda yang dibangun langsung di kode adegan (`scene.ed`), mis. sistem bawah laut 046.
  - Bagian bergerak di atas permukaan: pakai opsi `lepas` (PANDUAN-ASET §3b) supaya tidak meninggalkan bayangan di tekstur.
  - Potret: `potret.mjs` punya `--timpa <folder>` (pakai `.glb` lain tanpa menyalin ke `assets/`), `--susun` (benda pasangan), `--tanah 0`, `--laut <y>`, `--langit`. Lembar per episode: `tools/forma/lembar-episode.py`.
- **Aset khusus cerita 049–059** (52 aset baru, 26 Des 2026, sudah di `main`; **disetujui user 26 Des 2026**, jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu): satu kit per episode, `kit-u559`, `kit-tang`, `kit-amiens`, `kit-thunderbolt`, `kit-midway`, `kit-sundowner`, `kit-benteng`, `kit-crijnssen`, `kit-peenemunde`, `kit-aru`, `kit-cabanatuan`, plus dua peta di `kit-peta-cerita`. Semua bertekstur; datanya ikut di `stok-cerita.mjs`; catatan, titik awak dan kamera, serta hal yang belum pasti di `qa/eps0NN/`.
  - Kokpit dari dekat: alat bersama `tools/forma/alat-kokpit.mjs` (rangka kaca, panel jam, kursi, tuas, pedal). Kulit luarnya bagian terpisah `r_luar`, disembunyikan kalau kamera di dalam.
  - Versi rusak atau berubah dari pesawat dan kapal stok: `dariStok()` di `alat-cerita.mjs`, dengan kunci baru; stoknya sendiri tidak diubah.
  - Benda berukuran sekitar 3 cm (jam tangan) dibangun 10 kali lebih besar lalu diperkecil di akhir; kalau tidak, bentuknya jadi bersudut.
- Khusus satu episode motion, tekstur aset bisa dikecilkan tanpa mengubah aslinya: tulis `kunci @1024` di `glb.txt`.
- **Pohon papan untuk adegan motion** (26 Des 2026): `node tools/forma/papan-pohon.mjs <kunci…>` membuat `<kunci>-papan.glb`, versi ringan dari pohon yang ada (dua papan bersilang) untuk hutan jauh; pohon di dekat kamera tetap pakai aslinya.
- **Cek tekstur melar**: `python tools/forma/cek-melar.py <kunci…>` sesudah tanam tekstur, wajib di bawah 1%.
- **Gerbang 1 (lembar aset):** setiap aset baru atau revisi wajib dipotret dulu sebelum dipakai di adegan.
  - Alat: `motion/tools/uji-aset.sh`.
  - Hasil render preview per aset: `qa/forma/`.
- Daftar aset per pustaka/episode: `motion/pustaka/glb-*.txt`.
- **Stok aset perang** (74 benda, bukan milik satu episode; 33 di antaranya punya berkas interior sendiri): daftar, poros, batas gerak, interior, dan titik duduk/berdiri/kamera di `tools/forma/stok-perang.mjs`; halaman lihat-lihat dibuat `tools/forma/gudang-aset.mjs`; catatan `qa/perang/ASET-PERANG.md`. Tanah berlubang, suspensi, rantai berjalan, dan jejak roda: `motion/kit/medan.js`, uji `motion/tools/uji-medan.cjs`, contoh `tools/forma/medan-tempur.mjs`. Cek daftar ini dulu sebelum membuat benda perang baru. Semua 107 berkas bertekstur kelas A (24 Des 2026). **Belum disetujui user.**
- **Stok alutsista** (3.606 aset, termasuk 1.483 gelombang 2; daftar per gelombang di `ALUTSISTA.md` §6: pesawat, heli, drone, tank, panser, truk, artileri, rudal, kapal, senjata, amunisi; generasi pertama sampai terbaru, termasuk milik Indonesia): daftar di `tools/forma/stok-alutsista.mjs`, generator `tools/forma/kit-alut-*.mjs`, aturan dan hasil `tools/forma/ALUTSISTA.md`, catatan per kit `qa/alutsista/`. Cek kepala awak: `tools/forma/cek-awak.mjs`. **Seluruhnya disetujui user sebagai stok (25 Des 2026)**: cek stok ini dulu sebelum membuat benda baru, jangan ubah tampilannya tanpa izin user, dan jangan dipasang ke episode sebelum user menyetujui pratinjau adegannya. Sebagian besar ukuran dari ingatan: cocokkan dulu ke foto/sumber kalau benda itu jadi fokus cerita. Jangan mengimpor semua `kit-*.mjs` sekaligus: beberapa kit lama menulis ke `episodes/` saat diimpor.
- **Interior dan adegan bongkar** (terurai, dibelah samping, dipasang lagi): mesin `motion/kit/bongkar.js`, pustaka komponen `assets/forma/isi-*.glb`, resep ringan per aset `tools/forma/isi/`, cek `tools/forma/cek-isi.mjs`, catatan `qa/alutsista/BONGKAR.md`. Aset aslinya tidak diubah. **Interior 2.370 alutsista disetujui user sebagai stok (25 Des 2026)**: tank 346, kendaraan beroda dan artileri gerak 337, rudal/radar/antiudara 306, heli 122, kapal dan kapal selam 606, pesawat dan drone 655 (2 truk peluncur drone terhitung juga di rudal). Yang dilewati tidak punya ruang atau sudah punya berkas `-dalam`; senjata genggam, amunisi, dan rudal lepas memang tanpa interior. Jangan ubah tampilannya tanpa izin user, pakai resep yang ada sebelum membuat interior baru. Jenis mesin dan letak isi kebanyakan dari ingatan: cocokkan ke sumber kalau benda itu jadi fokus cerita. Pratinjau adegannya tetap harus disetujui user dulu. Belum dipasang ke episode.
- **Semua catatan aset satu episode ada di satu folder `qa/eps<NNN>/`**: `ASET-<NNN>.md`, `QA-TEKNIS.md`, `PREVIEW.md`, `REVISI.md`. Lihat `qa/README.md`.
- Isi folder aset lain:
  - `assets/polyfork/`: aset pihak ketiga; lihat `CREDITS.md`.
  - `assets/langit/`: awan, ombak, dan buih hasil hitungan sendiri (`motion/tools/panggang-langit.py`), dipakai `motion/kit/langit.js` dan `laut.js`.
  - `assets/alam/`: tanah, serasah, kerikil, kulit kayu, dan daun hasil hitungan sendiri (`motion/tools/panggang-alam.py`), dipakai `motion/kit/alam.js`.
  - `assets/gerak/`: data gerak, yaitu:
    - `*.json`: hasil panggang CozyClay, dipakai kedua jalur.
    - `tripo/`: 101 gerak Tripo, dasar gerak untuk karakter ber-rig.
    - `v3/`: 17 klip dasar gerak bersenjata.
    - `arsip/mocap/`: 95 klip mocap CMU, diarsipkan atas permintaan user; tidak dibaca build.
  - `assets/kaki/`, `assets/tokoh/`: badan Blender untuk TOKOH_V3 (eksperimen), serta infantri dan senapan Tripo.
- Aturan isi aset:
  - Tanpa logo, simbol, lambang negara, atau merek asli.
  - Tulisan pada benda memakai bahasa adegan (mis. bahasa Indonesia untuk 026).

## 4. Alat dan skill: mana yang dipakai

**Peta skill Claude** (pilih dari pekerjaannya, bukan dari nama skill yang mirip):

| Pekerjaan | Skill | Catatan |
|---|---|---|
| Merakit atau merevisi video jalur B (`motion/`) | **motion-format** | Skill utama. Zip milik user, dipasang ulang di tiap container; kalau tidak ada, minta user mengunggah zip-nya |
| Membuat atau mengganti karakter 3D ber-rig, memilih gerak, memasang senapan ke tangan | **opa-gerak-3d** | Hanya karakter dan gerak. Rujukan: `docs/GERAK-3D.md` |
| Adegan yang menjelaskan angka, ukuran, cara kerja, atau strategi | **opa-explainer** | Contoh kodenya untuk engine A; di jalur B ambil tekniknya saja |
| Merevisi episode engine A (`episodes/`) | **motion-shorts-3d** | Hanya jalur A. Jangan dipakai untuk jalur B: patokannya STANDAR 819, bukan motion |
| Membuat atau merevisi aset | tidak ada skill | Ikuti `tools/forma/PANDUAN-ASET.md` |

Kalau isi skill bertentangan dengan file ini, ikuti file ini.
Sesi episode motion wajib **memanggil** skill motion-format dan membaca resep `sejarah-3d`-nya sebelum menulis rencana, bukan hanya memasangnya (ketemu 26 Des: panduan lama tidak menyuruhnya). Diperiksa otomatis oleh `motion/tools/cek-resep.py` untuk episode 054 ke atas.

Supaya semua sesi Claude memakai skill yang sama:
- Skill dipasang di **akun Claude user** (unggahan pribadi, bukan di repo), jadi ikut ke setiap sesi baru di akun itu. Empat skill di atas sudah begitu; **motion-format** juga harus diunggah user ke akunnya sendiri (pribadi, tidak dibagikan ke orang lain atau organisasi, sesuai lisensinya).
- Hook `.claude/hooks/session-start.sh` jalan setiap sesi mulai: mencetak skill mana yang ada atau hilang, dan mengingatkan peta ini. Kalau ada yang hilang, sesi wajib memberi tahu user, bukan menebak isi skill.
- ChatGPT dan asisten lain tidak bisa memakai skill Claude; mereka cukup membaca file ini dan `motion/PANDUAN-PAPAN-CERITA.md`.

**Alat:**

| Alat | Di mana | Boleh di repo? |
|---|---|---|
| Skill **motion-format** (berlisensi, milik user) | zip milik user → `~/.claude/skills/motion-format` | **Tidak.** Lisensinya melarang membagikan skill, sebagian atau seluruhnya. Adegan disimpan sebagai diff `scene.ed` lewat `motion/tools/simpan.sh` |
| Waktu per kata untuk VO Inggris | `motion/tools/sejajar-vo.py` (pocketsphinx di venv di luar repo, tanpa kredit) | Ya |
| SFX lebih heboh tanpa menutupi narator | `motion/tools/sfx-heboh.sh`, dijalankan sesudah `sfx.mjs`; di adegan pasang `vol: 1` | Ya |
| SFX dinaikkan lagi tanpa menutupi narator dan tanpa pecah (dipakai 042 atas permintaan user): keluarkan `sfx-heboh.sh` ke `.wav` dengan batas 0.80, lalu alat ini | `motion/tools/sfx-naik.py <EP> <heboh.wav> <keluar.mp3> 3 5`; narator jangan mentok di 0 dB (042: puncak −1,9 dB) | Ya |
| **Gerbang sebelum pratinjau motion (wajib):** titik rusak + gerak + halaman pratinjau dalam satu perintah; **cukup dibaca teksnya** (27 Des, user): gambar dilihat per adegan waktu adegan itu jadi, lalu dicentang dan tidak diulang (`PRODUKSI-CEPAT.md` §3, aturan pengecekan no. 3–4) | `motion/tools/gerbang.sh <EP> <folder pub>`; daftar lengkap `motion/SERAH-TERIMA.md` §4d | Ya |
| **Mulai episode baru:** pasang alat, buat kerangka yang langsung jalan, potret banyak detik jadi satu lembar, seluruh rantai suara, kembalikan `ep.src` | `motion/tools/siap-alat.sh`, `mulai.sh`, `intip.sh`, `suara.sh`, `ep-urai.py`; urutan di `motion/PRODUKSI-CEPAT.md` | Ya |
| Narator Inggris gratis (Kokoro, tanpa kredit), dipakai 041 dan 042; `--lambat` memberi jeda untuk gerak lambat | `motion/tools/vo-gratis.py`; program dan modelnya di luar repo | Skrip kita ya; modelnya tidak |
| **Cek gerak (wajib sebelum pratinjau motion):** benda berhenti, hilang, meloncat + lembar gerak per adegan | `motion/tools/cek-gerak.cjs <EP>` lalu `--lembar`; aturan lengkap `motion/SERAH-TERIMA.md` §4d | Ya |
| **Cek tokoh (wajib, sudah masuk `gerbang.sh`):** orang nembus benda, melayang, beku, kembar, kaki meluncur, dan gerak lambat yang tidak terasa | `motion/tools/cek-tembus.cjs <EP>` (`--potret 16` untuk gambarnya); aturan `motion/SERAH-TERIMA.md` §4d no. 19–20 | Ya |
| **Cegah tembus (27 Des, permintaan user):** ruang tiap gerak terukur, tabel "Orang dan jarak" di `rencana.md` (wajib 056 ke atas), dan cek tembus cara ketat dengan tebal badan (055 ke atas; NEMBUS 0 sebelum juri lembar kasar, `juri.py siap` menolak). Episode lama tetap cara lama | `motion/PRODUKSI-CEPAT.md` §3b; `motion/tools/ukur-gerak.cjs` → `motion/ruang-gerak.json`, `motion/tools/titik.mjs <kunci>`, `cek-alur.py`, `cek-tembus.cjs`; penyebabnya tercatat di `tembus.json` tiap episode | Ya |
| **Kartu skor (wajib, minimal 9, keputusan user 26 Des):** patokan 039 dan 041, dinilai juri tanpa konteks di dua tahap (27 Des): lembar kasar dan versi jadi. Rencana tulisan tidak dinilai lagi. Tiap revisi butuh "jalan ke 9" ≥ 9,3 yang dihitung dari usul juri (`jadi`), paling banyak 8 adegan per putaran, dan janjinya dicek di penilaian berikutnya (diperbaiki 27 Des dari data 055). **Adegan yang sudah ≥ 9 dikunci, dan butir yang sudah 2 dari kedua juri dijaga waktu adegannya direvisi** (user, 27 Des) | `motion/KARTU-SKOR.md`; `motion/tools/lembar-juri.cjs <EP>` (tes bisu), `motion/tools/juri.py` (`siap`, `nilai`, `jalan`, `usul`, `banding`), `motion/tools/cek-alur.py`; wujud nilai 9 di `qa/contoh-adegan/patokan-*.jpg` | Ya |
| **Pola nilai 9** (27 Des): catatan juri tiap putaran tersimpan di `motion/episodes/<EP>/juri/`, dirangkum otomatis jadi `motion/POLA-9.md`; wajib dibaca sebelum menulis rencana (056 ke atas), **tidak boleh diberikan ke juri**. Penilaian user ditambahkan di `motion/pola-user.json` | `motion/tools/pola-9.py` (dipanggil `juri.py nilai --simpan`) | Ya |
| **Cek bidikan:** orang dekat, muka, kamera, dan jumlah bidikan dibanding 039/041/042; cara menggambarkan adegan di `motion/PENGGAMBARAN-ADEGAN.md` (wajib dibaca sebelum menulis papan) | `motion/tools/cek-bidikan.cjs <EP>` | Ya |
| **Pesan pembuka sesi episode (055 ke atas, wajib dibaca utuh):** pengganti sesi pengawas; user cukup menulis "kerjakan 0NN, ikuti motion/PESAN-SESI.md"; pelajaran baru ditambahkan di bagian akhirnya | `motion/PESAN-SESI.md`, diperiksa `motion/tools/cek-resep.py` | Ya |
| **Katalog pusat (wajib dicari sebelum membuat sudut, suasana, gerak, atau benda):** satu daftar untuk semua bahan dari semua branch, dengan nilai rata-rata per resep (penilaian user lebih berat dari juri) | `node katalog/katalog.cjs cari <kata>` (`--jenis kamera\|suasana\|gerak\|benda\|kit\|suara`), `cek`, `mulai`; dicek `cek-resep.py` untuk 055 ke atas | Ya |
| **Resep kamera** (27 Des, **disetujui user**): 21 sudut khas 039–053 diambil dari kode adegannya, jadi fungsi `RK.<nama>({a, b, benda/jalur, …})`; satu resep paling banyak 3 adegan per episode | `motion/kit/resep-kamera.js` (`node … uji`), contoh kode asli `motion/resep/contoh-kamera.md`, lembar `motion/resep/kamera.jpg` (`motion/resep/pratinjau.sh`), asal per adegan `motion/resep/asal.json` | Ya |
| **Resep suasana** (27 Des, **disetujui user**): 25 nama untuk cahaya, cuaca, warna, kabut, dan bunyi latar dari episode yang disetujui; efek layar tidak disentuh | `motion/kit/resep-suasana.js` (`RS.pasang()`, `RS.dunia()`), bunyi `motion/kit/suasana.py` (`latar(C, nama, …)` + bunyi hasil panen 043–053), lembar `motion/resep/suasana.jpg` | Ya |
| **Kit hasil panen** (27 Des, disalin, episode asal tidak diubah): air dalam dengan sinar, salju laut, gelembung `motion/kit/bawahlaut.js` (dari 046); tanah bersalju, jejak, salju turun `motion/kit/salju.js` (dari 044) | penanda `/*@KIT bawahlaut*/`, `/*@KIT salju*/`, cara pakai di kepala berkas | Ya |
| **Cek panen (wajib di akhir episode, ikut `gerbang.sh` sebagai peringatan):** kode di folder episode yang layak disalin ke kit | `motion/tools/cek-panen.py <EP>`; langkahnya di `motion/PESAN-SESI.md` no. 8 | Ya |
| **Pustaka gerak (wajib dicek sebelum memutar tulang sendiri):** 145 gerak siap pakai untuk tentara stok; 039–053 baru memakai 57 | `motion/PUSTAKA-GERAK.md`, dibuat ulang dengan `motion/tools/pustaka-gerak.py` | Ya |
| Hitung orang yang kelihatan per adegan (adegan jangan sepi) | `motion/tools/cek-orang.cjs <EP>`; aturan `motion/SERAH-TERIMA.md` §4d no. 15 | Ya |
| **Cek titik rusak (wajib sebelum pratinjau motion):** penyebab kotak hitam di perangkat penonton yang tidak kelihatan di mesin kita | `motion/tools/cek-titik.cjs <EP>`, harus 0; aturan `motion/SERAH-TERIMA.md` §4d no. 7 | Ya |
| **Render MP4** per potongan 5 detik, bisa dilanjutkan kalau terputus, empat pekerja sekaligus (20–40 menit per episode di container cloud); suaranya sama seimbang dengan pratinjau. `siapkan.sh` memanggil `data-ep.py` untuk membuat ulang data tentara, langit, dan alam | `motion/tools/siapkan.sh <EP>` lalu `motion/tools/render-mp4.py <EP> --pekerja 4` → `output/mp4/<EP>.mp4`; memakai mesin skill motion-format yang terpasang, MP4 tidak di-commit | Ya |
| Efek suara berlapis (ledakan, plume air, pesawat lewat, besi sobek, sorakan) | `motion/kit/suara.py` (venv numpy + scipy di luar repo), contoh `motion/episodes/041-tanker-ohio/sfx.py` | Ya |
| Suara udara: mesin radial, pemburu lewat, senapan mesin, peluru kena pelat, kaca pecah, rana kamera, detak jantung; `C.minggir()` supaya narator tetap jelas di tengah tembakan | `motion/kit/suara.py`, contoh `motion/episodes/042-old-666/sfx.py` | Ya |
| Data aset motion dipadatkan (gzip) otomatis; tokoh duduk memegang kemudi/senapan: elemen ke-6 `{duduk: …}` di klip `tentara.json` | `motion/tools/glb-data.py`, `tools/tripo/panggang-tokoh.cjs` | Ya |
| **Pustaka bunyi (wajib dicari sebelum membuat bunyi sendiri):** bunyi di empat berkas: `suara.py` (bunyi tunggal), `suasana.py` (latar), dan `racikan.py` (89 kejadian berlapis hasil panen 043–055, 27 Des, **semua 158 disetujui user (27 Des)**, 36 di antaranya sesudah dibuat ulang; jangan ubah bunyinya tanpa izin user; nilainya di `motion/resep/nilai-suara.json`: bom jatuh, tembok runtuh, pintu jebol, pesawat patah, detak hitung mundur, …). `bahan.py` = bahan generasi kedua untuk logam kecil, derit, gesekan, dan suara orang (bank ucapan `assets/bunyi/orang.npz` dari Kokoro, `motion/tools/bank-suara.py`). Jangan pakai `erang`, `kena`, `sorak`, `corong` dari `suara.py` di episode baru (dinilai kurang; dibiarkan hanya untuk episode yang sudah ditutup), pakai penggantinya di `bahan.py`. Episode asalnya tidak diubah | `node katalog/katalog.cjs cari --jenis suara <kata>`, di `sfx.py`: `from racikan import *` dan `from bahan import *`; halaman dengar `motion/resep/pratinjau-suara.py` → `dist/suara/` | Ya |
| Cek narator kalah oleh efek | `motion/tools/cek-campur.py <EP> <sfx.mp3>` | Ya |
| Cek jaring terbalik (tangan dan benda pahat) | `tools/forma/cek-balik.py` | Ya |
| Kit motion kita | `motion/kit/` (`seri.js`, `forma.js`, `meja.js`, `tokoh.js`, `medan.js`, `langit.js` untuk langit berawan, `laut.js` untuk laut/asap/api/semburan (butuh `langit.js`), `alam.js` untuk tanah becek/jejak/rumput/pohon fraktal/sungai, `efek.js` untuk ledakan dan tembakan, `drama.js` untuk rumus 042: gerak lambat, rel kamera, angka di layar, peluru, selongsong, …; **`alam.js` dan `efek.js` disetujui user (26 Des 2026): wajib dipakai untuk adegan luar ruang dan ledakan di episode berikutnya**, contoh `motion/episodes/uji-alam`, aturan `motion/SERAH-TERIMA.md` §4d no. 16–18), `motion/tools/` | Ya |
| Sculta/Forma | npm `sculta-3d` | Program tidak; generator, `.forma`, dan `.glb` ya |
| Tanam tekstur (Blender `bpy`, GPL) | `tools/forma/tanam-tekstur.py`; `bpy` dipasang di venv di luar repo | Skrip kita ya; Blender tidak |
| CozyClay (AGPL) | klon terpisah, hanya untuk memanggang gerak | Kodenya **tidak**; hasil panggang `assets/gerak/*.json` ya. Lihat `tools/cozyclay/README.md` |
| Baku / Blender (rig kaki dan badan) | `tools/baku/` | Skrip ya |
| Chromium untuk potret/render motion | `motion/tools/chrome-cloud.sh` | Ya |

Asisten di luar Claude Code (mis. ChatGPT) **tidak** memakai skill motion-format:
- Jangan minta, salin, atau menebak isinya.
- Jangan kirim HTML hasil rakit (`index.html`/`scene.html`) ke luar sesi Claude.
- Bagian ChatGPT: papan cerita, naskah, generator aset, dan resep SFX, sesuai `motion/PANDUAN-PAPAN-CERITA.md`.
- Perakitan adegan dan render dikerjakan di sesi Claude.

## 5. Karakter (tokoh)

- Mesin karakter: `engine/chars.js` (look/pakaian) + `engine/chars3d.js` (rig, wajah, gerak).
- **Episode baru dan revisi motion wajib memakai TOKOH_V2.** Nyalakan di blok `//@@ISI` (motion) atau `//@@SET` (engine A):
  `window.GERAK_CC = true; window.TOKOH_V2 = true;`
  - Tanpa TOKOH_V2 tokoh tampil dengan kaki garis (terlihat seperti kerangka). Ini sudah dikeluhkan user, jangan dipakai lagi.
  - Setiap tokoh harus punya **celana** supaya badannya berisi.
    - Look yang sudah bercelana: `gerilya` (pejuang 1945–49), `infantri` (tentara generik), `kiper`, `wasit`, `fbA`, `fbB`.
    - Look lain diberi celana per tokoh. Contoh: `VAR('suit', {celana: {warna: ['#3b3f4a', '#272a32']}})`. Untuk perempuan pakai warna kain.
    - Contoh lengkap: `motion/episodes/026-serangan-umum-1-maret/scene.ed`.
  - Gerak TOKOH_V2: klip CozyClay, daftar dan cara pakai di `tools/cozyclay/README.md`. Pustaka mocap CMU sudah diarsipkan.
- **Infantri Tripo** (`assets/tokoh/infantri-tripo.glb`): cetakan untuk karakter ber-rig berikutnya, dengan gerak Tripo sebagai dasar gerak (keputusan user 23 Des 2026).
  - Tentara (`pasukan-perang.js`) sudah tersambung ke jalur B lewat 039; tokoh stok lain belum, dan jalur A belum sama sekali.
  - Muka: gaya **mata bulat** (pilihan user), lewat `engine/muka-tripo.js`: 14 ekspresi, kedip, mulut bicara.
  - Variasi tentara (seragam, warna kulit, topi, kumis, lebar badan) dibuat dari cetakan ini tanpa Tripo: `engine/ragam-tripo.js`.
  - Orang banyak: laci komponen (rambut, topi, janggut, kacamata, baju, bentuk muka) + 20 tokoh siap pakai di `engine/orang-tripo.js`; halaman raciknya `tools/tripo/studio-orang.mjs`. **Disetujui user sebagai stok karakter seri (23 Des 2026):** pilih dari sini dulu sebelum membuat tokoh baru, dan jangan ubah tampilan ke-20 tokoh tanpa izin user. Belum tersambung ke jalur A maupun B.
  - 62 karakter dari 20 jenis baru (kapal layar, tank, pelaut, astronot, anak, nenek, dll.): `engine/orang-tambahan.js`, daftar per jenis di `YTOrangTambahan.JENIS`. **Disetujui user sebagai stok (24 Des 2026)**; aturannya sama dengan 20 tokoh di atas. Belum tersambung ke jalur A maupun B.
  - Barang di tangan untuk ke-82 tokoh stok (pedang, teropong, keranjang, kamera, dll.): `engine/barang-tangan.js`, bentuknya `assets/forma/genggam-*.glb` dari `tools/forma/kit-genggam.mjs`. Cara pakai: `docs/GERAK-3D.md` bagian "Barang di tangan". **Disetujui user sebagai stok (24 Des 2026)**; jangan ubah bentuk atau pemiliknya tanpa izin user. Bentuk dan teksturnya dibuat ulang 24 Des 2026 atas permintaan user (kelas A, lihat §3). Belum tersambung ke jalur A maupun B.
  - Tentara berkelompok: 4 pasukan isi 8 orang (pejuang, Inggris, baret, infantri) lewat `YTOrangTripo.barisan()`, supaya barisan tidak kembar. Belum dilihat user.
  - **Tentara stok di jalur B:** tulis `motion/episodes/<EP>/tentara.json` (siapa, klip apa, ekspresi), lalu `ep-rakit.py` memanggangnya lewat `tools/tripo/panggang-tokoh.cjs`; pemutarnya `motion/kit/tentara.js` (cara pakai di kepala berkasnya). Contoh: 039, tampilannya disetujui user (25 Des 2026). Episode lain tetap menunggu persetujuan pratinjau adegannya.
  - Pasukan perang: 28 pasukan (laskar kerajaan sampai modern) yang merekrut tentara berbeda sebanyak yang dibutuhkan, `engine/pasukan-perang.js`. Cara pakai: `docs/GERAK-3D.md` bagian "Pasukan perang". **Belum disetujui user.**
  - Opa Jenderal versi ini juga dari cetakan yang sama: `engine/opa-tripo.js` (mantel dan syal ikut gerak). Masih pratinjau, belum disetujui untuk episode.
  - Jangan dipasang ke episode (termasuk tokoh stok) sebelum user menyetujui pratinjau adegannya. Aturan TOKOH_V2 di atas tetap berlaku.
  - Gerak kaget sambil pegang senapan (3 klip, 26 Des 2026) sudah jadi: `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan". **Disetujui user sebagai stok (26 Des 2026)**: pakai ini untuk tentara bersenjata yang kaget, jangan ubah geraknya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu.
  - Standar dan cara pakai: `docs/GERAK-3D.md`.
- **TOKOH_V3** (Opa berbadan Blender ber-rig, `window.TOKOH_V3=1`) masih **eksperimen**, bawaan mati. Sedang diuji di `episodes/001`. Jangan dipakai di episode lain sebelum disetujui user.
- Tokoh sejarah bernama tampil sebagai pion di meja peta Opa. Orang biasa boleh tampil sebagai tokoh kartun yang melakukan kata kerja di naskah. Di jalur B muka tokoh bernama boleh tampil, seperti Audie Murphy di 044 (disetujui user).

## 6. Status per episode (perbarui saat berubah)

| No | Engine A (`episodes/`) | Motion B (`motion/episodes/`) | Aset |
|---|---|---|---|
| 001–014, 016–023 | ada (lihat `EPISODES.md`) | **sudah dibangun**, pratinjau HTML privat. Gerak CozyClay terpasang di 003, 006, 016, 022 | selesai |
| 015 Wojtek | ditahan | **dilewati** atas permintaan user | — |
| 024–025, 028–038 | ada, VO menyusul | belum | **selesai** (generator GPT, dirapikan Claude). Catatan: `qa/eps0NN/` |
| 027 Schwerer Gustav | ada, VO menyusul | **draf versi Claude** (22 Des): 16 adegan, TOKOH_V2, SFX, pratinjau HTML privat. Papan: `papan-claude.md` | selesai + aset baru `pesawat-pengebom-40an` (`tools/forma/kit-pengebom.mjs`) |
| 039 Lost Battalion | tidak dibuat (hanya naskah dan VO Inggris) | **VO asli terpasang** (25 Des, Vincent, 1 take): 19 adegan, episode pertama dengan tentara stok Tripo, SFX, pratinjau HTML privat. **Tampilan tentaranya disetujui user**; **hasil akhirnya dinilai user "udh bagus"** (25 Des, sesudah revisi tangan, bagian hitam, dan SFX); MP4 sudah dirender (27 Des). Jadikan contoh untuk episode perang berikutnya. Papan: `papan-claude.md` | 7 aset baru (`tools/forma/kit-argonne.mjs`, `pahat-tangan.py`), sudah dipakai di episode yang disetujui, belum disetujui sebagai stok. Catatan: `qa/eps039/` |
| 041 Tanker Ohio | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat ulang dari nol** (25 Des): 17 adegan, tentara dan orang stok Tripo, SFX baru, pratinjau HTML privat. 26 Des: laut, langit, dan pemutarnya diperbarui atas keluhan user (macet, laut dan langit kurang, kotak hitam di adegan bom), **disetujui user (26 Des)**. Suara tetap narator gratis Kokoro, atas pilihan user (tanpa Vincent). MP4 sudah dirender (27 Des). Bersama 039, jadikan contoh untuk episode perang berikutnya. Papan: `papan-claude.md` | 11 aset baru (`tools/forma/kit-malta.mjs`), belum disetujui sebagai stok. Catatan: `qa/eps041/` |
| 040 Hürtgen | — | **tidak diproduksi**, keputusan user (26 Des): naskahnya jelek. Jangan dikerjakan | — |
| 042 Old 666 | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): 22 adegan, naskah versi urgensi, jam hitung mundur + pita foto, gerak lambat satu kali di foto terakhir, tentara stok, SFX, pratinjau HTML privat. **Disetujui user (26 Des, "keren banget")**, volume SFX sesudah dinaikkan sekitar 3 dB juga "sudah pas". Jadikan contoh utama untuk episode perang berikutnya, bersama 039 dan 041. MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-old666` **disetujui user** (26 Des); 3 pohon papan baru, belum dinilai. Catatan: `qa/eps042/` |
| 043 USS Johnston | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des), jarak yang habis lalu torpedo 10 → 0, gerak lambat satu kali saat torpedo lepas satu-satu, pelaut Amerika 1944 racikan dari komponen stok (`tentara.json`), SFX, pratinjau HTML privat. **Direvisi 26 Des** sesudah user menilai gerak, orang nembus, dan gerak lambatnya kurang, lalu **penggambaran 12 adegan dirombak** (muka kelihatan 0% → 17%, kamera 0,10 → 0,25), lalu **versi 4**: meja peta diganti geladak kapal induk dan anjungan lawan, 22 adegan (muka 24%, kamera 0,29), lalu **versi 6** dengan sudut kamera berani dan tangan `pegang()`: juri (lihat `motion/STATUS-NILAI.md`) (kartu baru, sudut berani 55%), NEMBUS 0, lalu **versi 7** dipotong 75 → 60 detik atas permintaan user (naskah 165 kata, 19 adegan, tidak dinilai ulang juri), lalu **versi 8** berhenti di adegan 17 dan sengaja menggantung atas permintaan user (51 detik, 135 kata; pengecualian aturan ending khusus 043); digabung ke `main` atas permintaan user (26 Des). MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-johnston` sudah disetujui user (26 Des). Catatan: `qa/eps043/` |
| 044 Audie Murphy | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): pita peluru sebagai jam, gerak lambat satu kali di tembakan terakhir, ladang salju khusus episode, tentara stok berseragam musim dingin, SFX, pratinjau HTML privat. **Revisi 3 (26 Des): juri (lihat `motion/STATUS-NILAI.md`) dan sudut berani 57% (dinilai waktu masih 21 adegan), muka Murphy kelihatan dari depan. Atas permintaan user dipotong sampai adegan 18 ("and the Germans pull back", 59,9 dtk), lalu digabung ke `main` (26 Des).** MP4 sudah dirender (27 Des). Rencana: `rencana.md`, catatan: `papan-claude.md` | aset `kit-holtzwihr` (disetujui user 26 Des); 2 pohon papan bersalju baru, belum dinilai. Catatan: `qa/eps044/` |
| 045 St Nazaire | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): 15 adegan, dua jam beruntun (12 menit ke gerbang, lalu sumbu bom), gerak lambat satu kali sebelum haluan menyentuh gerbang, komando dan pelaut stok, SFX, pratinjau HTML privat. Pratinjau pertama dikritik user ("gerakannya masih banyak yg off"); **gerak semua orang, gerak lambat benturan, dan ledakan dibetulkan (revisi 1 dan 2, 26 Des, `qa/eps045/REVISI.md`)**; **revisi 3 (26 Des) merombak bidikan dan kerja orang menurut `motion/PENGGAMBARAN-ADEGAN.md`**; **revisi 4 (26 Des)** menggelapkan malam, membuat ulang dok, gempur, kemudi, meter, turun, dan akhir; **revisi 5 (26 Des)** mengganti sudut kamera dan genggaman: nilai juri di `motion/STATUS-NILAI.md`, sudut berani 41% (syarat 50%); **disetujui user apa adanya (26 Des, "udh ok sih")**. **Dipotong sampai adegan 15 atas permintaan user (26 Des, "biar gantung")**: berakhir di dok rusak, "...for the rest of the war", 66,5 detik; jangan dikembalikan ke 16 adegan. MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-stnazaire` disetujui user (26 Des). Catatan: `qa/eps045/` |
| 046 Venturer vs U-864 | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des, branch `claude/eps-046-venturer-u864`): 14 adegan (awalnya 16), jarum baterai + 1, 2, 3 HOURS, garis pensil ke titik kosong yang sama di peta dan di laut, gerak lambat satu kali di torpedo keempat, awak kapal selam dari laci stok, SFX sunyi tanpa tembakan, pratinjau HTML privat. Revisi 2 (26 Des): gerak awak, gerak lambat, dan ledakan diperbaiki atas penilaian user. Revisi 3 (26 Des): adegan luar dibidik ulang menurut `motion/PENGGAMBARAN-ADEGAN.md`. Revisi 4 (26 Des): penutup di laut dalam, bidikan di dalam U-864, lampu ruang ikut baterai. Revisi 5 (26 Des): kartu skor (lihat `motion/STATUS-NILAI.md`) → (lihat `motion/STATUS-NILAI.md`) (sudut berani 50%), genggaman tangan benar, tidak ada yang tembus; kamera adegan 8, 9, 16 dan tangan di adegan 1, 7, 10, 13 dibetulkan lagi sesudah dinilai. **Disetujui user (26 Des)**, lalu atas permintaan user dipotong sampai adegan 14 ("All 73 men on board are lost.", 68,6 dtk): **ending gantung ini disengaja user, khusus 046**. Narator juga dibetulkan mulai di 0,4 dtk (`vo at: .4`), tadinya mendahului gambar. MP4 sudah dirender (27 Des). Sistem bawah laut (air, sinar, gelembung) ada di dalam `scene.ed`, belum jadi kit. Papan: `papan-claude.md` | aset `kit-venturer` (disetujui user 26 Des), tidak diubah. Catatan: `qa/eps046/` |
| 047 Tank KV di Raseiniai | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): 23 adegan, angka TRY 1–4 di layar, gerak lambat satu kali saat menara bergerak lagi, tentara stok, kit alam dan efek, SFX, pratinjau HTML privat. Putaran 2 (26 Des): bidikan dan kerja orang dirombak, gerak lambat 17%. Putaran 3 (26 Des): penutup makam dengan helm awak tank, muka tegang di dalam tank, zeni dan ledakan malam, laras menyapu di atas prajurit. Putaran 4 (26 Des): kamera dirombak, tangan menggenggam lewat `pegang()`, nilai juri di `skor.json`. Putaran 5 (26 Des): keluhan user dibetulkan (tangan menyilang, orang tenggelam di potongan tank, merangkak seperti berenang), plus klip jongkok yang mengerutkan lengan. Putaran 6 (26 Des): user minta selesai di adegan 22 dan **sengaja dibiarkan gantung** (khusus 047), jadi 22 adegan, 70,6 dtk. **Digabung ke `main` atas permintaan user (26 Des)**. MP4 sudah dirender (27 Des). Papan: `papan-claude.md`, branch `claude/eps-047-kv-raseiniai` | aset `kit-raseiniai` **disetujui user** (26 Des). Catatan: `qa/eps047/` |
| 048 Pulau Wake | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des), direvisi enam kali: 18 adegan, 57 detik, nilai juri terakhir (lihat `motion/STATUS-NILAI.md`) dengan sudut berani 46% (syarat 50%); sesudah itu adegan 3 diubah dan videonya dihentikan di adegan 18 atas permintaan user (sengaja menggantung, pengecualian aturan ending khusus episode ini), **belum dinilai juri lagi**; jarak kapal yang turun sampai FIRE, gerak lambat satu kali di tembakan pertama, Hayate patah dua, tentara stok, SFX, pratinjau HTML privat. **Disetujui user (26 Des)**, sudah di `main`. MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-wake` sudah disetujui user. Catatan: `qa/eps048/` |
| 054–059 (belum dibuat; **ditahan user**, sesi 054–056 diarsipkan 26 Des; status per episode: `motion/STATUS-NILAI.md`) | suara narator gratis + waktu per kata (26 Des) | naskah: `docs/NASKAH-049-052.md`, `docs/NASKAH-053-059.md`. Produksi 047–059 diminta user (26 Des): satu sesi per episode, tugas dan catatan khususnya di `motion/TUGAS-047-059.md` | **selesai, 52 aset baru disetujui user (26 Des)**, sudah di `main`. Catatan dan lembar gambar: `qa/eps049/` sampai `qa/eps059/` |
| 055 Snuffy Smith | tidak dibuat (hanya naskah dan suara narator gratis) | **Dibuat ulang dengan alur baru (27 Des, permintaan user)**: sesi eksperimen di bawah ini diarsipkan; 055 baru jadi episode pertama dengan katalog pusat, resep kamera dan suasana, juri lembar kasar, dan "jalan ke 9", sekaligus uji ukurnya (`motion/STATUS-NILAI.md`). Branch eksperimen lama `claude/eps-055-snuffy-smith` dibiarkan sebagai pembanding, jangan dijadikan dasar. — Riwayat: **eksperimen pembanding (27 Des, permintaan user)**: dibuat sekali jadi di sesi sendiri, branch `claude/eps-055-snuffy-smith`, hanya dengan skill motion-format + resep Sejarah 3D Sinematik dan pustaka gerak, **tanpa** gerbang kartu skor dan juri. Tidak direvisi sesi lain. **Hasil (27 Des): 29 adegan, 72,6 dtk, sesi ±40 menit, 19 temuan tembus dibiarkan; dinilai user 4.** Dibuat dengan model Opus 5.5 (039–053 dengan Opus 5.6), jadi beda nilainya belum tentu karena cara saja; pembanding yang adil adalah 054, yang juga dibuat dengan Opus 5.5 tapi memakai cara lengkap (`PRODUKSI-CEPAT.md` + kartu skor) | aset `kit-benteng` (disetujui user). Catatan: `qa/eps055/` |
| 049 U-559 | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): 20 adegan, air naik + TRIP 1/2/3, gerak lambat satu kali saat bundel terakhir pindah tangan, tentara stok, SFX, pratinjau HTML privat. **Pratinjau 3 (26 Des)**: separuh lebih adegan bersudut dramatis dari benda ceritanya sendiri, tangan benar-benar menggenggam, `cek-tembus` NEMBUS 0. Kartu skor (lihat `motion/STATUS-NILAI.md`), lulus** (putaran pertama; juri 039 mengaku mengenali videonya dari AGENTS.md, jadi angkanya bisa bias), rinciannya di `papan-claude.md`. Atas permintaan user (26 Des) videonya selesai di adegan 20; adegan 21 dan kalimat penutup soal umur 16 dilepas, jadi nilai (lihat `motion/STATUS-NILAI.md`) itu milik versi 21 adegan. Digabung ke `main` atas permintaan user (26 Des). MP4 sudah dirender (27 Des). Dua kit baru: `motion/kit/raih.js` (tangan dan badan tentara stok mengikuti benda) dan `motion/kit/genang.js` (air di dalam ruangan). Papan: `papan-claude.md` | aset `kit-u559`, disetujui user (26 Des). Catatan: `qa/eps049/` |
| 050 USS Tang | tidak dibuat (hanya naskah dan VO Inggris, dipotong sampai adegan 14) | **berhenti di adegan 14 atas permintaan user (26 Des), sengaja menggantung**: 14 adegan, 54,5 dtk, tutup di kantong napas yang belum pernah menyelamatkan siapa pun. Aturan ending tidak boleh gantung dikecualikan untuk episode ini saja. Versi lengkap 20 adegan: commit `4ec861a9` (juri (lihat `motion/STATUS-NILAI.md`) untuk versi itu; versi pendek belum dinilai juri). Kamera dan tangan per adegan: `rencana.md`. Narator mulai di 0,4 dtk. Digabung ke `main` atas permintaan user (26 Des). Pratinjau HTML privat, MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-tang` (sudah disetujui, lihat baris 049–059). Catatan: `qa/eps050/` |
| 051 Penjara Amiens | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol, lalu dirombak mengikuti kartu skor** (26 Des): 20 adegan, nilai juri (lihat `motion/STATUS-NILAI.md`) (lulus), sudut berani 55%, jam hitung mundur ke gelombang pengebom terakhir, gerak lambat satu kali saat orang keluar dari lubang, tentara dan orang stok, SFX, pratinjau HTML privat. **Versi 20 adegan disetujui user (26 Des).** Sesudah itu user minta berhenti di adegan 14 supaya menggantung ("sampai 14 aja biar ngegantung"): versi gantung 52,7 dtk jadi versi di repo, **dipilih user sebagai versi yang dipakai (26 Des, "sampai adegan 14 aja cukup biarin gantung")**; versi 20 adegan ada di commit `15348879`. Nilai juri itu untuk versi 20 adegan. Digabung ke `main` atas permintaan user (26 Des). MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-amiens` (disetujui user 26 Des); 2 pohon papan bersalju dari 044, belum dinilai. Catatan: `qa/eps051/` |
| 052 Robert Johnson | tidak dibuat (hanya naskah dan VO Inggris) | **dibuat dari nol** (26 Des): 27 adegan, pita peluru lawan yang habis + siluet pesawat yang makin berlubang, bidikan dirombak tiga kali menurut `PENGGAMBARAN-ADEGAN.md` (mata pilot, kaca bidik lawan, tiga akibat serangan yang berbeda, kerusakan pesawat yang menetap), satu gerak lambat saat tembakan berhenti, tentara stok, SFX, pratinjau HTML privat. Sebagian adegannya disukai user (26 Des, 15 adegan: 1–6, 8, 9, 13–15, 18–20, 23; kameranya jangan diubah). Putaran kartu skor: tangan menggenggam benda, tembus 0. **User menilai versi terakhir "udh cukup" (26 Des)**: revisi dihentikan, jangan dilanjutkan tanpa permintaan user. MP4 sudah dirender (27 Des). Papan dan fakta yang belum pasti: `motion/episodes/052-robert-johnson/papan-claude.md` | aset `kit-thunderbolt` (disetujui user) |
| 053 Buang-Ly | tidak dibuat (hanya naskah dan suara narator gratis, dipotong sampai adegan 21) | **berhenti di adegan 21 atas permintaan user (26 Des)**, di "all seven of them are safe": 21 adegan, 67 detik, episode pertama dengan kartu skor sejak rencana, gerak lambat satu kali di pantulan pesawat, tentara dan orang stok, SFX, narator mulai di 0,4 dtk, pratinjau HTML privat. Nilai juri (lihat `motion/STATUS-NILAI.md`) untuk versi lengkap 23 adegan (commit `8403536c`); versi pendek belum dinilai juri. Digabung ke `main` atas permintaan user (26 Des). MP4 sudah dirender (27 Des). Papan: `papan-claude.md` | aset `kit-midway`, disetujui user (26 Des). Catatan: `qa/eps053/` |
| uji-alam (bukan episode) | — | adegan uji 37 dtk untuk kit alam + kit efek (26 Des), pratinjau HTML privat. **Disetujui user (26 Des)**; jadikan contoh mutu alam dan ledakan | — |
| 026 Serangan Umum 1 Maret | ada, VO menyusul | **pilot**, versi Claude: TOKOH_V2, aset dan adegan sudah diperbaiki. Papan GPT: `papan.md`; papan Claude: `papan-claude.md`. Timing kata GPT disimpan di `kata-gpt.js` | selesai |

Pelajaran dari perbandingan GPT vs Claude di 026: `motion/PANDUAN-PAPAN-CERITA.md`, bagian "Pelajaran dari banding 026".

## 7. Susunan folder

| Folder | Isi |
|---|---|
| `assets/` | `forma/` (aset Sculta: `.glb` + `src/*.forma`), `gerak/`, `kaki/`, `tokoh/`, `polyfork/` |
| `engine/` | mesin engine A + karakter `chars*.js` (dipakai kedua jalur) |
| `episodes/NNN-*/` | engine A per episode: `story.js`, `meta.json`, `voice.mp3`, `words.json`. Nomor 8xx/9xx = episode uji, bukan produksi |
| `motion/` | jalur B: `episodes/` (resep `scene.ed`), `kit/`, `pustaka/`, `tools/`, panduan |
| `tools/` | alat engine A (`build`, `qa-*`, `render`, `status`, …); `forma/` generator aset; `cozyclay/`, `baku/`, `tripo/` gerak dan rig; `arsip/` skrip sekali pakai |
| `bola/` | **titipan sementara**, bukan bagian seri ini: 549 pemain bola aktif versi kartun + jersey timnas dan klub, serta Ronaldo pahatan Tripo (`bola/tokoh/ronaldo.glb`) dengan mesin ekspresinya, untuk repo cerita bola nanti. Pemain bintang berikutnya dibuat dengan jalur yang sama. Lihat `bola/README.md` |
| `qa/` | catatan QA per episode `qa/eps<NNN>/` + preview aset `qa/forma/` (lihat `qa/README.md`) |
| `docs/` | `STYLE-GUIDE.md`, `GERAK-3D.md`, `PRODUKSI-TOP10.md` |
| `output/`, `dist/` | hasil kerja lokal, tidak di-commit |

## 8. Dokumen rujukan

| Dokumen | Isi |
|---|---|
| `motion/KARTU-SKOR.md` | standar nilai episode motion: minimal 9, dinilai sejak lembar kasar |
| `motion/POLA-9.md` | pola adegan bernilai 9 dan kesalahan yang berulang, dari catatan juri dan penilaian user |
| `motion/SUDUT.md` | sudut kamera khas yang sudah dipakai tiap episode |
| `motion/PRODUKSI-CEPAT.md` | cara membuat satu episode jalur B di sesi baru |
| `katalog/KATALOG.md`, `motion/resep/README.md` | daftar pusat bahan; resep kamera dan suasana, asal dan nilainya |
| `motion/README.md`, `motion/SERAH-TERIMA.md` | alur motion, aturan, pelajaran batch |
| `docs/NASKAH-PERANG-042-048.md`, `qa/FAKTA-042-048.md` | naskah perang yang belum dibuat dan cek faktanya |
| `motion/PANDUAN-PAPAN-CERITA.md` | papan cerita, naskah, aset, SFX (untuk semua asisten) |
| `tools/forma/PANDUAN-ASET.md` | standar mutu aset 3D (wajib) |
| `tools/cozyclay/README.md` | gerak CozyClay, TOKOH_V2, arsip mocap |
| `docs/GERAK-3D.md` | standar karakter ber-rig dan gerak Tripo |
| `docs/STYLE-GUIDE.md` | standar engine A (STANDAR 819) |
| `EPISODES.md` | daftar episode engine A (`npm run status` membuat ulang) |

## 9. Branch

- Digabung ke `main` (22 Des 2026):
  - `claude/optimistic-goodall-dkc4dl`, yang sudah memuat semua branch `chatgpt/eps0NN-*-assets` 024–038 dan `chatgpt/eps026-motion`.
  - `claude/gerak-mocap` (TOKOH_V2/V3, mocap). Lanjutannya (karakter dan gerak Tripo, peta skill) digabung 23 Des 2026; karakter stok, barang di tangan, dan folder `bola/` digabung 24 Des 2026. Stok 3.606 alutsista dan interiornya, aset perang, pasukan perang, dan medan tempur digabung 25 Des 2026.
  - `claude/gerak-mocap` digabung lagi 26 Des 2026: tiga gerak kaget sambil pegang senapan (`docs/GERAK-3D.md`).
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 25 Des 2026: tekstur kelas A (barang genggam, aset perang, 2.156 alutsista), episode 039, narator, dan alat SFX.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 26 Des 2026: episode 041 (disetujui user), kit laut dan langit, gerbang sebelum pratinjau, narator gratis, aturan ending, dan naskah baru 042–048.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 26 Des 2026 (kedua): kit alam dan kit efek ledakan (disetujui user), adegan uji `uji-alam`, aturan adegan jangan sepi + `cek-orang.cjs`, dan SFX 041 sebagai patokan.
  - `claude/tekstur-gelombang-2` digabung 26 Des 2026: tekstur 1.589 aset gelombang 2, empat temuan, kaca depan 59 truk, serta kaca bening dan kabin 61 kendaraan beroda; digabung lagi 26 Des 2026: kaca bening dan ruang berisi 31 kendaraan rudal, radar, dan meriam gerak.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 26 Des 2026 (ketiga): episode 042 (disetujui user), suara udara di `suara.py`, `sfx-naik.py`, pohon papan, data aset gzip, dan `EP.sambung`.
  - `claude/aset-042-048` digabung 26 Des 2026: 89 aset khusus cerita 042–048 (disetujui user), kit dan alat cerita, serta opsi `lepas` di `tanam-tekstur.py`.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 26 Des 2026 (keempat): panduan `motion/PRODUKSI-CEPAT.md`, kit `drama.js`, alat `siap-alat`/`mulai`/`intip`/`suara`/`ep-urai`, dan suara narator 043–048.
  - `claude/aset-049-059` digabung 26 Des 2026: 52 aset khusus cerita 049–059 (disetujui user), alat kokpit jarak dekat, dan `dariStok()` untuk versi rusak dari benda stok.
  - `claude/eps-052-robert-johnson` digabung 26 Des 2026: episode 052 (user: "udh cukup"), beserta alat bersama yang dibawanya (kartu skor dan juri, `cek-tembus`, `cek-bidikan`, kit `raih.js` dan `genang.js`), panduan penggambaran adegan, tugas 047–059, dan suara narator 049–059.
  - `claude/eps-046-venturer-u864` digabung 26 Des 2026: episode 046 (disetujui user, ending gantung di adegan 14 atas permintaan user).
  - `claude/eps-048-pulau-wake` digabung 26 Des 2026: episode 048 (disetujui user, ending gantung di adegan 18 atas permintaan user), gerak tangan `engkol` di `panggang-tokoh.cjs`, dan `cek-vo.py` (narator harus sejajar dengan subtitle).
  - `claude/eps-043-uss-johnston` digabung 26 Des 2026: episode 043 versi 8 (51 detik, ending gantung di adegan 17 atas permintaan user) dan `motion/tools/cek-vo.py`.
  - `claude/eps-053-buang-ly` digabung 26 Des 2026: episode 053 versi 21 adegan (67 detik, berhenti di "all seven of them are safe" atas permintaan user).
  - `claude/eps-044-audie-murphy` digabung 26 Des 2026: episode 044 (59,9 detik, berakhir di adegan 18 atas permintaan user).
  - `claude/eps-050-uss-tang` digabung 26 Des 2026: episode 050 (54,5 detik, ending gantung di adegan 14 atas permintaan user).
  - `claude/eps-049-u559` digabung 26 Des 2026: episode 049 (62,7 detik, berhenti di adegan 20 atas permintaan user).
  - `claude/eps-051-penjara-amiens` digabung 26 Des 2026: episode 051 (52,7 detik, ending gantung di adegan 14 atas permintaan user) dan dua pohon papan bersalju.
  - `claude/eps-045-st-nazaire` digabung 26 Des 2026: episode 045 (66,5 detik, berhenti di adegan 15 atas permintaan user).
  - `claude/eps-047-kv-raseiniai` digabung 26 Des 2026: episode 047 (70,6 detik, berhenti di adegan 22 atas permintaan user), `rangkak()` di `raih.js`, dan cek tangan bersilang di `cek-tembus.cjs`.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 26 Des 2026 (kelima): resep Sejarah 3D Sinematik wajib dan diperiksa `cek-resep.py`, aturan "jangan revisi tanpa akhir", `STATUS-NILAI.md`, dan kerangka episode tanpa kotak hitam.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 27 Des 2026 (keenam): alat render MP4 (`render-mp4.py` dengan campuran suara sama dengan pratinjau dan penjaga pekerja beku, `data-ep.py`), serta catatan bahwa 039 dan 041–053 sudah dirender.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 27 Des 2026 (ketujuh): pustaka gerak (`motion/PUSTAKA-GERAK.md`), aturan pakai yang sudah ada dulu, kit 039 dan 041 di stok cerita, catatan 055, dan pesan pembuka sesi `motion/PESAN-SESI.md` yang dicek `cek-resep.py`.
  - `claude/optimistic-goodall-dkc4dl` digabung lagi 27 Des 2026 (kedelapan): cek per adegan lalu dicentang, gerbang akhir cukup dibaca teksnya.
  - `claude/pustaka-bersama` digabung 27 Des 2026: katalog pusat (`katalog/katalog.cjs`, ikut hook awal sesi), resep kamera dan suasana (disetujui user), kit hasil panen `bawahlaut.js` dan `salju.js`, `suasana.py`, `cek-panen.py`, serta cek katalog dan kolom resep di `cek-resep.py` untuk 055 ke atas.
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026: alur juri baru (lembar kasar, juri penuh, "jalan ke 9"), `cek-alur.py`, dan muka tokoh bernama boleh tampil.
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (ketiga): pustaka bunyi lengkap (158 bunyi di katalog, `racikan.py` berisi 89 kejadian hasil panen 043–055, halaman dengar).
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (keempat): "jalan ke 9" memakai usul juri, paling banyak 8 adegan per putaran, janji dicek di penilaian berikutnya, dan kejadian kunci wajib di lembar kasar.
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (kelima): 36 bunyi yang dinilai user kurang dibuat ulang (`motion/kit/bahan.py`, bank suara orang), semua 158 bunyi disetujui user, nilainya di `motion/resep/nilai-suara.json`.
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (keenam): pola nilai 9 (`motion/POLA-9.md`, `pola-9.py`, catatan juri per putaran di `motion/episodes/<EP>/juri/`, dua kolom periksa diri di rencana untuk 056 ke atas).
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (ketujuh): katalog dirapikan (nama Indonesia untuk semua gerak dan benda, pencarian kalimat biasa, `katalog/nama.json`, `nama-benda.mjs`).
  - `claude/pustaka-bersama` digabung lagi 27 Des 2026 (kedelapan): cegah tembus (ruang tiap gerak, tabel "Orang dan jarak", cek tembus dengan tebal badan, `juri.py siap` menolak kalau masih tembus).
  - `chatgpt/eps026-pilot-paritas`.
- Branch yang masih aktif dikerjakan sesudah tanggal itu: gabungkan `main` ke branch tersebut sebelum lanjut, supaya tidak tertinggal.
- Pembagian kerja (24 Des 2026, permintaan user): karakter dan gerak **bola** dikerjakan di sesi sendiri, branch `claude/bola-karakter`, hanya di folder `bola/`. Branch `claude/gerak-mocap` khusus Opa Jenderal dan tentara.
- **Arsip, tidak dipakai, jangan dijadikan dasar**:
  - Eksperimen 5–11 Des yang dasarnya `main` lama: `terapkan-standar-001`, `audit-mundur`, `gerbang-mutu`, `uji-901`, `perbaikan-001`, `standar-001`, `setup-motion-shorts`, `aset-1-1`, `karakter-3d`.
  - Branch claude lama: `claude/cozyclay-gerak*`, `claude/vibrant-volta-gx3k2e`.
  - Isi yang perlu diputuskan user:
    - `claude/gerak-pasang-001-023`: gerak CozyClay di engine A 001–023, plus WIP Opa keluar frame.
    - `claude/cool-newton-efx07v`: WIP tokoh 3D 024–038.
    - `claude/friendly-cori-vomqq6`: studi reel, sudah dibatalkan.
  - Branch-branch ini tidak dihapus tanpa izin user.

## 10. Aturan tetap

**Repo dan data**
- Repo **publik**: jangan commit API key atau data pribadi, dan jangan meminta key.
- Folder `output/` dan `dist/` tidak di-commit, MP4 juga tidak.
- Jangan ubah branch milik asisten lain; menyalin file darinya boleh.

**Tampilan video**
- Tangan harus benar menggenggam bendanya dan tidak boleh ada yang tembus, termasuk di dalam pesawat dan di tepi kapal (permintaan user, 26 Des): `pegang()` di `motion/kit/raih.js`, dicek `cek-tembus.cjs <EP> --tangan 48`.
- Setengah adegan bersudut kamera dramatis seperti 052, tanpa menjiplak (permintaan user, 26 Des): `motion/KARTU-SKOR.md`, sudut yang sudah terpakai di `motion/SUDUT.md`.
- Episode motion minimal nilai **9** di `motion/KARTU-SKOR.md`, setara 039 dan 041 (keputusan user, 26 Des). Lembar kasar yang belum 9 tidak boleh dilanjutkan ke efek dan suara (27 Des; juri rencana tulisan dihapus user). Kejadian kunci tiap kalimat (api padam, perban, benda patah) wajib sudah terlihat di lembar kasar walau bentuknya kasar; yang boleh menyusul hanya efek halus.
- **Jangan revisi tanpa akhir** (user, 26 Des: "jangan revisi endlessly ya"). Batasnya (user, 27 Des; dipaksa `juri.py`): lembar kasar paling banyak dua revisi, lalu satu juri penuh dan satu revisi. Masih di bawah 9 = tutup dan lapor, user yang memutuskan. Begitu nilainya 9, atau user bilang cukup, episode ditutup: temuan ringan dicatat saja. Sesudah ditutup hanya dibuka lagi kalau user meminta atau ada yang benar-benar rusak.
- **Episode sebelum 053 sudah ditutup** (user, 26 Des: "yg sblm 053 gausah di revisi lagi ya udh"): jangan diubah, termasuk narator 042, 045, 052 yang mendahului gambar 0,4 dtk, kecuali user meminta..
- Adegan tidak boleh sepi (permintaan user, 26 Des): pakai stok tokoh secukupnya, tiap orang punya tugas yang menggambarkan situasinya; sepi hanya kalau itu ceritanya (`motion/SERAH-TERIMA.md` §4d no. 15).
- SFX episode 041 adalah patokan heboh, volume 042 adalah patokan keras (`sfx-naik.py`, disetujui user 26 Des): episode berikutnya minimal seheboh itu, dan tiap dentuman punya efek gambarnya (`motion/SERAH-TERIMA.md` §4d no. 16–17).
- Ending: berhenti di kalimat puncak dan boleh sengaja menggantung (user memotong 043–051 seperti itu, 26 Des; panjangnya 51–69 dtk). Yang tidak boleh: suara atau gerak terputus di tengah. Beri 2–4 detik gambar sesudah kata terakhir (`motion/SERAH-TERIMA.md` §4d no. 14).
- Jangan ubah efek layar (bloom, grain, vignette, tilt-shift) tanpa izin user.
- Tanpa logo, simbol, atau lambang.

**Biaya dan persetujuan**
- Jangan memakai kredit ElevenLabs tanpa izin user.
- Selalu tunjukkan gambar/pratinjau ke user.
- Pratinjau utama tidak diterbitkan ulang sebelum user setuju.

**Komunikasi**
- Jawab user dalam bahasa Indonesia santai.
