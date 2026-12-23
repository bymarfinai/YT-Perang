# tools/cozyclay — gerak tokoh dari CozyClay

[CozyClay](https://github.com/HaD0Yun/CozyClay) (AGPL-3.0) dipakai sebagai **alat panggang gerak**. Kodenya tidak disimpan di repo ini.
Yang disimpan hanya spec gerak kita (`assets/gerak/src/*.json`) dan hasil panggangnya (`assets/gerak/*.json`, berupa data sudut sendi).

## Alur

```bash
git clone --depth 1 https://github.com/HaD0Yun/CozyClay /home/user/had0yun/cozyclay   # sekali per container
node tools/cozyclay/bake.mjs jalan          # spec → compile + QA CozyClay → retarget ke rig chars3d (COZYCLAY_DIR bisa diganti)
node tools/cozyclay/galeri.mjs              # dist/gerak-galeri.html: lama | CozyClay: jalan, diam, gestur, Opa masuk/keluar, 5 tab aksi
```

- `bake.mjs` berhenti kalau QA CozyClay (POP/SLIDE/FLOAT/REACH/…) belum bersih. Ikuti `hint` yang dicetak, lalu ubah spec.
- Retarget: posisi 65 tulang X Bot diubah jadi sudut Euler rig `engine/chars3d.js`. Cek FK ulang dengan selisih arah ruas ≤ 5°.
  Panggul boleh condong (`hipX`, untuk tiarap/jongkok) dan paha boleh memuntir (`kR_tw`/`kL_tw`, untuk merangkak/berlutut), karena engsel lutut rig kita cuma satu sumbu.
  Kaki dikalibrasi ke pose dasar X Bot, lalu sikap berdiri diluruskan 70% (`lurus`), karena kaki tokoh kita kurus dan lurus.
  Sudut telapak diambil dari garis pergelangan→ujung jari (`Toe_End`), karena telapak tokoh berupa balok kaku.
- Satuan klip = **meter X Bot**. Engine menskalakan per tokoh dengan `C.skala = 2·kaki_tokoh / 0,889`, jadi satu klip cocok untuk semua tokoh.

## Pustaka (`assets/gerak/*.json`, dipasang build sebagai `window.GERAK_LIB`)

| klip | jenis | dipakai untuk |
|---|---|---|
| `jalan`, `jalan-cepat` | siklus | semua tokoh berjalan. Fase dihitung dari jarak tempuh (telapak menapak di kecepatan berapa pun). Di atas ±1,3 m/s X Bot otomatis pindah ke jalan cepat |
| `diam` | diam | berdiri: napas dan pindah tumpuan. Tiap tokoh punya fase sendiri (`C.seed`) |
| `g-tunjuk`, `g-buka`, `g-kepal`, `g-dua-naik`, `g-kepala`, `g-turun` | gestur | profil waktu perpindahan pose lengan (bahu dulu, siku menyusul, badan ikut) |
| `opa-masuk-kanan/kiri`, `opa-keluar-kanan/kiri` | sekali | Opa (atau tokoh lain) berjalan masuk ke titik pijak / keluar dari titik pijak |
| `tiarap`, `jongkok`, `intip`, `berlutut-bidik` | sekali | 003 jenderal tiarap, 009 petak umpet, 022 mengintip, 006 penembak |
| `duduk` (+ `duduk<` = berdiri), `duduk-tulis`, `duduk-ketik` | sekali / diam | 008, 010, 013, 016, 022, 023: duduk di kursi, menulis, mengetik |
| `angkat`, `pikul`, `gali` | sekali / diam | 001/016/022 mengangkat barang, 002 tank tiup diangkat, 022/007 menggali |
| `lempar`, `loncat-kaget`, `hormat` | sekali | 003 Opa melempar remot, 018 laksamana terlonjak, 006/015 hormat |
| `tepuk`, `tertawa`, `teropong`, `lari` | diam / sekali / siklus | 019 tepuk tangan, 014 tertawa, pengintai/fotografer, kabur (003/010) |

`opa-masuk-tunjuk` adalah klip uji pertama dan tidak masuk pustaka. Spec aksi dibuat oleh `tools/cozyclay/aksi-spec.py`.

## Pustaka mocap (ARSIP: `assets/gerak/arsip/mocap/*.json`)

Diarsipkan 23 Des 2026: tidak dibaca build episode. Untuk memakai satu klip lagi, pindahkan ke `assets/gerak/mocap/`. Penggantinya: gerak Tripo, lihat `docs/GERAK-3D.md`.

95 klip hasil retarget **CMU Graphics Lab Motion Capture Database** (mocap.cs.cmu.edu; bebas dipakai riset & komersial.
Kredit: "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217.").
Berkas BVH mentah (±4 GB) **tidak** disimpan di repo; yang disimpan hanya spec potongan (`assets/gerak/src/mocap/<nama>.json`) dan data hasil panggang.

- **Lokomosi** (21): `baris`, `jalan-gagah`, `jalan-mabuk`, `jalan-mundur`, `jalan-samping`, `jalan-sedih`, `jalan-takut`, `jalan-tua`, `jalan-waspada`, `joging`, `lari-berhenti`, `lari-merunduk`, `lompat-jauh`, `lompat-rintangan`, `lompat-turun`, `mengendap`, `mulai-lari`, `naik-tangga`, `pincang`, `sprint`, `terjun-guling`
- **Aksi perang** (20): `bangun-miring`, `bangun-telentang`, `bangun-telungkup`, `gedor`, `guling`, `hindar`, `jatuh-berputar`, `jatuh-depan`, `jatuh-terpeleset`, `kuda-kuda`, `lempar-bawah`, `lempar-granat`, `merangkak`, `merunduk`, `panah`, `pedang`, `rebah`, `tembak`, `tendang-bela`, `tinju`
- **Sepak bola** (13): `kecewa`, `lempar-jauh`, `lompat-tangkap`, `pemanasan`, `peregangan`, `selebrasi`, `sundul`, `tangkap-lempar`, `tendang-bola`, `tendang-diam`, `tendang-keras`, `tendang-lompat`, `tos`
- **Kerja** (14): `angkat-berat`, `angkat-kotak`, `bawa-koper`, `dorong`, `gali-lubang`, `gergaji`, `gulung-tali`, `kapak`, `palu`, `periksa-tanah`, `sapu`, `senter`, `seret`, `tarik`
- **Kerumunan & emosi** (27): `angkat-bahu`, `atur-lalu-lintas`, `berpikir`, `bicara-1`, `bicara-2`, `bungkuk-hormat`, `duduk-bangku-tahan`, `duduk-bangku`, `duduk-tanah`, `gembira`, `jabat-tangan`, `lambai`, `lihat-sekeliling`, `makan`, `menangis`, `mengintip`, `menunggu`, `merokok`, `minum`, `mondar-mandir`, `sapa-tos`, `takut`, `tarik-orang`, `telepon`, `terbahak`, `tersandung`, `tunjuk-arah`

Galeri putar: `node tools/cozyclay/galeri-mocap.mjs` → `dist/gerak-mocap.html`.

**Pakai di episode** (butuh `window.GERAK_CC=true`):
- klip `sekali` / `diam`: `putKlip(tokoh,'lempar-granat',t0,x,z,st,t)` (pose akhir `sekali` ditahan; `diam` berulang di tempat).
- klip `siklus` (lokomosi): `put(tokoh,x,z,{siklus:'sprint'})` sambil posisi digerakkan; fase langkah dari jarak tempuh. Kecepatan alami = `panjang × skala tokoh / durasi`.
  Siklus mundur/samping (`jalan-mundur`, `jalan-samping`, `tarik`, `seret`): beri `face` supaya badan tidak diputar ke arah gerak.
- diam pilihan: `put(tokoh,x,z,{diam:'lihat-sekeliling'})`.
- Klip mocap hanya ikut ke HTML episode kalau namanya tertulis harfiah di `story.js` (`'sprint'`), jadi jangan merakit nama dari potongan string.
- Butuh properti di adegan: `duduk-bangku*`, `berpikir` (bangku), `naik-tangga` (tangga), `lompat-turun` (pijakan ±35 cm), `dorong`/`tarik`/`seret`, `gergaji`, `palu`, `kapak`, `gali-lubang`, `sapu`.

**Menambah klip**: unduh BVH CMU (mis. mirror github.com/una-dinosauria/cmu-mocap), tulis spec
`{ "jenis": "sekali"|"siklus"|"diam", "bvh": "139/139_09.bvh", "ambil": [frameAwal, jumlah], "kecepatan": 1.2, "kelompok": "perang", "sumber": "...", "catatan": "..." }`
(`ambil` dalam frame 24 fps sesudah `kecepatan`), lalu `MOCAP_DIR=/path/ke/data node tools/cozyclay/bake.mjs mocap/<nama>` (CozyClay tidak diperlukan).
Semua sekaligus: `MOCAP_DIR=… tools/cozyclay/mocap-semua.sh`. Retarget dicek ulang lewat FK (≤5°); siklus ditutup otomatis di sambungannya.

## Badan berpinggul (`window.TOKOH_V2`, bawaan mati)

Rig lama: mantel = satu tabung kaku yang berputar dari ujung bawah, sendi panggul di ujung bawah mantel, sepatu dua balok → duduk terlihat sama seperti berdiri.
Dengan `window.TOKOH_V2=true` di `//@@SET` (atau `char3D(look,h,{v2:true})` per tokoh):
- sendi panggul naik 30% ke dalam mantel (paha lebih panjang, tersembunyi saat berdiri; siluet berdiri tetap sama),
- rok mantel di bawah panggul melipat mengikuti paha (duduk, jongkok, menendang, lari),
- pinggang menekuk: bagian atas mantel ikut dada, bawah ikut panggul,
- sepatu membulat (ukuran luar sama).
- leher pendek dengan sendi sendiri (putaran kepala dibagi leher 40% / kepala 60%),
- bahu ikut terangkat saat lengan diangkat (tulang selangka), arah lengan tetap sama,
- badan bercelana: look yang punya `celana: { warna:[terang,gelap], pendek?, kaus?, kulit? }` mendapat kaki berisi (paha, betis, panggul)
  alih-alih kaki garis. Sudah dipasang di `fbA`, `fbB`; look baru: `infantri`, `gerilya`, `kiper`, `wasit`.
Karena kaki lebih panjang, `skala` tokoh naik ±1,5× → langkah & perpindahan klip ikut membesar; episode yang dinyalakan wajib lewat `tools/gate.mjs` lagi.
Banding lama/baru: galeri mocap, pilihan **Badan**.

## Menyalakan per episode

Tulis `window.GERAK_CC=true;` di blok `//@@SET` `story.js`. Baris di luar SET dibuang saat build. Tanpa flag ini episode tidak berubah sama sekali.

- **Jalan dan diam**: otomatis lewat `putC3`. Lengan ikut klip hanya saat lengan episode sedang diam (tidak sedang berpose).
- **Gestur**: otomatis (`gesturCC`). Pose akhir tetap persis yang ditulis episode, hanya perpindahannya yang memakai profil CozyClay.
  Lonjakan > 0,3 rad dalam satu frame dianggap transisi. Transisi di-reset tiap ganti shot atau saat waktu melompat.
- **Opa masuk/keluar**: ganti `putC3(g,x,z,st,t)` dengan `putKlip(g,'opa-masuk-kanan',t0,x,z,st,t)` (atau `opa-keluar-kiri`, dst.).
  Untuk `masuk`: sebelum `t0` tidak terlihat, dan setelah klip selesai arah hadap berputar halus ke kamera.
  Untuk `keluar`: sebelum `t0` tokoh berdiri biasa, dan setelah klip selesai tokoh hilang.
- **Aksi badan penuh**: `putKlip(g,'tiarap',t0,x,z,st,t)`. Klip `sekali` ditahan di pose akhir; klip `diam` diulang di tempat. Nama berakhiran `<` diputar mundur (`'duduk<'` = berdiri dari kursi).
  Kursi berada 0,42 × `C.skala` di belakang titik pijak. Meja, mesin ketik, dan peti ditaruh dengan `posisiTangan(g,'duduk-tulis')` → `{y, maju, lebar}`, karena lengan dan badan tokoh jauh lebih besar dari X Bot.
- Siklus `lari` otomatis dicampur di atas ±3,1 m/s X Bot (±1,3 m/s dunia untuk tokoh berkaki pendek). CozyClay tidak punya fase melayang, jadi hasilnya lari kecil.

## Penjaga di engine (hanya jalur klip)

- **Penapak**: pinggul digeser supaya pergelangan kaki terendah tetap di tinggi diamnya, karena proporsi pinggul/kaki tokoh berbeda dari X Bot.
- **Lantai**: ujung dan tumit sepatu tidak boleh di bawah lantai. Saat mengayun, ujung sepatu dijaga setinggi ujung jari X Bot (kolom `tR`/`tL`), karena sepatu tokoh ±1,7× lebih panjang.

## Batas

- Arah jalan harus tetap dalam ±0,62 rad dari kamera, karena wajah berupa gambar dan engine membatasi arah hadap. Lintasan yang menyerong aman.
- Lengan bawah tidak bisa memuntir. Hewan dan `crowd3D` (salinan beku) tidak tercakup.

### Pakaian dan perlengkapan (hanya saat `TOKOH_V2` hidup)

Diatur per look di `engine/chars.js`:

| Kunci | Isi |
|---|---|
| `celana:{warna,pendek,kaus,kulit,strip}` | Celana pendek melebar + kelim + strip samping + tempurung lutut; kaus kaki bermanset, bergaris, dengan pelindung tulang kering. Celana panjang: kantong kargo bertutup, tambalan lutut, ujung digembungkan di atas sepatu. |
| `lenganPendek`, `tangan`, `sarung` | Lengan pendek berkelim dengan lengan bawah kulit; warna tangan; sarung tangan kiper. |
| `trim` | Warna kerah dan kelim baju. |
| `kit:[...]` | `'kerah'`, `'kantong'` (kantong peluru di sabuk), `'veldples'`, `'ransel'` (saku samping, gulungan selimut, tali bahu), `'senapan'` (disandang di punggung). |

Sepatu: bertali; pul dan lidah untuk pemain bola; sepatu lars berleher tinggi dengan
ujung dan tumit untuk tentara. Helm `m1` mendapat tali dagu.
Perlengkapan menempel kaku pada dada/panggul, jadi bisa sedikit menembus saat pinggang menekuk dalam.

### Kehalusan gerak mocap (anti-kedip)

Bake sumber BVH menjaga kesinambungan antar-frame (klip CozyClay tidak diubah):

- **Cabang sudut:** tiap sudut Euler dipilih yang paling dekat dengan frame sebelumnya (±2π dan cabang kembar di titik singular), jadi tidak ada loncatan 180°/360°.
- **Titik singular:** lengan/paha yang menunjuk tepat ke samping, telapak/tangan yang sejajar sumbu engselnya, dan panggul saat badan rebah menyamping ditahan mengikuti frame lalu.
- **Telapak cacat di data CMU** (terbalik beberapa frame) dideteksi dari batas pergelangan dan diisi dari frame sah di kiri-kanannya.
- **Puntiran paha** ditahan saat lutut lurus; lutut yang sedikit melentur ke belakang tidak lagi dibaca sebagai paha terpuntir 180°.
- **Saring getar** 1-2-1 per kolom (`halus` di spec, bawaan 1; 0 = mati).
- **Klip `diam`:** ujungnya dilebur ke frame sebelum awal potongan, jadi putarannya bersambung.

Di engine: interpolasi antar-frame klip memakai kurva Catmull-Rom (bukan garis lurus) dan mengambil jalan terpendek untuk sudut;
klip berulang yang diputar lewat `putKlip` bersambung dari frame terakhir ke frame 0.

Alat ukur: `__galeri.ukur()` di galeri mengembalikan posisi dunia tangan/siku/lutut/telapak/kepala; sentakan = selisih kedua posisi itu pada 96 Hz.

### Penjaga tembus badan dan arah kepala

- **Penjaga (`C.jaga`, hanya `TOKOH_V2`, saat tokoh digerakkan klip):** siku, lengan bawah, dan tangan yang masuk ke badan/kepala
  didorong ke permukaan terdekat (lewat depan/belakang; sisi keluarnya dikunci sejak titik mulai masuk supaya tidak meloncat).
  Lutut yang masuk dada didorong keluar; betis yang masuk dada → tekukan lutut dikurangi. Matikan untuk membandingkan: `window.__tanpaJaga = true`.
- **Alat ukur (`C.tembus()`):** kedalaman tembus terparah (px) per bagian pada pose sekarang: `siku, lengan, tangan, kepala, lutut, betis`.
- **Kepala klip mocap** (`kepala: 'asli'` di JSON hasil bake): mengikuti arah kepala asli relatif dada.
  Klip CozyClay tetap memakai kepala yang "menegakkan diri" melawan condong badan.

### Ekspresi bawaan klip

Tiap spec mocap punya `ekspresi`: satu nama (`"tegang"`) atau garis waktu `[[bagian 0..1, "nama"], …]`
(mis. jatuh-depan: `[[0,"shock"],[0.5,"sakit"]]`), dan opsional `bicara: true` (mulut bergerak). Ikut tersimpan di JSON hasil bake.
Engine memakainya **hanya kalau adegan tidak mengisi `st.expr` / `st.talk` sendiri**; ekspresi dari adegan selalu menang.

Ekspresi aksi baru di `engine/chars.js` (selain 10 yang lama): `tegang` (mengejan, gigi terkatup), `teriak`, `tawa`, `tangis`, `sakit`, `takut`.

### Wajah halus (parametrik)

Ekspresi bawaan klip digambar lewat wajah parametrik (`YTChars.MUKA` di `engine/chars.js`): tiap ekspresi = angka
(alis, bukaan mata, kelopak, lengkung mata terpejam, lebar/sudut/bukaan mulut, gigi, air mata, …). Engine mengejar ekspresi tujuan
dalam ±0,25 dtk, jadi pergantian ekspresi bertahap; mulut dan alis ikut bergetar halus saat mengejan/berteriak/tertawa.
Hanya dipakai untuk wajah yang digerakkan klip. Adegan yang mengisi `st.expr` sendiri tetap memakai gambar wajah lama.

Siklus pilihan (`st.siklus`) kini dibobot terhadap kecepatan asli klipnya, jadi klip lambat (merangkak, mengendap, menyeret)
tidak lagi tercampur pose berdiri.

### Kepala (hanya `TOKOH_V2`)

Telinga (dengan lekuk dalam) dan hidung rendah sebagai bentuk 3D, rambut belakang untuk look yang punya `hair`,
dan tengkorak di grup sendiri (`C.tk`) yang meregang sedikit saat mulut terbuka lebar atau mata terbelalak (bertumpu di ubun-ubun, topi tidak ikut bergeser).

## Kepala halus (TOKOH_V2)

Kepala, telinga, hidung dan leher memakai satu bahan kulit lembut (matcap bergradasi halus), bukan lagi bola dua-warna yang ditempeli bidang wajah terang. Kanvas wajah kini transparan dan hanya berisi fitur (mata, alis, mulut, kumis, kacamata), jadi tidak ada lagi belahan gelap/terang maupun garis sambungan di tengah kepala. Kelopak mata pada kanvas transparan dihapus (`destination-out`) alih-alih ditimpa warna kulit. Badan lama tidak berubah.

## Tangan menggenggam (TOKOH_V2)

Tangan badan baru punya telapak, tiga jari menyatu, telunjuk (masing-masing dua ruas) dan jempol. Bentuk dari adegan/klip (`handL`/`handR`): `open`, `mitt` (santai, bawaan), `fist`, `point`, `baton`/`brush`/`camera` (melingkari gagang). Perpindahan bentuk dihaluskan (±0,2 dtk).

Memegang benda:

```js
pegang(tokoh, 0, tongkat, { r: 6, titik: [0, .22, 0] });                                  // satu tangan: benda ikut pergelangan
pegang(tokoh, 0, senapan, { r: 10, titik: [0, -.02, 0], titik2: [0, .3, 0], atas: [0, 0, 1] });   // dua tangan
lepas(tokoh, 0);
```

- `side` 0 = tangan kiri layar, 1 = kanan layar. `titik`/`titik2`/`sumbu`/`atas` di ruang benda (meter); `r` = jari-jari gagang dalam px tokoh, menentukan seberapa rapat jari menutup.
- `titik2`: benda membentang di antara kedua tangan; tangan kedua ditarik ke titiknya dengan IK dua ruas (bahu + siku), pergelangan kedua tangan diputar sejajar gagang.
- `arah: [x,y,z]` (ruang tokoh) memaksa arah gagang tetap, mis. tongkat tegak.
- `c3.ukurPegang()` → selisih titik genggam ↔ titik pegang benda (px). Satu tangan: selalu 0. Dua tangan tanpa sikap (lengan dari klip): tangan kedua memegang di mana pun ia berada sepanjang gagang (40–112% jarak `titik`→`titik2`); 11 dari 103 klip masih meleset > 3 px di pose yang lengannya terentang jauh (kapak, panah, seret, tarik, gali…). Dengan sikap senjata (di bawah): < 1 px di semua kombinasi.
- Benda yang dipegang diberi `userData.held = true` sehingga ikut diperiksa `qa-tembus`.

Galeri: pilihan **Pegang** (tongkat / senapan) dan **Jarak → Dekat tangan**.

## Sikap bersenjata (TOKOH_V2)

Setelah `pegang(tokoh, 0, senapan, {titik, titik2, ...})`, isi `st.sikap` di `put`/`putKlip`: kaki dan badan tetap dari klip, badan atas diatur engine (senapan ditaruh relatif bahu, kedua tangan diraih ke gagang lewat IK, kepala menghadap searah laras saat membidik).

| sikap | arti |
|---|---|
| `siaga` (bawaan) | siaga rendah: popor tetap dekat bahu, laras turun ±40° |
| `sandang` | menyilang di dada, moncong ke kiri-atas (jalan tegap, lari) |
| `bidik` | berdiri menembak: badan menyamping ±45° (bahu kiri di depan), popor di cekungan bahu, pipi di popor, tangan kiri menyangga, siku kanan terangkat |
| `pinggul` | popor dijepit di sisi pinggul, laras datar |
| `tembak`, `tembak-pinggul` | bidik/pinggul + hentakan tiap tembakan (`st.laju` tembakan/detik, bawaan 1,1) |
| `bebas` | senapan ikut tangan klip apa adanya (bisa menembus badan) |

Sikap didefinisikan dari letak **popor** (`pegang(..., {popor: [x,y,z]})`, ruang benda), bukan dari tangan: titik pegang = popor + arah laras × jarak popor→pelatuk. Acuan sikap: pedoman menembak berdiri militer (badan ±45° ke sasaran, bahu & kaki kiri di depan, popor di cekungan bahu, pipi menempel popor) dan uraian siaga rendah / port arms. Senapan harus berproporsi tokoh: jarak popor→pelatuk ±105 px (0,235 m untuk tokoh 1,88 m) dan pelatuk→pegangan depan ±100 px, karena lengan tokoh hanya 204 px.

Senapan dijaga dari badan: titik-titik sepanjang popor→tangan depan diuji terhadap penampang dada, lalu seluruh senapan didorong ke depan dada. `c3.tembusBenda()` → kedalaman (px) benda pegangan di dada/kepala; di 34 kombinasi bersenjata hasilnya 0. Paha/kaki belum dijaga.

- Perpindahan antarsikap dihaluskan (±0,3 dtk). `st.bidikY` / `st.bidikX` (rad) menaik-turunkan / menggeser arah bidik.
- `c3.tembakFase` = detik sejak tembakan terakhir (untuk kilat laras / suara), `c3.hentak` 0..1.
- Kalau tangan depan tidak sampai, ia bergeser mendekat sepanjang laras; tangan pelatuk dibatasi jangkauan lengan.
- `assets/gerak/senjata.json`: 34 kombinasi klip dasar + sikap (patroli, maju-tembak, mundur-tembak, mengendap-bidik, jongkok-tembak, lari-sandang, …), tampil di galeri pada rak **Bersenjata**.

## Saringan sumber mocap

`bvh.mjs` kini merata-rata posisi sendi (segitiga ±5 frame sumber 120 Hz) sebelum diturunkan ke 24 fps, dan saringan sudut bawaan jadi dua lintasan (`halus: 2`). Hasil di 95 klip: percepatan rms titik badan turun 18%, jerk rms turun 7%; cek FK tetap lolos semua. Spek: `saring` (0 = mati), `halus`.

## Akar dari tapak: kaki tidak meluncur (TOKOH_V2)

Proporsi kaki tokoh beda dari sumber mocap, jadi akar mocap × skala membuat badan maju lebih cepat daripada langkahnya (jalan: badan 0,85 m/s, kaki tumpu hanya berayun 0,63 m/s → tokoh tampak meluncur). `c3.akar(data)` menurunkan perpindahan akar tiap frame dari kaki tokoh sendiri:

- selama satu kaki menapak, akar bergerak persis sebesar kaki itu berayun ke belakang (satu kaki tumpu, dipertahankan sampai terangkat);
- saat melayang (lari, lompat) dipakai akar mocap × nisbah langkah klip itu; badan rebah (merangkak, guling) tetap akar mocap;
- siklus: panjang siklus efektif `L` menggantikan `panjang × skala` untuk fase, sisa gerak dalam siklus masuk ke posisi panggul; `putKlip` memakai `at(frame)` untuk klip sekali/diam;
- siklus mundur/menyamping (`jalan-mundur`, `jalan-samping`): `putC3` memutar badan supaya arah langkah klip = arah gerak.

Ukuran (kecepatan kaki tumpu saat menapak, 48 Hz): siklus 0,48 → 0,18 m/s; klip sekali 0,27 → 0,12 m/s; klip di tempat 0,07 → 0,04 m/s. Kaki tumpu tunggal saat berjalan ±0,03 m/s; sisanya di pergantian kaki dan saat mendarat dari lari/lompat. Lonjakan gerak tidak bertambah (505 vs 512).

## Wajah hidup (TOKOH_V2)

Wajah badan baru selalu memakai wajah parametrik (juga saat adegan mengisi `st.expr`; `wink` tetap gambar lama), dengan lapisan hidup:

- perpindahan ekspresi bertahap: mata dulu (±0,05 dtk), alis menyusul dengan sedikit lewat-balik (pegas), mulut paling akhir (±0,12 dtk);
- kedip menutup-membuka halus (0,17 dtk) berjadwal acak per tokoh tiap ±3 dtk, kadang dobel, plus satu kedip tepat saat ekspresi berganti; mata terbelalak tidak berkedip;
- lirikan mata berpindah tiap ±1,6 dtk dan sering kembali ke tengah;
- alis, kelopak, sudut dan lebar mulut bergerak tipis terus-menerus (tidak pernah beku);
- kadar ekspresi naik-turun pelan: ekspresi yang ditahan lama 45–95%, ekspresi aksi (teriak, sakit, tawa, tangis, kaget, takut, tegang) 80–100%.

Semua deterministik terhadap waktu + `C.seed` (render ulang menghasilkan frame yang sama). Badan lama tidak berubah.

## Penjaga tembus v2: diukur ke mesh asli (TOKOH_V2)

Cek lama (`tembusBenda`, `tembus`) memakai elips dada saja, jadi kantong, ransel, lengan, tangan, dan paha tidak terhitung dan angka "0 px" yang dulu dilaporkan menyesatkan. Sekarang ukurannya diuji ke mesh tokoh yang sebenarnya (titik permukaan senjata/tangan/lengan bawah diuji "di dalam" tiap bagian badan dengan paritas sinar tiga arah).

Perbaikan di `engine/chars3d.js`:

- **Kepala hilang**: satu baris pengisi target wajah tertelan komentar, target kosong → skala tengkorak NaN. Diperbaiki, dan skala tengkorak sekarang dijaga supaya nilai tak wajar tidak pernah dipakai.
- **Sikap bersenjata**: setelah IK, tangan, manset, dan lengan bawah kedua lengan diuji ke badan + perlengkapan; kalau masuk, seluruh senapan digeser keluar searah normal badan lalu IK diulang. Senapan dan tangan juga dijauhkan dari paha/betis, siku dibuka kalau masuk sisi badan atau kalau popor berimpit dengan lengan sendiri.
- **Tanpa senjata**: tangan dan lengan bawah memakai dorongan halus satu lintasan (bukan tabrak-lalu-proyeksikan), kelonggaran samping mengecil ke arah tangan (siku 34, lengan bawah 22, telapak dan jari 6), plus penjaga tangan terhadap paha.
- Senapan contoh di galeri: leher popor dipanjangkan supaya popor tidak menabrak manset tangan pelatuk. **Aturan untuk aset senjata baru:** sisakan ±30 px (0,07 m pada skala galeri) bagian ramping di belakang titik pegang, dan isi `r`/`r2` sesuai setengah lebar gagang yang sebenarnya.

Hasil ukur (look infantri, 4 Hz, ambang 4 px):

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Bersenjata (34): klip lengan bawah masuk badan | 20 | 10 |
| Bersenjata: klip senjata menabrak lengan bawah | 34 | 11 |
| Bersenjata: klip senjata menabrak lengan atas | 8 | 1 |
| Tanpa senjata (103): klip tangan masuk badan > 8 px | 37 | 13 |
| Tanpa senjata: rata-rata frame tangan masuk badan | 17,1% | 5,6% |
| Tanpa senjata: klip tangan masuk paha > 8 px | 21 | 9 |
| Lonjakan gerak (klip tanpa senjata) | 505 | 370 |

Yang belum bersih: klip `merunduk*` (lutut memang menempel dada di sumbernya), `tinju`, `bungkuk-hormat`, `menangis`, `menunggu`; siku yang menempel di sisi mantel dibiarkan (bawaan bentuk badan); kontak genggaman senjata–jari 4–5 px memang disengaja.

## Tangan sarung kartun (TOKOH_V2)

Tangan mengikuti pakem sarung tangan kartun: telapak membulat, **tiga jari sosis tebal** tanpa garis buku dengan panjang tidak seragam, dan jempol di sisi bawah jari. Saat memegang benda jari melingkari gagang (bentuk C). Semua bagian berupa geometri yang dipanggang (kapsul + superelips), jadi garis tinta tipis dan rata; versi pertama memakai bola satuan berskala sehingga garis tintanya 50% lebih besar dari bagiannya dan tangan tampak bergumpal. Susunan sendi tidak berubah: `jr.tel` = telunjuk, `jr.tiga` = jari tengah + kelingking (menekuk bersama), `jr.jp`/`jr.jp2` = jempol, `jr.gr` = titik genggam; semua bentuk di `BENTUK` tetap berlaku.

## Lapisan gaya siklus: dibandingkan dengan animasi rujukan (TOKOH_V2)

Siklus jalan/lari kita diukur berdampingan dengan tiga animasi rujukan berlisensi terbuka dari contoh three.js (`Soldier.glb` dan `Xbot.glb` = jalan/lari gaya gim; `RobotExpressive.glb` = robot kartun buatan tangan). Ukurannya dihitung dari posisi sendi dan dinormalkan ke panjang kaki, jadi beda proporsi tidak berpengaruh. Berkas rujukan tidak disimpan di repo.

Temuan: gerak kita lebih kecil di hampir semua ukuran. Penyebab terbesar adalah putaran panggul: di data ia tersimpan di kanal `yaw`, dan kanal itu dibuang saat klip diputar sebagai siklus.

`gaya(d)` di `engine/chars3d.js` mengembalikan salinan data siklus yang dikoreksi (di-cache; `window.GAYA_GERAK = 0` mematikannya): putaran panggul dikembalikan, ayunan paha ×1,18, lutut ×1,15 dan tidak pernah terkunci lurus, puntir bahu ×1,4, naik-turun panggul ×1,3, ayunan lengan ×1,25, lengan yang menggantung dibuka ±11°, condong badan di atas 22° dikurangi (kepala dan paha ikut disesuaikan). Akar-dari-tapak dihitung dari data hasil koreksi, jadi kaki tetap menapak. Klip rebah (merangkak) tidak disentuh.

| Ukuran | Rujukan gim | Kita sebelum | Kita sesudah |
|---|---|---|---|
| Putaran panggul, jalan | 11–14° | 2° | 11–17° |
| Lengan menjauh dari badan, jalan | 16–18° | 1–2° | 10–12° |
| Panjang langkah, jalan (× panjang kaki) | 0,90–1,00 | 0,75 | 0,89 |
| Puntir bahu vs panggul, lari | 43–72° | 13–20° | 25–28° |
| Panjang langkah, lari | 0,93–1,06 | 0,67–0,79 | 0,79–0,93 |
| Condong badan, sprint | 10–12° | 46° | 21° |

Lonjakan gerak 395 (sebelum sesi ini 505), selip kaki tumpu rata-rata 0,31 m/dtk (sebelumnya 0,28). Baru lima siklus yang diukur terhadap rujukan (jalan-gagah, baris, jalan-waspada, joging, sprint); klip sekali-jalan dan klip diam belum mendapat lapisan ini.

## Kepala mocap ditegakkan

Penanda kepala di rekaman CMU dipasang dengan sudut berbeda tiap sesi, jadi tiap klip membawa miring-angguk bawaan. Akibatnya banyak klip mendongak terus (contoh: `menunggu` berdiri diam dengan wajah mendongak 17°, `joging` 27°).

`kepTegak()` di `engine/chars3d.js` (dipanggil sekali per klip berkepala `asli`): arah wajah tegak-dunia diperkirakan ≈ −(hipX + torX + kepX) pada frame badan tegak (cocok ±2° dengan ukuran render). Patokannya kuartil bawah: kalau bahkan di saat paling rendah wajah masih mendongak, itu miring bawaan rekaman, dan kanal `kepX` digeser supaya kuartil bawah = −5°. Anggukan di dalam klip tetap. Klip yang kepalanya memang banyak bergerak (tertawa terbahak, jatuh berputar) tidak tersentuh; `lompat-tangkap` dan `sundul` dikecualikan karena memang menatap ke atas. `window.KEPALA_TEGAK = 0` (dipasang sebelum engine dimuat) mematikannya.

Hasil (137 klip, wajah di dunia, frame badan tegak): klip yang rata-ratanya mendongak > 8° turun dari 27 jadi 6. Sisa enam: `lompat-tangkap` (sengaja), `guling` (badan berguling), `tertawa` dan `angkat` (klip CozyClay, bukan mocap), `lari-merunduk` (9°), `jatuh-berputar` (8,5°, gerak kepala besar).

## Penjaga tanah (TOKOH_V2)

Pose rendah dari mocap (tiarap, rebah, bangun, jatuh, merangkak, duduk di tanah) dibuat untuk manusia berproporsi X Bot; pada tokoh berkepala besar dan bermantel tebal, badan, kepala, dan tangan masuk tanah sampai 40–120 px. `C.tanah()` (dipanggil setelah `C.jaga()`, lalu sekali lagi khusus lengan setelah jari dibentuk) mengukur verteks mesh asli: (1) badan, kepala, paha, betis: seluruh tokoh diangkat setinggi bagian terdalam; (2) lengan yang tidak memegang benda: lengan atas dan bawah diputar sampai siku dan tangan di atas tanah; (3) ujung/tumit sepatu: pergelangan diputar (sol boleh tertanam 12 px, bawaan berdiri). Mesh yang jelas jauh di atas tanah dilewati. `window.__tanpaTanah = 1` mematikannya.

Hasil: klip dengan badan/kepala/kaki di bawah tanah turun dari 12 jadi 0. Sisa kecil: `tiarap-bidik` (lengan 17 px, lengan diatur IK senapan), `duduk-tanah` (tangan 16 px di 2% frame), `bangun-telentang` (tangan 5 px). Lonjakan gerak naik 396 → 600, terkumpul di klip berguling (`guling`, `terjun-guling`, `jatuh-terpeleset`): badan sekarang benar-benar bertumpu di tanah, jadi ada hentakan saat menyentuh.

## Gulir kaki + engsel jari sepatu (TOKOH_V2)

Diukur ke animasi rujukan three.js (Soldier/Xbot = Mixamo; sudut telapak = arah tumit→bola kaki, kontak = pergelangan dalam 3% panjang kaki dari titik terendah):

| ukuran (rata-rata kiri/kanan) | Mixamo jalan | Mixamo lari | kita sebelum | kita sesudah |
|---|---|---|---|---|
| ujung naik saat tumit mendarat | +22° | +10…+19° | +9…+22° | +12…+23° |
| telapak saat kaki lepas | −10…−15° | −8…−13° | −3…+4° (masih rata) | −4…+3° (+ jari menekuk; belum sampai rujukan) |
| ujung menukik terdalam saat mengayun | −46…−48° | −47…−51° | −65…−89° | −56…−74° (belum sampai rujukan) |

- `gulirKaki()` (di lapisan gaya, siklus saja): fase tapak dari tinggi pergelangan (FK bidang sagital); tumit mendarat dengan ujung naik 20° (lari 12°), kaki lepas dengan tumit terangkat −15° (lari −22°), ayunan tidak menukik melewati ~−42° (lunak). Kaki yang tidak melangkah maju (di tempat, mundur, menyamping) dibiarkan. `window.GULIR_KAKI = 0` mematikan.
- `engselJari(ft)`: bagian depan sepatu menekuk di bola kaki (z=26) seperti tulang jari Mixamo, lewat ubah titik sudut (tanpa pecahan mesh, pita halus ±9 px, garis tinta ikut). Sudut = kemiringan tumit→bola kaki selama bola kaki dekat tanah, maks 49°. Penjaga lantai V2 menjaga bola kaki (bukan ujung) dan tumit ≥ 1 px.
- Cek: gerbang 001 LULUS 4/4; lonjakan 600 → 584; selip kaki tumpu 0.31 → 0.27 m/dtk; tembus tanah tidak berubah.
- Sumber riset: siklus jalan contact/down/passing/up, tumit→rata→jinjit, lutut tidak terkunci ([Pluralsight](https://www.pluralsight.com/blog/film-games/12-steps-creating-walk-cycle), Autodesk walk cycle, Wikipedia "Gait (human)"), sudut pergelangan saat jalan (PubMed 21685315), rig kaki bergaya dengan poros tumit & poros jari (80.lv).

## Bentuk kaki berotot + sepatu gempal (TOKOH_V2)

Dibandingkan tampak samping dengan Xbot/Soldier (Mixamo) dan RobotExpressive (kartun): gerak kita sudah mirip, tapi kaki bercelana kita berupa tabung lurus (paha r24 ≈ betis r20), lutut tidak terbaca, sepatu kecil dibanding badan.

- `bentukKaki(profil, dz, betis)`: kaki dibuat dari profil putar (lathe, dihaluskan spline), penampang sedikit lonjong, betis menonjol ke belakang.
  - celana panjang: paha r37 di pangkal → r24 di lutut, lutut bola r25.5 maju 3 px, betis r27.5 → r20.5 di atas sepatu; kantong kargo ikut permukaan paha.
  - celana pendek (bola): paha kulit r25 → r17.5, betis r20.5 → r12.5, kaus kaki mengikuti betis (+2 px).
- Sepatu V2 diperbesar `ft.scale (1.22, 1.14, 1.26)`; titik jaga sol/bola kaki/tumit tetap dalam koordinat lokal jadi penjaga lantai dan engsel jari tidak berubah. `window.SEPATU_BESAR = 0` mematikan.
- Tokoh tanpa celana (mantel + kaki tinta, mis. host/officer) tetap kaki garis — gaya 2D aslinya; hanya sepatunya ikut lebih besar.
- Penjaga tembus memakai jari-jari baru (`RP`/`RB`): paha celana 33, celana pendek 27.
- Cek: gerbang 001 LULUS 4/4. Infantri tanpa senjata: tidak berubah. Pemain bola (fbA) tangan>kaki: 15 → 14 klip. Bersenjata: senjata>kaki 3 → 3 klip (merunduk 11 px/20% → 7 px/7%), tetapi merunduk-siaga/bidik sekarang senapan menyentuh kepala 13 px di 7% frame dan badan 16 → 24 px (paha tebal mempersempit ruang saat merunduk). Lonjakan 584 → 610.
