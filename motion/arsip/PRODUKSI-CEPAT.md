> **ARSIP (27 Des 2026), aturannya tidak berlaku lagi.** Yang berlaku: `motion/PANDUAN.md`. Disimpan sebagai jejak dan rujukan catatan episode lama.

# Produksi satu episode jalur B, cepat, dengan mutu 042

Dibuat 26 Des 2026 atas permintaan user: produksi terlalu lama dan sesi panjang terlalu mahal. **Satu episode = satu sesi baru.** Sesi dimulai dari sini, lalu berhenti sesudah pratinjaunya ditunjukkan.
Patokan mutu: **nilai minimal 9 di `motion/KARTU-SKOR.md`**, setara 039 dan 041 (keputusan user, 26 Des). Rencananya harus sudah 9 **sebelum** ada kode. Kecepatan datang dari alat dan rumus yang sudah jadi, **bukan** dari melewatkan pemeriksaan.

## 1. Siapkan container (sekali)
1. Skill motion-format. Kalau `~/.claude/skills/motion-format` belum ada, ambil titipan privat user: alat `mcp__claude-artifacts__read_file`, slug `c8d1bdca-0d61-4083-9deb-f058c70fff0a`, `paths: ["mf.txt"]`. Berkasnya tersimpan di scratchpad; lalu:
   `mkdir -p ~/.claude/skills && base64 -d <mf.txt> > /tmp/mf.zip && unzip -qo /tmp/mf.zip -d ~/.claude/skills/ && rm /tmp/mf.zip`
   Titipan itu hanya bisa dibuka dari akun user. Isi skill tidak pernah masuk repo, chat, atau prompt untuk asisten lain.
2. `motion/tools/siap-alat.sh`
3. **Jangan `npm install` di repo**: itu memasang Playwright versi lain dan semua alat potret mati.

## 2. Yang dibaca (cukup ini)

Episode 055 ke atas: baca `motion/PESAN-SESI.md` utuh paling dulu (diperiksa `cek-resep.py`).
| Baca | Untuk |
|---|---|
| **`motion/KARTU-SKOR.md`** + `qa/contoh-adegan/patokan-*.jpg` (lihat keempatnya dulu, sebelum membaca yang lain) | wujud nilai 9, isi `rencana.md`, alur juri (lembar kasar, juri penuh, jalan ke 9) |
| **`motion/POLA-9.md`** (utuh, sebelum menulis `rencana.md`; jangan diberikan ke juri) | kesalahan yang berulang di episode lama, perbaikan yang terbukti menaikkan nilai, contoh adegan bernilai 2, dan dua kolom periksa diri. Diperiksa `cek-resep.py` dan `cek-alur.py` (056 ke atas) |
| **Skill motion-format**: panggil lewat alat Skill, lalu baca resep `references/gaya/sejarah-3d.md` di folder skill-nya, utuh, SEBELUM menulis `rencana.md` | rasa Sejarah 3D Sinematik: cahaya, kabut, gerak kamera, tekstur, jebakan. Memasang skill saja belum cukup. Kalau bertentangan dengan dokumen repo ini (mis. orang dekat kamera, volume SFX, subtitle), dokumen repo yang menang. Diperiksa `cek-resep.py` dari catatan sesi (054 ke atas): tanpa itu `mulai.sh`, `juri.py siap`, dan `gerbang.sh` berhenti. Isinya jangan dikutip ke repo |
| `motion/SERAH-TERIMA.md` **hanya §4d** | aturan wajib dan daftar cek |
| **`motion/PENGGAMBARAN-ADEGAN.md`** + `qa/contoh-adegan/banding.jpg` | cara memilih yang dilihat kamera: lima hal per baris papan, uji berdampingan |
| `docs/NASKAH-PERANG-042-048.md`: bagian episodenya + baris episodenya di "Slow motion" dan "Siapa sedang apa" | naskah, jam yang habis, catatan fakta |
| `qa/eps<NNN>/ASET-<NNN>.md` + `lembar.jpg` | benda per adegan, titik ujung laras, tempat berdiri |
| **`node katalog/katalog.cjs cari <kata>`** (daftar pusat: benda, tokoh, gerak, kit, suara, tekstur, resep kamera dan suasana; semua branch) | cari dulu sebelum membuat apa pun; resep kamera `motion/kit/resep-kamera.js`, resep suasana `motion/kit/resep-suasana.js` + `suasana.py`, lembarnya `motion/resep/*.jpg`. Diperiksa `cek-resep.py` (055 ke atas) |
| **`motion/PUSTAKA-GERAK.md`** | 145 gerak siap pakai untuk `tentara.json` (bersenjata, kerja, emosi, jalan, jatuh, …). **Pilih dari sini dulu**; memutar tulang sendiri hanya kalau benar-benar tidak ada, lewat `motion/kit/raih.js` |
| `motion/episodes/042-old-666/papan-claude.md` | bentuk papan |
| kepala berkas `motion/kit/{drama,efek,laut,tentara,suara.py}` (dan `alam`, `medan` kalau di darat) | cara pakai rumus yang sudah ada |

Contoh kode dicari dengan `grep` di `motion/episodes/042-old-666/scene.ed` (udara), `041-tanker-ohio` (laut, geladak), `039-lost-battalion` (hutan, parit), `uji-alam` (tanah, tank, ledakan). Jangan dibaca utuh.

## 3. Urutan kerja
| # | Langkah | Perintah | Selesai kalau |
|---|---|---|---|
| 1 | **Rencana**: 14–19 adegan di 3–4 tempat saja, dunia yang sama dipakai ulang, setengahnya memakai sudut kamera yang mengagetkan (enam pertanyaan di kartu, daftar terpakai di `motion/SUDUT.md`) | `motion/episodes/<EP>/rencana.md` (bentuknya di `KARTU-SKOR.md`), kolom resep kamera dan suasana diisi dari katalog; kolom 'Yang berubah (keadaan)' dan 'Kejadian kunci di lembar kasar' diisi sesudah membaca `POLA-9.md` | tabelnya lengkap, termasuk tabel "Orang dan jarak" (§3b). **Tidak dinilai juri** (dihapus user, 27 Des). Lengkapi jadi `papan-claude.md` (siapa sedang apa, angka di layar, bunyi + sumbernya) |
| 2 | **Kerangka** jalan | `motion/tools/mulai.sh <EP>` | kapal, jam, gerak lambat, dan ledakan contoh kelihatan |
| 3 | **Orang**: `motion/episodes/<EP>/tentara.json` (contoh 042), seragam yang belum ada diracik dari komponen `engine/orang-tripo.js`, `ragam-tripo.js`, `barang-tangan.js`; tokoh stok lama tidak diubah | dipanggang otomatis oleh `ep-rakit.py` | terlihat rapi dari dekat di dua sudut |
| 4 | **Bentuk kasar SEMUA adegan dulu**: tempat, kamera, orang, waktu dari `kt()`; belum ada detail, tapi **kejadian kunci tiap kalimat sudah terlihat** (api mengecil, perban, benda patah) | `motion/tools/intip.sh <EP> "<satu detik per adegan>"` | satu lembar memperlihatkan ceritanya dari awal sampai akhir |
| 5 | **JURI LEMBAR KASAR**: dua juri menilai bentuk kasarnya. Lalu **kirim lembar itu ke user** dan lanjut tanpa menunggu | `cek-tembus.cjs <EP> --potret 16` sampai NEMBUS 0, lalu `lembar-juri.cjs <EP>`, `juri.py siap <EP> --kasar`, dua juri, `juri.py nilai <EP> --kasar` | **≥ 9.** Di bawah itu: `juri.py jalan <EP> --kasar --pilih …` (paling banyak 8 adegan, perkiraan dari usul juri) ≥ 9,3, baru revisi, **paling banyak 2 kali**. Adegan yang sudah ≥ 9 dikunci, dan butir di daftar JAGA tidak ikut berubah. Masih di bawah 9: berhenti, lapor ke user |
| 6 | **Isi**: tangan menggenggam lewat `pegang()` di `raih.js`, efek, orang tambahan, kerusakan yang menetap. Kerjakan 3–5 adegan sekaligus, lalu satu kali intip untuk semuanya | `intip.sh` | tiap adegan dilihat |
| 7 | **Adegan terlemah** diperbaiki satu putaran khusus, dilihat ukuran besar | `intip.sh <EP> "…" --besar` | setara patokan |
| 8 | **Suara**: `motion/episodes/<EP>/sfx.py`, detiknya sama dengan konstanta adegan. Cari bunyinya dulu: `node katalog/katalog.cjs cari --jenis suara <kata>`; ledakan, benturan, pintu, tembakan, dan sejenisnya sudah jadi satu perintah di `racikan.py` | `motion/tools/suara.sh <EP>` | median sekitar 14 dB, kata di bawah 0 dB paling banyak sekitar 1 dari 15, tidak pecah |
| 9 | **Gerbang akhir, cukup teks** | `python3 motion/tools/bangun-pub.py output/mf/<EP> <pub>/index.html`, lalu `gerbang.sh <EP> <pub>` | narator sejajar, resep, titik rusak 0, halaman lulus, tidak ada NEMBUS. Gambar **tidak** dibuka ulang: tiap adegan sudah dicek dan dicentang (aturan pengecekan no. 4). Temuan di satu adegan = buka gambar adegan itu saja |
| 9b | **JURI PENUH** pada versi jadi, satu kali | `lembar-juri.cjs`, `juri.py siap <EP>`, dua juri, `juri.py nilai <EP>` | **≥ 9.** Di bawah itu: `juri.py jalan <EP> --pilih …` ≥ 9,3, **satu revisi**, lalu nilai ulang adegan yang diubah saja (`--adegan 3,7` di `lembar-juri.cjs`, `siap`, dan `nilai`). Masih di bawah 9: tutup, lapor ke user adegan mana dan kurang berapa |
| 10 | **Pratinjau** artefak privat; berkas data besar di samping `index.html`, di atas 64 MB kirim dua kali | `publish_files` | link sampai ke user |
| 11 | **Simpan** | `motion/tools/simpan.sh <EP>`, perbarui `AGENTS.md` §6, commit, push | selesai, tunggu jawaban user |

Episode 047–059: tugas dan catatan khususnya ada di `motion/TUGAS-047-059.md`. Suara narator dan waktu per kata 043–059 **sudah jadi** (`episodes/<EP>/voice.mp3`, `words.json`), termasuk jeda 2,2 detik untuk gerak lambat. Episode lain: `siap-alat.sh --narator`, `vo-gratis.py --lambat`, `sejajar-vo.py`.

### Aturan pengecekan (diminta user, 26–27 Des 2026)
1. **Cek besar di tengah jalan.** Adegan yang dekat ke muka, tangan, atau senjata dilihat sekali dengan `intip.sh … --besar` begitu isinya jadi (langkah 6), jangan menunggu akhir. Gambar kecil tidak memperlihatkan tangan tembus benda, muka aneh, atau kaki melayang.
2. **Benda yang dipakai bersama berubah = semua adegannya dicek ulang.** Kapal, pesawat, tokoh, kerusakan, cahaya, dan fungsi di kit dipakai banyak adegan. Potret satu detik dari **setiap** adegan yang memakainya, bukan hanya adegan yang sedang dikerjakan.
3. **Sesudah perbaikan kecil, cek adegan itu dan sambungannya saja**: `intip.sh` di adegan itu, di detik terakhir adegan sebelumnya, dan detik pertama adegan sesudahnya, lalu `cek-gerak.cjs <EP> --lembar <adegan,…>`. Gerbang lengkap (langkah 9) tetap dijalankan sekali lagi pada versi terakhir yang ditonton user.
4. **Cek per adegan, centang, jangan diulang** (user, 27 Des: "udh lu ceklist"). Begitu satu adegan jadi atau diubah, cek adegan itu saja:
   - `intip.sh <EP> "<detik adegan itu>" --besar`;
   - `cek-gerak.cjs <EP> --lembar <adegan>`;
   - `cek-tembus.cjs <EP> --adegan <nama> --tangan 48`.
   Lihat gambarnya, lalu beri tanda ✓ di baris adegan itu di `rencana.md`. Adegan yang sudah ✓ tidak dipotret lagi, kecuali diubah atau kena aturan no. 2. Gerbang akhir (langkah 9) cukup dibaca teksnya.

## 3b. Cegah tembus: tabel "Orang dan jarak" di `rencana.md` (wajib 056 ke atas)
Satu baris per orang per adegan, dicek `cek-alur.py`. Kolom pertama nama orang, bukan nomor.

| Orang | Adegan | Gerak | Tempat | Benda terdekat | Jarak (m) |
|---|---|---|---|---|---|
| penembak | 3 | ⚔berdiri-bidik | luas | tembok karung | 1,6 depan |
| pilot | 4 | tripo:sit + duduk | sempit: lorong-pengebom-43 duduk[0] | - | - |
| - | 5 | - | - | - | - |

- Jarak harus lebih besar dari kolom **Ruang** gerak itu di `PUSTAKA-GERAK.md`, kecuali yang memang disentuh: `+ duduk`, `+ pegang`, atau fungsi `raih.js` (`+ pijak`, `+ tekuk`, `rangkak`).
- Ruang sempit (kokpit, kapal selam, parit, kabin): titik dari `node motion/tools/titik.mjs <kunci>`, gerak duduk atau pegang; gerak berayun bebas ditolak. Ruang buatan sendiri: tulis `tanpa titik stok`.
- Sebelum juri lembar kasar (055 ke atas): `node motion/tools/cek-tembus.cjs <EP> --potret 16` harus NEMBUS 0, kalau tidak `juri.py siap` berhenti. Cara mengecualikan salah lapor ada di kepala alat itu.

## 4. Yang membuat lama, jangan diulang
- Potret satu detik per perintah. `intip.sh` memotret 6–12 detik sekaligus, sekitar setengah menit.
- Menulis ulang peluru, selongsong, rel kamera, jam, ledakan, air, asap, tanah, pohon. Semuanya ada di kit.
- Memoles adegan 1 sampai sempurna sebelum adegan lain ada.
- Membaca seluruh dokumen, atau mencetak berkas data dan `index.html` ke chat.
- Menjalankan gerbang lengkap tiap habis perbaikan kecil. Cukup sesudah semua adegan jadi, dan sekali lagi pada versi terakhir.
- Membuat sesuatu yang sudah ada. **Aturan user (27 Des): pakai yang sudah ada dulu, wajib; yang benar-benar tidak ada baru dibuat.** Membuat baru boleh, asal sudah dicek:
  - Benda: `qa/eps<NNN>/ASET-<NNN>.md` → `tools/forma/stok-cerita.mjs`, `stok-alutsista.mjs` (3.606), `stok-perang.mjs` → `ls assets/forma | grep <kata>` (pulau, pantai, dermaga, hutan, gurun, …). Aset baru ikut `tools/forma/PANDUAN-ASET.md`.
  - Dunia: laut, ombak, buih, asap, api `motion/kit/laut.js`; langit dan awan `langit.js`; tanah, rumput, pohon, sungai, jejak `alam.js`; medan tempur `medan.js`; daun `vegetasi.js`; air, es, medan prosedural `lingkungan.js`; ledakan dan tembakan `efek.js`; air di dalam ruang `genang.js`. Teksturnya di `assets/alam/` dan `assets/langit/`.
  - Orang: tentara stok (`tentara.json`, `engine/pasukan-perang.js`), 20 tokoh `engine/orang-tripo.js`, 62 tokoh `engine/orang-tambahan.js`, barang di tangan `engine/barang-tangan.js`. Yang tidak ada diracik dari komponen (`ragam-tripo.js`, laci `orang-tripo.js`); tokoh stok lama tidak diubah.
  - Gerak: `motion/PUSTAKA-GERAK.md` → `motion/kit/raih.js` → baru memutar tulang sendiri.
  - Sudut kamera dan suasana: `node katalog/katalog.cjs cari --jenis kamera <kata>` / `--jenis suasana <kata>` → `RK.<nama>` dan `RS.pasang()` + `suasana.py latar()`. Semuanya sekaligus: `node katalog/katalog.cjs cari <kata>`.
  - Selesai episode: `motion/tools/cek-panen.py <EP>`, salin yang layak ke `motion/kit/` (lihat `PESAN-SESI.md` no. 8).

- Jebakan yang memakan waktu di 043:
  - Sesudah gerak lambat, jam dunia tertinggal dari narator. Semua kejadian di adegan sesudahnya memakai `JW(kt(…))` atau `JW(tl(…))`, kalau tidak ledakannya tidak muncul. Untuk `sfx.py` baliknya: cetak waktu dalam jam narator dari adegannya (`WAKTU()` di `scene.ed` 043, simpan jadi `waktu.json`), jangan disalin tangan.
  - `kt('=kata')` tanpa nomor selalu mengambil kemunculan **pertama**. Cek kata yang diucapkan lebih dari sekali ("around", "biggest").
  - `adegan(t)` mengembalikan nomor, bukan nama. Untuk angka di layar dan guncangan pakai `ADEGAN[adegan(t)][1]`.
  - Mencari sudut kamera di tengah kapal: coba 5–6 calon sekaligus. Isi satu `RR()` dengan calon berbeda tiap 0,4 detik, `intip.sh` sekali, pilih yang terbaik.
  - Anjungan yang ikut oleng bergeser sampai 0,8 m dari kamera dunia: orang yang "hilang" biasanya cuma keluar bingkai.
  - `EFEK.air` dekat kamera: cangkang kejutnya terlihat seperti gelembung. Sembunyikan mesh bernama `kejut` di adegan itu.
  - `cek-gerak.cjs --lembar` jangan tiga sekaligus (memori habis dan dua mati diam-diam). Satu per satu di latar belakang, dengan `--fps 4`.
  - Buih `LAUTU.uK1` dihitung dari lambung yang lebih lebar daripada haluan kapal perusak. Kamera dekat haluan: kecilkan setengah panjangnya (043 memakai 40, bukan 57), kalau tidak buihnya jadi lembaran putih yang lepas dari kapal. Kelihatannya baru di `intip.sh --besar`.
  - Data aset di atas 30 MB dipecah otomatis oleh `bangun-pub.py` (`glb-data-2.js`), karena artefak menolak berkas di atas 32 MiB. Terbitkan **semua** berkas di folder pub.
  - Kalau `cek-campur.py` masih menghitung sampel pecah, ulangi `suara.sh` dengan `PLAFON=.90` di depannya.

## 5. Yang membuat hasilnya setara patokan
- **Satu kalimat = satu kata kerja yang kelihatan dilakukan.** Penonton ada di tempat kejadian, bukan melihat model kapal berputar.
- **Kamera punya alasan** dan jarang melihat benda dari jauh terlalu lama. Dalam dan luar bergantian.
- **Akibat menetap:** lubang, api, dan kerusakan ikut sampai adegan akhir.
- **Tiap dentuman kelihatan sumbernya** pada detik yang sama, dan yang terbesar jatuh tepat saat waktu kembali normal.
- **Orang bekerja**, bukan berdiri. Laut dan langit tidak kosong.
- Asap `asapTerus` minimal 200 gumpalan supaya tidak bintik-bintik. Subtitle tidak menimpa muka atau orang utama.
- Kapal, pesawat, dan peluru tidak berhenti di udara dan tidak saling menembus.
- Tanpa bendera, lambang, atau logo; tokoh bernama hanya dari belakang atau siluet; luka dan jenazah tidak diperlihatkan; efek layar tidak disentuh.

## 6. Merevisi episode di container baru
`motion/tools/siapkan.sh <EP>`, lalu `python3 motion/tools/ep-urai.py <EP>` mengembalikan `ep.src`. Ubah, `intip.sh`, gerbang, `simpan.sh`. Hanya bagian yang diminta user yang berubah.

## Kena limit pemakaian
Commit + push tiap satu tahap selesai, supaya sesi yang berhenti di tengah tidak kehilangan kerja. Kalau disuruh lanjut: cek `git status`, simpan dulu, lalu teruskan dari titik terakhir. Sesi induk menjalankan **paling banyak 5 sesi episode bersamaan** (26 Des: 11 sesi sekaligus kena limit 5 jam semua).
