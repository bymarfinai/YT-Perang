> **ARSIP (27 Des 2026), aturannya tidak berlaku lagi.** Yang berlaku: `motion/PANDUAN.md`. Disimpan sebagai jejak dan rujukan catatan episode lama.

# Serah-terima: Opa Jenderal versi "Sejarah 3D Sinematik" (motion-format)

**Mau membuat episode baru? Baca §4b (pelajaran 039) dan §4d (pelajaran 041 + daftar cek) lebih dulu.** Contoh yang disetujui user: 039, 041, dan 042.

Dokumen ini untuk sesi baru. Baca sampai habis sebelum mengubah apa pun.
Ditulis 10 Des 2026, setelah batch 1 (001 & 002) selesai dan dinilai **kualitasnya jauh di bawah 007**.

---

## 1. Tujuan

Mengubah episode 001–023 seri *Opa Jenderal* ke gaya **Sejarah 3D Sinematik** (skill motion-format, resep `sejarah-3d`), 9:16.
- Pakai VO asli: `episodes/NNN/voice.mp3` + `episodes/NNN/words.json`, digeser +0,4 dtk.
- Hasil yang ditunjukkan ke user: **pratinjau HTML yang bisa diputar**, bukan MP4.
- Pratinjau punya daftar adegan (bab) dan bar detik yang bisa digeser (`motion/tools/bangun-pub.py`).

## 2. Aturan tetap (jangan dilanggar)

**Repo dan git**
- Repo `bymarfinai/YT-Perang` **publik**: jangan commit API key atau data pribadi.
- Commit dan push hanya di branch kerja sesi. **Jangan buat PR atau merge kecuali user minta.**
- Jangan commit binary/program Forma. Skrip `.forma` dan hasil `.glb` boleh, sesuai `docs/STYLE-GUIDE.md` §19.
- **Lisensi skill motion-format melarang membagikan skill, sebagian atau seluruhnya.**
  - Jangan commit kode skill atau zip-nya.
  - Adegan disimpan sebagai diff `scene.ed` terhadap template skill, lewat `motion/tools/simpan.sh`.
  - Kit kita sendiri (`motion/kit/`) boleh di-commit.

**Isi video**
- **Jangan ubah efek layar** (bloom, butiran/grain, vignette, tilt-shift, dll.) tanpa persetujuan user.
  - Kabut dan palet dianggap isi adegan, jadi boleh diubah.
- Tidak boleh ada logo, merek, simbol rezim, atau tiruan desain milik pihak lain. Semua kendaraan dan seragam generik, tanpa lambang atau nomor.

**Konsep "Opa di meja perang"**
- Opa tampil kira-kira 15–35% dari durasi.
- Opa selalu berjalan masuk dan keluar, tidak pernah muncul tiba-tiba.
- Tokoh sejarah tampil sebagai pion di peta meja.
- Adegan luar ruang yang realistis hanya menampilkan manusia sebagai siluet jauh.
- Tidak ada Opa di topik kelam.

**Suara**
- SFX: synth seri buatan sendiri (`engine/sfx.js`, resep `motion/episodes/NNN/sfx.mjs`, dirender dengan `motion/tools/sfx.mjs`).
- Jangan habiskan kredit ElevenLabs tanpa persetujuan. Jangan minta atau menulis API key.

**Episode baru (004 dst., alur cepat)**
- `python3 motion/tools/kata-ep.py <EP>` → `output/mf/<EP>/kata.js` dari `episodes/<EP>/words.json` (+0,4 dtk, ejaan fonetis dikembalikan lewat `meta.json` fix).
  Ejaan lisan beberapa kata digabung lewat `motion/episodes/<EP>/gabung.txt` (baris `Si Ai Ei => CIA`).
- Tulis `output/mf/<EP>/ep.src` (bagian `//@@JUDUL`, `//@@GAYA`, `//@@BODY`, `//@@KEPALA`, `//@@PALET`, `//@@ISI`) + `motion/episodes/<EP>/glb.txt`.
- `python3 motion/tools/ep-rakit.py <EP>`: kerangka (renderer, kabut, langit, pasca, kit vegetasi/kendaraan) diambil dari scene.html 003 hasil `siapkan.sh`,
  lalu kit `forma`, `lingkungan`, `seri` disisipkan, glb-data + vo disalin, `mf.py rakit`. Kode template skill tidak pernah masuk repo.
- `motion/kit/seri.js`: DUNIA, meja perang + `kertasMeja`/`lukisKertas`/`lukisDarat` (peta), `mapProyek(judul, stempel)`, `buatTokoh`, pose seri,
  `tokoh()`/`opaMeja()`, kamera `geser/orbit/ikut/mejaLebar/mejaPeta/mejaDekat`, `buatAsap/semburAsap`, `LABEL`, `JUDUL`, `gambar(t)` via objek `EP`.
- Simpan: `motion/tools/simpan.sh <EP>` (scene.ed); SFX: `node motion/tools/sfx.mjs <EP> x.wav` → ffmpeg mp3 128k → `assets/audio/sfx-NNN.mp3`.

**Komunikasi**
- Bahasa Indonesia santai.
- Selalu tunjukkan gambar sebelum/sesudah dan pratinjau HTML.

## 3. Status

| Episode | Status | Catatan |
|---|---|---|
| 007 Pulau Run | selesai, kualitas acuan | SFX perlu di-remix (sudah dijanjikan). `meta.json` 007 basi |
| 001 Czech Hedgehog | **Gerbang 3 disetujui** (Des 2026) | `munchen` sudah diganti konsep A (peta meja digunting), SFX baru |
| 002 Ghost Army | **Gerbang 3 disetujui** (Des 2026) | aset karet + buldoser baru, kamera dirombak, map rahasia berisi, SFX baru |
| 003 Great Panjandrum | Gerbang 1 & 2 disetujui · **Gerbang 3 (animasi + SFX) menunggu persetujuan** | 5 aset Forma baru (`kit-sejarah.mjs`), pantai Westward Ho!, api/asap roket, peta Selat Inggris |
| 004 Ghost Tape No. 10 | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | hutan malam LING, heli/kapal patroli/corong + gelombang suara, ruang rekam, arwah; slug `97f890ad-615e-4900-8a2c-33075545b918` |
| 005 Project Azorian | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | laut lepas (shader ombak), Glomar Explorer + kapal pengawas, dasar laut LING + bangkai terbelah (bidang potong), capit Clementine, kantor Hughes, aula pers, meja: peta Pasifik, mesin capit mini, uang, model kapal; slug `712e5773-cae8-4f4d-81be-66d86ab4f34c` |
| 006 Emu War | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | ladang gandum LING, 100 emu Forma berlari, truk-30 + senapan Lewis, selongsong, meja: peta Australia Barat, mobil pemadam mainan vs ayam; slug `4e7c29ef-3545-45a7-93d1-527570e1730c` |
| 008 Kryptos | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | halaman markas (patung-sandi + 192 kartu cahaya di balik huruf, kolam, granit Morse, mawar kompas), arsip museum (rak besi, kardus, kertas K4 disamarkan, segel 2075), ruang lelang (layar LOT, palu), studio Sanborn; meja: map K1–K4, TTS + laci guru, patung S mini; slug `38a24cc6-cea9-4004-8a8e-1d830053c820` |
| 009 F-117 Nighthawk | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | gurun senja (hangar, menara, gudang radar, jet bersegi + 12 berkas radar memantul), lab komputer 70-an (papan rumus, 4 lemari pita), malam Serbia (peluncur rudal 2 tahap, truk radar, cincin radar, pintu bom menyala, ledakan, parasut); meja: cetak biru + berlian, CRT radar + kelereng, lemari petak umpet; slug `9d1a84dc-7888-47aa-9c0e-60afd1a6213e` |
| 010 Bom Kelelawar | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | pangkalan gurun (barak kayu ×3, tangki BBM ×2, truk, pesawat, hangar + meja kerja tabung bom & peti pendingin, 5 titik api), gua senja + 700 siluet kelelawar spiral + 2 penangkap berjaring, ruang praktik dokter gigi (kursi gigi rinci, surat, poster gigi); meja: kelelawar + kapsul bom, kota kayu mini 12 rumah terbakar, 4 map berstempel, anjing mainan + sandal; slug `032daed8-9f72-45fc-a5ee-763a248f87d4` |
| 011 U-2 dan UFO | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | ladang senja (rumah ladang, tiang telepon, lentera, warga) + kilau perak di langit, landasan gurun (U-2 lepas landas, roda pogo jatuh), stratosfer senja (U-2 + pesawat penumpang), aula pers (podium, papan 3 penjelasan, kilat kamera); meja: penggaris ketinggian km, tumpukan laporan + grafik, tabel laporan × jadwal berbenang, map RAHASIA/DIAKUI, rumah mini + senter loteng + kardus, studi 1997, piring UFO mainan; slug `24a04a6b-252e-481d-910a-b48980d5b4b3` |
| 012 Operation Northwoods | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | tanpa reka adegan teror: ruang perang (meja rapat panjang + peta Karibia di meja & dinding, pin, asbak berasap, mesin tik + memo naik, lampu gantung), kantor menteri (map diserahkan & didorong balik), ruang arsip (39 rak besi, kardus NORTHWOODS 1962 dibuka); meja: peta Karibia + panah ke Soviet, memo daftar ide + stabilo, bidak pangkalan/kapal/kota bercincin putus-putus, memorandum bertanda tangan + stempel NYATA, surat sakit SAYA SENDIRI + termometer + pena, map DIBUKA 1997; slug `c974e012-83d7-47de-9ac5-1261026bf06a` |
| 013 Peta Kabur di Papan Permainan | **pratinjau penuh menunggu persetujuan** (dibuat mandiri, Des 2026) | kamp tawanan malam bersalju (6 barak kayu, pagar kawat 13 segmen, 2 menara jaga + lampu sorot, salju turun), barak dalam (ranjang susun, kompor, lentera, papan berkantong rahasia), kantor MI9, pabrik cetak (2 mesin cetak berputar, gulungan sutra); meja: peta kertas berisik/robek/basah, kain peta sutra berkibar, papan EDISI KHUSUS + isi kantong (peta, kompas, gergaji, uang asli), paket amal vs Palang Merah (tulisan saja), titik merah parkir bebas, kue berisi kunci serep, map RAHASIA, kartu bebas dari penjara; slug `9ae863b5-b3b1-4d6b-9177-ebe0ff013f1d` |
| 014 Project Pigeon | selesai: lab Skinner, hidung terpotong 3 merpati, vote 2 dari 3, museum; potret tanpa error, cmp SAMA | https://claude.ai/artifact/FJ8cfLe9zjYNA1N76yBat1 |
| 016 Chicken Tax | selesai: pelabuhan + roro, peternak berspanduk, kantor 1963, pabrik van, penghancur kursi, sepatu bertali; potret tanpa error, cmp SAMA | https://claude.ai/artifact/3xy8GGNwwUwyiRe7mPuyTy |
| 017 SR-71 Blackbird | selesai: landasan gurun bertetes + nampan, hangar berperancah, stratosfer (panas kulit, tanker, 6 rudal), meja titanium/panel merapat/JP-7/celana XXL; potret tanpa error, cmp SAMA | https://claude.ai/artifact/QmJ7MQAipRSqFRBsJxGBHJ |
| 018 Project Habakkuk | selesai: Atlantik (kapal es 600 m, konvoi ditorpedo kapal selam), kantor Pyke, aula Quebec (pistol, es pecah 46 keping, peluru memantul), danau Kanada + prototipe, meja peta celah/baja/palu/pykrete/uji leleh/rumah es; potret tanpa error, cmp SAMA | https://claude.ai/artifact/Jmra9ZgLTe7qx62WUnGXTX |
| 019 The Thing (Great Seal) | selesai: jalan Moskow siang/malam (fasad eropa, truk pemancar + antena, gelombang ke jendela & pantul), aula pelajar menyerahkan ukiran, ruang dubes (ukiran di dinding, detektor jarum diam, peralatan khusus 1952), meja sinar-X/baterai-kabel dicoret/garis waktu 7 tahun/e-money/THE THING; potret tanpa error, cmp SAMA | https://claude.ai/artifact/LYPQYjnmFG3uaJWXEZfcXi |
| 020 Dazzle Camouflage | selesai: Atlantik 1917 (kapal dazzle, kapal selam + periskop naik, kargo kelabu, laut terbuka), studio Wilkinson (kuda-kuda + lukisan, meja putar model kelabu → dazzle), pandangan lingkar periskop, torpedo meleset di belakang buritan, armada dazzle; meja peta 8 kapal tenggelam/kuas + 3 pola/skema bidikan/laporan BELUM PASTI/zebra & singa; potret tanpa error, cmp SAMA | https://claude.ai/artifact/2czdgwp3F18WertMZaYrdi |
| 021 Ekranoplan | selesai: Laut Kaspia (ekranoplan 92 m generik + huruf KM, semburan jejak, bantalan efek darat + garis aliran), dermaga (pesawat besar pembanding 92 m vs ±70 m, derek, gudang radar + berkas menyapu), biro Alekseyev (papan gambar + cetak biru), jatuh senja 1980 + tenggelam; meja foto satelit RAHASIA/timbangan 544 TON/3 kartu tebakan/papan selancar; kata-ep.py: token ejaan kosong dilebur; potret tanpa error, cmp SAMA | https://claude.ai/artifact/RgfNHLpsoVTAk85xUTqphT |
| 022 Terowongan Berlin | selesai: terowongan sadap (5 ruas Forma, ujung ruas tengah dipotong; penggali + muka galian, siluet merah, ruang sadap + denyut sinyal, tentara bersenter + wartawan berkilat), Berlin 1954 (rumah Barat/Timur, jalur + pagar perbatasan, menara jaga, kabel & garis terowongan 450 m tembus tanah, gudang radar), dok malam (truk + karung), ruang rekam (pemutar pita), rapat London (sorot ke Blake), dua kamar lubang dinding; meja penampang/map OPERASI GOLD RAHASIA-BOCOR/pita ASLI/sekop mini; potret tanpa error, cmp SAMA | https://claude.ai/artifact/VrHpRfUphE5T8Tahfv39HQ |
| 023 Project Stargate | selesai: ruang paranormal (meja berlampu, pemandang + jendela pikiran ungu dengan laut & kapal selam mini, amplop koordinat, 3 sketsa digores pensil), barak kayu di bawah hujan (700 tetes, genangan, atap bocor menetes ke ember + riak), ruang evaluasi (tumpukan laporan, cap TIDAK BERGUNA, grafik BERGUNA: 0); meja LAPORAN INTELIJEN/map STARGATE RAHASIA-DITUTUP/3 kartu TARGET/sketsa vs FOTO TARGET + MIRIP?/uang ± $20 JUTA/bola kristal + kunci motor + kalender 1975→1995; potret tanpa error, cmp SAMA | https://claude.ai/artifact/7ch6g33CyYb5uwAFsYvma3 |

Pratinjau (artefak claude.ai, privat milik user):
- 001: slug `f51d4728-e112-4379-99a3-57ce09d1c1a0`
- 002: slug `0ad62eb2-773e-4cf0-80b0-d70af1692609`
- 003 lembar aset Gerbang 1: slug `e12894bd-a6d1-4d04-becd-8ce5628428b1`
- 003 storyboard Gerbang 2: slug `1ca3916f-4157-4d8a-831c-7122c9167788`
- 004 pratinjau penuh: slug `97f890ad-615e-4900-8a2c-33075545b918`
- 005 pratinjau penuh: slug `712e5773-cae8-4f4d-81be-66d86ab4f34c`
- 006 pratinjau penuh: slug `4e7c29ef-3545-45a7-93d1-527570e1730c`
- 008 pratinjau penuh: slug `38a24cc6-cea9-4004-8a8e-1d830053c820`
- 009 pratinjau penuh: slug `9d1a84dc-7888-47aa-9c0e-60afd1a6213e`
- 010 pratinjau penuh: slug `032daed8-9f72-45fc-a5ee-763a248f87d4`
- 011 pratinjau penuh: slug `24a04a6b-252e-481d-910a-b48980d5b4b3`
- 012 pratinjau penuh: slug `c974e012-83d7-47de-9ac5-1261026bf06a`
- 013 pratinjau penuh: slug `9ae863b5-b3b1-4d6b-9177-ebe0ff013f1d`
- 014 pratinjau penuh: slug `73c44734-7fd0-4227-aeb7-2b3e94c9a262`
- 016 pratinjau penuh: slug `1802c5e7-eff8-496e-bff2-bb4ebe21b8fc`
- 017 pratinjau penuh: slug `c071758c-40ea-4448-a072-4d9b565a1b01`
- 018 pratinjau penuh: slug `8feea1f3-f918-41db-bc06-b7df21872702`
- 019 pratinjau penuh: slug `9e3f7fe5-17c3-40b0-a771-d7ec001256f1`
- 020 pratinjau penuh: slug `0d1fb01c-ccc3-4a59-95e9-ad755953ad9d`
- 021 pratinjau penuh: slug `c7e4fab5-4599-4d00-9dba-4f46f431b086`
- 022 pratinjau penuh: slug `e9a1b104-3ec1-4540-bab3-bfc3e59327b7`
- 023 pratinjau penuh: slug `35929337-6104-429a-9b65-2986c39de624`
- 003 pratinjau Gerbang 3: slug `b667699b-2533-4f70-81ff-14b82d0d9d90` (SFX sintetis `sfx.mjs`, tanpa kredit ElevenLabs)

Untuk menerbitkan ulang: `list_files` dulu untuk ambil versi, lalu `publish_files` dengan `as: index.html`.

## 4. Kenapa batch 1 jauh di bawah 007 (pelajaran)

Penyebabnya **bukan "skill gabungan"**. 007, 001, dan 002 dibuat dengan skill dan template `sejarah-3d` yang sama.

1. **Contoh bawaan template `sejarah-3d` adalah kapal yang sudah dipoles.** Lambung loft, layar berbilah, shader laut, armada, dan koreografi kamera sudah ada. 007 bercerita tentang kapal, jadi aset utama dan kameranya tinggal disesuaikan. 001/002 butuh tank, truk, buldoser, dan landak baja yang dibuat dari nol dengan cepat.
2. **Batch terlalu besar.** Ada 11–12 adegan per episode, ditambah konsep meja Opa dan pion, dan dua episode sekaligus. Waktu per adegan jadi tipis.
3. **QA hanya dari lembar potret kecil.** Objek terpotong di tepi layar, kamera terlalu dekat atau terlalu tinggi, dan foreground penuh rumput lolos tanpa ketahuan.
4. **Aturan resep dilanggar.**
   - "Satu benda fisik utama per adegan."
   - "Objek harus terlihat UTUH minimal sekali, sudut serong ¾ agak tinggi."
   - "Benda panjang jangan diambil dari samping lurus."
5. **Kabut 10–40× lebih tebal dari 007** sempat membuat semuanya pucat. Sudah diperbaiki: `kd` sekarang di kisaran .0013–.0055. Pakai patokan ini.

### 4b. Pelajaran 039 Lost Battalion (hasilnya disetujui user, 25 Des 2026)

Status episode 024 ke atas ada di `AGENTS.md` §6. Rincian revisi: `qa/eps039/REVISI.md`.

1. **Tentara:** episode perang memakai tentara stok kita (`tentara.json` + `motion/kit/tentara.js`), bukan tokoh lama. User menegur waktu draf pertama belum memakainya.
2. **Bagian hitam dicari di semua adegan**, bukan hanya di yang dikeluhkan. Penyebab yang pernah terjadi:
   - bayangan benda dekat kamera jatuh ke tanah → `castShadow = false` untuk kertas dan tangan POV;
   - kamera melihat ke bawah tepi meja peta → geser kamera;
   - lubang atau ruang tertutup → naikkan cahaya isi (`isi`, `hem`) suasana itu;
   - peneduh teks di latar terang → tipiskan `.selubung` khusus episode itu;
   - aset luar dengan normal bilangan bulat → `formaPolos()` di `motion/kit/forma.js`.
   Semuanya isi adegan. Efek layar tetap tidak boleh diubah tanpa izin.
3. **Tangan dan benda yang dipegang** diukur, tidak cukup dilihat: lihat `docs/GERAK-3D.md`, "Tangan dari dekat".
4. **SFX perang:** satu `boom` tidak cukup, karena tenaganya di nada rendah yang tidak keluar di speaker HP.
   - Lapis tiap ledakan: `boom` + `flak` + `bigGun` + `rumble`; tembakan pakai `gun` beruntun. Contoh: `ledak` dan `rentet` di `motion/episodes/039-lost-battalion/sfx.mjs`.
   - Tembakan terbesar ditaruh di jeda kalimat.
   - Urutan: `sfx.mjs` → `sfx-heboh.sh <wav> <vo> <mp3> 9` → `cek-campur.py`; di adegan `vol: 1`.
   - Kalau efek sudah lewat `sfx-heboh.sh`, ubah volumenya di sana, bukan di adegan: peredamnya dihitung dari hubungan efek dan narator.
5. **VO asli:** `ep-rakit.py` mengganti `vo.mp3` lama kalau isinya berbeda. Waktu kata Inggris dari `sejajar-vo.py`. Sesudah VO masuk, semua adegan dipotret ulang karena waktunya bergeser.

## 4d. Pelajaran 041 (25 Des 2026): wajib untuk semua episode sesudahnya

Versi pertama 041–048 (sesi lain) ditolak user: pesawat menembus kapal, pesawat berhenti di udara, aset hilang, suara tidak nyambung, cara bercerita beda dengan 039. Sebabnya: potret diam tidak menangkap gerak, dan delapan episode dikebut tanpa dilihat user. 041 lalu dibuat ulang dari nol, direvisi (macet, laut dan langit kurang, kotak hitam), dan **disetujui user 26 Des 2026**.

**Daftar cek sebelum pratinjau ditunjukkan ke user:**
- [ ] `motion/tools/gerbang.sh <EP> <folder pub>` lulus: titik rusak 0, tidak ada shader baru saat main, tidak ada galat
- [ ] setiap temuan gerak dari gerbang itu dibetulkan atau dijelaskan
- [ ] lembar gerak (`cek-gerak.cjs <EP> --lembar`) semua adegan dilihat satu-satu
- [ ] adegan yang ada laut, langit, api, atau asap dilihat ukuran penuh, bukan cuma lembar kecil
- [ ] `cek-campur.py`: narator tidak kalah oleh efek suara
- [ ] tidak ada benda yang menembus benda lain, terutama tangan, pesawat di geladak, dan tali
- [ ] tidak sepi (no. 15): tiap `SENDIRI`/`KOSONG` dari `cek-orang.cjs` punya alasan di papan, dan tiap orang kelihatan mengerjakan sesuatu
- [ ] suara seheboh 041 (no. 16) dan tiap dentuman kelihatan di gambar pada detik yang sama (no. 17)
- [ ] ending tidak gantung (no. 14): cerita terjawab, gambar terakhir selesai bergerak, suara tidak putus
- [ ] bilang jujur ke user apa yang belum dicek; kelancaran di perangkat user tidak bisa diukur dari mesin kita


1. **Satu episode, lalu berhenti.** Tunjukkan pratinjau ke user dan tunggu jawabannya sebelum mulai episode berikutnya. User sedang tidur bukan izin untuk lanjut.
2. **Cek gerak wajib**, sebelum pratinjau:
   - `node motion/tools/cek-gerak.cjs <EP>`: benda yang berhenti mendadak, hilang, muncul, atau meloncat di dalam layar. Tiap temuan dibetulkan atau dijelaskan.
   - `… --lembar [adegan,…] --fps 4`: lembar gerak tiap adegan, **dilihat satu-satu**. Yang ketahuan di 041 cuma dari sini: tiang lewat di depan kamera, laut di dalam tangki, gagang telepon tidak terpegang, bom tidak terlihat.
3. **Cara bercerita mengikuti 039:**
   - penonton ada di tempat kejadian, dan satu kalimat = satu kata kerja yang kelihatan dilakukan;
   - akibat menetap: bangkai, lubang, dan kerusakan di satu adegan masih ada di adegan berikutnya;
   - kamera punya alasan (ikut bom jatuh, keluar lewat jendela), dan penutup memperlihatkan arti kalimat terakhir.
4. **Benda bergerak lewat garis yang terus maju** sampai keluar layar. Jangan menjepit waktunya (`clamp`) selama masih terlihat.
5. **Yang bergantung pada tangan tokoh** (selang, kabel, semprotan) dihitung sesudah `pose()`, dengan `A.root.updateMatrixWorld(true)`.
6. **Benda yang dipotong lewat `discard`** perlu `customDepthMaterial` dengan potongan yang sama, kalau tidak bagian yang tidak terlihat tetap menjatuhkan bayangan. Untuk `InstancedMesh`, kalikan `instanceMatrix` dulu.
7. **Kotak hitam yang melebar di layar = titik rusak (NaN)** yang disebarkan pengabur cahaya. Di mesin kita sering tidak kelihatan, di kartu grafis penonton jadi hitam.
   - Wajib `node motion/tools/cek-titik.cjs <EP>` sampai 0 temuan. Alat ini meniru kartu grafis paling ketat dan menyebut bahan sumbernya.
   - Penyebab yang pernah terjadi: normal kosong (isi dengan (0, 1, 0)), dan `pow()` dari angka minus tipis di laut saat kamera melihat lurus ke bawah. Di shader, selalu `pow(max(x, 0.), …)`.
   - `seri.js` punya pengaman yang menahan titik rusak supaya tidak melebar. Sumbernya tetap harus dibetulkan.
8. **Suara:** pakai `motion/kit/racikan.py` (kejadian berlapis siap pakai), `suasana.py`, dan `suara.py` (cari: `node katalog/katalog.cjs cari --jenis suara <kata>`; butuh venv numpy + scipy di luar repo), contoh `motion/episodes/041-tanker-ohio/sfx.py`. Tiap bunyi menempel ke kejadian yang terlihat, benda yang lewat pakai `lewat()`. Sesudahnya tetap `sfx-heboh.sh` lalu `cek-campur.py`.
9. **Laut, asap, api, semburan air:** `motion/kit/laut.js`, jangan membuat lagi dari nol. Pasang `/*@KIT langit*/` tepat sebelum `/*@KIT laut*/`, karena laut memantulkan awannya.
   - Langit lain: `panggang-langit.py langit <nama> …` (awan-<nama>.webp), pilih dengan baris `// langit: <nama>` di ep.src. Arah, kepekatan, dan terangnya per adegan lewat `AWANU.uAwan`.
   - Benda tepat di bawah permukaan (torpedo): `LAUTU.uSosok`, bukan mesh yang ditenggelamkan. Ombak melengkung, jadi benda lurus akan timbul-tenggelam.
10. **Pratinjau macet** hampir selalu karena shader dirakit saat adegan pertama kali muncul, bukan karena jumlah segitiga.
   - Kunci `customProgramCacheKey` harus dipakai bersama oleh bahan yang kodenya sama. Jangan pakai uuid per bahan: 041 sempat punya 84 program, sekarang 55 (039: 39). Cek `REN.info.programs.length`.
   - Noise dibaca dari tekstur (`derau()` di `langit.js`), jangan dihitung berlapis per titik.
   - `bangun-pub.py` menggambar semua adegan dulu ("Menyiapkan… %") dan menyesuaikan resolusi dengan layar (tombol Auto/HD). Render MP4 tidak terpengaruh. Pratinjau lama baru mendapatkannya kalau dibangun ulang.
11. **Suara narator:** 041 memakai Kokoro gratis (`motion/tools/vo-gratis.py`) dan user setuju tanpa Vincent. Untuk episode lain, tunjukkan dulu dengan suara gratis; ElevenLabs hanya dengan izin.
12. **Menyuruh sesi lain:** beri tahu cara berceritanya, daftar cek di atas, dan 039 + 041 sebagai contoh. Sesi yang hanya diberi naskah dan daftar alat menghasilkan video yang ditolak user.
13. **Kapal dibelah:** potong kapalnya sedikit di belakang isi tangki. Kalau pas di bidang yang sama, muncul garis hitam tipis.
14. **Ending tidak boleh gantung** (permintaan user, 26 Des). Diperiksa di naskah dulu, **sebelum** adegan dibangun:
   - **Cerita terjawab.** Tulis satu pertanyaan yang ditanam pembuka ("dok itu hancur tidak?", "mereka selamat tidak?"), lalu tunjuk kalimat yang menjawabnya. Tidak ada kalimatnya = gantung.
   - **Kalimat terakhir** salah satu dari dua: kenyataan yang membalik cerita (041: "She'd been sinking the whole time. She just got the job done first."), atau pertanyaan pendapat ke penonton (039: "what would you write back?"). Pertanyaan hanya boleh dipakai **sesudah** nasib orang dan hasilnya jelas, bukan untuk menutupi jawaban yang belum ada.
   - **Kalau naskahnya gantung:** jangan diam-diam ditambah dan jangan dibiarkan. Bilang ke user apa yang belum terjawab, usulkan **satu** kalimat penutup yang ada sumbernya, tunggu setuju, baru bikin VO dan adegan. Akhir "bersambung" hanya kalau user minta.
   - **Gambar terakhir** memperlihatkan arti kalimat terakhir. Kamera melambat sampai tenang, gerak orang dan benda selesai, tidak ada benda atau kejadian baru yang baru mulai.
   - **Waktu:** 3–5 dtk sesudah kata terakhir (039: 3,1; 041: 3,3), dicek otomatis oleh `cek-pub.cjs`. Musik dan efek memudar, tidak putus di tengah bunyi; dengarkan 5 detik terakhir. Kalau user minta penutupnya dipadatkan (048: 1,1 dtk), ikuti user; `cek-pub` boleh gagal di butir itu saja.
   - **Contoh gantung:** naskah lama 045 St Nazaire. Pembukanya bilang Inggris mau dok itu hancur, penutupnya hanya bilang bomnya telat. Nasib doknya tidak pernah disebut. Sudah dibetulkan 26 Des dengan satu kalimat ("And that dock was out of action for the rest of the war."); lihat `docs/NASKAH-PERANG-042-048.md`.
15. **Jangan sepi: tiap adegan diisi orang yang punya kerjaan** (permintaan user, 26 Des: "masa di deck cuma 1 org"). Di 041, 5 dari 17 adegan kosong dan 3 cuma satu orang, padahal stok tokoh kita banyak.
   - **Tulis di papan, per adegan: siapa sedang apa.** Tiap orang punya tugas yang menggambarkan situasinya, bukan berdiri jadi hiasan. Uji satu kalimat: "orang ini sedang ___ karena ___". Tidak bisa diisi = dibuang.
   - **Jumlah kira-kira** (patokan, bukan target; situasi yang menentukan):

     | Gambar | Orang yang kelihatan |
     |---|---|
     | Dekat, satu orang jadi fokus | 1–2 di depan + 2–4 bekerja di belakangnya |
     | Geladak, parit, jalan (jarak sedang) | 5–9, terbagi 2–3 kelompok kecil |
     | Kapal, pangkalan, atau medan dari jauh | 6–12 sosok kecil di posnya, supaya terasa ada penghuninya |
     | Ruang sempit (ruang mesin, kokpit, tank) | sebanyak pos yang memang ada di ruang itu |
     | Kerumunan, serbuan, sorakan | 15–30 |
   - **Tiga lapis:** depan (cerita utama), tengah (kerja yang mendukung), belakang (kehidupan kapal atau pasukan). Mereka bereaksi pada kejadian yang sama tapi tidak serempak: beda 0,2–0,8 dtk, beda gerak, beda arah pandang.
   - **Tidak lebay:** pelaku utama tetap paling jelas (paling besar, paling terang, atau satu-satunya yang bergerak ke arah lain). Orang lain tidak menutupi pelaku utama, label, atau subtitle, tidak menembus benda, dan tidak bertingkah lucu saat keadaan genting.
   - **Tidak kembar:** orang dengan resep sama tidak bersebelahan, dan salinannya memakai klip atau detik awal yang berbeda.
   - **Boleh sepi kalau sepinya itu ceritanya:** Murphy sendirian di atas kendaraan terbakar, kursi penembak yang kosong, laut sesudah kapal tenggelam, peta, benda dari dekat. Tulis alasannya di papan.
   - **Hemat:** satu resep orang ±2,3 MB di `tentara-data.js`, tapi salinannya (`tentara('a1', {benih: 2})`) gratis. 10–14 resep + salinan cukup untuk satu episode; yang jauh pakai salinan.
   - **Cek:** `node motion/tools/cek-orang.cjs <EP>` menghitung orang yang benar-benar kelihatan per adegan (ikut jalan di `gerbang.sh`). Tiap `SENDIRI` atau `KOSONG` harus punya alasan di papan.
   - Contoh memperbaiki 041 "tarik" (satu orang di haluan): dua orang mengulur tali tarik, satu memberi aba-aba tangan ke perusak, satu berlari membawa kabar, dua menengok air yang masuk di belakang.
16. **SFX 041 adalah patokan** (user, 26 Des: "udh keren jadi pertahanan harus sebombastis itu"). Episode berikutnya minimal seheboh itu:
   - Tiap ledakan berlapis (`ledak()`/`plume()`), didahului siulan pendek, dan suara lain disunyikan sesaat dengan `C.redam()` supaya dentumannya terasa besar.
   - Sesudah dentuman ada ekornya: tanah atau air yang jatuh kembali, gema, besi yang mengerang. Alas (mesin, angin, air) tidak pernah kosong.
   - Bandingkan dengan `motion/episodes/041-tanker-ohio/assets/audio/`, lalu tetap `sfx-heboh.sh` dan `cek-campur.py`.
   - **Volume akhir: patokannya 042** ("volume sudah pas", 26 Des). Urutan: `sfx-heboh.sh <wav> <vo> heboh.wav 5 0.4 0.80` → `sfx-naik.py <EP> heboh.wav <mp3> 3 5` → `cek-campur.py`. Puncak narator sekitar −2 dB, jangan mentok 0 dB, supaya ledakan punya ruang. Hasil 042: median 14,2 dB, 11 dari 191 kata di bawah 0 dB, tidak pecah.
17. **Tiap bunyi besar punya gambarnya** (user: "VFX bisa ditambahin biar mendukung"): `motion/kit/efek.js`, pasang `/*@KIT efek*/` sesudah `langit` dan `laut`.
   - `EFEK.bom` (kilat, gelombang kejut, tanah tersembur, gumpalan jatuh, asap), `EFEK.air`, `EFEK.moncong`, `EFEK.pelacak`, `EFEK.hujam`, `EFEK.ciprat`, `EFEK.guncang` untuk kamera. Cara pakai di kepala berkasnya.
   - Detik ledakan di `ep.src` dan di `sfx.py` harus sama. Jumlah besar dan kecil dibedakan: tidak semua dentuman sebesar mungkin.
   - Efek layar (bloom, grain, vignette, tilt-shift) tetap tidak disentuh.
18. **Tanah, rumput, pohon, dan air tawar:** `motion/kit/alam.js` (permintaan user, 26 Des), pasang `/*@KIT langit*/ /*@KIT medan*/ … /*@KIT alam*/`.
   - Isinya: tanah bertonjolan sungguhan, genangan becek, bekas ban/rantai/sepatu yang muncul tepat saat dilewati, kawah bom, rumput per helai kena angin, pohon fraktal 5 jenis, sungai mengalir dengan pantulan dan buih, partikel.
   - Contoh lengkap: `motion/episodes/uji-alam/` (adegan uji, bukan episode). Gambarnya di `assets/alam/`, dibuat `motion/tools/panggang-alam.py`.
   - `AL.pantul(cam)` paling akhir, sesudah semua tokoh dan kendaraan diatur. Hanya adegan yang ada airnya yang memakai `cermin: true`, karena dunianya digambar dua kali.
   - Kendaraan dan orang yang melewati alur dalam memakai `AL.pijak()`, supaya tidak melayang.
   - **Tidak lebay:** tidak semua tanah becek dan tidak semua adegan perlu sungai. Gurun, kota, atau geladak tidak memakai kit ini.
   - **Status kit alam dan efek: disetujui user (26 Des: "asli keren banget").** Pakai untuk adegan luar ruang dan ledakan di episode berikutnya, jangan membuat tanah, pohon, atau ledakan sendiri lagi. Tampilannya jangan diubah tanpa izin user. Pratinjau tiap episode tetap harus disetujui user. Episode yang sudah disetujui (039, 041, 042) tidak diubah tanpa diminta.
19. **Tiap cerita perang punya angka yang habis** (permintaan user, naskah urgensi dipilih 26 Des), dan slow motion jatuh di angka nolnya.
   - **Jamnya:** waktu, jarak, peluru, atau baterai. Disebut di 10 detik pertama, diingatkan 2–3 kali makin kecil (narasi, tulisan kecil di layar, detak yang makin rapat). Kejadian terbesar tepat di nol: detak berhenti, hening, baru meledak. Angkanya tidak dikarang.
   - **Slow motion: boleh dipakai.** Contohnya 042 (detik 46–48), yang disetujui user bersama seluruh episodenya (26 Des: "keren banget"; ia tidak memberi catatan khusus soal gerak lambatnya). Tepat saat waktu kembali normal harus ada kejadian yang kelihatan sebesar dentumannya, dan potongannya tanpa redup hitam (`EP.sambung`). Cara membuatnya: satu jam dunia `JW(t)` untuk semua benda, kamera dan narator tetap memakai `t`. Titik tiap episode: `docs/NASKAH-PERANG-042-048.md`, bagian "Slow motion".
   - **Satu kali per episode**, 1,5–2,5 dtk di layar, di jeda kalimat. Narator tidak pernah dilambatkan. Hitung tambahan detiknya sejak papan cerita.
   - **Tidak pernah sampai berhenti:** paling pelan sekitar 20% kecepatan, dan kamera tetap jalan normal. Benda yang diam di udara terlihat rusak (keluhan user di 041/042 lama).
   - **Satu waktu untuk seluruh dunia:** orang, peluru, asap, serpihan, air, dan guncangan memakai waktu lambat yang sama. Sesudahnya benda melanjutkan dari posisi terakhirnya, tidak meloncat.
   - **Harus ada yang enak dilihat:** selongsong, serpihan kaca, semburan air, salju, garis peluru. Tidak ada = tidak usah dilambatkan.
   - **Suara:** semua meredam rendah, hening sebentar, lalu dentuman terbesar tepat saat kecepatan kembali normal.
   - **Harus terasa, bukan cuma terukur** (keluhan user 26 Des di 043–046: "tidak ada slow mo nya"). Yang dilambatkan adalah benda yang tepat sebelumnya kelihatan cepat dan banyak: puing, percikan, peluru, orang berlari. Kapal yang memang sudah pelan atau satu benda kecil sendirian tidak terasa lambat, malah terlihat berhenti. Turun ke sekitar 17% selama paling sedikit 2 detik, mulai sesudah gerak cepatnya terlihat sekitar setengah detik, lalu kecepatan normal kembali bersama kejadian terbesar. Lihat sendiri lembar 8 gambar per detik dari 1 detik sebelum sampai 1 detik sesudahnya.
20. **Tokoh harus hidup dan menyentuh alatnya** (keluhan user 26 Des: "gerakan, org nembus, itu masih banyak yg off"). Sebabnya di 043–046: klip diam/duduk/menoleh cuma 3–7 detik, lalu membeku karena dipanggil dengan detik video; dan pemeriksaannya hanya potret diam.
   - `node motion/tools/cek-tembus.cjs <EP>` wajib dijalankan (sudah masuk `gerbang.sh`): orang nembus benda, melayang, bertumpuk, kaki meluncur, beku, kembar, dan ukuran gerak lambat. `--potret 16` memotret temuan terberat. Pembandingnya 042: 12 temuan ringan. Yang berat dibetulkan, bukan dijelaskan.
   - Alat ini tidak melihat: badan dan baju yang tebal, kerumunan instanced, benda menembus benda, dan **tangan kosong di depan alat**. Itu tetap dilihat di lembar gerak semua adegan (`cek-gerak.cjs <EP> --lembar --cepat`), bukan di potret pilihan.
   - Klip tenang sekarang bolak-balik otomatis (`motion/kit/tentara.js`). Mau tetap berhenti di gambar terakhir: `{tahan: true}` di `tentara.json`. Menoleh pelan: `tengok: [kiri/kanan, bawah]` di `.pose()`.
   - **Orang di depan alat harus memegangnya.** Duduk: `{duduk: {maju, tangan, kerja}}`. Berdiri: `{pegang: {tangan: [samping, tinggi, depan], kerja}}`. `kerja` = `setir`, `putar`, `tulis`, atau `ketik`; `tanganLeft`/`tanganRight` untuk letak sendiri per tangan. Rodanya ikut berputar searah tangan.
   - **Temuan user di 047 (26 Des):** (a) jangan pakai potongan `tripo:shoot` untuk jongkok, lengan kanannya mengerut (`KERUT` di `cek-tembus.cjs`); (b) kiri badan orang = +x kalau ia menghadap +z, jadi tuas di −x dipegang tangan kanan (`SILANG`); (c) merangkak pakai `rangkak()` di `motion/kit/raih.js`, bukan klip renang; 101 gerak Tripo tidak punya merangkak; (d) lihat tiap adegan dalam gambar besar, karena cek angka dan juri meloloskan semua ini.
   - **Isi klip dilihat dari awal sampai habis, jangan percaya namanya** (temuan sesi 045). Yang sekarang dibereskan otomatis saat memanggang: klip membidik/merunduk/siaga yang dipotong hanya memakai jendela mantapnya (dulu badan memutar 50–80° atau jongkok lalu berdiri lagi, dan larasnya menyamping di detik pertama); `run` tidak lagi 0,7 m di depan titik pijaknya. Laras kini lurus ke +z orangnya, jadi putaran `ry` yang dulu dipakai untuk mengoreksi arah tembak harus dihapus.
   - Klip `tripo:sit` membungkuk dalam di detik 2,3–6,4: orang duduk yang bekerja pakai `sikap: [6.7, .06]` (046). Tangan sampai ke titik tanpa memanggang ulang: `motion/kit/raih.js` (049).
   - Baling berbilah tiga harus diberi `poros` di `formaAktor` (`poros: {baling: [x, y, z]}`). Tanpa itu pusat putarnya titik tengah kotak benda, meleset seperempat panjang bilah, dan balingnya bergoyang (ketahuan di 052).
   - Yang tetap harus diingat: `greet_01` itu jalan di tempat sambil hormat, bukan menunjuk; lari jangan dipercepat lebih dari sekitar 1,4 kali; orang yang tiba atau pergi harus berlari atau berjalan, tidak meluncur dengan pose diam.
   - Kapal atau kendaraan yang menabrak harus melambat sesudahnya, dan orang di atasnya terlempar ke depan.
   - Orang yang cuma berdiri dengan tangan menggantung dan menghadap kamera tidak dihitung sebagai "ramai". Beri kata kerja: menunjuk, mengoper, berlari, membidik, menulis.
   - **`tripo:sit` hanya tegak di detik 0–1,9** (juga 6,9–9). Di antaranya badan membungkuk dalam (kepala turun sekitar 18 cm, maju 25 cm). Potongan 2,0–6,8 yang lama kelihatan benar cuma karena membeku di gambar terakhir; sejak klip tenang bolak-balik, orangnya tenggelam di kokpit. Pakai `["tripo:sit", 0, 1.9, …]`, geraknya dari `kerja`, `campur`, dan `tengok` (ketahuan di 052).
   - Dua orang dengan klip yang sama di satu layar: geser waktunya paling sedikit 0,7 detik dan bedakan kecepatannya.
   - Orang naik, turun, atau memanjat: jejaknya di luar badan kendaraan sepanjang gerak, periksa 6 gambar per detik.
   - Jangan dipakai untuk orang yang gugur, dan tanpa mengubah efek layar.
21. **Nilai minimal 9 di `motion/KARTU-SKOR.md`** (keputusan user, 26 Des), dinilai juri yang tidak tahu ceritanya, berdampingan dengan 039 dan 041. Tiga gerbang: rencana sebelum ada kode, bentuk kasar, versi jadi.
    - Yang paling sering menurunkan nilai: adegan yang tidak mengubah apa-apa (C) dan adegan yang mengulang gambar sebelumnya (E). 044 punya lima adegan "masih menembak" dan ceritanya cuma 8,0 walau gambarnya bersih.
    - Angka `cek-bidikan.cjs` bukan target. Memotong adegan tiap 2 detik supaya angkanya naik membuat cerita 043–052 terasa beda dari 039 dan 041.
22. **Tangan dan tembus adalah syarat mutlak, sudut kamera ikut dinilai** (permintaan user, 26 Des). Cara dan contohnya di `motion/KARTU-SKOR.md`: `pegang()`, `cek-tembus.cjs <EP> --tangan 48`, enam pertanyaan sudut, `motion/SUDUT.md`.
23. **Dua jebakan tokoh stok** (dari 047, sudah dicek): `lirik: 1` memakai gambar mulut bicara, jadi muka takut terlihat tersenyum; untuk orang diam pakai `lirik: -1` atau `tengok`, dan simpan `lirik: 1` untuk yang sedang bicara. Tokoh tambahan wajib ikut disembunyikan di awal tiap frame (masukkan ke daftar orang adeganmu), kalau tidak ia tertinggal di adegan lain.
24. **NEMBUS 0 belum berarti bersih** (dari 046, 26 Des; sejak 27 Des episode 055 ke atas memakai cara ketat yang menghitung tebal badan, lihat `motion/KARTU-SKOR.md`). `cek-tembus.cjs` tidak menangkap tembus antara badan tokoh dan barang yang menempel di badannya (headphone, helm), dan muka yang masuk ke lingkaran roda kemudi. Setiap adegan dengan tangan atau muka di dekat benda wajib dipotret besar (`intip.sh <EP> <detik> --besar`) dan dilihat. Benda pegangan yang lebih tebal dari kepalan akan robek di sela jari: tipiskan jadi jari-jari sekitar 1,5 cm. Sesudah `git pull` atau pindah commit, jalankan `ep-urai.py <EP> --timpa`; tanpa `--timpa`, yang dirakit masih versi lama.
25. **Lihat `bisu-*.jpg` sebelum memanggil juri** (dari 051, 26 Des). Kalau `lembar-juri.cjs` jalan bersamaan dengan `gerbang.sh`, memori bisa habis dan sebagian adegan terpotret hitam, jadi nilainya tidak sah. Jalankan sendirian.
26. **Narator, subtitle, dan gambar harus mulai bersamaan** (dari 046, 26 Des). `kata.js` digeser 0,4 dtk, jadi `SCENE.audio.vo` wajib `at: .4`. Sembilan episode sempat memakai `at: 0` karena mencontoh 042, dan cek suara tidak menangkapnya karena alatnya mengandaikan 0,4. Sekarang dicek `cek-vo.py` di awal `gerbang.sh`.
27. **Juri jangan tahu nilai lama** (dari 047, 049, 051). `AGENTS.md` termuat otomatis di konteks juri, jadi nilai ditulis di `motion/STATUS-NILAI.md`, bukan di `AGENTS.md`.

## 5. Alur kerja baru: ASET DULU, baru animasi

Satu episode per batch. Ada tiga gerbang persetujuan user:

**Tahap A — Lembar aset**
- Daftar aset utama episode (lihat §7). Aset yang sudah ada di pustaka dipakai ulang.
- Tiap aset baru dibangun sendirian di adegan uji: latar netral, cahaya resep, sudut ¾, close-up detail.
- Potret ukuran penuh (bukan lembar kecil), lalu bandingkan dengan kapal 007.
- **Gerbang 1:** user setuju asetnya.
- Aset yang disetujui disimpan ke pustaka (`motion/kit/*.js` atau `.glb` Forma) supaya episode lain tinggal pakai.

**Tahap B — Storyboard kamera**
- Satu gambar diam ukuran penuh per adegan, di detik kunci, dengan framing final.
- Checklist tiap gambar:
  - [ ] benda utama utuh di layar, tidak terpotong
  - [ ] sudut ¾, tidak samping lurus
  - [ ] tidak ada dinding rumput atau objek di depan lensa
  - [ ] matahari dari samping atau belakang, tidak di dalam frame dengan halo besar
  - [ ] label tidak keluar layar
  - [ ] subtitle tidak menutupi benda utama
- **Gerbang 2:** user setuju storyboard.

**Tahap C — Animasi + suara**
- Gerak kamera di antara kunci storyboard, timing dari `kata.js`, SFX di jeda VO.
- Cek nol error JS, lalu terbitkan pratinjau.
- **Gerbang 3:** user menonton.

## 6. Pekerjaan tertunda

### 6.1 001 — ganti adegan `munchen` (1938, benteng diserahkan) — konsep A sudah dipilih user

- Adegan baru di **meja perang**: peta Cekoslowakia dengan deretan pion bunker di sepanjang perbatasan.
- Jalan cerita visual:
  1. Garis perbatasan pada peta digunting.
  2. Potongan peta berisi pion bunker digeser ke sisi seberang.
  3. Pion bunker ikut terbawa.
- Tanpa simbol, bendera, atau lambang apa pun.
- Judul "1938 / Perjanjian München" tetap dipakai.
- Opa boleh ada (topiknya tidak kelam) dan masuk/keluar sambil berjalan.
- Kit meja: `SET_MEJA`, `mejaPanel`, dan pion ada di `scene.html` 001 (sumber `motion/kit/meja.js`, `motion/kit/tokoh.js`).
- Adegan lama memakai `SET_BENTENG` + gerimis. Pengganti tetap di slot ADEGAN `munchen`, dengan `PAL_ADEGAN` diganti ke `meja`.

### 6.2 002 — kerjakan ulang lewat alur baru

Menurut user, aset dan kamera 002 "masih off semua" dan banyak objek keluar dari kamera.
- **Buldoser:** sekarang masih primitif (kapsul + kotak).
- **Tank dan meriam karet tiup:** sederhana. Boleh tetap terlihat seperti balon, tapi harus rapi dan bertekstur karet.
- **Pesawat karet.**
- **Truk pengeras suara:** sudah di-upgrade, cek ulang.
- **Kamera semua adegan:** ikuti checklist §5 tahap B.

### 6.3 Tank 001 lewat Forma (disarankan user)

- Repo sudah punya jalur Forma:
  - `tools/forma/kit-kendaraan.mjs` (pembangkit `.forma`)
  - `tools/forma-build.mjs` (kompilasi: `FORMA=/path/forma node tools/forma-build.mjs [filter]`)
  - hasil `.glb` di `assets/forma/`
- Program Forma **belum terpasang** di container ini. Cara pasang menurut `tools/forma-build.mjs`: `cargo install --path crates/forma-cli` dari checkout `github.com/wrong-nebula/forma`, atau `npx forma-3d`. Belum dicoba.
- Adegan motion-format belum punya pemuat GLB.
  - Template hanya membawa `three.min.js` r128.
  - Perlu menyertakan `GLTFLoader` r128 (lisensi MIT, dari paket npm `three@0.128.0`, `examples/js/loaders/GLTFLoader.js`).
  - File `.glb` dimuat dari `assets/` proyek di dalam `SCENE.muat`.
  - Pastikan `bangun-pub.py` ikut membundel `.glb`-nya (sekarang ia membundel audio dan JS).
- Kendaraan berulang (tank, truk, jip, buldoser) paling layak dibuat di Forma.
- Untuk tank, bagian yang bergerak (rantai, roda, kubah) tetap dibuat terpisah di kode, supaya bisa dianimasikan.

### 6.4 Urutan batch berikutnya (satu episode per batch)

| Batch | Episode |
|---|---|
| B2 | 003 → 013 → 020 |
| B3 | 005 → 018 → 021 |
| B4 | 009 → 011 → 017 |
| B5 | 006 → 010 → 014 |
| B6 | 015 → 016 → 004 |
| B7 | 008 → 012 → 019 |
| B8 | 022 → 023 |

Jalankan satu episode, minta persetujuan user, baru lanjut ke episode berikutnya.

### 6.5 Lain-lain

- Remix SFX 007.
- Perbarui `meta.json` 007.

### 6.6 Revisi user: aset harus detail 1:1, termasuk tulisan (Des 2026)
- Permintaan user: "tidak ada tulisannya yg monopoli, buku juga … harusnya detil lengkap seperti 1:1 dengan aslinya".
- **Tulisan & cetakan** = lapisan engine `FORMA_HIAS` di `motion/kit/forma.js` (otomatis lewat `formaAktor`, matikan dengan `hias: false`;
  isi khusus episode lewat `hias: {kertas, kapur, label, stensil, tab, judul, isi}`). Sudah: papan MONOPOLY London 1935 (40 petak: nama jalan, harga £,
  stasiun, CHANCE/COMMUNITY CHEST, 4 sudut, pita tengah, potongan gambar di tutup kantong, uang £1–£100, tutup kotak), lemari buku (buku satu-satu,
  punggung bertulisan, set berjilid, tumpukan rebah), jam (angka Arab/Romawi), telepon (piringan 1–0 + huruf, kartu nomor), mesin tik (QWERTY + ketikan),
  peta dinding dunia, papan kapur, label laci arsip, skala radio, kertas di meja kantor/rapat, karpet Persia, stensil peti/kardus/drum/amunisi (.303 BALL), label kaset, meter VU, label map.
- **Perabot detail ulang** (`P_DETAIL` di `tools/forma/kit-ruang.mjs`): telepon meja 40-an, radio nisan, kursi kayu berbilah, lampu bankir, meja kantor berlaci,
  sofa chesterfield, mesin tik bertuts bulat + keranjang huruf, papan tulis + kapur/penghapus, arsip + bingkai label. Posisi permukaan bertulisan dikunci ke FORMA_HIAS.
- Lembar uji: `GLB_UJI=motion/pustaka/glb-hias.txt UJI_JS=motion/pustaka/uji-hias.js motion/tools/uji-aset.sh 002-ghost-army forma`.
- Kapal & pesawat (lanjutan): `hiasTempel` di `motion/kit/forma.js` = stiker yang ditembak (raycast) ke permukaan di dalam kotak lambung/sirip,
  jadi menempel di haluan melengkung & sirip miring. Catatan: `formaDandani` menggabung mesh per material → nama bagian GLB (hull, fin) hilang,
  maka sasaran dipilih lewat kotak koordinat aset, bukan nama. Isi: draft marks (kaki tiap 2 ft; metrik "4M" untuk kapal selam & ekranoplan),
  nama kapal haluan + buritan (kargo: nama fiktif acak; Glomar: HUGHES GLOMAR EXPLORER; roro: nama fiktif), nomor haluan kapal patroli,
  nomor ekor: SR-71 merah 179xx, F-117 "HO" + nomor abu low-vis, U-2 56-66xx, tanker, pesawat penumpang (registrasi N…C), pesawat & heli.
  Tanpa tulisan negara/lambang (sesuai catatan naskah). Isi khusus episode lewat o.hias: 005 pengawas Soviet `{nama: 'СБ-10'}`,
  009 jet yang jatuh di Serbia `{nomor: '82-806'}`, 021 pesawat dermaga `{reg: '75913'}`. Lembar uji: motion/pustaka/uji-hias-kendaraan.js.
- Revisi "keluar dari tembok" (user, Des 2026): 016 pikap kini keluar dari dek mobil roro (bukaan buritan gelap + lampu) menuruni rampa;
  009 F-117 keluar lewat pintu hangar yang terbuka. Hangar (`kit-lingkungan`) sekarang berongga, muka pintu menghadap apron (−z engine),
  6 daun pintu geser `r_daun0..5` → `bukaHangar(H, k)` di forma.js (010 juga dibuka: meja kerja di mulut hangar).
  Van (`kit-darat`) punya pintu kargo `r_pintu1/2` (poros `VAN_POROS`); 016 membuka pintu saat kursi dipasang (Turki, meja pajak) & dicopot
  (Baltimore: kursi ditarik lewat pintu, dibawa di depan badan, diangkat ke corong penghancur).
  **Pelajaran:** rotasi/geser bagian (`userData.parts`) harus di kode frame — part baru ada setelah GLB termuat (async); di setup tidak berefek.
- Belum: huruf patung Kryptos (008) masih acak (teks sandi asli perlu sumber yang pasti); kapal es Habakkuk & bom luncur tanpa tulisan.

## 7. Pustaka aset (rencana)

Tanda: ✅ sudah ada dan layak · 🟡 ada tapi perlu dinaikkan · ⬜ belum ada.

**Berulang (bangun sekali, pakai di banyak episode)**

| Aset | Dipakai di | Status |
|---|---|---|
| Meja perang + ruang Opa + pion kayu + peta kanvas | hampir semua | ✅ `motion/kit/meja.js`, `tokoh.js` |
| Tokoh seri (Opa, perwira, ilmuwan, dll.) | semua | ✅ `engine/chars3d.js` |
| Vegetasi halus: semak, poplar, pohon bulat, cemara, rumput | 001, 002, 006, 014, 015, 022 | ✅ `motion/kit/vegetasi.js` |
| Kendaraan: panel membulat, roda ban+velg+baut, cat lapuk, paku keling | semua kendaraan | ✅ `motion/kit/kendaraan.js` |
| Tank generik 1930–40-an | 001, 002, 015 | 🟡 Forma `tank` (pustaka batch 1, menunggu persetujuan); 001 tetap tank kode (rantai beranimasi) |
| Truk militer generik 1940-an | 002, 006, 015, 016 | 🟡 Forma `truk` 6×6 berterpal (batch 1, menunggu persetujuan) |
| Pikap / van 1960-an generik | 016 | 🟡 P4 darat: `pikap` (bak buka), `van` (mobil boks panel) |
| Kapal perang / kargo baja (bukan kayu) | 005, 012, 018, 020 | 🟡 Forma `kapal-kargo` (batch 1) + `kapal-dazzle` (P8: cat dazzle 020 dipotong geometris, 4 warna) |
| Kapal selam | 005, 018, 020, 023 | 🟡 Forma `kapal-selam` (batch 1) |
| Pesawat baling-baling PD2 | 002, 010, 014, 018 | 🟡 Forma `pesawat` tempur sayap rendah (batch 1) |
| Pesawat jet (bentuk generik per episode) | 009, 011, 017 | 🟡 P2 udara: `jet-siluman`, `jet-intai`, `jet-hitam`, `jet-tanker` (menunggu persetujuan) |
| Pesawat penumpang 4 baling-baling 50-an | 011 | 🟡 P2 `pesawat-penumpang` |
| Bom luncur berhidung kaca, ekranoplan | 014, 021 | 🟡 P2 `bom-luncur`, `ekranoplan` |
| Helikopter + kapal patroli sungai | 004 | 🟡 heli P2 (`heli`, gugus pengeras suara); P3 `kapal-patroli` (4 corong pengeras suara) |
| Kapal tambang bermenara + capit, kapal es + prototipe, derek pelabuhan, kapal roro, torpedo, periskop | 005, 016, 018, 020 | 🟡 P3 laut: `kapal-tambang`, `capit`, `kapal-es`, `prototipe-es`, `derek-pelabuhan`, `kapal-roro`, `torpedo`, `periskop` |
| Laut + langit sinematik | 003, 005, 018, 020, 021 | ✅ dari template + 007 |
| Pantai berpasir + punggung kerikil + laut dangkal, pondok pantai, tribun | 003, 005, 018, 021 | 🟡 003 (`tinggi()`, shader laut dangkal, Forma `pondok-pantai`/`tribun`) |
| Barang kecil (peti, drum, karung pasir, jerigen) | banyak | ✅ `assets/forma/barang-*.glb` → `formaBarang('peti', …)` |
| Bangunan/fasad | 010, 016, 019, 022, 023 | ✅ `assets/forma/fasad-*.glb` → `formaAktor('fasad-ceko', …)` |
| Bioskop Rialto 1942 (marquee berlampu, loket, panggung belakang) | 024 | 🟡 `bioskop-rialto` (`tools/forma/kit-teater.mjs`, dari draf GPT + detail samping/belakang/atap; Sculta 0.4.7 = Forma versi baru), hias + `bioskopNyala(B, k)` di forma.js, lembar uji `motion/pustaka/uji-teater.js`; menunggu Gerbang 1 |
| Kit stadion dan lingkungan sipil 1969 (tribun terbuka/beratap, bola, gawang, lampu, papan skor, dua rumah, jagung, papan pengumuman, palu) | 029 | 🟡 `kit-sepakbola-029.mjs`; 11 model, strict/loader 11/11, 78 setup; qa/eps029/ASET-029.md; menunggu Gerbang 1, status episode HOLD tetap |
| Kit Lisbon dan properti meja klasik (dua fasad, meja, payung, lentera, buku, dokumen, stempel, medali generik, token) | 031 | 🟡 `kit-lisbon-031.mjs`; 13 model, strict/loader 13/13, 91 setup; qa/eps031/ASET-031.md; menunggu Gerbang 1 |
| Meriam antipesawat + lampu sorot generik PD2 | 024 | 🟡 `meriam-antipesawat` (part `putar` + `laras`, elevasi maks 55°) dan `lampu-sorot` (part `putar` + `kepala`, lensa `skyglass`), `tools/forma/kit-artileri.mjs`; opsi `ARTILERI_OPSI[kunci]` + `sorotNyala(B, k)` (lensa + berkas cahaya) di forma.js, lembar uji `motion/pustaka/uji-artileri.js`; menunggu Gerbang 1 |
| Meriam rel raksasa (47 m, dua jalur rel, laras 32,5 m) + peluru 0,8 m di troli | 027 | 🟡 `meriam-rel-raksasa` (part `laras`, elevasi maks 38°, opsi `ARTILERI_OPSI`), `peluru-raksasa`; `tools/forma/kit-artileri.mjs`, lembar uji `motion/pustaka/uji-artileri2.js`; menunggu Gerbang 1 |
| Alat Turtle: bom mesiu (tong ek + jam pemicu + tali) dan bor tangan | 028 | 🟡 `barang-bom-mesiu`, `barang-bor-tangan` (`tools/forma/kit-artileri.mjs`), dipasang ke Turtle saat integrasi; menunggu Gerbang 1 |
| Kendaraan lama: sedan 1930-an, lokomotif uap 4-6-0 + tender, derek gantri rangka kisi | 027 | 🟡 `sedan-30` (roda `fl/fr/rl/rr`), `lokomotif-uap` (opsi `LOKO_OPSI`, gerak roda + batang lewat `lokoJalan(B, sudut)` di forma.js; z = 0 di kepala rel), `tender-uap` (gandeng 9,5 m di belakang), `derek-gantri` (part `troli` geser x ±5 m); `tools/forma/kit-kereta.mjs`, lembar uji `motion/pustaka/uji-kereta.js`; menunggu Gerbang 1 |
| Menara pemancar radio 28 m + rumah pemancar | 026 | 🟡 `menara-pemancar` (`tools/forma/kit-kereta.mjs`), lampu puncak `skyglass`; menunggu Gerbang 1 |
| Roket: V-2 generik di meja luncur, roket bulan 3 tingkat 110 m, roket komando 21 m, silo potongan 27 m | 030, 038 | 🟡 `roket-v2`, `roket-saturnus` (part `tahap1`/`tahap2` untuk pisah tingkat), `roket-komando`, `silo-roket` (part `tutup`); `tools/forma/kit-roket.mjs`, lembar uji `motion/pustaka/uji-roket.js`; menunggu Gerbang 1 |
| Armada: kapal perang uap 1896, kapal selam diesel 50-an, jet penumpang ekor-T + tangga beroda, motor mini | 033–037 | 🟡 `kapal-perang-1896` (part `meriam1`/`meriam2`, sarat 5 m), `kapal-selam-whiskey` (part `prop1`/`prop2`, garis air 4,5 m), `jet-ekor-t` (roda `r_roda*`, `kaki`), `tangga-pesawat` (bordes 2,3 m), `motor-mini` (part `setang`, `rodad`, `rodab`); opsi `PUSTAKA2_OPSI` di forma.js; `tools/forma/kit-armada.mjs`, lembar uji `motion/pustaka/uji-armada.js`; menunggu Gerbang 1 |
| Benda kecil: 2 medali salib polos, lembar TTS + pensil, tagihan di map, jeriken, korek api, tiang bendera merah polos, rangka sayap kayu, anjing jaga | 029, 031, 032, 035, 036, 038 | 🟡 `barang-medali-salib-hitam`, `barang-medali-salib-perak`, `barang-lembar-tts`, `barang-tagihan`, `barang-jeriken`, `barang-korek-api` (part `laci`), `tiang-bendera` (part `bendera`), `barang-rangka-sayap`, `anjing-jaga` (part `kepala`, `ekor`); `tools/forma/kit-benda2.mjs`, lembar uji `motion/pustaka/uji-benda2.js`; menunggu Gerbang 1 |
| Kafetaria Broadway 1928–1942 (tiga lengkung, kisi sulur, pintu & tangga servis) | 024 | 🟡 `fasad-kafetaria-broadway` (`tools/forma/kit-kota-la42.mjs`, hias generik + kotaNyala); strict lulus; menunggu Gerbang 1 (potret Motion-format ditunda); revisi: kisi ≥.065 m dan saling terkait, dapur belakang + cerobong; QA native belum |
| Gedung sudut Moderne 1934 (kaca lengkung, sirip, kanopi) | 024 | 🟡 `gedung-sudut-moderne` (kit sama; terinspirasi Julian Medical Building, bukan lokasi Broadway); strict lulus; menunggu Gerbang 1 (potret Motion-format ditunda); revisi: lis menara, speed lines, panel generik, tangki air dan ruang mesin; QA native belum |
| Toko foto Art Deco (fasad kamera, display lensa) | 024 | 🟡 `fasad-toko-foto-deco` (`tools/forma/kit-gedung-la42.mjs`, foto Wilshire 1938, merek generik); strict lulus; menunggu Gerbang 1; revisi: lensa glass terisolasi dari nyala jendela, bohlam kecil, atap darkroom; QA native belum |
| Hotel bata 5 lantai (tangga darurat, toko) | 024 | 🟡 `gedung-hotel-bata` (kit sama, terinspirasi Mayan Hotel); strict lulus; menunggu Gerbang 1 |
| Menara Art Deco LA (setback dan jam) | 024 | 🟡 `gedung-menara-deco-la` (kit sama, inspirasi Eastern Columbia); strict lulus; menunggu Gerbang 1; revisi: finial dan lis setback, ventilasi atas; QA native belum |
| Gedung komersial prewar (arcade, atrium) | 024 | 🟡 `gedung-komersial-prewar-la` (kit sama, inspirasi Bradbury); strict lulus; menunggu Gerbang 1 |
| Rumah Spanish Colonial & Craftsman, lampu jalan tunggal/ganda, sirene kota, gudang servis kilang | 024 | 🟡 Enam aset tambahan: kit-sipil-la42.mjs, strict 6/6; qa/eps024/ASET-SIPIL.md; lembar uji uji-sipil-la42.js, menunggu Gerbang 1 |
| Properti visual LA 1942 tambahan (lampu sorot, truk komunikasi, konsol, tangki, tiang utilitas, kamera pers, siluet dekoratif) | 024 | 🟡 kit-prop-la42.mjs; 7 model baru, total 20 khusus 024, strict 20/20 dan loader asli 20/20, source identik, fixture 141 bidikan; qa/eps024/ASET-LENGKAP.md; produksi mesh selesai dengan reuse pustaka, menunggu Gerbang 1 visual |
| Kit perkeretaapian/industri klasik (rel, lokomotif, tender, gerbong, sedan, bengkel, gantri, tenda, jam, miniatur pameran) | 027 | 🟡 `kit-perkeretaapian-027.mjs`; 10 model, strict dan loader 10/10, 71 setup; qa/eps027/ASET-027.md; miniatur stylized, bukan replika teknis; menunggu Gerbang 1 |

| Tiga kondisi Vasa (1628, bangkai, museum), ponton, pelampung, motor mini, dudukan, platform, bollard | 033 | 🟡 9 model / 6192 bagian, strict/reproducible/loader 9/9; 66 setup numerik. `tools/forma/kit-vasa-033.mjs` + `qa/eps033/ASET-033.md`, `motion/pustaka/uji-vasa-033.js`, `qa/eps033/QA-TEKNIS.md`, `qa/eps033/PREVIEW.md`. Menunggu Gerbang 1; potret studio dan integrasi scene belum. Port dekoratif tidak tembus, meriam baru tidak termasuk. |

| Whiskey pajangan, pion kapal, motor mini, peti suku cadang, papan bengkel, bollard | 034 | 🟡 6 model / 383 part, strict/reproducible/loader 6/6, 42 setup numerik. `tools/forma/kit-whiskey-034.mjs`, `motion/pustaka/uji-whiskey-034.js`, `qa/eps034/QA-TEKNIS.md`, `qa/eps034/PREVIEW.md`. Menunggu Gerbang 1 visual; kapal pajangan statis, propulsi dan perlengkapan militer tidak termasuk. |

| Istana Swahili generik, beranda ukir, kantor kolonial, menara jam ilustratif, takhta, tagihan, papan sepak bola | 035 | 🟡 7 model / 2153 bagian, strict/reproducible/loader 7/7, 45 setup numerik. `tools/forma/kit-zanzibar-035.mjs`, `motion/pustaka/uji-zanzibar-035.js`, `qa/eps035/QA-TEKNIS.md`, `qa/eps035/PREVIEW.md`. Menunggu Gerbang 1 visual. Arsitektur fiktif berbasis gaya Stone Town, menara jam bukan rekonstruksi 1896; kapal perang dan amunisi baru tidak termasuk. |

| Sayap kastil, kapel Renaissance, glider pajangan, fragmen kayu pameran, bak enamel, panci, kuas, papan, meja bengkel | 036 | 🟡 9 model / 1019 bagian, strict/reproducible/loader 9/9, 56 setup numerik. `tools/forma/kit-colditz-036.mjs`, `motion/pustaka/uji-colditz-036.js`, `qa/eps036/QA-TEKNIS.md`, `qa/eps036/PREVIEW.md`. Menunggu Gerbang 1 visual. Kastil artistik, glider nonfungsional, fragmen kayu generik; tidak ada perangkat peluncuran. Motif kain via hias, belum verifikasi piksel. |

| Miniatur jet sipil generik, kursi retro tunggal, lilin penghormatan, tongkat, lampu jalan, paviliun fiktif | 037 | 🟡 6 model / 243 bagian, strict/reproducible/loader 6/6, 41 setup numerik. `tools/forma/kit-woyla-037.mjs`, `motion/pustaka/uji-woyla-037.js`, `qa/eps037/QA-TEKNIS.md`, `qa/eps037/PREVIEW.md`. Menunggu Gerbang 1 visual. Aset sipil generik dan penghormatan; tidak merekonstruksi pesawat, akses, konfigurasi kabin atau lokasi peristiwa. |

| CRT sipil retro, lampu merah, kandang kayu, rantai, papan awas anjing, koran ilustratif | 038 | 🟡 6 model / 284 bagian, strict/reproducible/loader 6/6, 37 setup numerik. `tools/forma/kit-deadhand-038.mjs`, `motion/pustaka/uji-deadhand-038.js`, `qa/eps038/QA-TEKNIS.md`, `qa/eps038/PREVIEW.md`. Menunggu Gerbang 1 visual. Aset dekoratif sipil/analogi; tidak merekonstruksi sistem kendali nuklir, roket komando, silo atau peluncuran. Hias belum verifikasi piksel. |

| **Stok perang umum** (74 benda: tank, truk, meriam, parit, rintangan, kamp, reruntuhan, benteng, benda Nusantara) | stok, bukan satu episode | 🟡 `kit-kendaraan-perang.mjs`, `kit-medan-perang.mjs`, `kit-kamp-perang.mjs`; strict 74/74 + 33 berkas interior; tiap benda dipotret depan, belakang, dan dalam dengan `forma.js` + tentara 1,75 m. Nama, poros, dan batas gerak: `tools/forma/stok-perang.mjs`. Catatan: `qa/perang/ASET-PERANG.md`. Menunggu persetujuan user; belum diuji di adegan motion |

**Aset utama per episode**

| Ep | Benda utama |
|---|---|
| 001 | landak baja Ceko, bunker beton, tank |
| 002 | tank/meriam/pesawat karet tiup, truk pengeras suara, buldoser |
| 003 | Panjandrum: dua roda 3 m + drum bahan peledak + roket, pantai |
| 004 | kaset & pemutar, helikopter pengeras suara, hutan rimba |
| 005 | kapal tambang palsu bermenara pipa, capit raksasa, bangkai kapal selam di dasar laut |
| 006 | emu (kawanan), truk dengan senapan mesin generik, ladang gandum |
| 008 | patung tembaga huruf S berlubang huruf, kardus arsip |
| 009 | pesawat siluman berpanel datar (generik), pantulan radar |
| 010 | kelelawar + tabung bom bersusun, pangkalan gurun yang terbakar |
| 011 | pesawat mata-mata bersayap panjang di ketinggian senja |
| 012 | map dokumen rahasia, meja rapat (topik sensitif: tanpa reka adegan teror) |
| 013 | papan permainan generik (bukan tiruan desain Monopoly), peta sutra, kompas, gergaji kecil |
| 014 | hidung bom luncur dengan 3 merpati + layar |
| 015 | beruang + peti peluru, artileri, kapal angkut |
| 016 | ayam beku, pikap & van generik, pelabuhan, kursi dicopot |
| 017 | pesawat hitam supersonik generik, tetes bahan bakar, pesawat tanker |
| 018 | balok paikrit vs es, kapal induk es raksasa, danau Kanada |
| 019 | ukiran kayu elang berperisai (generik, bukan lambang resmi), alat sadap kecil |
| 020 | kapal dicat dezel zig-zag, periskop, torpedo |
| 021 | ekranoplan (bentuk generik), Laut Kaspia, foto satelit |
| 022 | terowongan bawah tanah + kabel, gudang kedok |
| 023 | barak kayu bocor, meja paranormal, gambar sketsa |

### 7.1 Pustaka per kelompok (Des 2026, sesudah 003) — fokus user: sediakan aset semua episode dulu

| Kelompok | Isi | Status |
|---|---|---|
| P2 udara | heli, jet siluman, jet intai, jet hitam, tanker, pesawat penumpang, bom luncur, ekranoplan | ✅ disetujui (user lanjut ke P3); slug `3cdb7c39-9664-4303-8c12-5dbdb7a9c005`; garis panel diperbaiki (cincin berongga) |
| P3 laut | kapal patroli sungai, kapal tambang bermenara + capit, torpedo, periskop, kapal es/prototipe, derek pelabuhan, kapal roro | 🟡 lembar aset slug `ae78bcfd-290e-4a84-a89e-0ba40a8d5c86` (menunggu persetujuan); `tools/forma/kit-laut.mjs`, `motion/pustaka/uji-laut.js` + `glb-laut.txt`. Dazzle 020 → `kapal-dazzle` (P8, geometris) |
| P4 darat | pikap & van 60-an, truk 1930-an + senapan mesin, tangki BBM, gudang radar berkubah, pagar perbatasan | 🟡 lembar aset slug `e5b9ae0f-80f7-43a4-bec0-f1c89d449f84` (menunggu persetujuan); `tools/forma/kit-darat.mjs`, `motion/pustaka/uji-darat.js` + `glb-darat.txt` |
| P5 hewan | emu, merpati (berdiri/terbang), kelelawar (terbang + bom / tidur), ayam jago, ayam putih, ayam beku (beruang 015 ditahan) | 🟡 lembar aset slug `18902cdb-477f-4bd2-a9e6-d8f1beff7a60` (menunggu persetujuan); `tools/forma/kit-hewan.mjs`, `motion/pustaka/uji-hewan.js` + `glb-hewan.txt` |
| P6 benda | pemutar pita, kaset, pengeras suara corong, patung S berhuruf, tabung bom kelelawar, hidung bom merpati, papan permainan, peta sutra, kompas kancing, gergaji, balok paikrit, balok es, ukiran elang, alat sadap, terowongan sadap, meja paranormal | 🟡 lembar aset slug `372fd7d5-a34f-4520-801e-1665a4b1c919` (menunggu persetujuan); `tools/forma/kit-benda.mjs`, `motion/pustaka/uji-benda.js` + `glb-benda.txt` |
| P7 lingkungan | hutan rimba (004), dasar laut + bangkai (005), ladang gandum (006), pangkalan gurun terbakar (010), langit stratosfer senja (011), danau bersalju (018); Forma: kincir angin, rumah ladang, menara kontrol, hangar, dermaga kayu | 🟡 lembar aset slug `0f1639eb-684d-41ae-b0d3-7cebc40ca44b` (menunggu persetujuan); `motion/kit/lingkungan.js`, `tools/forma/kit-lingkungan.mjs`, `motion/pustaka/uji-lingkungan.js` + `glb-lingkungan.txt` |
| P8 sisa | kapal kargo dicat dazzle (020), meriam lapangan (015), adegan pelabuhan + gudang pelabuhan (016), kursi van dicopot (016), map dokumen rahasia tertutup + terbuka (012); 022 gudang kedok = `gudang-radar` (P4); beruang 015 ditahan | 🟡 lembar aset slug `e81f94e6-1162-4b4d-88f0-265ae3b23fb2` (menunggu persetujuan); `tools/forma/kit-sisa.mjs`, `LING.pelabuhan()` di `motion/kit/lingkungan.js`, `motion/pustaka/uji-sisa.js` + `glb-sisa.txt` |

**Standar detail (permintaan user, wajib):** kapal, pesawat, bangunan dibuat mirip aslinya dengan detail yang bisa dihitung
(jendela, pelat/panel, ornamen, cerobong, tangga, pintu, antena, lampu, roda), bukan bentuk kotak.
- Generator: `tools/forma/kit-udara.mjs` punya helper detail: `cincin` (garis panel melingkar), `tempel` (jendela/kaca mengikuti kulit),
  `bingkai` (pintu/palka), `roda` (ban + velg = part `r_roda*`, kaki = `r_kaki`; sembunyikan saat terbang), `MERAH/HIJAU/PUTIH` (lampu navigasi).
- Lembar uji: `GLB_UJI=motion/pustaka/glb-udara.txt UJI_JS=motion/pustaka/uji-udara.js motion/tools/uji-aset.sh 002-ghost-army forma`.
- Pivot part yang tidak simetris (baling-baling 3 bilah) wajib lewat opsi `poros` (mis. `PENUMPANG_POROS`).
- Warna Forma dibaca engine sebagai linear, jadi hex tampil lebih terang. Pencahayaan seri disetel untuk itu: tetap pakai `hex()`.
  Hanya benda yang harus hitam pekat pakai nilai linear langsung (`[.011, .011, .013]`).
- P3 laut: helper `lambung()` (loft garis air di sumbu z; bottom merah / boot hitam / hull / deck, sheer lewat profil samping),
  `pagar`, `tangga`, `trap`, `rangka` (menara kisi → node lepas), `sekoci`, `jendX/jendY`. Kapal lunas di z = 0; turunkan sejauh sarat
  (patroli 0,55 · tambang 9,5 · es 45 · prototipe 2,2 · roro 9,5 m). Poros part: `CAPIT_POROS`, `DEREK_POROS`, `RORO_POROS`.
  Lembar studio: bidikan dekat mempersempit area bayangan (tepi lambung besar bergerigi kalau tidak).
- Detail menempel kulit WAJIB berupa CANGKANG tipis (`kulit(+d) | cut(kulit(−t)) | intersect(kotak)`), bukan irisan padat
  (`kulit | intersect(kotak)`). Irisan padat = cakram seukuran penampang → badan pesawat tampak seperti selongsong disambung-sambung
  (keluhan user, sudah diperbaiki di `cincin`/`tempel`/`bingkai` + jendela tanker/penumpang). Garis panel cukup menonjol d ≈ 0,005.
- P4 darat: `bodi()` (profil samping ∩ denah ∩ penampang), `tembusX/tembusY` (lubang jendela tembus), `rodaJari` (ban + velg + 10 jari),
  `spakbor`. Kaca mobil = isi lubang jendela di bodi (`_B | intersect(_win)`), JANGAN cangkang rangka yang menimpa inti kaca
  (permukaan berimpit → belang diagonal kuning-hitam). Poros: `PIKAP_POROS {bak}`, `TRUK30_POROS {bak}`, `SENAPAN_POROS {ayun}`;
  dudukan senapan di truk = Forma (0; 1,3; 2,02) = engine (0; 2,02; −1,3). Pikap/van pakai `halus: 38`; truk, tangki, gudang `halus: 14`.
- P5 hewan: badan = `loftZ` penampang elips → `ruas` (diarahkan p0→p1) atau `lengkung` (deform curve, leher), bulu = `helai` (kerucut pipih)
  / `bilah` (bulu sayap/ekor), `sapu` (sweep: bulu sabit, ringan — deform curve pada benda panjang bikin GLB membengkak), `kerangka(ez, ey)`
  untuk orientasi bebas (telinga kelelawar). Warna hewan ditulis sesuai warna asli lalu dikonversi sRGB → linear (pangkat 2,2) di `mat()`:
  tanpa itu matahari seri (3,4) membuat abu-abu jadi putih dan coklat tua jadi krem. Poros: `EMU_POROS {leher, kakil, kakir}`,
  `MERPATI_POROS {kepala}`, `MERPATI_TERBANG_POROS {sayapl, sayapr}`, `KELELAWAR_POROS {sayapl, sayapr}` (+ part `r_bom`), `AYAM_POROS {kepala}`
  (ayam-putih = ×0,9). Hewan pakai `halus: 50`, `kotor` kecil (0–0,15). Ukuran 1:1: merpati/kelelawar/ayam kecil → di bidikan dekat
  perbesar (`s`) supaya tidak menabrak bidang dekat kamera. emu.glb ±1 MB (±500 helai bulu) — satu GLB dipakai ulang untuk kawanan.
- P6 benda: `kit-benda.mjs` memakai ulang alat bentuk hewan lewat `BENTUK` (ekspor `kit-hewan.mjs`). Warna benda pakai `mt()` (pangkat 1,8)
  supaya krem/kertas tidak jadi putih polos. Material `glass` di engine = gelap & BUKAN tembus pandang → jangan dipakai menutup
  jarum/meter/piringan (kompas, meter VU); pakai bingkai/bezel saja. Matahari studio menyinari dari arah −z engine: plakat yang
  menghadap +z jadi gelap (backlit) → putar `ry ≈ π` dan bidik dari az ±195 (ukiran elang). Kantong rahasia papan = lubang terbuka di
  panel tengah + tutup terangkat (bukan rongga tertutup petak). Poros: `PITA_POROS {gulunga, gulungb}`, `CORONG_POROS {corong}`
  (part `r_corong_*`), `TABUNG_POROS {tutupl, tutupr}` (buka = rotasi z ∓1,25). patung-sandi.glb ±4,4 MB (768 huruf berlubang,
  `decimate(0.12)` sudah batas bawah) — hanya untuk 008. Lembar studio: opsi `kamTetap: [[kamera],[lihat]]` di `BU` untuk bidikan dekat.
- P7 lingkungan = kit engine `motion/kit/lingkungan.js` (satu blok, hanya `LING` yang keluar). Pasang: `uji-aset.sh … forma lingkungan`, lalu
  `const E = LING.hutan()` (atau laut/ladang/gurun/danau/strato) → `S.add(E.grup)`, `pakaiPalet(E.pal)`; `E.h(x, z)` = tinggi tanah untuk menaruh
  aset Forma. Palet baru di PALET: `rimba, dalam, gandum, gurun, salju, strato`. Lampu (sorot laut, api) ada di dalam grup → ikut tersembunyi.
  Stratosfer: `kubah` dimatikan; kubah + bumi milik sendiri mengikuti kamera (onBeforeRender), bumi digambar sebagai latar (depthTest off) supaya
  pesawat 1:1 tidak menembus bola bumi. Gurun: `E.api(x, z, s, benih)` = api 3 lidah + 36 asap + lampu titik; animasikan `LING.apiM.uniforms.uT`.
  Pelajaran: `rakit()` membuang UV (pakai geometri sendiri untuk kartu bertekstur); kartu alfa dari kanvas → DataTexture warna penuh + alfa
  terpisah (tepi tidak menghitam); kartu DoubleSide → kunci normal ke atas (sisi belakang jadi gelap kalau tidak); air `roughness` ≥ 0,2
  (kilau matahari jadi bulatan putih). Kincir angin: `KINCIR_POROS {roda}` (rotasi z). Render SwiftShader 21 bidikan ±35 detik.
- P8 sisa: `kapal-dazzle` = baris `MILITER['kapal-kargo']()` dengan `hull/bulwark/house/funnel` dipecah 4 warna lewat prisma pita miring
  (`extrude2d` di bidang y-z, tembus x → corak sama kiri-kanan; ubah ruas/kemiringan/lebar di `kapalDazzle()`). Sarat 8,5 m seperti kapal-kargo.
  `meriam-lapangan`: part `r_laras` (poros `MERIAM_POROS.laras = [0, 1.05, .05]`, elevasi = `rotation.x` NEGATIF). `kursi-van` 1,26 m (1:1),
  `map-rahasia`/`map-terbuka` 0,235 × 0,31 m (perbesar `s` di adegan meja). Semua tanpa tulisan/lambang (kotak cap & papan nama kosong).
  `LING.pelabuhan()` → `{grup, pal:'pelabuhan', lantai: 2.5, tepi: 0 (muka dermaga, laut di z > 0), x: [-200, 200], derekZ: -17, relZ, lampuZ, gudangZ: -70, mercu}`.
  Penempatan di uji: gudang `ry = π/2` (pintu ke laut), derek `ry = 0` di `derekZ` (bum ke laut), roro `ry = π/2` y −9,5 z 17,5, kargo/dazzle
  `ry = −π/2` y −8,5 z 10,6. Air pelabuhan tidak menerima bayangan (tepi bayangan bergerigi di bidang luas); bidik membelakangi matahari
  (palet `arah` dari −x/−z) supaya tidak silau.
- Kedalaman 24-bit: RT multisample template (three r128) tanpa depthTexture dapat renderbuffer DEPTH_COMPONENT16 → di adegan besar
  (kapal 200 m, near 0,03) tutup dalam lambung menembus kulit luar jadi "anak tangga"/gigi gergaji di garis air, dan detail tipis
  (kisi ventilasi, kabin derek) hilang. `motion/kit/forma.js` sekarang memasang `RT.depthTexture` UnsignedIntType (24-bit) saat dimuat —
  ketelitian saja, efek layar tidak berubah. Episode tanpa kit forma yang punya objek besar: salin baris itu. Garis air (`boot`) di
  `lambung()` kit-laut sekarang segaris dengan lambung (dulu 1,004× → tutup pita menonjol).

Catatan merek dan desain: di episode yang menyebut produk (Monopoly, Volkswagen, Ford, Hughes Glomar, dan sejenisnya), **jangan menirukan desain atau logonya**. Pakai bentuk generik.

- P9 / 025 Cod Wars — **menunggu Gerbang 1** (V2.1; produksi aset selesai): 19 aset, 9 direvisi menurut catatan Claude, 10 dipertahankan identik. Generator `tools/forma/kit-codwars.mjs`; `motion/pustaka/glb-codwars.txt` + `uji-codwars.js` memakai studio asli 002, daftar pivot dan target close-up dalam koordinat engine. Strict 19 aset tersedia (9 V2 lulus, 10 V1 tidak diubah). Sarat perkiraan 4,0 / 4,7 / 4,5 m (penjaga pantai / fregat / pukat). Preview geometri `qa/eps025/PREVIEW.md`. Loader asli 19/19, pivot/lampu diuji numerik; laporan qa/eps025/QA-TEKNIS.md. Potret studio dan persetujuan visual diserahkan kepada Claude/user.
- P10 / 026 — **menunggu Gerbang 1** (produksi aset selesai): 10 aset Yogya 1949, tools/forma/kit-yogya49.mjs, qa/eps026/ASET-026.md, motion/pustaka/glb-yogya49.txt + uji-yogya49.js. Strict dan loader asli 10/10, uji numerik pivot/lampu lulus, preview qa/eps026/PREVIEW.md; potret studio asli dan persetujuan visual oleh reviewer. Tidak mengubah motion episode.
- P11 / 028 — **menunggu Gerbang 1** (produksi aset selesai): enam aset Turtle 1775/1776, generator tools/forma/kit-turtle1776.mjs, referensi qa/eps028/ASET-028.md, fixture motion/pustaka/glb-turtle1776.txt + uji-turtle1776.js. Strict dan loader asli 6/6; QA numerik 41 setup; preview qa/eps028/PREVIEW.md. Turtle model solid nonfungsional dan kapal layar generik. Studio visual oleh reviewer; tidak mengubah motion episode.
- Episode 030 Paperclip — **menunggu Gerbang 1** (produksi mesh selesai pada cakupan 11 model): 1059 pernyataan bagian; generator `tools/forma/kit-paperclip-030.mjs`, `qa/eps030/ASET-030.md`, fixture `motion/pustaka/glb-paperclip-030.txt` + `uji-paperclip-030.js`. Strict/reproducible/loader 11/11, 59 setup numerik. Tiga model dipoles setelah preview; `qa/eps030/PREVIEW.md` dan `qa/eps030/QA-TEKNIS.md`. Visual studio dan scene integration belum dikerjakan. Model roket visual eksterior, bukan replika teknik. V-2 baru tidak termasuk.
- 032 — **menunggu Gerbang 1** (produksi aset selesai): 9 model, 1031 part; mansion Bletchley, bilik telepon, Enigma nonfungsional, stopwatch, pensil, koran, lapak, meja, surat. `tools/forma/kit-teka-teki-032.mjs` + `qa/eps032/ASET-032.md`; strict/reproducible/loader 9/9, 60 setup numerik. `qa/eps032/PREVIEW.md` dan `qa/eps032/QA-TEKNIS.md`; fixture `motion/pustaka/glb-teka-teki-032.txt` + `uji-teka-teki-032.js`. Hias dan part khusus 032 saja. Native visual reviewer belum, scene tetap.

## 8. Alat dan perintah (dari root repo, container cloud)

```bash
# skill: unzip zip milik user ke ~/.claude/skills/ (jangan commit)
motion/tools/siapkan.sh 001-czech-hedgehog          # rakit output/mf/001-.../scene.html dari scene.ed + template
export CHROME=$PWD/motion/tools/chrome-cloud.sh MF_PORT=9333 NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost
M=~/.claude/skills/motion-format/scripts/mf.py
python3 $M cadangan output/mf/001-czech-hedgehog "catatan"           # selalu sebelum mengubah
python3 $M rakit output/mf/001-czech-hedgehog
python3 $M potret output/mf/001-czech-hedgehog --t 2,11,26           # lembar.jpg + .potret/NN.jpg ukuran penuh; "error halaman: tidak ada" = bersih
python3 motion/tools/bangun-pub.py output/mf/001-czech-hedgehog /tmp/pub/001/index.html   # pratinjau mandiri + pemutar
node motion/tools/sfx.mjs 001-czech-hedgehog /tmp/sfx.wav            # render SFX synth (lalu ffmpeg → mp3 128k)
motion/tools/simpan.sh 001-czech-hedgehog                            # simpan balik ke motion/episodes/ sebelum commit
```

**Catatan teknis**
- Folder `output/` di-gitignore. Yang tersimpan hanya `motion/episodes/*` dan `motion/kit/*`.
- Kit di `motion/kit/` disisipkan **langsung** (salin-tempel) ke `scene.html`. Kalau kit diubah, sisipkan ulang ke tiap episode.
- 002 dulu dirakit dari beberapa potongan lewat skrip sementara. Sekarang cukup edit `scene.html` hasil `siapkan.sh`, karena `scene.ed` sudah memuat versi akhirnya.
- Inti mesin: `SCENE = {dur, frame(t), build(tl), audio, sub, muat}`. Semua gerak murni dari `t`. Acak pakai `rng(seed)`.
- Nama inti yang dipakai mesin (jangan ditimpa): `q W8 SUB E label split seg AMAN W H lerp clamp nz rng hash mk kanvas $ A DUR P L sstep`.
- `kt('kata', n)` = waktu kata ke-n dari `kata.js`. Prefiks `=` artinya cocok persis.
- Resep sejarah-3d memakai:
  - post-processing: HalfFloat RT → bloom → god-ray → shader AKHIR
  - kabut tinggi `kabut()` dengan `uKd`/`uKh`
  - `PALET` + `pakaiPalet`
  - helper `inst()` (InstancedMesh), `gabung()`/`gabungV()` (gabung geometri; `gabungV` menjaga warna vertex)
- Contoh tank bergerak (rantai beredar, roda berputar): `buatTank` + `jalanRantai` + `LINTAS_RANTAI` di 001.

**Aset Forma di motion-format (pustaka, Des 2026)**
- Forma: pakai paket npm `forma-3d` (WASM murni, tanpa dependensi). Pasang di luar repo, jangan commit:
  `npm pack forma-3d && tar xzf forma-3d-*.tgz` → `FORMA=<folder>/package/bin/forma.mjs` (beri `chmod +x`).
- Model baru ditulis sebagai generator: `tools/forma/kit-militer.mjs` (kapal-kargo, kapal-selam, tank, truk, pesawat).
  `node tools/forma/kit-militer.mjs [kunci]` → `assets/forma/src/<kunci>.forma`, lalu `FORMA=… node tools/forma-build.mjs <kunci>` → `assets/forma/<kunci>.glb` + `qa/forma/<kunci>.png` (4 sisi).
  File berpenanda `# forma: no-strict` (lambung tipis) dibangun tanpa `--strict`; bagian cacat tetap dilaporkan.
- Pemakaian di episode: tulis kunci GLB di `motion/episodes/<EP>/glb.txt` (satu per baris). `siapkan.sh` lalu memanggil `motion/tools/glb-data.py`,
  yang menulis `glb-data.js` (base64) + menyalin `motion/kit/vendor/GLTFLoader.js` (three r128, MIT) + menyisipkan tag script. `bangun-pub.py` ikut membundel keduanya.
- Sisipkan kit `motion/kit/forma.js` ke `scene.html`, lalu `SCENE.muat` wajib menunggu `formaSiap()`.
  `formaAktor(kunci, {pos, ry, s, induk, benih, kotor, halus, cat, tex, warna, lampu, poros, anak})`; part `r_<id>_*` → `g.userData.parts[id]`.
  Tank: `poros: {kubah: [0, 2.0, .2], laras: [0, 2.38, 1.66]}, anak: {laras: 'kubah'}`. Roda: `formaGulir(g, meter, R)`.
- `halus` (sudut lipat normal) untuk kit-militer = 14°. Sudut besar menyatukan normal di lipatan tajam → bayangan bergerigi.
- Uji aset Forma di studio seri: `GLB_UJI=motion/pustaka/glb-uji.txt UJI_JS=motion/pustaka/uji-aset.js motion/tools/uji-aset.sh 002-ghost-army forma`.
- Lembar aset pustaka batch 1 (artefak, privat): slug `b5b46594-5d7d-4cc6-b922-8e9d2c77caf4`.
- Generator Forma sejarah: `tools/forma/kit-sejarah.mjs` (`panjandrum`, `panjandrum-3`, `tembok-atlantik`, `pondok-pantai`, `tribun`).
  Panjandrum: part `r_roda{l,r,m}_*` + `r_drum_*`; di scene pakai `poros: {drum: [0, 1.54, 0]}` dan `anak` roda → drum.
- Penanda kit di scene: tulis `/*@KIT forma*/` di `scene.html`. `siapkan.sh` mengisinya dari `motion/kit/forma.js`, `simpan.sh` melipatnya lagi
  (`motion/tools/kit-sisip.py`), jadi isi kit bersama tidak ikut masuk `scene.ed`. 003 adalah episode pertama yang memakainya.
- Arahan 003 (contoh pola untuk episode berikutnya):
  - `BIDIKAN` = daftar `[mulai, fn(t) → {p, s, fov}]`, potongan keras di dalam adegan. Helper: `geser`, `ikutPJ`, `keArah`, `dT` (titik relatif pasir).
  - Jalur benda bergerak = `jalanPJ({t0, x, z, v, naik, belok: [[t, ω]], henti})`, fungsi waktu murni. Asap, kabel, dan roket lepas dihitung ulang dari fungsi itu.
- Gerak tokoh manual (bukan CozyClay): `engine/chars3d.js` pose menerima `jongkok` (0..1, tekuk lutut) dan `condong` (rad, badan maju),
  default 0 jadi episode lama tidak berubah. Tiarap bertahap di `tokoh(k, P, J, t, {tiarap: t => 0..1})`: 0–.35 jongkok, .35–1 rebah ke depan.
- Warna tokoh chars3d di three r128: hex material (matcap/toon) harus `convertSRGBToLinear()` di `mk` scene, kalau tidak warna baju
  terangkat pucat/putih (mantel hitam jadi abu muda). Sudah di 003, 001 & 002 (Des 2026, disetujui user).
- Varian warna tokoh tanpa ubah chars.js: `VAR('tourist', {coat: [...], stripes: ...})` di `DAFTAR_TOKOH` 003.
- Matahari pagi template ada di sisi +x: bidikan dari +x ke arah roket nyala bikin silau. Ambil dari sisi −x.
- Pelajaran framing 9:16: lebar pandang horizontal cuma ±25° (fov vertikal 40–44°). Bidikan lebar disusun vertikal (kamera tinggi, kedalaman jadi atas-bawah); benda samping lebih dari ±3 m pada jarak 13 m pasti keluar frame.

## 9. Kalimat pembuka untuk sesi baru (salin ke chat)

> Lanjut proyek Opa Jenderal versi motion-format. Baca `motion/SERAH-TERIMA.md` dan `motion/README.md` dulu, pasang skill motion-format dari zip milikku, lalu mulai §6.1 (ganti adegan munchen 001, konsep A) dan §6.2 (rework 002) pakai alur "aset dulu" di §5. Tunjukkan lembar aset ukuran penuh sebelum animasi.
