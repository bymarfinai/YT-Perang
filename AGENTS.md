# Peta repo YT-Perang (seri *Opa Jenderal*): baca ini dulu

Berlaku untuk semua asisten (Claude, ChatGPT/Codex, dan lainnya) dan manusia. Disusun 22 Des 2026 saat semua jalur kerja digabung ke `main`.
Kalau isi dokumen lain bertentangan dengan file ini, ikuti file ini. Kalau keadaan repo berubah, perbarui file ini di commit yang sama.

## 1. Mulai dari mana

- **`main` adalah sumber utama.** Setiap pekerjaan baru dimulai dari `main` terbaru, di branch baru (satu topik/episode per branch).
- Jangan memulai dari branch lama. Branch selain `main` adalah jejak kerja: isinya sudah digabung, atau diarsipkan (lihat §9).
- Selesai bekerja: commit, push ke branch sendiri, lalu laporkan ke user. Penggabungan ke `main` hanya atas permintaan user.
- Setelah sesuatu diperbaiki, catat di tempatnya (status: `motion/STATUS-NILAI.md`; aturan episode: `motion/PANDUAN.md`; aset, alat, dan karakter: §3–§5 file ini), supaya chat berikutnya tahu.

## 2. Dua jalur produksi video

| Jalur | Folder | Alat | Keadaan |
|---|---|---|---|
| **A. Engine lama ("STANDAR 819")** | `episodes/NNN-*/story.js`, `engine/`, `tools/*.mjs` | `npm run build NNN`, `npm run gate`, `npm run render` | 001–038 sudah ada. Acuan mutu: `docs/STYLE-GUIDE.md` |
| **B. Sejarah 3D Sinematik (motion)** | `motion/` | skill **motion-format** (lihat §4) + kit kita `motion/kit/` | **Jalur yang sedang dikembangkan.** **Membuat episode: `motion/PANDUAN.md`, satu-satunya panduan** (satu episode = satu sesi baru) |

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
- **Aset 060** (**disetujui user sebagai stok 31 Des 2026**, jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu): `kit-selat-sunda` (penjelajah berat cat polos dan versi menara lumpuh, kamar peluru, dua peluru lepas) dan `peta-teluk-banten-42` di `kit-peta-cerita`. Mulai 060 kunci dinamai menurut bendanya, bukan episodenya, karena semuanya jadi stok bersama. Catatan: `qa/eps060/ASET-060.md`.
- **Peta dan tokoh cerita 061–077** (31 Des 2026): peta di `kit-peta-cerita`, garis pantai, sungai, dan gunungnya dipotong `tools/forma/gambar/potong-peta.py`; tokoh di `engine/orang-cerita.js` (cara pakai: `docs/GERAK-3D.md` bagian "Tokoh cerita 061–077"). **Semua disetujui user sebagai stok (31 Des 2026)**: penerbang jet, enam kelompok tokoh (penerjun Jerman, penjaga perdamaian, dokter lapangan, nelayan Vietnam, pelaut 1988, awak kargo), serta peta 061, 063–070, dan 072–077. Jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Catatan: `qa/eps0NN/ASET-0NN-ORANG-PETA.md`.
- **Aset 061 dan 062** (**disetujui user sebagai stok 31 Des 2026**, aturannya sama): `kit-selat-lombok` (kapal nelayan kayu dan palkanya, kayak gelap, peledak tempel dan tongkatnya, penyapu ranjau polos), `kit-growler` (kapal selam berhaluan bengkok, ruang di bawah palka, kapal pemasok bersenjata), `peta-singapura-australia-43`, dan pasukan `nelayanSamaran`. Catatan: `qa/eps061/`, `qa/eps062/`.
- **Aset laut 064** (**disetujui user sebagai stok 31 Des 2026**, aturannya sama dengan 060): `kit-thrasher` (potongan geladak kapal selam dengan celah di bawahnya, bom pesawat kecil utuh dan penyok). Catatan: `qa/eps064/`.
- **Aset laut 067** (**disetujui user sebagai stok 31 Des 2026**, aturannya sama dengan 060): `kit-porter` (potongan geladak kapal tempur dengan pagar, kursi roda kayu, isian pendorong torpedo dan biliknya). Catatan: `qa/eps067/`.
- **Aset laut 070** (**disetujui user sebagai stok 31 Des 2026**, aturannya sama dengan 060): `kit-tujuh-provinsi` (perahu terbang dua mesin tandem, kapal lapis baja pantai sesudah kena bom di anjungan, tiang bendera kapal bertali, kapstan jangkar, ruang awak). Catatan: `qa/eps070/`.
- **Aset laut 074** (**disetujui user sebagai stok 31 Des 2026**, aturannya sama dengan 060): `kit-roberts` (ranjau laut bertanduk lepas dengan rantai, fregat retak, dinding dan geladak retak dengan kabel baja berpengencang, ruang mesin banjir). Catatan: `qa/eps074/`.
- **Aset darat 066–076** (31 Des 2026): 20 aset, **disetujui user sebagai stok (31 Des 2026)**; jangan ubah tampilannya tanpa izin user, dan pratinjau adegannya tetap harus disetujui dulu. `kit-darat-cerita` (lubang perlindungan bersalju, bangunan pos utuh dan hangus, lembah curam) dan `kit-darat-benda` (pagar ladang, dua bangunan kota tambang, isi tenda bedah, sampan, gubuk, jip berlubang, denah pos, dan benda kecil). Catatan: `qa/eps066`, `069`, `071`, `073`, `076`, masing-masing `ASET-<NNN>.md`.
- **Aset udara 063–077** (31 Des 2026, 25 aset; **disetujui user sebagai stok 31 Des 2026**, jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu): `kit-phantom` (063), `kit-tindih` (065), `kit-zero` (068), `kit-corsair` (072), `kit-kargo` (075), `kit-jet-belah` (077), dan `kit-jam-panel` (jam bensin dan ketinggian dengan jarum yang bisa bergerak, untuk episode mana pun). Lima kokpitnya memakai `alat-kokpit.mjs`; pesawat rusaknya memakai `alat-bangkai.mjs`. Dua B-17 dipasang bertumpuk memakai `TINDIH` di `kit-tindih.mjs`. Catatan dan titik adegan: `qa/eps063/`, `065`, `068`, `072`, `075`, `077`.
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
    - `tripo/`: 101 gerak Tripo, dasar gerak untuk karakter ber-rig, plus 80 klip racikan kita (§5).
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
Sesi episode motion wajib **memanggil** skill motion-format dan membaca resep `sejarah-3d`-nya sebelum menulis rencana, bukan hanya memasangnya (ketemu 26 Des: panduan lama tidak menyuruhnya). Diperiksa otomatis oleh `motion/tools/cek-resep.py` (kecuali episode lama di `motion/episode-lama.txt`).

Supaya semua sesi Claude memakai skill yang sama:
- Skill dipasang di **akun Claude user** (unggahan pribadi, bukan di repo), jadi ikut ke setiap sesi baru di akun itu. Empat skill di atas sudah begitu; **motion-format** juga harus diunggah user ke akunnya sendiri (pribadi, tidak dibagikan ke orang lain atau organisasi, sesuai lisensinya).
- Hook `.claude/hooks/session-start.sh` jalan setiap sesi mulai: mencetak skill mana yang ada atau hilang, dan mengingatkan peta ini. Kalau ada yang hilang, sesi wajib memberi tahu user, bukan menebak isi skill.
- ChatGPT dan asisten lain tidak bisa memakai skill Claude; mereka cukup membaca file ini dan `motion/PANDUAN-PAPAN-CERITA.md`.

**Alat:**

Aturan memakainya ada di `motion/PANDUAN.md`; di sini hanya alat dan letaknya. Alat motion di `motion/tools/`, kit di `motion/kit/`; semuanya boleh di repo kecuali yang ditandai.

| Alat | Di mana |
|---|---|
| Skill **motion-format** (berlisensi, milik user, **tidak boleh di repo**, sebagian atau seluruhnya) | `~/.claude/skills/motion-format`; adegan disimpan sebagai `scene.ed` lewat `simpan.sh` |
| **Katalog pusat** semua bahan, wajib dicari sebelum membuat apa pun | `node katalog/katalog.cjs cari <kata>` (`--jenis kamera\|suasana\|gerak\|benda\|kit\|suara`), `cek`, `mulai` |
| Mulai episode, potret, rakit suara, urai ulang | `siap-alat.sh`, `mulai.sh`, `intip.sh`, `suara.sh`, `ep-urai.py`, `siapkan.sh`, `simpan.sh` |
| **Gerbang sebelum pratinjau**: dua daftar, GAGAL (wajib dibetulkan) dan LEMAH (user yang memutuskan) | `gerbang.sh <EP> <folder pub> [--adegan a,b]`; batasnya `motion/batas-lemah.json`, dari episode yang disetujui user (`batas-lemah.py`) |
| Cek satu-satu | `cek-vo.py`, `cek-titik.cjs`, `cek-gerak.cjs`, `cek-tembus.cjs`, `cek-orang.cjs`, `cek-bidikan.cjs`, `cek-campur.py`, `cek-pub.cjs`, `cek-lemah.cjs`; jaring terbalik: `tools/forma/cek-balik.py` |
| **Ukur ruang** sebelum menulis adegan: titik berdiri, jangkauan tangan, satu ukuran badan | `ukur-ruang.cjs <EP>` (membaca `ruang.json` episodenya); `titik.mjs <kunci>`; ruang tiap gerak: `ukur-gerak.cjs` → `motion/ruang-gerak.json` |
| **Lembar kit**, satu halaman cara pakai semua kit | `motion/LEMBAR-KIT.md` |
| Juri AI: **dikeluarkan user dari alur (27 Des)**, hanya kalau user memintanya; aturannya di `motion/arsip/JURI-AI.md` | `lembar-juri.cjs`, `juri.py`; pola lama: `pola-9.py` → `motion/POLA-9.md` |
| Syarat sesi (skill, panduan, pola, katalog sudah dibaca) | `cek-resep.py`, dipanggil otomatis |
| Panen di akhir episode | `cek-panen.py` |
| **Resep kamera** (21) dan **resep suasana** (25 disetujui user 27 Des, 5 cuaca belum dinilai) | `resep-kamera.js` (`RK.…`), `resep-suasana.js` (`RS.…`), `suasana.py`; lembar dan asalnya di `motion/resep/` |
| **Pustaka gerak** tentara stok (225) | `motion/PUSTAKA-GERAK.md`, dibuat ulang `ukur-gerak.cjs` lalu `pustaka-gerak.py` |
| **Pustaka bunyi** (158, disetujui user 27 Des, jangan diubah tanpa izin) | `suara.py`, `suasana.py`, `racikan.py`, `bahan.py` + `assets/bunyi/orang.npz`; nilai `motion/resep/nilai-suara.json`; halaman dengar `motion/resep/pratinjau-suara.py` |
| Kit dunia: `laut`, `langit`, `alam`, `efek`, `medan`, `vegetasi`, `lingkungan`, `genang`, `bawahlaut`, `salju` (`alam` dan `efek` disetujui user 26 Des: wajib untuk luar ruang dan ledakan) | `motion/kit/*.js`; contoh `motion/episodes/uji-alam` |
| Kit **cuaca** (30 Des 2026, **belum dinilai user**, jangan dipasang ke episode dulu): hujan, petir, badai laut, debu, badai pasir, permukaan basah, tetes di kaca; 5 resep suasana dan 11 bunyi | `motion/kit/cuaca.js`, `cuaca.py`; panggung uji `motion/resep/uji-cuaca.src` |
| Kit lain: `drama` (gerak lambat, rel kamera, peluru), `raih` (tangan), `tentara`, `seri`, `forma`, `meja`, `tokoh`, `pengepung` (ribuan orang kecil dari jauh, asal 069), `samar`, `isyarat` (kilau lampu sandi, garis silang bidikan, papan tulis dan pensil; asal 067), `bocor` (air hujan masuk lewat atap, genangan bercincin), `peluncur` (peluncur roket dan kendali macet mengikuti gerak kelompok 16), `rusak` (ruang hangus, orang kotor dan baju sobek, kabel putus, lubang membara); tiga terakhir asal 201, belum dinilai user | `motion/kit/*.js`, cara pakai di kepala berkas |
| Tangan memegang, duduk di kemudi | `{duduk: …}` / `{pegang: …}` di `tentara.json`, dipanggang `tools/tripo/panggang-tokoh.cjs` |
| Narator Inggris gratis (Kokoro) dan waktu per kata | `vo-gratis.py`, `sejajar-vo.py`; **model Kokoro di luar repo** |
| **Render MP4** (20–40 menit, bisa dilanjutkan kalau terputus) | `siapkan.sh <EP>`, lalu `render-mp4.py <EP> --pekerja 4` → `output/mp4/`; **MP4 tidak di-commit** |
| Bagi satu episode jadi beberapa pratinjau, versi utuhnya tidak berubah | `bagi-pub.py <EP> <folder keluaran> <detik potong>` |
| Data aset motion | `glb-data.py` (gzip otomatis), `data-ep.py` |
| Sculta/Forma | npm `sculta-3d`; **programnya tidak di repo**, generator, `.forma`, dan `.glb` ya |
| Tanam tekstur (Blender `bpy`) | `tools/forma/tanam-tekstur.py`; **Blender di luar repo** |
| CozyClay (AGPL) | klon terpisah; **kodenya tidak di repo**, hasil panggang `assets/gerak/*.json` ya. Lihat `tools/cozyclay/README.md` |
| Baku / Blender (rig kaki dan badan) | `tools/baku/` |
| Chromium untuk potret dan render | `chrome-cloud.sh` |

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
  - **Kain dan kilap** (30 Des 2026): `"kainRinci": true` di `tentara.json` = lipatan kain, kilap per bahan, dan anyaman. Bawaan mati. **Disetujui user sebagai stok (30 Des 2026)**: dinyalakan di semua episode baru (`motion/PANDUAN.md` §3 dan §7), jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan dinyalakan di episode lama (039, 041, 042, dan yang sudah ditutup). Rincian: `docs/GERAK-3D.md` bagian "Kain dan kilap".
  - **Muka hidup** (30 Des 2026): `"mukaHidup": true` di `tentara.json` = ekspresi berpindah halus, rahang, pipi, dan alis ikut bergerak, mulut bicara. Bawaan mati. **Disetujui user sebagai stok (30 Des 2026)**: dinyalakan di semua episode baru (`motion/PANDUAN.md` §3 dan §7), `raut` ditulis sebagai jadwal; jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan dinyalakan di episode lama (039, 041, 042, dan yang sudah ditutup). Rincian: `docs/GERAK-3D.md` bagian "Muka hidup".
  - **Lampu tepi** (30 Des 2026): `"lampuTepi": true` di `tentara.json` = garis cahaya tipis di pinggir badan dan senapan supaya tokoh lepas dari latar gelap; warna dan sisinya ikut suasana. Bawaan mati. **Disetujui user sebagai stok (30 Des 2026)**: dinyalakan di semua episode baru (`motion/PANDUAN.md` §3 dan §7), di ruangan berlampu ganti warnanya; jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan dinyalakan di episode lama (039, 041, 042, dan yang sudah ditutup). Rincian: `docs/GERAK-3D.md` bagian "Lampu tepi".
  - **Sendi halus** (30 Des 2026): `"sendiHalus": true` di `tentara.json` = ketiak, bahu, dan pinggul tidak sobek, tali ransel tidak terbang, ransel tidak peyot. Bawaan mati. Disetujui sebagai bagian dari sendi bantu (di bawah); jangan dinyalakan sendiri. Rincian: `docs/GERAK-3D.md` bagian "Sendi halus".
  - **Sendi bantu** (1 Jan 2027, twist dan corrective joint untuk semua tokoh cetakan Tripo): `"sendiBantu": true` di `tentara.json`. Bawaan mati. **Disetujui user sebagai stok (1 Jan 2027)**: dinyalakan di semua episode baru (`motion/PANDUAN.md` §3), jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan dinyalakan di episode yang sudah ada (sampai 070). Rincian: `docs/GERAK-3D.md` bagian "Sendi bantu".
  - Pasukan perang: 29 pasukan (laskar kerajaan sampai modern) yang merekrut tentara berbeda sebanyak yang dibutuhkan, `engine/pasukan-perang.js`. Cara pakai: `docs/GERAK-3D.md` bagian "Pasukan perang". **Belum disetujui user**, kecuali `nelayanSamaran` (disetujui 31 Des 2026).
  - Opa Jenderal versi ini juga dari cetakan yang sama: `engine/opa-tripo.js` (mantel dan syal ikut gerak). Masih pratinjau, belum disetujui untuk episode.
  - Jangan dipasang ke episode (termasuk tokoh stok) sebelum user menyetujui pratinjau adegannya. Aturan TOKOH_V2 di atas tetap berlaku.
  - Gerak kaget sambil pegang senapan (3 klip, 26 Des 2026) sudah jadi: `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan". **Disetujui user sebagai stok (26 Des 2026)**: pakai ini untuk tentara bersenjata yang kaget, jangan ubah geraknya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu.
  - **Gerak racikan tanpa kredit** (27 Des 2026, di `main`): 80 klip baru `tripo:<nama>` diracik dari klip Tripo yang ada lewat `tools/tripo/racik-gerak.cjs` (resep `tools/tripo/racik/`). **Kelompok 1–8 disetujui user sebagai stok (27 Des 2026)**: pakai dulu sebelum membuat gerak baru, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui sebelum dipasang ke episode.
    - Isinya: pindah tempat 18 (tangga, tangga tegak, mundur, geser, belok, lereng, lompat parit, merangkak), duduk dan bangun 7, dua orang 5 pasang `_a`/`_b`, pintu dan benda 12, kendaraan dan hewan 6, ngobrol 7, kerja 4, naskah 055–059 (membalut, menggendong, menarik dari air, kemudi bertiga, dll.). Daftar dengan ruangnya: `motion/PUSTAKA-GERAK.md`; cara pakai dan batasan: `docs/GERAK-3D.md` bagian "Gerak racikan".
    - **Kelompok 9, menolong dan mengusung** (31 Des 2026, 24 klip: tandu, rakit, celah, kokpit, perahu, palka, oper berantai, jabat tangan duduk): **disetujui user sebagai stok (31 Des 2026)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Pakai tokoh berbadan biasa (pejuang, baret). Rincian: `docs/GERAK-3D.md` bagian "Kelompok 9".
    - **Kelompok 10, tiarap dan ruang sempit** (31 Des 2026, 9 klip: menembak tiarap, merayap di celah 60 cm, bersembunyi dengan radio, bertahan di rel): **disetujui user sebagai stok (31 Des 2026)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan pakai tokoh berhelm tertutup. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 10".
    - **Kelompok 11, parasut** (31 Des 2026, 4 klip: tergantung di parasut, tergantung di tali derek helikopter, melompat dari pintu pesawat, melepas parasut lalu lari): **disetujui user sebagai stok (31 Des 2026)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 11".
    - **Kelompok 12, terlempar dan melompat** (31 Des 2026, 4 klip: terangkat lalu berlutut, terhempas ke samping dan ke belakang, melompat dari pintu pesawat): **disetujui user sebagai stok (1 Jan 2027)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 12".
    - **Kelompok 13, hentakan** (1 Jan 2027, 5 klip: dua gerak di kursi bersabuk, tiga gerak terlempar yang sendinya aman): **disetujui user sebagai stok (1 Jan 2027)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Untuk adegan terlempar yang baru, dahulukan ini daripada kelompok 12. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 13".
    - **Kelompok 14, kerja di kapal** (1 Jan 2027, 13 klip: mengisi laras, menurunkan bom, menarik kabel, menahan pintu, menutup palka, mendayung menghadap depan, menempel peledak, memutar kapstan, melempar tali) dan **kelompok 15, senjata dan salju** (5 klip: ganti sabuk peluru, isi magasin, meraih dan meletakkan senapan, menimbun salju): **disetujui user sebagai stok (1 Jan 2027)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Pakai tokoh berbadan biasa. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 14" dan "Kelompok 15".
    - **Kelompok 16, awak tank dan peluncur** (2 Jan 2027, 10 klip: mengguncang bahu teman, pingsan di kursi, menarik kaki terjepit, meraih benda di lantai, kendali macet, merunduk kaget tanpa senapan, mengangkat dan membidik peluncur roket; plus raut `bidik`): **disetujui user sebagai stok (2 Jan 2027)**, jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Pakai tokoh tanpa ransel dan tanpa mantel. Rincian: `docs/GERAK-3D.md` bagian "Kelompok 16".
    - **Batas sendi manusia** (1 Jan 2027, permintaan user): gerak racikan wajib bisa dilakukan orang sungguhan, dicek `tools/tripo/cek-manusia.cjs` dan `cek-duduk.cjs`. 117 klip kelompok 1–11 sudah diracik ulang, **disetujui user sebagai stok (1 Jan 2027)**. Episode 055–070 memakai versi lamanya lewat `"gerakLama": true`; jangan dihapus. Kelompok 12 belum memenuhi batas ini.
    - Sebelum memakai, baca bagian "Yang perlu dihindari kamera": `tunjuk_peta` dan `kemudi_b`/`_c` punya lengan yang masuk ke badan.
    - **Membuat gerak racikan baru: ikuti `docs/GERAK-3D.md` bagian "Standar gerak racikan" persis** (31 Des 2026, permintaan user): batas uji, 9 tokoh uji, dua sudut, dan cara menyerahkan ke user. `uji-racik.cjs` sekarang juga memeriksa lengan masuk badan sendiri, tangan masuk kepala, dan tangan masuk paha; 21 klip stok lama yang kena dicatat di `tools/tripo/racik/pengecualian.json` (klip baru tidak boleh ditambahkan ke sana).
    - Titik pegangan (`meta.tangan`, `YTGerakLapis.tanganKe`) belum dipanggil pemutar tentara jalur B. Kuda, unta, dan sampan masih bentuk sederhana.
  - Standar dan cara pakai: `docs/GERAK-3D.md`.
- **TOKOH_V3** (Opa berbadan Blender ber-rig, `window.TOKOH_V3=1`) masih **eksperimen**, bawaan mati. Sedang diuji di `episodes/001`. Jangan dipakai di episode lain sebelum disetujui user.
- Jalur A: tokoh sejarah bernama tampil sebagai pion di meja peta Opa. Orang biasa boleh tampil sebagai tokoh kartun yang melakukan kata kerja di naskah. Di jalur B muka tokoh bernama boleh tampil, seperti Audie Murphy di 044 (disetujui user).

## 6. Status per episode

Di `motion/STATUS-NILAI.md` (keadaan, durasi, nilai, dan catatan tiap episode). Dipisah supaya tidak memenuhi tiap sesi. **Nilai episode jangan ditulis di berkas ini.**
Contoh yang disetujui user: 039, 041, 042. Episode sebelum 053 sudah ditutup.
**001–038 dan 040 diarsipkan user (30 Des 2026): tidak dipakai lagi.** Jangan dirender, direvisi, atau diunggah kecuali user meminta. Foldernya tetap di tempat karena alat, katalog, dan contoh masih membacanya; tandanya `arsip` di `episodes/<EP>/meta.json`. Keadaan semua video: `docs/INVENTARIS-VIDEO.md`.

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
| **`motion/PANDUAN.md`** | **semua aturan membuat episode motion** (disatukan 27 Des 2026) |
| `episodes/<EP>/LEMBAR.md` | semua bahan satu episode: naskah, fakta, catatan khusus, letak aset |
| `motion/STATUS-NILAI.md` | keadaan dan nilai semua episode |
| `motion/POLA-9.md`, `motion/PUSTAKA-GERAK.md`, `katalog/KATALOG.md` | dibuat otomatis oleh alat, jangan disunting: pola nilai 9, daftar gerak, daftar semua bahan |
| `motion/SUDUT.md`, `motion/resep/README.md` | sudut kamera yang sudah dipakai; resep kamera dan suasana |
| `motion/README.md` | susunan folder `motion/` dan perintah dasar |
| `docs/NASKAH-PERANG-042-048.md`, `docs/NASKAH-049-052.md`, `docs/NASKAH-053-059.md`, `qa/FAKTA-042-048.md` | naskah perang dan cek faktanya |
| `docs/GERAK-060-077.md` | gerak orang yang dibutuhkan episode 060–077: yang sudah ada, dan yang harus dibuat per paket |
| `docs/NASKAH-060-062.md`, `docs/NASKAH-063-070.md`, `docs/NASKAH-071-077.md` | naskah 060–077 |
| `docs/segmen-baru/ROBSON-01.md` | segmen baru di luar history, *The Robson Files* Part 1 (fiksi, penonton memilih): draf naskah, belum disetujui user. Videonya episode `201-robson-left-for-dead` (Tahap 1, 2 Jan 2027) |
| `docs/INVENTARIS-ASET-060-077.md` | kebutuhan aset 060–077: yang siap, perlu turunan, dan belum ada. Cek sebelum membuat aset untuk episode itu, perbarui sesudahnya |
| `docs/RIWAYAT-GABUNG.md` | apa yang sudah digabung ke `main` dan kapan |
| `motion/arsip/` | panduan lama sebelum disatukan; **tidak berlaku** |
| `motion/PANDUAN-PAPAN-CERITA.md` | papan cerita, naskah, aset, SFX (untuk semua asisten) |
| `tools/forma/PANDUAN-ASET.md` | standar mutu aset 3D (wajib) |
| `tools/cozyclay/README.md` | gerak CozyClay, TOKOH_V2, arsip mocap |
| `docs/GERAK-3D.md` | standar karakter ber-rig dan gerak Tripo |
| `docs/STYLE-GUIDE.md` | standar engine A (STANDAR 819) |
| `EPISODES.md` | daftar episode engine A (`npm run status` membuat ulang) |

## 9. Branch

- Yang sudah digabung ke `main`: `docs/RIWAYAT-GABUNG.md`.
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
- Aturan episode motion (gerbang, ukuran adegan bagus, sudut berani, tangan dan tembus, adegan tidak sepi, suara, ending, batas revisi) ada di `motion/PANDUAN.md`. Jangan menulis salinannya di sini: aturan kembar pernah saling bertentangan.
- **Episode sebelum 053 sudah ditutup** (user, 26 Des): jangan diubah, termasuk narator 042, 045, 052 yang mendahului gambar 0,4 dtk, kecuali user meminta.
- Jangan ubah efek layar (bloom, grain, vignette, tilt-shift) tanpa izin user.
- Tanpa logo, simbol, atau lambang.

**Biaya dan persetujuan**
- Jangan memakai kredit ElevenLabs tanpa izin user.
- Selalu tunjukkan gambar/pratinjau ke user.
- Pratinjau utama tidak diterbitkan ulang sebelum user setuju.

**Komunikasi**
- Jawab user dalam bahasa Indonesia santai.
