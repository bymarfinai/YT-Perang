# Motion Shorts 3D: Style Guide & Pipeline

Referensi gaya: reel IG *segmentzerostories* (faceless 3D Shorts yang dibuat dengan Claude Code), satu genre dengan skill publik *claude-animated-shorts*.
Contoh jadi: **Czech Hedgehog** (67 detik, narasi Bahasa Indonesia). Mesinnya ada di `claude/motion-shorts/engine-template.html`.

---

## ★ STANDAR 001 (WAJIB, disetujui user 5 Des 2026; mengalahkan aturan lain yang bertentangan)
Episode 001 (Czech Hedgehog) adalah patokan mutu. Uji ulang 015 Wojtek dengan ritme 001 (episode uji `915-wojtek-uji-001`) dinilai user jelas lebih enak, dengan narasi yang sama persis. Jadi yang membuat 001 enak ditonton adalah **penyutradaraan gambar**, bukan naskahnya saja.

**Urutan kerja wajib: storyboard → cek → perbaiki → disetujui user → baru animasi.**
1. Tulis `episodes/NNN-*/storyboard.md` (format di kepala `tools/storyboard.mjs`; contoh `episodes/915-wojtek-uji-001/storyboard.md`): satu baris per shot = `id | mulai (kata) | say (kata yang diwakili gambar) | layar (benda yang tampil) | kamera | lokasi | catatan (opa · glide · flash-forward · teks · kartu)`. Cukup pakai `words.json` estimasi kalau VO belum ada.
2. `npm run storyboard NNN` mengecek STANDAR 001 dari storyboard saja (ritme, hook, glide, Opa, layar bersih, kata `say` jatuh di shot-nya, lokasi, kamera berulang), lalu menulis `storyboard.review.md` (tabel narasi yang terdengar vs layar, untuk dibaca user di HP) dan `storyboard.gen.js` (kerangka `S`, `HOST_SHOTS`, `GLIDE`, `SUBJ`, exposure sheet).
3. Perbaiki sampai lulus, kirim `storyboard.review.md` ke user. **Animasi baru dibangun setelah user setuju.**
4. Setelah animasi jadi, gerbang di bawah mengecek frame yang sebenarnya (apakah benda di storyboard benar-benar tampil besar dan utuh). Render final dilakukan user di laptop.

**Gerbang mutu otomatis (5 Des 2026; aturan di bawah DIPAKSA alat, bukan cuma ditulis):**
- `npm run check NNN [NNN…]` = cek cepat gerbang 1 + 2. `npm run gate NNN` = ketiga gerbang. `npm run ready NNN` = jalankan ketiganya, dan hanya kalau lulus status jadi `ready` (+ `meta.gate` berisi skor dan hash `story.js`).
- `npm run render NNN` (final, bukan `--preview`/`--from`/`--to`) **menolak** episode yang belum lulus. Hasil `ready` dipakai selama `story.js` tidak berubah; kalau berubah, gerbang dijalankan ulang. Darurat: `--skip-gate` (dicatat di `meta.gate_skipped`).
- **Gerbang 1:** skor standar 001 **≥ 7/8** (tabel di bawah).
- **Gerbang 2, Narasi → Layar:** setiap shot cerita (bukan `HOST_SHOTS`, bukan shot penutup) wajib punya entri `SUBJ` dengan kata narasinya:
  ```js
  const SUBJ={ kg:{say:'seberat', at:subjBox(shell3)}, ship2:{say:'pasukan', at:subjBox(ship)}, drink:{say:'dia', n:2, at:subjBox(pfCub)} };
  ```
  Alat mengecek: kata `say` (kemunculan ke-`n`) diucapkan di dalam shot itu, lalu saat kata itu diucapkan dan di tengah shot (setelah `GLIDE` selesai) bendanya tampil, tidak di luar frame, ≥ 60 % terlihat, dan tidak kecil (lebar ≥ 30 % atau tinggi ≥ 20 % frame). `subjBox(a,b,…)` = kotak gabungan benda yang sedang tampil (`'hidden'` kalau tidak ada yang tampil). Benda raksasa yang mengelilingi kamera (kapal, gedung) dianggap terlihat. Contoh lengkap: `episodes/915-wojtek-uji-001/story.js`.
- **Gerbang 3:** `qa-clip` 0 temuan. EDGE kepala Opa di shot host diabaikan. Pengecualian yang **sengaja** (sudah dilihat di contact sheet) ditulis eksplisit: `const QA_OK={buy:['EDGE char:gi'], '*':['…']};`. Benda yang memang menempel (peti yang dibawa) diberi `userData.noclip=1`.
- Status 5 Des 2026: belum ada episode yang lulus ketiga gerbang, karena `SUBJ` baru diwajibkan. 915 = 4/8 · 36/36 · 25 temuan clip.
Hasil audit 5 Des 2026: 001 = 8/8 · 002–003 = 7/8 · 004–013 = 4–6/8 (kecuali 011 = 2/8) · **014–038 = 0–2/8**. Penurunan dimulai di 014, bersamaan dengan aturan "tempo 3–5 detik per cut" + `auto-glide` (3 Des), yang sekarang dicabut.

| # | Cek | Patokan 001 |
|---|---|---|
| 1 | Jumlah shot | ≥ 30 untuk ±65 dtk (001: 34) |
| 2 | Rata-rata panjang shot | ≤ 2,2 dtk (001: 1,98) |
| 3 | Shot terpanjang (di luar penutup) | ≤ 3,2 dtk |
| 4 | Hook 0–5 dtk | ≥ 3 shot, ditutup Opa *pop-in* (ekspresi/gestur) |
| 5 | Flash-forward | hook memutar cuplikan klimaks lewat `simTime()`, lalu transisi (dip gelap/IRIS; kilatan putih sudah dilarang §16) dan cerita mulai dari awal |
| 6 | Kamera mengalir | ≥ 6 `GLIDE` antar-beat di set yang sama, tidak ada cut > 5,2 dtk |
| 7 | Layar bersih | teks besar (`makeYear`) + kartu (`cardMesh`) ≤ 4. 001 memakai 0: cerita dibawa gambar + narasi + caption |
| 8 | Porsi Opa | 15–35% durasi (001: 18%), di akhir hook, momen penjelasan/ironi, dan penutup |

**Cek manual (tidak terukur, wajib dilihat di contact sheet `npm run qa:shots NNN`):**
- **Yang diomongin = yang dilihat (aturan nomor satu).** Keluhan user: "narasinya bahas tank, tapi kameranya nyorot benda lain". Setiap shot memperlihatkan benda/tokoh/aksi yang sedang disebut narasi di detik itu, besar dan terbaca (bukan latar, tepi, atau buram). Exposure sheet wajib punya kolom `Narasi → Layar` per shot; kalau kolom Layar tidak bisa diisi dengan benda yang disebut, ganti subjeknya atau pecah shot di kata itu. Isi `SUBJ` supaya `qa-shots` menandai subjek yang kepotong/kecil, dan saat QA bandingkan caption di tiap frame contact sheet dengan isi gambarnya.
- **Satu frasa = satu gambar.** Kata penting di narasi harus terlihat di layar saat diucapkan (benda, tokoh, aksi). Kalau satu kalimat punya 2–3 informasi, pecah jadi 2–3 shot dari sudut berbeda di set yang sama, lalu sambung dengan `GLIDE`.
- **Variasi sudut berurutan:** lebar → dekat rendah → punch-in ke benda → reaksi tokoh. Jangan dua framing sama berturut-turut.
- **Satu lokasi utama + satu benda utama (hero object).** Benda utama sering di-close-up dan harus terbaca jelas. Kartu/dokumen yang perlu dibaca: `r.noBokeh=1` (blur lensa membuat kartu buram separuh karena kartu tidak menulis depth).
- **Topik konkret:** ada tokoh, benda dan kejadian yang bisa digambar. Topik abstrak (konsep, strategi umum) harus dicarikan satu benda/kejadian sebagai pusat cerita.
- **Penutup:** satu pertanyaan ke penonton, bukan rangkuman.
- **Waktu produksi:** setiap episode di-QA per shot dan framing yang lemah diperbaiki (kosong, tokoh terpotong, objek kecil, kartu buram). Jangan batch 10 episode tanpa QA per shot.

**Cara merombak episode lama ke standar 001** (contoh lengkap: `episodes/915-wojtek-uji-001/story.js`):
1. Pecah beat panjang jadi sub-shot per frasa (`[A('kata'),'idBaru']`). Tambahkan `const BASE={idBaru:'idAsal',…}` dan di awal UPDATE `const bid=BASE[sid]||sid;`, lalu ganti `sid` → `bid` di UPDATE supaya tokoh/benda sub-shot sama dengan shot asalnya.
2. Tulis `case 'idBaru'` di `rig()` dengan sudut berbeda (close rendah, punch-in ke benda, high angle, sisi lain).
3. Tambahkan shot Opa pop-in di akhir hook (`HOST_SHOTS`) + pose di blok host.
4. `GLIDE` hanya untuk sub-shot di set yang sama (6–10 buah). **Jangan** pakai `auto-glide.mjs --write`.
5. Isi `SUBJ` (kata + benda per shot) → `npm run qa:shots NNN` → perbaiki framing → `npm run check NNN` → `npm run ready NNN`.

---

## ★ STANDAR 819: karakter 3D & tidak ada yang menembus (disetujui user 9 Des 2026)
Contoh jadi: `episodes/819-the-thing-3d-uji` (019 dengan semua tokoh 3D). Berlaku untuk setiap episode yang dirombak sesudah ini, di samping STANDAR 001.

**Karakter**
- Semua tokoh 3D (versi C, `engine/chars3d.js`), termasuk Opa (`window.HOST3D=true`). Buat dengan `char3D(look, tinggiMeter)`; `putC` otomatis memakai jalur 3D.
- Wajah & seragam = gambar 2D dari `chars.js` yang ditempel ke bentuk 3D. Topi, headset, kacamata pilot, helm, sorban: **bentuk 3D**, bukan papan bergambar. Look baru dengan topi baru → tambahkan bentuk 3D-nya di `chars3d.js` dan cek di jajaran semua look.
- Bahan matcap cel (bayangan tetap): tidak boleh berkilau emas. Gerak: panggul-dada berlawanan, tumit-jari, siku menyusul, napas saat diam, ujung mantel/topi/syal/dasi ikut bergoyang tipis.
- Wajah selalu kelihatan: putaran badan saat jalan dibatasi ±0,62 rad dari kamera.

**Tangan & benda**
- Benda yang dipegang menempel ke tangan sungguhan: posisi dari `handPos(tokoh, sisi)` (titik tengah dua tangan kalau dipegang berdua), raihan ke depan lewat `fwdL/fwdR`.
- Benda diangkat lewat depan kepala (lengkung ke depan), bukan menembus kepala; di atas kepala duduk di atas telapak tangan, di atas topi.
- Saat tangan dipakai untuk hal lain (jabat tangan), benda dipegang tangan satunya di samping badan, tidak menempel ke mantel.
- Tongkat/alat panjang di dekat dinding: sejajar dinding.

**Tidak ada yang menembus**
- Gerbang ke-4 `tools/qa-tembus.mjs` (otomatis di `node tools/gate.mjs NNN`): tiap 0,25 dtk dicek apakah titik badan tokoh 3D atau benda pegangan (nama `wand/baton/held` atau `userData.held`) keluar dari ruang dalam `makeRoom` (lewat dinding/panel) atau masuk ke benda padat (kursi, meja, tangga, kendaraan). Telapak tangan yang menyentuh benda = memegang, tidak dihitung.
- Perbaikan yang dipakai: geser jalur tokoh, majukan perabot selama shot itu (`chair.position.z=… bid==='y52'?…`), tokoh di tangga berdiri DI anak tangga (bukan di dalam rangka), lebarkan rangka tangga, tokoh pembawa tangga diberi jarak.
- Pengecualian sengaja ditulis eksplisit: `const QA_TEMBUS_OK=['suit×desk']` + alasan.

**Efek layar** (engine `FXK`, berlaku semua episode): bloom ×0,3, geser warna ×0,3, butiran ×0,7, buram latar ×0,55. Sinar/pendaran tipis saja; buram boleh tapi tipis.

**Cara cek & kirim**
- QA: frame tiap 0,5 dtk (bukan hanya di kata kunci) + `gate` 4/4 lulus.
- Hasil ke user lewat pratinjau HTML (bisa diputar di browser), bukan MP4. MP4/1080p final dirender di laptop user.

## 0. Aturan pacing (WAJIB, berlaku untuk semua episode)
- **Hook 0–5 detik harus "meledak".** Tidak boleh dibuka dengan shot diam atau pemandangan. Buka dengan 2–3 beat cepat (±1,5–2 detik per beat):
  1. Aksi paling dramatis, biasanya *flash-forward* ke klimaks cerita (`simTime()` memetakan waktu hook ke momen klimaks), lengkap dengan gerak cepat ke arah kamera, benturan, flip-shake, dan SFX.
  2. Akibatnya, misalnya terangkat, meledak, atau jatuh, plus reaksi karakter.
  3. Opa Jenderal *pop-in* dengan ekspresi atau gestur yang memancing rasa penasaran. Setelah itu **kilatan putih**, lalu cerita dimulai dari awal.
- ~~Tempo bervariasi 3–5 detik per cut~~ **Dicabut 5 Des 2026, diganti STANDAR 001 di atas** (rata-rata ≤ 2,2 dtk, maks 3,2 dtk per shot). Hook tetap cut cepat 0,7–2 detik; momen yang perlu dicerna dibuat dari 2–3 sub-shot yang mengalir (`GLIDE`), bukan satu shot diam yang panjang.
- Variasikan tipe shot berurutan, jangan dua shot dengan framing yang sama berturut-turut. Pakai punch-in (creep cepat + shake kecil) pada kata penekanan.
- Setiap kemunculan card/efek (angka tahun, dokumen, reticle, kartu analogi) diberi animasi *pop* dan SFX.

## 0b. Host: Opa Jenderal
- Pensiunan jenderal bintang 3 **fiktif**, narator semua episode. Jangan dikaitkan dengan tokoh nyata, dan jangan pakai panggilan "Bang Ali" atau "Opung".
- Palet khas **navy · merah tua · emas**, supaya tidak pernah tertukar dengan prajurit (zaitun/khaki/abu-abu):
  - Kepala: baret merah tua + lencana + 3 bintang, kacamata bulat bingkai emas, alis dan kumis handlebar putih.
  - Badan: mantel navy berkancing emas, epolet dan tali kur emas, pita jasa, syal sutra putih berujung merah, teropong.
  - Properti: tongkat komando.
- Muncul ±20–30% durasi: di **akhir hook, momen penjelasan (analogi), momen ironi/serius, dan penutup** (menunjuk lalu wink). Mulutnya lip-sync dengan narasi.
- Untuk topik kelam (korban sipil, tragedi), Opa tampil serius atau tidak muncul.
- Kit karakter ada di `engine/chars.js` (`drawChar(g, 'host'|'officer'|'tanker', state)`). Tokoh baru dibuat sebagai entri `LOOKS` dengan anatomi yang sama.

## 1. Konsep inti
- **Karakter kartun 2D datar di dunia 3D yang dilukis.** Vertikal 9:16, durasi 55–70 detik.
- Ini satu short per cerita sejarah atau fakta nyata. Cerita, karakter, dan narasi harus **orisinal**. Referensi hanya memengaruhi *look*, bukan plot, dan maskot kreator lain tidak boleh disalin.
- Topik sejarah atau perang diperlakukan edukatif. Tidak boleh mengglorifikasi tokoh atau ideologi, dan tidak ada simbol/insignia rezim.

## 2. Struktur naskah (beat formula)
1. **Hook**: fakta absurd dalam satu kalimat. Langsung diikuti **kilatan putih**.
2. **Setting**: tahun, tempat, dan kebanggaan.
3. **Aksi**: 3–4 beat yang makin memuncak (mis. "satu batang… lalu satu lagi… lalu satu lagi").
4. **Snap**: titik patah atau kejadian kunci.
5. **Kalimat datar ganda**: "Untungnya… / Sialnya…".
6. **Analogi sehari-hari**, ditampilkan sebagai *effect card* 2D.
7. **Konsekuensi**.
8. **Konteks sejarah** (golden hour, angka tahun 3D besar).
9. **Twist** yang menyambung ke hook di akhir.
- Tempo sekitar 3–3,7 kata/detik dan ±130–180 kata. Pakai jeda "..." untuk efek deadpan.
- Fakta wajib dicek di web dulu (catat sumbernya). Tulis nama asing secara fonetis di naskah TTS (mis. "Frantisyek Kasyik"), lalu perbaiki ejaannya di caption lewat map `FIX`.

## 3. Visual
**Karakter (card 2D billboard, digambar di canvas):**
- Kepala bentuk kacang (tinggi/lebar ≈ 0,94, dagu menyempit, ubun-ubun agak runcing). Wajah krem pucat #f2ece1, mata titik, tanpa blush atau highlight.
- Tangan dan kaki berupa garis tinta (tebal ±0,055 × lebar kepala). Tangan berupa titik tinta.
- Proporsi dewasa ±3,5 kepala, kaki ±1,4 kepala.
- Tinta ungu tua **#241726**, lebih tebal di sisi bayangan.
- Kedip setiap 0,5–2,3 detik selama 4 frame. Ekspresi: neutral, proud, smug, stern, shock, dizzy.
- Card menghadap kamera di sumbu Y, punya contact shadow elips, dan **tidak pernah kena tinta dunia** (dirender di pass terpisah).

**Dunia 3D:**
- Kota Eropa bergaya lukisan: dinding bata redup, krem, oker, terakota. Rumah lengkap dengan plinth, cornice, ambang jendela, cerobong, dan atap pelana. Pohon musim gugur low-poly.
- Tekstur "painted" dibuat prosedural dari sapuan elips di canvas. Material iron/steel gelap dan tidak jenuh.
- **Garis tinta** pakai post-process (edge dari depth + normal). Warnanya hampir hitam #030303, ±3–3,6 px pada lebar 1080. Hanya untuk siluet, lompatan kedalaman, dan lipatan. Pudar di kejauhan (55→95 m) supaya cakrawala tidak ikut bergaris.
- **Langit dan kabut**: shader gradien jenuh, dan warna kabut = warna cakrawala.
- **Preset cahaya:**
  - *Day*: matahari azimut 75°, elevasi 48°. Langit atas #3e7fd2, cakrawala #b9dcf7. Bayangan biru dingin dari hemisphere (#cfe3ff / #5b6f9c).
  - *Golden*: backlight rendah (azimut 6°, elevasi 7°), cakrawala peach #ffd08a, bayangan ungu-biru, tidak pernah cokelat.
- **Grade**: neutral tonemap, saturasi ±1,05, vignette tipis, tanpa grain.

**Kamera:**
- Cut keras hanya untuk lompatan besar. Selebihnya *glide* smootherstep (±18–40 frame).
- Tidak pernah statis: saat hold, kamera tetap mendekat 0,15–0,35%/frame, atau 0,6%/frame pada kata penekanan.
- Benturan pakai *flip-shake*: arah berganti tiap frame dan meluruh dalam 7 frame.
- Roll 4–5° di beberapa shot. **Tanpa handheld float.**
- DOF di ±1/3 durasi (close-up dan medium, fokus ke karakter atau objek utama). Shot lebar dan establishing tetap tajam.
- Taruh properti foreground di ±1/3 shot (pagar, atap, pohon).
- Transisi waktu/tempat pakai *dip* 0,3 detik (peach untuk golden, putih untuk montase). Akhiri dengan fade ke hitam.

**Caption (gaya reel IG):**
- Satu kata per tampilan. Kata ≤3 huruf digabung dengan kata berikutnya.
- Font Poppins 900, kuning #ffd21f, stroke hitam tebal, sedikit drop shadow, animasi *pop*. Posisi ±61% dari atas.
- Huruf kecil kecuali nama diri. Tanda baca dipertahankan ("tanah." / "1938,").
- Sinkron dengan timing per kata dari ElevenLabs Scribe.

**Angka besar** (tahun, statistik): kartu teks berlapis 16 plane yang makin gelap ke belakang, sehingga tampak di-*extrude* di dalam dunia 3D.

**Semua aset 3D (kendaraan, pesawat, kapal, mesin, senjata, bangunan, properti penting) wajib detail, tidak boleh kotak-kotak flat.**
Resepnya sama untuk aset apa pun: riset siluet asli → geometri primer yang tepat → detail sekunder (10–20 komponen) → detail tersier (baut/rivet/garis panel) → bagian bergerak → weathering → QA close-up.
- Geometri primer: badan bulat memanjang (pesawat, torpedo, cerobong) pakai `LatheGeometry`. Sayap, sirip, dan baling-baling pakai planform yang di-extrude tipis dengan bevel, plus dihedral.
- Bentuk bersudut dibuat dari profil samping `ExtrudeGeometry` dengan bevel 2 segmen. Komponen cor (turret, kubah) pakai bevel besar (±0,13, 4 segmen) supaya membulat.
- Lapisi dengan komponen kecil: pelat miring, palka, baut, rel pegangan, lampu, kait derek, knalpot, kisi mesin, perkakas, antena, dan blok periskop. Komponen di permukaan miring ditaruh dalam group yang dirotasi ke sudut permukaan itu.
- Bagian bergerak benar-benar bergerak (termasuk baling-baling dengan disk blur, bidang kendali, bank/pitch pesawat, dan ayunan kapal):
  - Rantai tank berupa `InstancedMesh` mata rantai (±0,16 m per link, dengan gerigi dan horn) yang berjalan di `CurvePath` (garis + `EllipseCurve` mengelilingi sprocket/idler).
  - Roda berputar = jarak tempuh / jari-jari.
  - Ada guncangan suspensi ringan saat melaju.
- Weathering: vertex color lumpur #6e5d47 dari bawah (y 0,35 → 1,35), dikalikan dengan tekstur sapuan olive. Logam gelap pakai metalness 0,4–0,45.
- Tetap generik: tanpa lambang, nomor, atau insignia.
- Acuannya blok "TANK (detailed WW2-style" di `engine-template.html` (`prof()`, `grime()`, `mergeGeos()`, `updateTracks()`, `spinParts`). Fungsi-fungsi ini bisa dipakai ulang untuk truk, pesawat, kapal, meriam, dll.
- Kalau ukuran objek berubah, sesuaikan titik kontak dan tinggi terangkat di `choreo()`, serta posisi card karakter yang menempel di objek. Selalu cek close-up di QA pada ukuran penuh.

## 4. Audio
- **Narasi**: ElevenLabs `eleven_v4`, suara **Tigor** (`sxYRUJ3RFLJ2dEsIEqsa`, pria Indonesia, dalam, natural). Satu nada yang stabil. **Hanya 1 take** (`generations_count: 1`, ±950–1.050 kredit untuk 65–70 detik). Jangan generate ulang tanpa izin user.
- **Timing kata**: pin take itu dengan `creative_add_flow_asset_node` → `creative_transcribe_audio` (Scribe, gratis) → unduh `words.json`.
- **Musik**: mars orisinal yang disintesis WebAudio (±112 BPM, oom-pah tuba, snare, stab brass, melodi 8 bar). **Di-duck** ke ±0,22 saat ada suara narasi.
- **SFX** sintetis yang terikat ke kata: dentang baja, deru mesin tank, thud, scrape, whoosh di tiap cut, pop untuk card, timpani untuk angka besar.

## 5. Teknis (WAJIB)
- **Satu file HTML self-contained.** Three.js r170 di-*inline* sebagai IIFE global, bukan importmap/ES module dari CDN, karena viewer di app memblokirnya dan memunculkan "Script error". Narasi ditanam sebagai data URI base64.
- Render pipeline per frame:
  1. Warna dunia (layer 0 + sky layer 2 + FX layer 3) ke RT ×1,5 supersample.
  2. Normal (override `MeshNormalMaterial`, layer 0 saja).
  3. Composite: tinta + DOF + grade, dengan menulis `gl_FragDepth`.
  4. Card 2D (layer 1) dengan depth-test.
- `shadowMap.autoUpdate=false`, dan `needsUpdate=true` sekali per frame.
- Timeline mengikuti `audio.currentTime` (koreksi drift >60 ms). Shot dan event di-anchor ke kata lewat `A('kata', n)`, jadi tidak pakai detik hard-code.
- Audio dan play hanya dimulai dari ketukan (overlay "KETUK UNTUK PUTAR").
- Ada kotak error merah di layar untuk debugging di HP.
- **Hindari kamera menembus rumah.** Kosongkan alun-alun di sekitar spot utama (bagian depan rumah di |z| = 7, area bebas di x ±14), dan cek setiap posisi kamera.
- Performa: sekitar 750 draw call per frame (tank detail menambah ±150 mesh; rantai cukup 2 instanced draw). Kalau perlu lebih ringan di HP, gabungkan mesh statis per material.

## 6. Pipeline per episode
1. Riset fakta (web search) lalu tulis naskah sesuai beat formula.
2. ElevenLabs: buat flow → generate speech (Tigor, v4) → unduh mp3 → pin take → transcribe → unduh words.json.
3. Salin `engine-template.html`, lalu ganti bagian cerita: dunia/set, karakter, card analogi, `S` (shot list), `K` (momen kunci), `rig()` (kamera per shot), `choreo()` (aksi), `SFX`.
4. `python3 build.py engine-template.html words.json voice.mp3 out.html`
5. `python3 qa_render.py out.html <20+ timestamp> shots/` → cek contact sheet: kamera tidak di dalam objek, karakter tidak terpotong, tinta terlihat, caption sinkron.
6. Tes offline (playwright `offline=True`) dan pastikan tanpa error.
7. Kirim: publish artifact (dari file, icon "video") + kirim file HTML.
8. Opsional: render MP4 1080×1920 30 fps frame per frame + mux audio.

## 7. Pemeran pendukung (`engine/chars.js` → `LOOKS`)

| look | dipakai untuk |
|---|---|
| `host` | Opa Jenderal (hook, analogi, penutup) |
| `officer`, `admiral` | petinggi darat / laut (generik, tanpa lambang negara) |
| `gi`, `tanker`, `scout` | prajurit, awak tank, pengintai |
| `artist`, `tech`, `engineer` | seniman, teknisi radio, insinyur senjata |
| `photog` | fotografer/kameramen (tangan `camera`) |
| `tourist`, `lady` | warga sipil / turis 1940-an |

Kerumunan: satu kartu sumber + `twins(card, n)` (tekstur dibagi, hemat memori).

## 8. Gotcha teknis

- `obj.visible` harus **boolean**. Three.js cek `visible === false`; nilai `0` tetap ter-render.
- Material logam tanpa env map jadi hitam: pakai `metalness` ≤ 0,15.
- Kamera jangan di dalam aset (rumah, pondok pantai); cek dengan `npm run qa:shots NNN`.

## 9. VO menyusul

Kalau kredit ElevenLabs habis: `tts.txt` → `tools/estimate-words.mjs` → `words.json` estimasi, `voice.mp3` hening,
`meta.json` `"vo_pending": true`. Bangun + QA seperti biasa. Saat VO datang (Tigor, 1 take): ganti `voice.mp3` + `words.json`
(Scribe), hapus `vo_pending`, `npm run qa:shots NNN`, status `ready`. Shot ikut timing baru otomatis (anchor `A('kata', n)`).

## 10. Teks 3D & caption
- Caption tidak boleh dobel dengan teks 3D: `CAP_HIDE.push([A('kata1',n), A('kataAkhir',n,true)])` untuk setiap angka/judul 3D.
- Teks 3D selalu lewat `numFx` → `fitFrame(obj)` (tetap di dalam frame dan di atas pita caption), lalu animasi pop. Sebelum kata pemicu, teks disembunyikan.

## 11. Prop kit `engine/props.js`
Aset detail siap pakai: `PK.plane`, `PK.dozer`, `PK.wheel`, `PK.compressor`, `PK.fieldGun`, `PK.landingCraft`, `PK.winch`,
`PK.beachHut`, `PK.umbrella`, `PK.deckChair` (+ helper `PK.rodGeo`, `PK.stripeTex`). Aset baru yang mungkin dipakai lagi ditambahkan ke sini,
lalu dicek dengan `npm run qa:props [nama]`.

Tambahan prop (episode 004–013): `PK.cipherSculpture`, `archiveShelf`, `gavel`, `flag`, `galleon`, `nutmeg`, `balance` (`setTilt`), `dutchHouse`,
`windmill`, `skyscraper`, `oldCannon`, `truck30s`, `lewisGun`, `homestead`, `windpump`, `wheatClump`, `drillShip`, `trawler`, `submarine`, `claw`,
`stiltHouse`, `tent`, `helicopter`, `patrolBoat`, `loudspeaker`, `reelRecorder`, `palm`, `jungleTree`, `fern`, `stealthJet` (`bay(a)`, `gear`),
`samMissile`, `samLauncher` (`yaw`, `elev`, `missiles`), `radarVan` (`head`), `mainframe` (`reels`, `lights`), `shelter`, `parachute`, `bat` (`flap(a)`),
`batCanister` (`open(a)`), `fuelTank`, `barracks`, `dentalChair`, `classicBuilding`, `u2` (`glint`, `gear`), `airliner` (`props`), `suburbHouse` (`windows`),
`streetLamp` (`bulb`), `hangar`, `pentagonBld` (`lights`), `watchtower` (`light`), `barbedFence(len)`, `gameBoard` (`open(a)`, `map`, `compass`, `saw`, `cash`),
`silkMap` (`wave(t,amp)`), `printPress` (`rollers`, `wheel`), `parcel`. Helper geometri: `loftGeo` (cincin per stasiun x → kulit bersegi), `plate` (pelat extrude + bevel).

**Hewan = kartu 2D dengan bahasa desain kit karakter (3 Des 2026).** Garis tinta #1b1519 yang sama, cel-shading 2 tone (cahaya dari kiri atas, `celFill`), mata setengah tertutup + alis tebal dan mulut dari kit manusia supaya bisa berakting. Siluet diambil dari hewan aslinya (bukan boneka): contoh `YTChars.drawBear` = beruang cokelat Suriah (bulu pasir, punuk bahu, moncong panjang, telinga kecil, cakar). Kaki/lengan dibuat ruas agar langkah dan pose bisa dianimasikan. Versi lama disimpan sebagai `drawBearV1`. `YTChars.drawChicken` = ayam profil (jengger tunggal bergerigi, gelambir, cuping telinga, bulu leher berujung runcing, sayap terlipat yang bisa mengepak, ekor kipas berlapis, kaki kuning bersisik 3+1 jari); state `running/run`, `peck`, `flap`, `breed:'red'`, `talk` (paruh membuka). `frozen:1` = karkas ayam broiler yang sudah dibului, dada di atas, paha tegak, dalam plastik wrap di atas baki styrofoam (bukan ayam hidup dibungkus). Lama = `drawChickenV1`. `drawEmu` = emu asli (bulu menjuntai seperti pel, kepala gelap, kulit leher biru, paruh pendek lebar, kaki abu bersisik 3 jari; lari, patuk, helm Brodie); lama `drawEmuV1`. `drawPigeon` = merpati batu (abu, 2 garis hitam di sayap, ujung ekor gelap, leher hijau-ungu mengilap, cere putih, mata oranye, kaki merah muda; patuk, kepak, topi pilot); lama `drawPigeonV1`. Helper bersama `birdEye()` + `birdKit()`. Kelelawar 3D `PK.bat` = Mexican free-tailed (sayap sempit runcing, telinga lebar condong ke depan, ekor bebas melewati selaput); lama `PK.batV1`.

**Aset utama yang sudah dibangun ulang mendekati aslinya (3 Des 2026):** `patrolBoat` = PCF Swift Boat Mk I (15,24 × 3,99 m; lama `patrolBoatV1`), `pelicanBomb` = rangka Bat/Pelican (sayap tinggi, ekor H dengan sirip ujung), `iceCarrier` = Habakkuk II (rasio lebar/panjang 0,15, lambung kapal, pulau di kanan, 26 nacelle motor; lama `iceCarrierV1`), `kombi` = VW T1 (4,28 m, kaca depan terbelah, muka V dua warna), `pickup60s` = pikap T1 (lama `pickup60sV1`), `pickupUS` = pikap AS awal 60-an (proporsi F-100 Styleside), `gun25pdr` = QF 25-pounder dengan platform tembak bundar. Helper bodi mobil: `carLoft()` + `carWheels()` (lubang roda gelap). Semua tanpa logo/insignia.

**Hewan 3D 1:1 (3 Des 2026, contoh `PK.emu`):** model dalam meter dari data ukuran asli; badan elipsoid + ratusan helai bulu pipih yang mengikuti tangen permukaan (di-merge per warna); leher/ekor = rantai `CapsuleGeometry`, kepala dijaga datar; kaki 2 ruas dengan IK di `userData.pose({running, run, peck, look, angry, helmet})`; tiap ekor punya rig sendiri dan menghadap arah gerak. Uji dulu di episode 9xx (contoh `906-emu-25d`) sebelum mengganti episode asli. Kartu 2D tetap untuk close-up berekspresi; gaya 2.5D berlapis sudah diuji dan tidak dipakai. Sudah dipasang (3 Des 2026): `PK.emu` (#006), `PK.pigeon` (#014; skala ×2,3 di lab dan ×2,6 saat terbang supaya terbaca), `PK.chicken` + `PK.frozenChicken` (#016; skala per shot), `PK.bear` (#015; rig spine + IK 4 kaki, pose stand/walk/sit, carry crate/shell/bottle, `step` untuk jalan tegak, `cub`). Kartu 2D hewan tetap dipakai di kartu KTP, emblem, dan kartu analogi. Bulu pendek beruang diletakkan di layer `L_FX` supaya tidak jadi coretan tinta. **Revisi Wojtek (user: "off banget"):** `PK.bear` v3 dipahat ulang (torso = satu loft dengan punuk bahu dan pantat lebih rendah, kaki tiang tebal, telapak datar plantigrade, kepala loft wajah cekung + telinga kecil bulat); versi pertama disimpan sebagai `bearV2`. Pelajaran: rig hewan 3D hanya meyakinkan di pose alaminya (4 kaki, berjalan); pose berdiri ala manusia (bawa peti/peluru, melambai, minum botol) tetap pakai kartu 2D kit. **Keputusan akhir #015 (user):** Wojtek memakai `PK.bearSoft`, desain orisinal bergaya beruang buku cerita yang bulat dan sederhana (acuan gaya umum; jangan meniru karakter berhak cipta seperti Pooh: tanpa baju, tanpa pot madu, warna cokelat pasir). Badan pir dari Lathe, kepala bulat besar, moncong pendek, telinga bulat, tungkai kapsul tanpa sendi terlihat. Dengan bentuk ini pose berdiri, membawa peti/peluru, melambai, dan duduk minum botol terlihat wajar di 3D, jadi semua shot #015 kini 3D. Resep ini dipakai untuk hewan yang harus 'berakting' seperti manusia; `PK.bear` (realistis) untuk hewan yang tampil alami.

**Aset GLB dari Polyfork (3 Des 2026, keputusan akhir Wojtek).** polyfork.dev punya ±3.800 model low-poly gratis, banyak hewan sudah di-rig dengan klip Idle/Walk/Run dan ukuran nyata dalam meter. API tanpa akun: `GET https://polyfork.dev/api/assets?q=bear`, detail `GET /api/assets/{id}` (lihat `size_m`, `clips`, `credit`, `license`), unduh `GET /cdn/{id}.glb`, panduan agen `https://polyfork.dev/prompt.txt`. Lisensi: file mesh (GLB) CC BY 4.0, jadi simpan GLB-nya di `assets/polyfork/` dengan baris kredit di `assets/polyfork/CREDITS.md`, `meta.json` `credits`, dan deskripsi video. **Jangan** menyimpan modul `.mjs` di repo publik (itu redistribusi). Cara pakai di episode: `meta.json` `"glb": {"bear": "assets/polyfork/bear-base.glb"}` → `glbActor('bear',{palette:[[warnaAsli,warnaBaru],…], scale})`; per frame `A.userData.play('Walk',t)` (klip disampel langsung, deterministik), lalu `A.userData.pose({Tulang:[dx,dy,dz]}, lift)` untuk pose di luar klip, dan `A.userData.world('NamaTulang')` untuk menempelkan properti (peti, peluru, botol, topi). Beruang Polyfork bisa berdiri tegak cukup dengan `Hips` −1,2 rad dan `Left/RightHindUpLeg` +1,2 rad; duduk = `Hips` −0,75 + kaki belakang ke depan + `lift` −0,44. Recolor vertex color ke beruang Suriah: coat #9e7449, flank #86603c, kaki #4e3824, moncong #c9a476. Cek Polyfork dulu sebelum memodelkan hewan atau aset sendiri.

## 12. Arsitektur `story.js` (episode 004 ke atas)
- File `episodes/NNN-slug/story.js` dengan empat bagian `//@@SET`, `//@@STORY`, `//@@SFX`, `//@@UPDATE`, disuntik ke `engine/story-template.html`.
- SET: sembunyikan `TOWN`, bangun set berjauhan (origin untuk spot Opa, x/z ±40–120 untuk set lain). STORY: `MUSIC_MODE`, `PRESET_B`, `S`, `HOST_SHOTS`,
  `CAP_HIDE`, `DIPS`, `FLASHES`, `IMPACTS`, `rig(t)`. SFX: `SFX_EVENTS`, `ambience`. UPDATE: pakai `shS`/`ltS`, `sid` tersedia.
- Spot Opa: (2,7, 0, 9); kamera `[3.9,1.8,14.4]` → look `[3.5,2.0,8.4]`; card pendamping di (3,7, 1,9, 7,4) dengan `popCard(...,.8)`.
- Card statis wajib `redraw(card,{})` sekali. Pose objek yang diikuti kamera dihitung di fungsi bersama yang dipanggil di awal `rig()` (rig jalan sebelum UPDATE).
- Teks 3D hanya di setengah atas layar dan lebih dekat ke kamera daripada card transparan.
- Nama variabel story jangan bentrok dengan template (`sh`, `lt`, `beam`, …).
- Topik sensitif: tanpa wajah tokoh nyata, logo, atau ledakan di permukiman; pakai dokumen, stempel, peta meja, miniatur. Merek dagang → versi generik.

## 13. Lingkungan hidup, terrain & kedalaman (engine, sejak 3 Des 2026)
- **Render:** ambient occlusion layar (16 tap, deterministik) di pass komposit + rim light dari belakang subjek ke arah kamera. Uniform `aoAmt` (0,55) dan `aoR` (0,7 m).
- **Terrain:** `makeGround({kind,pads,flatZ,seaZ,dips,amp,hill,tufts,rocks,pebbles,ridges})`. Kind: grass, meadow, jungle, sand, desert, seabed. `pads` = area datar untuk set `[x,z,r]`, `flatZ` = jalur datar `[z,lebar,x0,x1]` (jalan, landasan, sungai), `seaZ` menurunkan tanah ke bawah laut. Warna vertex berlapis (petak tanah, lereng berbatu, cekungan lebih gelap), batu bersegi, kerikil, rumput yang bergoyang, dan punggung bukit jauh. `scatter()` dengan y=0 otomatis mengikuti tinggi tanah.
- **Angin:** `windify(material, tinggi)`; prop dengan `userData.wind` (jungleTree, palm, fern, wheatClump) otomatis bergoyang saat di-`scatter`. Semua dihitung dari `t` (deterministik untuk render MP4).
- **Kehidupan latar:** `ENVOPT={particles:'leaves'|'dust'|'fireflies'|'marine'|'snow'|'ash'|'petals', birds:n, wind:k, cloudN:n, indoor:[[x,z,r],...]}` di awal SET. Awan bergerak, burung, partikel di sekitar titik `look`. Di dalam ruangan (`indoor`) dan saat kamera tinggi (>60 m) awan/burung/partikel disembunyikan.
- **Ritme:** ~~`node tools/auto-glide.mjs NNN --write`~~ **jangan dipakai lagi** (5 Des 2026): menggabungkan beat jadi cut 3–5 detik adalah penyebab ritme melambat sejak 014. Pakai STANDAR 001 + `node tools/check-001.mjs NNN`. `qa:shots` tetap dipakai untuk contact sheet, ritme per cut, dan cek framing.
- **Engagement:** `meta.json` → `engage {badge, question, cta, dur, pin_comment, title}`. Engine menampilkan kartu pertanyaan + badge "OPA JENDERAL · #NNN" di 3,8 detik terakhir. Strategi lengkap: dokumen "Strategi Engagement YT-Perang".

## 14. Studi referensi @segmentzerostories (3 Des 2026)
> **Arsip, tidak dipakai.** Uji gaya ini (karakter 3D, tanpa tinta, glow, caption putih, CTA kata kunci) ditolak user pada 3 Des 2026 dan seluruh kodenya (`engine/chars3d.js`, mode `style.mode='sz'`) sudah dihapus dari engine. Catatan di bawah hanya sebagai referensi riset.

Dibedah frame demi frame dari 2 reel 2 Des 2026: "AI takeover" (63 dtk) dan "Simo Häyhä / White Death" (71 dtk). Pipeline mereka (codedshorts.com/segment-zero): Claude Code + three.js untuk render, Remotion untuk edit, ffmpeg, ElevenLabs, musik Epidemic Sound. Karakter mereka **3D** (12 siap pakai + 75 lainnya, proporsi tetap, 18 ekspresi, pustaka gerak). Aset: 76 material dan 42 langit. Kamera: satu kamera kontinu dengan focus pull di setiap shot, dan ada pengecekan otomatis cut/fokus sebelum render.

**Yang terlihat di layar:**
- **Caption:** putih (bukan kuning), sans tebal membulat ala Poppins ExtraBold, outline/bayangan gelap tipis. 1–3 kata per potongan, di tengah agak bawah (±65–70% tinggi frame). Ukuran sedang, sekitar 4–5% tinggi frame. Tidak ada highlight warna.
- **Watermark:** "© SEGMENT ZERO" kecil di kiri atas.
- **Karakter:** bentuk "kacang" (kepala bulat besar, badan lonjong berwarna, kaki lidi). Ekspresi kartun tebal, dan karakter kena cahaya serta bayangan scene. Tidak ada host/narator di layar.
- **Lingkungan:** 3D stylized yang halus dan padat detail (jendela kota menyala, rak server, kabin kayu, salju dengan bayangan panjang), tanpa garis tinta di lingkungan. Ada bloom, emissive, neon, genangan memantul, kabut kedalaman, dan grading hangat-dingin (golden hour, cahaya bulan, lentera).
- **Depth of field kuat:** shot makro (peluru, pelatuk) dengan latar blur pekat, dan focus pull antar subjek.
- **Kosakata shot:** POV tangan memegang HP, bidikan pejera (iron sight) gaya FPS, view teropong dengan vignette lingkaran hitam, insert prop makro (termometer −40, stempel APPROVED, label harga, monitor detak jantung, buku dengan kalimat digarisbawahi merah), koran/dokumen bergambar sketsa, aerial top-down kota, dan billboard "YEAR 1/3/5/7" sebagai penanda bab. Ada motion blur pada kamera cepat dan peluru slow-mo.
- **Tempo:** rata-rata cut 1,1–1,4 dtk (AI: 57 cut/63 dtk; Simo: 51 cut/71 dtk). Hook 0–2,6 dtk berisi 4–5 micro-cut 0,4 dtk dengan aksi + motion blur. Setelah itu shot 1,5–5 dtk, dan momen penting ditahan 3–5 dtk.
- **Penutup:** kalimat terakhir menyambung ke kalimat pertama (loop). Di caption IG tertulis "Watch to the end, then watch the first sentence again". 1,5 dtk terakhir menampilkan teks besar "COMMENT ZERO" (oranye/putih) di atas frame terakhir, yaitu funnel komentar kata kunci → DM.
- **Caption postingan:** "Comment ZERO and I'll send you…", lalu 1 paragraf cerita dengan pertanyaan, label "3D animated … built in code with Claude", lalu 5 hashtag.

**Selisih dengan engine kita (bahan keputusan, belum diterapkan):** caption kuning besar vs putih sedang; karakter kartu 2D vs karakter 3D; garis tinta lukisan vs 3D halus + bloom; DOF ringan vs makro + focus pull; tempo 3–5 dtk vs rata-rata ±1,3 dtk; kartu pertanyaan vs CTA kata kunci "COMMENT …"; ada host Opa vs tanpa host.

## 15. Lensa & kamera dramatis (engine, sejak 3 Des 2026)
**Blur lensa asli** — `meta.json` → `"style": {"lens": true, "fstop": 2}`. Blur dihitung seperti lensa tipis: focal length dari FOV (sensor 36 mm vertikal), f-stop, dan jarak fokus. Close-up/shot karakter otomatis bokeh, shot lebar/langit tetap tajam, benda di depan lensa ikut blur. Per shot: `r.fstop` (1.6–5.6), `r.focus` (titik fokus; default = `r.look`), `r.noBokeh=true` untuk mematikan. Titik terang jadi bulatan bokeh (`bokehHi`).
**Kamus kamera `CAM.*`** (tersedia di `rig()`):
- `CAM.crash(t,t0,f0,f1,dur)` crash/snap zoom pada kata penekanan → fov.
- `CAM.dollyZoom(subj,dir,d0,d1,fov0,p)` efek Vertigo (momen "Sialnya…", reveal ketinggian) → {pos,fov}.
- `CAM.orbit(c,r,h,a0,a1,p)` memutari objek yang sedang "dipamerkan".
- `CAM.low(subj,yaw,dist,h)` sudut rendah hero; `CAM.top(subj,h)` overhead god's-eye.
- `CAM.rack(t,t0,t1,a,b)` rack focus (pindah fokus dekat→jauh).
- `CAM.shake(t,amp,freq,seed)` getaran handheld halus untuk follow cam/lepas landas/ledakan.
- `CAM.whip(t,t0,t1,side)` + `CAM.yawLook(pos,look,ang)` whip pan di awal/akhir shot.
- `CAM.rise(p,h0,h1)` crane naik/turun; `CAM.ramp(t,t0,t1,slow)` speed ramp (slow-mo).
**Resep shot dramatis** (contoh lengkap di `episodes/817-sr71-bokeh/story.js`): kamera di tanah menengadah + rack focus (hook), crash zoom ke wajah (punchline), crane turun masuk set (establishing), fly-by kamera diam (kecepatan), dolly zoom (skala/ketinggian/"Sialnya"), orbit (objek kunci), overhead + crash zoom (perubahan bentuk), makro rack focus (detail → reaksi tokoh), follow cam + shake (aksi), kamera di jalur objek yang lewat di atas (lepas landas), missile cam (pengejaran), whip pan (transisi cepat). Hindari dua shot berurutan dengan teknik yang sama.
**Preferensi user (3 Des 2026, setelah uji 817):** yang disukai hanya kamera yang terasa *hadir di dunia* — follow cam dari bawah-belakang dengan getaran halus, kamera diam di jalur objek yang lewat/menderu di atasnya (lepas landas), dan kartu yang masuk dengan zoom cepat. Teknik lain (crash zoom ke wajah, dolly zoom, orbit, overhead, fly-by sangat dekat, missile cam, crane, rack focus makro) dinilai "B aja" — kamera versi lama lebih disukai. Jadi jangan jadikan teknik itu default; pakai kamera lama + blur lensa, dan sisipkan follow cam/kamera pengamat hanya di momen aksi.

## 12. Batch 019–028 (3 Des 2026): suara suasana, SFX detail, story kit v2
- **Suara suasana (ambience beds)**: `ambience(t)` boleh mengembalikan `beds:{nama:level}`. Bed tersedia: `sea, harbor, wind, storm, rain, city, room, hum, radio, crowd, tunnel, underwater, fire, engine, night, jungle, birds, gulls, clock, typing, digging, flakfar`. Tiap bed jalan sepanjang video dan level-nya diatur per shot (fade 0,35 dtk). Setiap episode baru WAJIB mengisi beds per set (laut → sea+gulls+wind, kantor → room+clock/typing, malam → night, hutan → jungle, dst).
- **SFX detail (procedural, ada reverb)**: selain yang lama, sekarang ada `boom, flak, bigGun, whistle, siren, morse(pola), radio, hum, waves, wind, dig, steps, crank, drill, screech, bubbles, underwater, heartbeat, crowd, cheer, train, steam, torpedo, ping, stamp, paper, pen, shutter, tape, gull, horn, growl, crash, rumble, tick, eerie, zap, splashBig, dog, engineProp`.
- **Story kit v2** (di template, dipakai episode 019+): `makeRoom({pos,w,d,h,wall,wains,floor,window,lamp})`, `makeSea({pos,color})` + `sea.userData.waves(t,amp)`, `fxPool(n)` (`reset()`, `puff(p,s,op,col,emi)`), `putC(card,x,z,state,t,y)`, `showC(card,on,pos,t,t0,base,state)`, `hostDo(t,shS,on,'point'|'sad'|'shock'|'open'|'wink'|'hook'|'proud'|'stern'|'worried',cont)`, `hostCam(r,O,card)`, `HC`.
- **Aturan sinkron kamera**: posisi objek yang dipakai `rig()` harus dihitung dari fungsi waktu (mis. `dzP(t)`), jangan dari `obj.position` (di-update setelah rig → frame QA meleset).
- **Nama variabel episode** tidak boleh bentrok dengan global engine (`W`, `dip`, `beam`, `houses`, …): cek dengan `tools/check-globals.sh episodes/NNN-*/story.js`.
- **Anchor kata**: jangan anchor ke singkatan/nama yang diucapkan beberapa token (CIA, TNI, PBB, UFO, KM); anchor ke kata Indonesia di dekatnya supaya tetap cocok setelah VO asli.
- Aset baru (props.js): `warship({kind:'dazzle'|'frigate'|'coastguard'})` + `dazzleTex(seed)`, `greatSeal`, `ekranoplan` (KM 1:1), `tunnel`, `cableTap`, `railGun` (Gustav 1:1, 47 m), `turtleSub`, `searchlight`, `aaGun`, `netCutter`, `radome`, `desk`, `periscope`, `torpedo`, `sirenPole`; bendera `id` & `is`. Karakter baru: `soviet, pioneer, tni, dutch49, coastguard, fisher, colonial, viewer, worker`.
- `tools/qa-audio.mjs <dist.html> [out.wav]` merender mix audio offline (cek error + loudness).

## 13. SFX synth (engine/sfx.js) & quality pass sinematik — 3 Des 2026
**SFX dibuat sepenuhnya dengan code (tanpa file audio)** — `engine/sfx.js` (`YTSfx(ctx,{out,T0,END,ambience})`) disuntik lewat `__SFX__`, lalu menimpa semua `S.*` dengan nama/argumen yang sama (story.js lama tetap jalan):
- Primitif DSP sample-level: noise putih/pink/brown, biquad RBJ time-varying, oscillator polyBLEP, mode resonansi (logam/kayu/membran), model gelembung Van den Doel, gesekan stick-slip, babble suara (formant), dekorelasi stereo allpass, saturasi tanh.
- 3 reverb IR buatan sendiri: `room` (0,75 s), `hall` (3,2 s + slap-back 230 ms untuk luar ruang), `water` (redup). Tiap suara pilih `wet`/`rev`.
- Tiap panggilan di-seed dari waktunya → variasi alami tapi deterministik.
- Bed suasana = loop 12 s mulus (crossfade 2 s), hanya bed yang dipakai episode yang di-generate (scan `ambience()`).
- Demo semua suara: `node tools/sfx-demo.mjs out.wav [nama,nama]` (+ `out.txt` daftar timestamp).
- Render mix 024: 23 s (kit lama 70 s). Peak mix ±0,54–0,66.

**Kamera/lighting standar baru (dari QA 019–028):**
- `tools/qa-clip.mjs NNN` wajib 0 temuan (kecuali EDGE host di shot card, itu layout rumah). `userData.noclip` / `userData.hollow` untuk benda yang sengaja tumpang tindih (irisan diorama, terowongan); vegetasi×vegetasi diabaikan.
- `makeRoom` sekarang punya key light jendela (SpotLight hangat), fill dingin, rim praktikal, plus dinding kanan/depan/plafon satu sisi (tak terlihat dari luar, menutup langit bocor). Pad tanah wajib di lokasi room.
- Laut: roughness .62 (tak ada kolom silau matahari).
- Default shot: kamera rendah (0,6–1,4 m) melihat sedikit ke atas, `CAM.shake` halus di aksi, `r.fill` 1,4–1,9 untuk backlit/malam, roll 3–6°, `r.focus/fstop` di close-up, `meta.style {lens:true,fstop:2}`.
- Target kamera wajib fungsi murni dari `t` (`lt` = detik sejak awal shot, `sp` = progres 0..1).
- Teks 3D harus lebih dekat ke kamera daripada tiang/layar/rigging.

## 14. Aset utama 019–028 dibangun ulang 1:1 (3 Des 2026)
Penyebab aset kurang detail di batch 019–028: 15 aset baru dibuat sekaligus tanpa langkah "data resmi → 6 sudut → disetujui". Sekarang:
- `railGun` = Schwerer Gustav 1:1 (47,3 × 7,1 × 11,6 m, laras 32,5 m, 8 bogie × 5 gandar, 2 jalur rel). `userData.muzzleX/deckY/trunnion`, opsi `track` (panjang rel).
- `ekranoplan` = KM 1:1 (92 m, bentang 37,6 m, ekor 37 m, tinggi 21,8 m, 8+2 VD-7). Tanpa `oliveTex` (abu-abu).
- `warship` = dazzle: kapal kargo tiga-pulau 122 m; frigate: Leander 113,4 m; coastguard: Ægir 70 m. Garis air y=0.
- `turtleSub` = Turtle 1:1 (≈1,9 m × 0,9 m). `userData.drillY/drillTop/hullTop` (jangan hard-code tinggi bor).
- `greatSeal` = ukiran 0,6 m dengan elang relief, perisai, zaitun 13 daun, 13 panah, pita motto, glory 13 bintang.
- `aaGun` = 3-inch M3 di M2A2; `searchlight` = Sperry 60 inci di trailer. `aaGun.userData.muzzle` dipakai untuk kilat moncong.
- Versi lama tetap ada: `railGunV1`, `ekranoplanV1`, `warshipV1`, `turtleSubV1`, `greatSealV1`, `aaGunV1`, `searchlightV1`.
- `qa-clip`: CHAR/CAM sekarang memakai kotak berorientasi (lokal mesh), jadi objek panjang yang diputar tidak lagi salah lapor; mesh detail tipis hasil merge diberi `userData.noclip`.
- Teks 3D panjang: jangan beri `yaw` (AABB melebar → `fitFrame` mengecilkannya jadi sangat kecil).

## 15. Pilot "world-first" + Opa di dalam world (027, 3 Des 2026)
- Urutan baru: aset 1:1 → **world per episode** (geografi utuh dalam frame lokal aset utama, helper `GL(x,y,z)` + `PLACE(obj,lx,lz,ly,ry)`) → **scouting** → shot list.
- `tools/scout.mjs NNN shotId x,y,z [dist] [fov]`: render 28 kandidat kamera (8 azimut × rendah/mata/tinggi + 4 lensa panjang) ke `qa/NNN-*/scout-<shot>.jpg` + `candidates.json`. Template punya hook `window.__camOv={pos,look,fov,roll}`.
- Opa di dalam world: `HSPOT[shot]={p:[lx,lz,y], az, d:[d0,d1], h, ly, fov, roll}` (kamera hasil scouting, azimut dunia dari posisi Opa) atau `c0/c1/l` lokal; `walk:[x0,x1]` untuk walk-and-talk. `hostDo(..., [x,z,y])` sekarang menerima ketinggian (mis. Opa di dek meriam).
- Kartu analogi di-anchor di ruang layar (`V(-.24,.3,.5).unproject(camera)`, jarak 0,72× jarak Opa) supaya selalu utuh di frame, `base` .55.
- Properti set baru: `gantryCrane`, `steamLoco`, `flatWagon({load})`, `camoNet`. Visibilitas per beat (mis. gantry hanya saat fase perakitan).
- `qa-clip` PROP dikonfirmasi di ruang berorientasi (kotak lokal B → ruang lokal A).

## 16. Mode sinematik `CINE` + kamera keyframe (pilot 027, 3 Des 2026)
Diadopsi dari prinsip sinematografi yang kita pelajari (ditulis ulang sendiri, tanpa menyalin kode luar). Opsional per episode: `CINE=null` = perilaku lama, jadi 003–026 tidak berubah.

**Nyalakan** di baris pertama `//@@SET`:
```js
CINE={light:{sun:1.7,hemi:.45,fill:.9,el:[10,20],exp:1.12},bloom:{amt:.5,th:1},
  grade:{split:.55,warm:.55,grain:.05,ca:.003,con:.35},softFx:true,fog:{k:1.8,cool:.45},flash:'#ffd9a0',noHookFlash:true};
```
- `light`: satu kunci cahaya yang jelas. Matahari rendah (elevasi dijepit 10–20°) dan kuat, cahaya langit (hemi) lemah, plus fill dingin kebiruan dari sisi gelap, jadi satu sisi objek harus lebih gelap. Arah matahari dipilih **menyamping terhadap arah kamera utama**, jangan dari belakang kamera (itu yang bikin golden lama datar). Buat preset sendiri per episode, contohnya `PRESETS.cine27`.
- `bloom` (sorot terang berpendar), `grade` (sorot hangat + bayangan teal, kurva-S, grain, fringe lensa tipis). Tilt-shift tidak dipakai karena bikin dunia kelihatan seperti mainan.
- `softFx`: asap `FX.puff` jadi billboard bertekstur lembut, bukan bola transparan bertumpuk.
- `fog.k` menipiskan kabut buat shot lebar; `fog.cool` mendinginkan warna kabut.
- `noHookFlash` + `flash`: tanpa kilatan putih. Kilatan meriam pakai warna hangat dan singkat.

**Kabut 3 lapis** `makeMist([{c,r:[rx,rz],n,s:[min,max],y:[min,max],op,drift}])`: belakang (jauh di balik subjek, memberi kedalaman), tengah (di antara subjek dan latar), depan tipis. Kabut otomatis memudar ke tanah dan di dekat kamera. Lapisan tinggi (y 70–115, `ENVOPT.clouds:false`) dipakai sebagai awan stratus lembut pengganti awan low-poly.

**Kamera keyframe** `CAM.keys(t,K)`, dengan `K=[[t,[pos],[look],fov,roll],...]`: jalur catmull-rom yang di-ease di awal/akhir dan mengalir lewat kunci tengah. Kunci dibuat dari -0,1 sampai 1,1 durasi shot supaya kamera masih bergerak saat cut. `CAM.hand()` = drift genggam sangat halus (0,3% jarak) supaya frame tidak pernah beku.
**Auto-framing** `CAM.fit(pts,look,dir,fov,fill)`: jarak kamera dihitung sampai semua titik subjek masuk lebar `fill` di tengah frame 9:16. Dipakai untuk shot "objek utuh" (reveal, angka berat, penghancuran).
**Urutan shot objek utama**: hook rendah dengan foreground → crane reveal sampai objek **utuh** dari serong 3/4 agak tinggi (objek panjang jangan dari samping lurus) → orbit pelan → dolly/close-up detail → event → crane mundur.

**Transisi**: lompatan waktu/tempat = dip ke gelap (`DIPS` warna `#0b0d14`). Ganti topik dengan energi = whip pan `WHIPS=[[t,arah,durasi]]` (yaw cepat + blur horizontal). Kilatan putih dilarang.
**Opa di dalam world**: Opa sedikit kanan dari tengah (`look` digeser `d*0,08` ke kiri kamera), kartu di kiri atas, supaya subjek di belakangnya tetap terbaca.

**QA**:
- `SUBJ={shotId: titik[] | ()=>titik[] | Object3D}` di story. `qa-shots` lalu menandai subjek yang `kepotong`, `mepet tepi` (di luar x 0,12–0,88), atau `kecil`. Frame whip dan awal reveal memang sengaja kepotong.
- `node tools/qa-at.mjs NNN 11.5,22 ["ekspresi"]`: render detik tertentu + bbox subjek + evaluasi variabel story (tidak menghapus `qa/`).
- Jebakan yang sudah kejadian: komentar `//` di tengah baris menelan sisa kode, jadi pakai `/* */`. Kamera jauh + kabut lama = subjek hilang (naikkan `fog.k`). Punggung bukit di tepi peta bisa menutupi target jauh (perbesar `size`/`cx` ground dan tambah `pads` di sepanjang garis pandang).

## 17. Explainer = maket isometrik, bukan kartu kertas (contoh di 027 "Bayangkan…", 3 Des 2026)
Kartu kertas penjelas (bentuk dasar, statis, teks kecil) dinilai jelek. Analogi sekarang dibangun sebagai **maket di atas meja di dalam world**, pakai aset yang sudah ada dengan tinta, cahaya, dan kabut yang sama (bukan gaya kedua).
- **Masuk/keluar** lewat lingkaran zoom: `IRIS=[[t,durasi]]` (lingkaran menutup di shot lama, cut, lalu membuka di shot baru dengan tepi tipis bercahaya; tanpa layar putih).
- **Kamera isometrik** `CAM.iso(look,az,el,H,fov=9)`: telephoto ≈ ortografik, elevasi 30°, `H` = tinggi frame dalam meter. Mulai lebar (seluruh maket + tanah berlapis + meja), dorong ke benda kunci, lalu tarik mundur sampai Opa kelihatan "raksasa" berdiri di belakang maket sebagai punchline. `r.fstop` 1,4 bikin latar blur, jadi maket terpisah dari dunia.
- **Cahaya maket** lebih tinggi dan terang dari cerita utama (`r.pb='day'`, `r.elR=[38,50]`), supaya terasa sebagai "dunia bayangan".
- **Maket:** alas tanah terpotong dengan strata di sisinya (rumput → tanah → lempung → kerikil → batu), jalan, pohon kerucut, peti kecil, aset `PK.*` diskala 0,1–0,13, kerumunan = `twins()` kartu ×0,1 yang bergoyang. Angka/label pakai `makeYear` + `pop3D` di atas maket.
- Konsep abstrak (waktu, grafik) dibuat sebagai benda di maket (jam meja 3D, tumpukan, timbangan), bukan kartu.
- **Tiga contoh di 027** memakai satu meja `DZ` dengan konten bergantian (`ON={shotId:'T'|'F'|'C'}`): tronton + 100 kuli + 1 kardus; garis bunker + panah merah `TubeGeometry` yang tumbuh lewat `setDrawRange` + tank mini yang menumpang panah + meriam di perancah; Gustav mini (`PK.railGun({scale:.028})`) + jam meja 3D yang sektor merahnya terisi (`CircleGeometry` + `setDrawRange`, `scale.x=-1` supaya searah jarum jam).
- **Opa presenter** berdiri di belakang meja (y 0, z meja −1,75). Hitung posisi layar kasar `x·cos(az) − z·sin(az)` supaya Opa tidak tertutup benda tinggi di maket (jam).
- **Meja maket wajib di lokasi cerita**, bukan di padang kosong (koreksi user 3 Des 2026: "tempat explainer hijau semua"). Di 027 meja berdiri di samping jalur rel amunisi (`DZ=GL(-34,0,31.5)`, diputar sama dengan meriam). Dengan kamera iso elevasi 18–30°, yang kelihatan di belakang meja adalah tanah 2–10 m di belakangnya, jadi taruh properti set di situ (rel, gerbong, peti, jaring kamuflase) supaya latar yang di-blur terbaca sebagai tempatnya. Permukaan maket ikut tanah episode (027: stepa khaki `TX.sand` `#a3987a`), cahaya ikut preset dunia (`r.elR=[24,32]`, bukan `day`). Hiasan di sekitar meja: peti, peluru di dudukan, lentera.
- Posisi benda di maket yang dibaca kamera harus fungsi murni dari `t` (mis. `truckX(t)`), karena `rig()` jalan sebelum UPDATE.

## 18. Teknik explainer selain maket (contoh di 027, 3 Des 2026)
Satu episode memakai **maksimal 3 jenis** explainer, dan jenis yang sama tidak boleh dua kali berturut-turut. Pilih sesuai jenis informasinya:

| Informasi | Teknik |
|---|---|
| Ukuran/berat | skala dunia nyata (benda pembanding + crane mundur), Opa sebagai patokan skala, tumpukan benda |
| Cara kerja | sinar-X/potongan objek asli |
| Strategi/rute | meja peta taktik |
| Nama bagian | waktu dibekukan + label titik-garis |
| Hitungan/waktu | montase berulang (timelapse) |
| Analogi sehari-hari | maket isometrik (§17) |

- **Opa sebagai patokan skala** (027 "kaliber 80 cm"): mesh laras padat, jadi mulut laras diberi piringan bergambar `CircleGeometry(r_bore)`, di-`lookAt` sepanjang sumbu laras. Isinya laras gelap dengan alur ulir + Opa dari `YTChars.drawChar` (kanvas offscreen, crop kepala-bahu, skala asli), dengan ekspresi dan mulut bicara diperbarui per frame. Garis ukur kuning bertepi hitam melintang di lubang dan tumbuh di kata angkanya. Kamera di dekat sumbu laras, sedikit serong.
- **Montase berulang** (027 "47 tembakan, larasnya aus"): waktu tembakan ke-i = `a + T·√(i/N)` (awalnya jarang lalu makin rapat), dan jumlah tembakan sampai saat t = `⌊N·((t−a)/T)²⌋`. Recoil, kilat, asap, dan SFX mengikuti tembakan terakhir. Langit berputar siang↔senja (`r.preset = .55+.45·cos(4π·p)`). Angka penghitung = `cardMesh` yang di-redraw per angka, dikunci di tengah atas layar (`unproject`), berdenyut tiap tembakan, dan labelnya berganti ("LARAS AUS") di kata kuncinya.

## 19. Bangunan & interior dari kit Forma (4 Des 2026)
Bangunan dan ruangan lama terlalu flat: dinding kotak polos, jendela tempelan tanpa kedalaman. Sekarang dibangun dari **kit Forma**.
- **Forma** (`github.com/wrong-nebula/forma`, GPL-3.0) = mesin modeling headless berbasis skrip. **Tidak ikut di repo.** Yang di-commit cuma skrip `.forma` buatan kita (`assets/forma/src/`) dan hasil `.glb` (`assets/forma/`), jadi render episode tidak butuh Forma.
- Generator: `tools/forma/kit-fasad.mjs` (bangunan), `tools/forma/kit-ruang.mjs` (ruangan + perabot), `tools/forma/kit-makeroom.mjs` (cangkang untuk setiap `makeRoom()` di episode).
  Kompilasi: `FORMA=/path/ke/forma node tools/forma-build.mjs [filter]` → GLB + pratinjau 4 sisi di `qa/forma/`.
- **Fasad** (depan = +z di engine): `eropa`, `eropa2`, `belanda`, `belanda-kecil`, `kolonial`, `amerika50`, `amerika50b`, `amerika50c`, `barak`, `toko`, `bunker`. Isinya jendela menjorok 0,32 m + kusen/kaca/ambang/lis atas, daun jendela berkisi, lis lantai, lis atap, batu sudut, pintu berpanel + lengkung + anak tangga, teras/veranda, atap pelana/perisai/datar/gevel bertangga, cerobong, talang.
- **Ruangan** (sisi depan terbuka ke +z, lantai di y=0): `kantor`, `kantor12`, `kantor-lebar`, `lab`, `aula`, `aula-pers`, `aula-lebar`, `ruang-perang`, `arsip-besar`, `bunker`. Isinya jendela berkusen dengan cahaya langit, panel kayu setinggi pinggang, lis kursi, lis bawah, lis plafon, balok, pilaster, kusen pintu + daun pintu.
- **Perabot** (`perabot-*`): meja-kantor, kursi, lemari-buku, arsip, mesin-tik, telepon, lampu-meja, lampu-gantung, peta-dinding, jam-dinding, karpet, gantungan, papan-tulis, meja-lab, rak-besi, meja-rapat, podium, radio, peti, sofa.
- **Di engine**: `formaActor(key,{seed,lit,tint,night,texScale})`. Tekstur dipasang otomatis menurut nama material (plaster, stone, brick, tiles, shingle, siding, planks, oak, concrete, canvas, dll.) dengan UV proyeksi kotak, mesh digabung per material (±14 draw call per rumah), jendela menyala dipilih acak berseed (`U.night(k)` untuk malam). Daftarkan GLB-nya di `meta.json` → `"glb": {"fasad-eropa": "assets/forma/fasad-eropa.glb"}`.
- `makeRoom({...,kit:'mr-NNN-i'})` otomatis memakai cangkang Forma (dinding belakang + kiri, jendela, panel, lis, balok) dan tetap memakai penutup satu sisi, lampu, dan cahaya jendela bawaan `makeRoom`.
- Aturan Forma yang perlu diingat: `add(x, at=[...])` menaruh salinan di posisi dalam frame saat itu, jadi `move()` harus ditulis SETELAH semua `add`; `inset()` cuma bisa di sisi yang cukup lebar.
- Cangkang ruangan diberi `userData.room` supaya `qa-clip` tidak menganggap perabot di dalamnya "tembus".

## 20. Barang kecil dari kit Forma + audit episode awal (4 Des 2026)
User: "item kecil kaya box masih kotak-kotak", dan episode awal belum ikut skill terbaru. Hasil audit dan perbaikannya:
- **Kit barang** `tools/forma/kit-barang.mjs` → `barang-*.glb` (27 item, ukuran asli): peti, peti-besar, peti-kecil, peti-tumpuk, drum, drum-merah, drum-olive, tong, karung, karung-rebah, karung-pasir, palet, amunisi, jerigen, lentera, ember, kardus, kardus-buka, peti-rempah, tali, jangkar, pagar, pagar-putih, tangga, bangku, rak, gerobak.
- **Di story**: `barang('drum',{pos:[x,y,z],ry,s,seed,parent})` (= `formaActor('barang-drum',{texScale:.4})`). Lalu `node tools/forma/sync-glb.mjs NNN` untuk mendaftarkan GLB-nya di `meta.json` (juga menangkap `barang(k,…)` di dalam loop).
- **Pakai untuk set dressing** di zona yang tertangkap kamera (sekitar spot Opa, dek, dermaga, lapangan), bukan di area yang tertutup gandum/vegetasi. Jangan ganti box yang dianimasikan (laci, tutup kardus) kalau API-nya dipakai story.
- **Warna Forma = linear**, jadi tampil lebih terang dari hex di skrip. Warna cat (olive, dll.) ditulis lebih gelap dari target.
- **Punggung bukit jauh** di `makeGround` sekarang berupa kubah memanjang searah cakrawala dengan puncak bergelombang, bukan kerucut (dulu terlihat seperti piramida putih). Ini berlaku untuk semua episode.
- **Laut**: roughness laut buatan story (`ocean`) juga wajib ±.62. Nilai .2–.25 di 005, 007, 015, 016, dan 018 memunculkan kolom silau putih di tengah bawah layar.
- **Galleon 1:1**: `PK.galleon` sekarang retourschip VOC dari rekonstruksi Batavia (dek ±45 m, 56,6 m dengan bowsprit, lebar 10,5 m, draft 5,1 m, air draught 30,5 m), diskala ×0,36 supaya pas dengan set lama. Isinya: lambung loft dengan tumblehome, spiegel (buritan datar) dengan jendela dan lentera, quarter gallery, 4 dek, wale hitam, 12 port meriam per sisi dengan tutup merah, beakhead + figurehead singa generik, 3 tiang + bowsprit, layar menggembung, shroud + ratline. Versi lama: `PK.galleonV1`. Bendera baru `'gb'` (Union Flag 1707) untuk kapal Inggris abad 18 (028).
- **Pulau 007**: `isle()` (heightfield + pantai + warna berlapis + pads), menggantikan pulau silinder dan tanah kotak.
- **Sisa audit (belum dikerjakan)**: port 001–003 ke `story.js`; aset 1:1 untuk pala, gedung Manhattan/`skyscraper` (007/008/024), kapal bor/pukat/kapal selam/capit (005); gedung CIA dan ruang lelang di 008; shot malam yang terlalu gelap (004, 007 smug).

## 21. Port 001–003 ke story.js (4 Des 2026)
- 001–003 tidak lagi memakai `episode.html` sendiri: `tools/port-legacy.py NNN` mengekstrak dunia episode, Y, STORY (t_hookEnd … rig), PROPER/FIX, SFX, dan isi `update()` ke `story.legacy.js`. Duplikat helper template dibuang. Lalu `tools/port-wrap.py NNN '<json>'` menulis `story.js` dengan CINE, ENVOPT, kabut, rumah Forma `ceko`/`ceko2`, terrain, dip gelap + IRIS, dan bed suasana. `episode.html` lama tetap disimpan sebagai arsip; build memakai `story.js`.
- Template default world = kota 001 (jalan, alun-alun, gereja, bukit bunker, pantai, landak baja, tank). Prop 001 yang diparkir template (landak, bunker, Kašík, komandan tank, angka tahun) dipulihkan sekali di awal UPDATE.
- Kartu kertas lama jadi benda fisik: 001 analogi motor = maket skuter di atas polisi tidur (di meja), Perjanjian München = kertas + cap lilin di meja. 002: kanvas di easel kayu, mesin rekam `PK.reelRecorder` di atas peti, panggung teater mini (tirai beludru, lampu kaki, tank karet, penonton helm), foto udara dan map RAHASIA tergeletak di meja. Kanvas kartu lama dipakai ulang sebagai tekstur (`card.userData.tex`).
- Gaya Forma baru `ceko` (1 lantai, atap pelana sejajar jalan) dan `ceko2` (2 lantai, gevel depan) untuk kota Eropa Tengah.

## 22. Sisa audit (4 Des 2026)
- `PK.trawler` = side trawler 1:1 dari Arctic Corsair (57 × 10,2 m): haluan tinggi + whaleback, dek sumur rendah, gallows trawl kanan + otter board, anjungan di belakang tengah, cerobong miring, tiang depan + mizzen (×0,3). V1 disimpan. Dipakai 005 & 025.
- `formaBarracks({l,color})` (engine) = fasad Forma `barak-kayu` menggantikan `PK.barracks` di 010/012/013/023 (tapak sama: sumbu panjang x, pintu di +z). `sync-glb` otomatis menambah `fasad-barak-kayu`.
- Pohon kota default (template `tree()`): batang meruncing + dahan bercabang + kanopi bergumpal dengan noise dan gradasi warna (gelap di bawah). `mergeGeos` sekarang ikut menggabung atribut `color` kalau semua geometri punya.
- Set dressing barang Forma di 015 (jerigen, drum, karung pasir) dan 027 (jalur amunisi).

## 23. Arahan `DIRECT`: gerak, cahaya, suara (disetujui user 4 Des 2026)
Sumber: dua reel "direction" (getkeyframes, science_in_8bit). Video murah lahir dari ribuan tebakan aman; video yang diarahkan memutuskan dulu gerak, cahaya, dan suara sebelum frame pertama. Diuji di 006 detik 22–35 (episode uji lokal 906 = DIRECT, 907 = DIRECT + on twos) lalu disetujui.
- **Exposure sheet dulu.** Sebelum menulis `S`/`rig`/`update`, tulis komentar per shot di atas `S`: `// id | Aksi | Suara | Kamera | Subjek (titik terang) | Momen puncak`. Satu shot = satu momen puncak dengan alur ancang-ancang → lepas → tenang, ditaruh di kata kunci narasi.
- **`DIRECT={antic:true,eye:1}`** di SET tepat setelah `CINE` (wajib untuk episode baru; `null` = perilaku lama).
  - `antic`: setiap pergantian pose card karakter (expr, arm, hand, look) memakai kurva ancang-ancang (−14 %) → overshoot → settle dalam 0,42 s (`poseBlend`, deterministik). Opa: badan menekuk turun sebelum gestur lalu memantul, syal/mantel berayun ±2 s setelah pop atau gestur (follow-through), pop-in squash-stretch. Kamera: setiap `IMPACTS` dengan amp ≥ 0,05 mendapat "tarik napas" (fov +3,5 % selama 0,3 s sebelum) lalu punch-in −5,5 % yang memantul kembali.
  - `eye`: subjek = titik paling terang. Target: `r.eye` → wajah Opa kalau tampil → `r.focus` → `r.look`. Sekitar subjek +12 %, pinggir −34 % (menggantikan vignette tengah). Per shot bisa diubah dengan `r.eyeAmt` (0 = mati, mis. establishing yang lebar).
  - `twos:true` (opsional, bukan default): gambar card karakter di-update tiap 2 frame, kamera dan dunia tetap 30 fps. Pakai hanya kalau user minta nuansa gambar tangan.
- **Kolom Suara wajib terisi:** setiap aksi fisik di `update()` punya SFX di `SFX_EVENTS`, bukan hanya kata di narasi. Contoh: hewan/orang berjalan atau lari = `S.steps(w,n,rate,v)` (lari: rate 0,09–0,12), kendaraan = `S.rumble`/`engineProp`, senjata macet = `S.click` ×2 + `S.crank`, mendarat/jatuh = `S.thud`, gestur Opa = `S.whoosh`. QA: cocokkan daftar aksi di exposure sheet dengan `SFX_EVENTS`.
- **Palet inti 3–4 warna per episode** (tulis di komentar SET, mis. `// palet: gandum emas · langit pucat · navy Opa · merah tua`). Aset dan efek baru mengikuti palet; jangan menambah warna cerah acak.
- **Loop:** komposisi frame terakhir (final3) dibuat menyambung ke frame pertama hook (subjek, arah, warna mirip) supaya penonton tak sadar video mengulang.
- **Hindari:** layar memutih (sudah dilarang, `noHookFlash`) dan gambar datar yang hanya di-pan.

## 24. Studi referensi @segmentzerostories #2: reel promo "3D Shorts Express" (9 Des 2026)
> **Referensi riset.** Sudah dijadikan skill `reel-papan-skor` (`.claude/skills/reel-papan-skor/`) dengan alat engine opt-in `CAPSTYLE`, `makeBoard`, `CLAY`, `makeCommentBox` (9 Des 2026). Episode biasa tidak berubah; format ini dipakai hanya di episode uji 8xx sampai user menyetujuinya. Sumber: instagram.com/p/DgqJv0dOwSl (33,5 dtk, 1080×1920, 30 fps, VP9). Ini **iklan produk** (Coded Shorts Studio), bukan episode cerita, jadi tempo dan strukturnya berbeda dari reel cerita di §14. Maskot mereka (topi pilot + kacamata, syal kuning, mantel teal) **tidak boleh disalin**.

**Struktur (10 shot, rata-rata ±3,3 dtk, satu set: stasiun kereta saat golden hour)**
| Dtk | Narasi | Layar | Kamera / transisi |
|---|---|---|---|
| 0–3,3 | "Want to make 3D shorts like this? Then hurry!" | Host di bawah papan skor "$11,047 IN 6 WEEKS", kerumunan di peron | Medium, push-in pelan; di "HURRY!" wajah kaget (mata bulat) + host melesat ke lensa → cut |
| 3,3–6,8 | "Over 400 people jumped on this train in 10 days." | Papan dikosongkan → "400+ ON BOARD" diketik → "IN 10 DAYS" | Crane naik dari peron ke udara (top-down kereta + kerumunan naik), papan ikut di frame |
| 6,8–11,1 | "Because this style pays. 62 million views." | Host + papan "400+" → berganti "62.7M VIEWS" | Medium, kamera melayang pelan |
| 11,1–14,7 | "11 thousand dollars in 6 weeks." | Host di atas troli, papan "$11,047 EARNED" → "6 WEEKS SINCE MY FIRST SHORT" | Dutch tilt rendah, host melambaikan topi |
| 14,7–19,1 | "And none of it was filmed. It's code. My Claude Code skill…" | Host di depan gudang "No. 3" | **Transisi tanda tangan:** di "IT'S CODE" dunia berubah jadi render tanah liat tanpa tekstur (abu-krem, teks kode terproyeksi di permukaan), karakter jadi abu-abu, kamera terus bergerak → sapuan cahaya terang menyapu balik ke dunia berwarna |
| 19,1–23,2 | "…builds every frame. In my studio, you pause any moment and change anything." | Host di depan gerbong hijau, penumpang di jendela; panel UI aplikasi melayang di atas | Panel UI masuk dengan fade + scale, dunia tetap hidup di bawahnya |
| 23,2–26,4 | "Or type one sentence, and your Claude Code builds…" | Panel wizard → pemutar video aplikasi | Push-in **masuk ke layar** aplikasi sampai video di dalamnya memenuhi frame |
| 26,4–27,6 | "…a whole new film." | Sepatu astronot → jejak di debu bulan (makro) | Kamera turun mengikuti kaki, jejak tertinggal |
| 27,6–29,9 | "Every day, dozens more get on." | Papan "6 WEEKS" → "77 COUNTRIES ON BOARD"; host berjalan mendekat | Sangat rendah di lantai peron, host melewati kamera |
| 29,9–33,5 | "Comment STUDIO, and jump on!" | Host naik ke beranda belakang gerbong, kereta berangkat; kotak komentar IG berisi "STUDIO" | Follow cam → kamera diam, kereta menjauh. Overlay UI komentar di ±65 % tinggi |

**Yang membuat enak ditonton**
1. **Dunia yang berubah, bukan cut.** Papan skor (papan hijau, bingkai emas, bohlam marquee, angka dot-matrix LED) adalah perangkat cerita: setiap angka di narasi mengubah papan (kosongkan → ketik per karakter ±0,3–0,5 dtk). Jumlah cut sedikit, tetapi layar selalu memberi informasi baru di kata kuncinya. Satu benda utama (hero object) dipakai ulang 6× dengan isi berbeda.
2. **Kamera tidak pernah diam.** Setiap shot punya gerak pelan yang konstan (push, drift, crane). Cut hanya di pergantian ide.
3. **Satu transisi tanda tangan** di puncak argumen ("IT'S CODE"): dunia dikupas jadi render mentah lalu disapu kembali. Transisi ini menjadi bukti visual dari kalimatnya.
4. **Host = reaksi, bukan dekorasi.** Ekspresi berganti tiap frasa (sombong setengah merem → kaget mata bulat → tertawa mata tertutup), lip-sync, lambaian tangan/topi di kata penekanan.
5. **Set penuh kehidupan.** Kerumunan berjalan, penumpang di jendela bergerak, uap lokomotif, troli, tong, pagar. Tidak ada frame kosong.

**Caption**
- Montserrat/Poppins ExtraBold, HURUF KAPITAL, outline gelap tebal + bayangan lembut. 1–3 kata per potongan, tinggi huruf ±4 % frame, di **±75 % tinggi frame** (naik ke ±61 % saat ada overlay UI komentar di bawahnya).
- **Dua warna:** putih untuk kata biasa, **kuning (#FFD23F-an) untuk kata kunci/akhir kalimat** ("3D SHORTS", "THEN HURRY!", "OVER 400", "PAYS.", "62 MILLION", "SKILL", "ANYTHING.", "CLAUDE CODE"). Pola kira-kira berselang-seling putih/kuning.
- Muncul dengan fade ±0,1 dtk (tanpa pop/bounce), tanda baca dipertahankan.

**Audio**
- VO pria Inggris, santai dan percaya diri, ±80 kata / 33 dtk = **±2,4 kata/dtk** (lebih lambat dari patokan kita 3–3,7) dengan jeda sengaja sebelum punchline ("It's code.").
- Musik ceria (Epidemic Sound) sebagai bed tipis di bawah VO; break kecil di transisi "IT'S CODE". Loudness −14,1 LUFS terintegrasi, LRA 2,5 LU (sangat padat, sama dengan target render kita).

**Visual teknis**
- Karakter: badan 3D dengan wajah 2D datar + outline tinta tebal (sejalan dengan STANDAR 819). Mata titik/garis, alis tebal, mulut terbuka besar saat bicara.
- Cahaya: golden hour, langit ungu-biru dengan horizon hangat, key light hangat dari belakang-samping, kabut tipis di gunung, DOF latar sedang (bukan makro ekstrem), bloom tipis.
- Palet: hijau gerbong/papan · emas · teal host · langit ungu-oranye.

**Selisih dengan engine kita (bahan keputusan):** tempo cut 3,3 dtk vs STANDAR 001 ≤ 2,2 dtk (catatan: ini reel iklan; reel cerita mereka di §14 justru 1,1–1,4 dtk); papan skor yang diperbarui per angka vs `makeYear`/`cardMesh` yang dibatasi ≤ 4; caption dua warna putih/kuning vs caption kuning penuh; transisi "dunia dikupas jadi render mentah" belum ada di engine; tempo VO 2,4 vs 3–3,7 kata/dtk.

**Catatan menarik:** di panel aplikasi mereka (dtk 20–23) terlihat proyek "Why this tank trap is never bolted down" dengan bendera Ceko, satu topik dengan episode 001 kita (Czech Hedgehog).
