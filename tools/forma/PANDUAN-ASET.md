# Panduan aset 3D (Sculta/Forma) — seri Opa Jenderal

Untuk siapa pun yang membuat aset di repo ini (Claude, GPT, manusia). Ikuti cara kerja ini persis.
Contoh yang sudah benar: `tools/forma/kit-teater.mjs` + `motion/pustaka/uji-teater.js`.
Berlaku untuk semua aset di semua episode, bukan untuk satu episode tertentu.

## 1. Alat & jalur file (WAJIB)
- Modeling pakai Sculta (npm `sculta-3d`, dulu Forma; sintaks sama). Programnya JANGAN di-commit.
- Generator JavaScript: `tools/forma/kit-<nama>.mjs` → menulis `assets/forma/src/<kunci>.forma`
  (header: "dibuat oleh tools/forma/kit-…; edit generatornya, bukan file ini").
- Kompilasi lewat alat repo: `FORMA=<wrapper sculta> node tools/forma-build.mjs <kunci>` → `assets/forma/<kunci>.glb`.
- Nama kunci pola pustaka bahasa Indonesia: `fasad-…`, `gedung-…`, `bioskop-…`, `barang-…`, `kapal-…`, `pesawat-…`.
- Kode harus bisa dibaca & direvisi: satu fungsi/blok per aset, komentar per bagian, satu pernyataan per baris.
  Jangan dipadatkan jadi baris panjang.
- Mulai branch dari branch Claude terbaru, satu branch per episode. Jangan menghapus atau mengubah file
  milik branch/aset lain (termasuk `qa/` milik episode lain).

## 2. Kontrak dengan engine (`motion/kit/forma.js`)
- Koordinat Sculta: x = lebar, y = kedalaman, DEPAN di y negatif, z = atas, meter ukuran asli.
  Di engine depan jadi +z, tapak di y = 0 (tidak melayang/tenggelam). Kapal: lunas di z = 0, catat draft.
- Material dipilih dari NAMA: plaster, concrete, stone, brick, wood/oak/door/planks/siding, tiles/shingle,
  canvas/sack/rope, paint/iron/zinc/trim/black, brass/chrome, rubber, glass, skyglass.
- Warna linear. Patokan pustaka: stone ≈ .50, brick ≈ .31/.16/.10, plaster ≈ .66. Bandingkan dengan aset lama,
  jangan menebak.
- `glass` = jendela yang bisa menyala acak saat malam. `skyglass` = lampu.
  skyglass hanya untuk lampu kecil (bohlam, strip, lampu dinding). Bidang besar skyglass terlihat seperti
  lampu sorot putih; pakai glass gelap + bingkai.
- Bagian bergerak/menyala: node `r_<id>_…` → `g.userData.parts[id]` (lamps, prop, radar, roda, daun0, …).
  Pivot harus dicek: putar part-nya di uji dan pastikan berputar di sumbu yang benar.
- Tulisan/poster/angka = lapisan hias, BUKAN geometri: `hias<Nama>(isi, o, rnd)` di `motion/kit/forma.js`,
  daftarkan di `FORMA_HIAS['<kunci>']`, pakai `HIAS_TEX` + `hiasTeks` + `hiasStiker`. Koordinat engine: Sculta (x,y,z) → (x, z, −y).
- Aksi (lampu nyala/padam, pintu buka) = fungsi pembantu kecil di forma.js (contoh `bioskopNyala(B, k)`, `bukaHangar(H, k)`).

## 3. Standar detail "1:1"
- Referensi foto dulu; tulis ciri yang TERLIHAT. Yang tidak terlihat ditandai "perkiraan" di header generator.
- Bukaan dipotong (`cut`) dan menjorok: kaca mundur ±0,3 m di belakang kusen. Jendela: kusen, ambang, lintel, munting.
  Pintu: kusen, daun, pegangan, anak tangga.
- Lapisan arsitektur: plinth, string course/cornice/dentil, pilaster, coping, talang & pipa turun.
- SEMUA SISI berisi, termasuk samping, belakang, atap. Tembok polos lebar = GAGAL.
- Siluet menarik dari jauh: beda tinggi massa, elemen menonjol. Benda ikonik kecil yang bikin "hidup".
- Tanpa logo, lambang, bendera, tanda negara. Merek generik.
- Terbaca dari jarak ¾ (bidikan normal di video 9:16): batang/kisi/ornamen ≥ .06 m, pola rapat & saling
  terhubung. Detail yang cuma kelihatan di close-up tidak dihitung.
- Jangan pakai cetakan sama untuk semua gedung. Belakang & atap tiap aset harus beda: posisi/ukuran rumah
  tangga, jumlah skylight, letak pintu bongkar muat, tangki air, papan reklame kosong, cerobong. Kalau dipajang
  berderet tidak boleh kelihatan kembar.
- Bentuk organik (hewan, ikan, tubuh) harus halus: banyak segmen/loft, bukan bersegi. Warna sesuai spesies
  (gradasi punggung → perut, bintik, garis lateral).
- Detail minimum per jenis:
  - Gedung: semua yang di atas + puncak/atap setback tidak kosong.
  - Kapal: railing, tangga, sekoci + davit, jendela anjungan, jangkar, tali tambat, ventilasi, garis air, baling-baling.
  - Kapal selam: garis pelat, menara + jendela + periskop/antena, sirip selam, sirip ekor salib, baling-baling, lubang lambung.
  - Pesawat: garis panel, kaca kokpit, jendela, nacelle + baling-baling detail, roda, antena.
  - Alat/benda kecil: fungsinya harus kebaca dari bentuknya (pengait, pisau, tuas, engsel). Gumpalan abstrak = GAGAL.

## 4. Cek sebelum diserahkan
- Kompilasi `--strict` tanpa error; src harus sama persis dengan hasil generator.
- Uji di engine ASLI (`motion/kit/forma.js`: `formaAktor` + `formaSiap`), bukan lighting buatan sendiri. Kalau tersedia, pakai
  lembar uji repo: `motion/pustaka/glb-<nama>.txt` + `uji-<nama>.js` (contoh `uji-teater.js`).
- Palet `siang` di uji: matahari dari BELAKANG, jadi ¾ depan kena bayangan. Wajib sudut: ¾ depan, ¾ belakang,
  atap, senja (lampu nyala & padam kalau ada), plus 1–2 close-up. Kamera close-up diarahkan ke koordinat bagian yang
  dimaksud (hitung dari generator), bukan ditebak.
- Lihat sendiri tiap potret: objek kepotong, bidang polos, silau, tulisan tak terbaca, melayang/tembus, kembar.
- Baris di `motion/SERAH-TERIMA.md` §7, status "menunggu Gerbang 1".

## 5. Aturan repo
- Commit + push di branch sendiri. Jangan merge, jangan PR kecuali diminta.
- Jangan commit binary Sculta/Forma, API key, data pribadi. Jangan ubah efek layar (bloom, grain, vignette, tilt-shift).
- Laporan akhir: detail yang ditambahkan, mana dari foto vs perkiraan, daftar sudut yang dipotret.

## 6. Review & revisi
- Panduan ini berlaku untuk SEMUA aset di SEMUA episode. Catatan revisi khusus satu episode tidak ditulis di sini,
  tapi di catatan review episode itu (mis. `qa/eps<NNN>/…/REVISI.md` di branch asetnya).
- Setiap aset dirender ulang di pipeline asli oleh reviewer sebelum Gerbang 1. Aset yang sudah dinilai bagus jangan diubah
  saat mengerjakan revisi aset lain.
- Kalau satu kesalahan muncul di lebih dari satu aset, tambahkan aturannya ke §2–§4 supaya tidak terulang.
