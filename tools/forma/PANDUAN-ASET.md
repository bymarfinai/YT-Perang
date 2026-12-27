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
- Mulai branch dari `main` terbaru (lihat `AGENTS.md` di root), satu branch per episode. Jangan menghapus atau mengubah file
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

### 3a. Kendaraan & alat transportasi (mobil, truk, kereta, sepeda, gerobak, derek)
Kendaraan paling gampang kelihatan "mainan balok". Aturan tambahannya:
- **Proporsi dari angka nyata.** Tulis di header generator: panjang, lebar, tinggi, jarak sumbu roda, lebar jejak, diameter roda
  (dari satu kendaraan nyata sejenis, tanpa menyebut merek). Roda yang kekecilan/kebesaran langsung merusak semuanya.
- **Bodi melengkung, bukan kotak.** Pakai teknik `tools/forma/kit-kendaraan.mjs`: siluet SAMPING (banyak titik, kurva `cr`)
  ∩ DENAH (`rrect`, sudut membulat) ∩ PENAMPANG (sisi miring ke dalam di atas pinggang). Kaca, pilar, atap, bemper dipotong dari
  solid yang sama supaya ikut lekuk bodi. Kap, spatbor, dan atap mobil lama harus kelihatan membulat dari ¾.
- **Roda = aset kecil sendiri:** ban (torus, karet) + pelek + naf + lubang/jari-jari + mur. Lengkung spatbor mengikuti roda dengan
  celah. Roda yang bisa berputar dipisah jadi `r_<id>_*` (poros sumbu x), roda depan bisa belok kalau perlu.
- **Bagian bawah tidak kosong:** rangka/sasis, gandar, per daun atau suspensi, knalpot, tangki. Dari ¾ rendah kolong kelihatan.
- **Detail wajib mobil/truk:** gril berkisi (potong, bukan tempel), lampu depan (reflektor + kaca `skyglass` kalau harus nyala) dan
  lampu belakang, bemper, garis pintu + gagang + engsel, kaca spion, wiper, kaca menjorok dengan bingkai, pijakan kaki,
  ban serep/kap mesin bergaris untuk mobil lama. Interior minimal: jok, setir, dasbor (kelihatan lewat kaca).
- **Detail wajib kereta api:** ketel + gelang + kubah uap/pasir + cerobong + lampu, kabin berjendela, roda penggerak berjari-jari +
  pemberat, **batang penggerak & batang kopel** (part terpisah kalau roda berputar), silinder uap + katup, pipa & pegangan sepanjang
  ketel, tangga, penyangga (buffer) + kait, bogi + kotak gandar + per. Gerbong: rangka bawah, tiang, rem tangan, sambungan.
  Rel: profil rel, bantalan, pelat + paku, balas.
- **Detail wajib derek/alat berat:** rangka kisi (batang diagonal, bukan balok pejal), kabin, katrol + tali + kait, roda/rel,
  tangga + pagar, pemberat.
- **Sepeda/kendaraan ringan:** rangka pipa bulat, jari-jari, rantai + gir + pedal, rem, sadel berpegas, lampu, spatbor, standar.
- **Kontrak part:** roda `r_fl/r_fr/r_rl/r_rr` (atau `r_roda<n>`), pintu `r_pintu_<sisi>`, bagian gerak lain bernama jelas. Tulis
  di header: nama part, sumbu putar, arah positif, batas aman (supaya tidak menembus bodi), dan poros kalau bukan di tengah.
- **Cek khusus:** potret samping murni (proporsi), ¾ depan, ¾ belakang, ¾ rendah (kolong + roda), dan satu potret roda diputar /
  pintu dibuka kalau ada part gerak. Taruh di samping `truk-30` atau tokoh seri untuk cek skala.
- **Contoh jadi yang bisa ditiru:** `tools/forma/kit-kereta.mjs` (`sedan-30`, `lokomotif-uap`, `tender-uap`, `derek-gantri`) dan
  `tools/forma/kit-darat.mjs` (`truk-30`, `pikap`, `van`). Helper siap pakai dari kit-darat: `bodi` (siluet ∩ denah ∩ penampang),
  `tembusX/tembusY` (lubang jendela), `spakbor`, `rodaJari`, `lampuBulat`, `seamV/seamH` (garis pintu).
- **Rangka kisi** (derek, menara, jembatan): tali atas/bawah dari `box`, tegak dari `box`, diagonal dari `tube([...], r=)`. Batang
  ≥ .04 m supaya kebaca dari jauh. Jangan ganti kisi dengan balok pejal.
- **Mekanisme yang saling terhubung** (batang roda lokomotif, engkol, piston): bagian gerak jadi part terpisah DAN sediakan satu
  fungsi penggerak di `motion/kit/forma.js` (contoh `lokoJalan(B, sudut)`) supaya semua part bergerak serempak dan tetap
  tersambung. Part tanpa fungsi penggerak = setengah jadi. Simpan posisi awal part sekali, lalu hitung dari sudut — jangan menumpuk.
- **Pose diam harus masuk akal:** pin engkol di bawah, pintu tertutup, kait tergantung lurus. Tulis pose diam itu di header.
- **Kamera uji layar tegak 9:16:** lebar pandang cuma ±40% dari jarak kamera. Mobil 4,5 m butuh kamera ±9–11 m; kalau terlalu
  dekat aset terpotong dan kelihatan "raksasa". Aset > 12 m: perkecil AKTORNYA di lembar uji (`s: .3`, tulis di judul potret),
  asetnya tetap 1:1.
- **Matahari studio datang dari arah −x, −z.** Untuk potret depan yang terang, putar aset 180° dan taruh kamera di sisi −x, −z.
- **Senjata & benda militer:** kalau tidak bisa dibuat detail, JANGAN ganti dengan balok/siluet. Tulis di catatan episode bahwa
  aset itu dilewati, supaya dikerjakan lewat `tools/forma/kit-artileri.mjs`.

### 3b. Kelas A: aset yang dilihat dari dekat (barang di tangan, senjata, aset yang mau dijual)
Patokannya `assets/tokoh/senapan-tripo.glb`: bentuk mengalir, permukaan kayu dan logamnya terbaca, tepinya aus. Warna polos per
bagian tidak lulus kelas ini, sebagus apa pun bentuknya.

**Bentuk** (contoh: `kit-genggam.mjs`, `kit-senapan.mjs`, `kit-pengebom.mjs`)
- Mulai dari ukuran benda nyata, tulis di komentar generatornya.
- Badan memakai loft, revolve, atau sweep dengan penampang yang berubah. Balok dan tabung polos hanya untuk bagian yang aslinya memang begitu.
- Kurva kontrol dihaluskan (`halus`, Catmull-Rom). Di sebelah garis lurus panjang kurva ini melenting keluar; untuk alur berujung
  bulat pakai `kapsul()`.
- Tepi dibulatkan atau di-bevel supaya menangkap cahaya. Bagian yang bertemu harus kelihatan sambungannya: sekrup, ring, jahitan, simpul.
- Benda berongga (cangkir, ember, lubang laras, penutup mesin) benar-benar berongga. Profil `revolve` yang tidak menyentuh sumbu
  harus ditutup sendiri; kalau lupa, Sculta mengisinya jadi pejal tanpa peringatan (dulu mesin pengebom hilang karena ini).
- `tube` dan `sheet` gagal kalau menembus dirinya: belokan terlalu tajam, jarak lilitan < 2 × jari-jari, atau lebar mendekati 0.

**Tekstur** (langkah kedua, sesudah kompilasi)
- `python tools/forma/tanam-tekstur.py <kunci>` menanam peta warna, ORM (oklusi, kasar, logam), dan normal ke dalam `.glb`, jadi
  asetnya tetap bertekstur di program lain. Cara pasang ada di kepala berkasnya. Tekstur dihitung dengan rumus, tidak ada foto atau logo.
- Pola dipilih dari nama bahan. Untuk pola khusus, generator menulis baris `# lukis: {…}` di `.forma`
  (`px`, `uk` = ukuran acuan, dan pola per bagian). Barang genggam 512–1024 px; senjata dan kendaraan 2048 px.
- Benda dengan bagian yang bergerak atau muncul di atas permukaan (jarum di muka jam, ruas rute di peta, foto di lembar susun): tulis `"lepas": 1` (semua `r_`) atau `"lepas": "jarum"` (regex id) di baris `# lukis:`. Tanpa itu bayangan posisi awalnya ikut tercetak, jadi rutenya sudah kelihatan sebelum digambar. Ceknya: potret dengan `--pose` bagian itu dipindah.
- **Kompilasi ulang menghapus tekstur.** Urutannya selalu: generator → `forma-build` → `tanam-tekstur`. Alatnya menolak GLB yang
  sudah bertekstur.
- Engine memakai tekstur itu apa adanya; opsi `warna`, `cat`, `tex`, `skalaTex`, dan `halus` tidak berlaku. Bahan bernama `glass`,
  `clearglass`, `skyglass`, dan `water` tidak dilukis, jadi jendela, kaca bening, dan lampunya tetap bisa dinyalakan.
- **Aset adegan** (kendaraan, bangunan, medan, isi ruangan) memakai mode besar: otomatis untuk hasil `kit-*-perang.mjs`, selain itu
  `BESAR=1` di depan perintah atau `"besar": true` di baris `# lukis:`. Bedanya:
  - pola memakai ukuran nyata (bata 23,5 cm, papan cetakan beton 22 cm), dan tiap keping sedikit beda warna;
  - bagian bawah kena debu jalan (`lumpur` 0–1; isi ruangan .3);
  - ukuran lembar 1024–2048 px dipilih dari luas permukaan;
  - bentuk kembar yang kecil atau dari logam (sepatu rantai, roda, baut, peluru, duri kawat) berbagi satu lukisan. Generator cukup
    memakai bentuk yang sama berulang; jangan dibuat ulang satu-satu, karena berkasnya membengkak dan teksturnya jadi kabur.
  - Pilihan per bahan dan per nama bagian ada di `BAWAAN` dan `BAGIAN` di `tanam-tekstur.py`.
- **Senjata dan amunisi alutsista** (hasil `kit-alut-senjata*` dan `kit-alut-amunisi*`) otomatis memakai `gaya_senjata`: di sumbernya
  hampir semua bagian berbahan `paint`, jadi bahan aslinya dibaca dari warna, kilap, dan nama bagian.
  - Abu-abu mengilap = baja, abu-abu kusam = plastik (digelapkan supaya beda dari baja), cokelat di gagang/popor = kayu, sangat kusam = kain.
  - Badan bom, rudal, dan torpedo = cat pabrik rapi di atas logam; bilah = baja bersih; lubang dan celah tetap hitam polos.
  - Kalau tebakannya salah untuk satu bagian, tulis polanya di baris `# lukis:` generatornya. Jangan ubah aturan umumnya.
- **Kendaraan, kapal, dan pesawat alutsista** (hasil `kit-alut-*` selain senjata dan amunisi) otomatis memakai `gaya_alut`,
  dipilih dari nama kit: darat, udara, atau laut.
  - Darat = cat lapangan aus + debu jalan. Udara = kulit pelat dengan garis panel tipis dan paku keling, tanpa lumpur.
    Laut = pelat las, sedikit luntur karat, geladak lebih kusam; kapal kayu = papan lambung dan geladak.
  - Geladak bercat cokelat dianggap kayu. Merah atau kuning pekat, garis, dan pipa dianggap baja. Kapal modern yang geladak bajanya
    cokelat didaftarkan di `GELADAK_BAJA`. Cek geladaknya dari dekat: di gambar kecil papan kayu dan pelat baja mirip.
  - Lembar 1024 px; 1536 px untuk kapal lebih dari 60 m dan interior besar. Peta ORM-nya setengah ukuran supaya berkas tidak membengkak.
  - **Kapal: tanam tekstur SEBELUM `kit-alut-laut.mjs --rapatkan`.** Langkah itu membuang nama bagian, padahal polanya dipilih dari nama.
- **Cek rantai menembus spatbor** (kendaraan berantai, sebelum menanam): `python tools/forma/cek-rantai.py <folder glb> <kunci…>`. Tanda ✘ wajib dilihat dari dekat;
  tank memakai `kaki()` + `spatbor()` dari `kit-alut-tank-alat.mjs` supaya tinggi rantainya disetel otomatis.
- **Cek tekstur melar** sesudah menanam: `python tools/forma/cek-melar.py <kunci…>`, wajib di bawah 1%. Bagian yang bentuknya sama tapi
  ditarik ke ukuran berbeda (dinding, papan, lantai kabin) dulu teksturnya tertarik sampai puluhan kali; sejak 25 Des 2026
  `tanam-tekstur.py` menerapkan ukuran aslinya dulu.
- **Kembalikan urutan simpul** sesudah menanam: `python tools/forma/massal/urut.py <folder asal> <folder hasil> <kunci…>`, sebelum GLB polosnya ditimpa. Blender mengacak
  urutan dan nama simpul, padahal resep bongkar membacanya. `cek-kedip.mjs` juga bisa dipakai pada GLB yang sudah bertekstur.
- Gambar di dalam GLB disimpan sebagai JPEG 4:4:4 (warna tidak diperas). Jangan diganti ke JPEG biasa: sambungan lembar tekstur jadi
  kelihatan sebagai garis dan bintik dari dekat. Aset yang ditanam sebelum 25 Des 2026 (stok perang, `genggam-*`) masih memakai cara lama.
- Banyak aset sekaligus: jalankan beberapa proses bersamaan dengan `INTI=1`, satu kunci per proses (sekitar 1–3 menit per aset).
- Pola halus (serat kayu, anyaman, garis panel) dicek di resolusi akhir. Draf 512 px bisa menipu: polanya jadi riak atau garisnya ketebalan.

**Lulus kalau**
- Dari jarak dekat, orang langsung tahu bendanya apa dan bahannya apa, tanpa membaca judul.
- Dijejerkan dengan `senapan-tripo.glb` di pencahayaan yang sama, tidak kelihatan seperti mainan polos.
- Dipotret minimal dari dua sudut plus satu close-up, dan lulus uji pemakaiannya (barang di tangan: `tools/tripo/uji-barang.cjs`).

## 4. Cek sebelum diserahkan
- Aset yang tidak lewat Sculta (mis. `pahat-tangan.py`): `python tools/forma/cek-balik.py <glb>`; volume negatif = jaring terbalik, tampak bolong.
- Kompilasi `--strict` tanpa error; src harus sama persis dengan hasil generator.
- Uji di engine ASLI (`motion/kit/forma.js`: `formaAktor` + `formaSiap`), bukan lighting buatan sendiri. Kalau tersedia, pakai
  lembar uji repo: `motion/pustaka/glb-<nama>.txt` + `uji-<nama>.js` (contoh `uji-teater.js`).
- Palet `siang` di uji: matahari dari BELAKANG, jadi ¾ depan kena bayangan. Wajib sudut: ¾ depan, ¾ belakang,
  atap, senja (lampu nyala & padam kalau ada), plus 1–2 close-up. Kamera close-up diarahkan ke koordinat bagian yang
  dimaksud (hitung dari generator), bukan ditebak.
- Lihat sendiri tiap potret: objek kepotong, bidang polos, silau, tulisan tak terbaca, melayang/tembus, kembar.
- Catatan di `qa/eps<NNN>/ASET-<NNN>.md`, status "menunggu Gerbang 1".
- Semua catatan aset satu episode di **satu folder** `qa/eps<NNN>/` (lihat `qa/README.md`):
  `ASET-<NNN>.md` (referensi foto + inventaris), `QA-TEKNIS.md` (strict/loader), `PREVIEW.md` (gambar preview),
  `REVISI.md` (catatan review). Jangan menaruh catatan episode di `tools/forma/` atau langsung di `qa/`.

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
