# Standar tokoh & gerak 3D (dasar: Tripo)

Dibuka saat membuat tokoh baru, atau memilih, menambah, dan memperbaiki gerak tokoh ber-rig Mixamo.

**Prinsip (keputusan user):** infantri Tripo adalah cetakan tokoh, dan gerak Tripo adalah dasar gerak. Tokoh lain mengikuti standar cetakan ini supaya bisa ditukar tanpa mengubah gerak. Gerak baru dikembangkan dari gerak Tripo, bukan dibuat dari nol.

**Status 25 Des 2026:** tentara (`engine/pasukan-perang.js`) sudah dipakai di jalur B: episode 039, disetujui user. Caranya: `motion/episodes/<EP>/tentara.json` → `ep-rakit.py` memanggang lewat `tools/tripo/panggang-tokoh.cjs` → diputar `motion/kit/tentara.js`. Tokoh stok lain dan jalur A belum tersambung. Muka gaya mata bulat. Episode lain tetap menunggu persetujuan pratinjaunya.

## Isi

| Berkas | Isi |
|---|---|
| `assets/tokoh/infantri-tripo.glb`, `senapan-tripo.glb` | tokoh ber-rig (nama tulang Mixamo) dan senapan |
| `assets/forma/senapan-bolt.glb` (`tools/forma/kit-senapan.mjs`) | senapan Sculta kelas A (dibuat ulang 24 Des 2026: popor kayu bertekstur, baut dan tuas terpisah): asal = pelatuk, moncong ke depan, tuas kokang `parts.baut` (poros `ARTILERI_OPSI['senapan-bolt']`). Uji: `motion/pustaka/uji-senapan.js`. Belum dipasang ke tokoh |
| `assets/gerak/rangka-tripo.json` | rangka cetakan, dibuat `tools/tripo/rangka-tripo.mjs` |
| `assets/gerak/tripo/*.json` | 101 preset Tripo, dipadatkan |
| `tools/tripo/preset.json` | label, kelompok, dan sikap senapan tiap preset; gerak bersenjata dari preset |
| `assets/gerak/senjata.json` + `assets/gerak/v3/` | 30 gerak bersenjata + 17 klip mocap dasarnya |
| `engine/gerak-lapis.js` | modul `YTGerakLapis`: kaki, senapan, lengan, tangan ke kepala, alat ukur |
| `engine/muka-tripo.js`, `engine/ragam-tripo.js`, `engine/opa-tripo.js` | muka; variasi pakaian dan topi; kostum Opa |
| `engine/orang-tripo.js`, `tools/tripo/studio-orang.mjs` | laci komponen + 20 tokoh; halaman pabrik karakter |
| `engine/barang-tangan.js`, `tools/forma/kit-genggam.mjs` | barang di tangan: 43 benda (`assets/forma/genggam-*.glb`), siapa memegang apa, sikap lengan |
| `assets/gerak/arsip/mocap/` | pustaka mocap lama (arsip, tidak dibaca build) |

## Tokoh baru
Syarat model (tulis di prompt Tripo):
- satu tokoh utuh, berdiri tegak, pose A atau T, kedua lengan lepas dari badan, kedua kaki terpisah
- tangan kosong; senapan dan benda lain dibuat sebagai model terpisah
- tangan sarung tinju (jari menyatu) seperti cetakan; jari yang terpisah mudah robek saat di-rig
- proporsi mendekati cetakan (panjang lengan, lebar bahu, tinggi pinggul dalam ±25%)
- tanpa logo atau simbol
- buat gambar acuannya dulu dan minta user memilih, baru image-to-model; ringankan sendiri (`bola/alat/ringankan.mjs`), jangan pakai Smart Low Poly Tripo (permintaan user, hemat kredit)

Langkah:
1. Buat model di Tripo → **user memilih modelnya** → rig dengan rig Tripo (Mixamo) → unduh GLB → padatkan sampai ≤ 3 MB.
2. `node tools/tripo/cek-tokoh.mjs <tokoh.glb>`. `GAGAL` = rig ulang. `•` = catatan, lihat gambarnya.
3. `node tools/tripo/galeri-tripo.mjs --model assets/tokoh/infantri-tripo.glb,<tokoh.glb>` → galeri dengan pilihan Karakter.
4. `TOKOH=1 node tools/tripo/uji-gerak.cjs dist/gerak-tripo.html`, lalu bandingkan gambar dekatnya dengan cetakan (tangan ke senapan, helm, lutut).
5. Tunjukkan ke user. Setelah disetujui, baru simpan ke `assets/tokoh/` dan catat di `CREDITS.md`.

Kenapa gerak bisa dipakai bersama: nama tulang sama, tetapi arah tulang istirahat tiap rig Tripo **berbeda** (sampai 165°). Klip tidak boleh disalin langsung; `alihkan` menerjemahkannya lewat `assets/gerak/rangka-tripo.json`. `tokoh` memutar model yang tidak menghadap depan, dan `rig` memperbaiki jari yang menumpuk. Teruji 23 Des 2026 pada rig Tripo kedua yang punya ketiga masalah itu: 135/138 lulus, sama dengan cetakan.

```js
const model = GL.tokoh(THREE, gltf.scene), R = GL.rig(THREE, model);
const AL = GL.alihkan(R, GL.sumber(THREE, rangkaTripo));
// AL.sama → klip bisa dipakai langsung; kalau tidak: AL.klip(tulang, n, (frame, i) => [x,y,z,w], pinggul)
```

## Variasi tokoh dari cetakan (tanpa Tripo)
`engine/ragam-tripo.js` (`YTRagamTripo`) mengubah infantri cetakan jadi orang lain. Rangka, gerak, dan muka tetap; yang berubah warna pakaian dan kulit, rambut, kumis, topi (`helm`, `peci`, `piring`, `baret`), ransel, kantong, dan lebar badan. Resep yang ada: `pejuang`, `inggris`, `baret`.
```js
const M = GL.tokoh(THREE, gltf.scene), V = YTRagamTripo.terap(THREE, M, 'pejuang');   // sebelum GL.rig
const R = GL.rig(THREE, M, { tinggi: V.tinggi }); V.pasang(R, peta);                  // topi & kumis
```
- Tokoh baru = satu entri di `RESEP`; otomatis muncul di pilihan Karakter galeri. Lalu jalankan `TOKOH=<urutan> node tools/tripo/uji-gerak.cjs <galeri>`.
- `gemuk` paling besar .24 (teruji: `penjaga-3`). Di dada setebal itu senapan sikap `siaga` didorong lebih ke depan (`R.dadaTebal` di `gerak-lapis.js`). Di .32 lengan masuk badan saat membawa senapan (114/138, sebelum perbaikan itu).
- Dipakai kalau potongan bajunya masih seragam dan celana. Mantel panjang bisa meniru cara Opa (di bawah). Kebaya, anak kecil, dan proporsi lain butuh model sendiri.
- Tanpa lambang, pangkat, atau bendera di seragam.

## Banyak orang dari laci komponen
`engine/orang-tripo.js` (`YTOrangTripo`, muat **sesudah** `ragam-tripo.js`) menambah laci komponen ke resep di atas dan 20 tokoh siap pakai (pejabat, perwira, petani, profesor, nelayan, turis, dst.; daftar: `YTOrangTripo.TOKOH`). Tanpa kredit Tripo. **Stok karakter seri, disetujui user 23 Des 2026**: tampilannya jangan diubah tanpa izin; orang baru ditambah sebagai resep baru. Belum dipasang ke episode mana pun.
- Laci (`YTOrangTripo.LACI`): 13 rambut, 15 topi, 3 janggut, 4 kumis, 3 kacamata, 5 potongan baju (termasuk seragam), 3 panjang lengan, 5 pola. Ditambah bentuk kepala, hidung, mata, alis, badan, tinggi, dan semua warna. Isi resep lengkap: komentar di atas berkas.
- Beda muka saja tidak cukup: dari jauh orang dikenali dari **siluet** (rambut, topi, badan) dan **warna baju**. Tokoh yang tampil bersama harus beda di dua hal itu dulu, baru mukanya.
- Tokoh baru = satu resep di `TOKOH`; `kantong: false` sudah bawaan. Resep hasil halaman pabrik (tombol Salin resep) bisa ditempel langsung.
- Rambut, janggut, topi, dan muka dibuat di kepala asli lalu diubah bersama lewat `bentuk()`, jadi komponen baru cukup dicocokkan sekali.
- Baju = cat ulang tekstur + geser titik sedikit. Rok, sarung, mantel, dan jubah lewat `rok`; anak kecil lewat `proporsi` (keduanya di `engine/orang-tambahan.js`).
- **Pasukan** (`YTOrangTripo.PASUKAN`): 4 regu isi 8 orang, `pejuang-1..8`, `inggris-1..8`, `baret-1..8`, `infantri-1..8`. Seragam sama, muka/badan/topi beda. Untuk adegan baris atau berkelompok:
  ```js
  for (const o of YTOrangTripo.barisan('inggris', 12, { kolom: 4, baris: true, benih: 3 })) { /* o.resep, o.x, o.z, o.putar, o.mulai (detik), o.tempo */ }
  ```
  Orang yang sama tidak pernah bersebelahan, dan langkah tiap orang mulai di waktu sedikit berbeda.
- Halaman coba-coba: `node tools/tripo/studio-orang.mjs` → `dist/pabrik-karakter.html` (82 tokoh, 4 pasukan, ganti barang di tangan, racik sendiri; `barisan-*.mp4` di folder yang sama ikut tampil). Urutan tokoh di `uji-gerak.cjs`: `TOKOH=5` sampai `24` = 20 tokoh, `25` sampai `56` = pasukan.
- **62 karakter dari 20 jenis baru** (`engine/orang-tambahan.js`, muat sesudah `orang-tripo.js`; **stok, disetujui user 24 Des 2026**: jangan ubah tampilannya tanpa izin): pelaut & pedagang abad ke-17, raja, nakhoda, pejuang 1775, warga Banda, awak tank, tentara Belanda 1949, Australia, Vietnam, penjaga penjara, pelaut Indonesia/asing, pasukan khusus, teknisi radio, fotografer, dokter gigi, astronot, anak kecil, nenek. `YTOrangTambahan.JENIS.<jenis>` = daftar nama variannya. Laci barunya (topi, kerah, `rok` = mantel/jubah/kain bermotif yang ikut paha, `nyeker`, kamera, headset, `proporsi` anak) ditulis di kepala berkas itu.
  - Anak kecil: `terap()` mengembalikan `turun`; pemanggil wajib `model.position.y = -turun` supaya telapaknya di lantai. Gerak bersenjata, `slash`, dan `make_a_call_02` tidak untuk anak.
  - Lihat geraknya: `node tools/tripo/galeri-tripo.mjs --tambahan` (tokoh baru di urutan paling bawah).
- **Pemain bola**: data 549 pemain aktif dan jersey timnas/klub ada di folder terpisah `bola/` (sementara, nanti pindah ke repo sendiri); mesinnya (jersey, celana pendek, kaus kaki, nomor, rambut modern) ikut di `orang-tripo.js`, `ragam-tripo.js`, `muka-tripo.js`. Lihat `bola/README.md`.

## Kain dan kilap (`kainRinci`)
**Disetujui user sebagai stok (30 Des 2026), bawaan mati.** Untuk episode baru; pratinjau adegannya tetap harus disetujui dulu, dan jangan dinyalakan di episode lama. Tulis `"kainRinci": true` di pangkal `motion/episodes/<EP>/tentara.json` (atau di satu orang), lalu panggang seperti biasa. Bentuk, warna, muka, dan gerak tidak berubah.
- Isinya: lipatan kain di siku, ketiak, pinggang, lutut, dan atas sepatu; kilap per bahan (kain, kanvas, kulit samak, sepatu, logam, helm, kulit orang, rambut); anyaman kain dari dekat.
- Kenapa dihitung sendiri: tekstur lipatan bawaan Tripo hampir rata, dan kilapnya ditimpa satu nilai saat seragam dicat ulang. Membawanya saja ke video tidak kelihatan bedanya.
- Letak: `engine/kain-rinci.js` (peta lipatan 1024 + kilap 512, dihitung saat dipanggang), `sm.userData.bahan` di `ragam-tripo.js` (bahan tiap piksel), shader anyaman di `motion/kit/tentara.js` (`TENTARA_RINCI.anyam.value = 0` mematikannya).
- Ukuran: sekitar 240 KB per orang di paket (`tentara-data.js`).
- Lipatannya diam di baju: tidak bertambah saat sendi menekuk.
- Halaman banding dan cek (rangka segitiga, kotak UV, arah lipatan, kilap): `node tools/tripo/panggang-tokoh.cjs uji-kain && node tools/tripo/banding-kain.mjs` → `dist/banding-kain.html`.
- Bukti pilihan mati tidak mengubah apa pun: paket 039 sama persis kecuali klip `bendera` milik `u1`, yang memang berubah tiap kali dipanggang (kode lama pun begitu); gambar 039 di detik 1, 3, dan 5 sama per piksel.

## Muka hidup (`mukaHidup`)
**Disetujui user sebagai stok (30 Des 2026), bawaan mati.** Untuk episode baru; pratinjau adegannya tetap harus disetujui dulu, dan jangan dinyalakan di episode lama. Tulis `"mukaHidup": true` di pangkal `motion/episodes/<EP>/tentara.json` (atau di satu orang). Gaya mata bulat, 14 ekspresi, dan warna tidak berubah.
- Bedanya: muka dilukis langsung tiap frame (dulu lembar gambar yang ditukar), jadi ekspresi berpindah halus, kedip dan lirikan bertahap, garisnya lebih tajam. Rahang, pipi, dan alis kepala 3D-nya ikut bergerak; kulit, janggut, kacamata, dan tali helm memakai satu rumus supaya tidak saling tembus.
- **Supaya berpindah halus, `raut` ditulis sebagai jadwal**: `raut: [[0, 'stern'], [3.2, 'shock']]` (detik = `T_NOW`). Cara lama `raut: t > 3.2 ? 'shock' : 'stern'` masih jalan tapi tetap melompat, karena pemutarnya hanya tahu detik sekarang. `campur` tanpa `raut` mencampur ekspresi dua klipnya.
- `bicara: true` = mulut bergerak per suku kata (hitungan, bukan dari suara); `bicara: 0..1` = bukaan sendiri. `lirik: -1..1` = arah mata; kosong = mata bergerak sendiri. `lirik: 1` tetap berarti bicara seperti dulu, kecuali `bicara` ditulis.
- Semua 14 ekspresi selalu tersedia, jadi daftar `raut` di `tentara.json` tidak perlu.
- Letak: `YTMukaTripo.pelukis` di `engine/muka-tripo.js` (ikut disalin ke `tentara-data.js`; butuh `chars.js`, yang sudah ada di setiap adegan), titik muka dari `titik()` saat dipanggang, dan `_lentur` di `motion/kit/tentara.js`.
- Ongkos: paket sekitar 0,4 MB lebih kecil per orang kalau sebelumnya membawa 14 ekspresi; bersama `kainRinci`, render 039 sekitar 5% lebih lama (12 frame).
- Batasan: bayangan kepala dihitung dari bentuk yang belum melentur. Kumis sangat tebal (nelayan, profesor) masih menyisakan titik kecil di sudut mulut saat tertawa, sama seperti tampilan lama. Opa dan tokoh pahatan belum memakainya.
- Halaman banding: `node tools/tripo/panggang-tokoh.cjs uji-muka && node tools/tripo/banding-muka.mjs` → `dist/banding-muka.html`.
- Bukti pilihan mati tidak mengubah apa pun: paket `uji-kain` sama persis, paket 039 sama kecuali klip `bendera` milik `u1` (memang goyang tiap kali dipanggang), dan gambar 039 di detik 1, 3, 5 sama per piksel.

## Lampu tepi (`lampuTepi`)
**Disetujui user sebagai stok (30 Des 2026), bawaan mati.** Untuk episode baru; pratinjau adegannya tetap harus disetujui dulu, dan jangan dinyalakan di episode lama. Tulis `"lampuTepi": true` di pangkal `motion/episodes/<EP>/tentara.json` (atau di satu orang), atau `tentara('sm', {tepi: true})` di kode adegan tanpa memanggang ulang. Hasilnya garis cahaya tipis di pinggir badan, topi, dan senapan, supaya tokoh lepas dari latar gelap.
- Dihitung di bahan tokohnya (`_tepi` di `motion/kit/tentara.js`), bukan lampu adegan: tidak menyinari benda lain, tidak membuat bayangan, tidak mengubah efek layar, dan ikut tertutup kabut.
- Warna otomatis dari cakrawala dan matahari PALET; sisinya di seberang matahari, atau di sisi matahari kalau matahari ada di belakang tokoh. Matahari tepat di depan atau atas = tipis di dua sisi. Malam lebih kuat daripada siang.
- **Ruangan berlampu di adegan malam**: warnanya ikut langit malam, jadi kebiruan. Ganti di frame itu: `A.pose(…, {tepi: {warna: '#ffb868'}})`. Pilihan lain: `kuat` (0–2, 1 = biasa) dan `sisi` (−1 kiri, 1 kanan, 0 dua sisi, dilihat dari kamera). `tepi: 0` = mati di frame itu. `TENTARA_TEPI.kuat.value` = pengali semua orang.
- Batasan: tidak tahu kalau ada dinding atau benda yang menghalangi cahaya. Barang yang dibuat terpisah di kode adegan (bukan bagian tokoh atau senapannya) tidak ikut. Opa dan tokoh pahatan belum memakainya.
- Halaman banding: `node tools/tripo/panggang-tokoh.cjs uji-muka && node tools/tripo/banding-tepi.mjs` → `dist/banding-tepi.html`.
- Bukti pilihan mati tidak mengubah apa pun: paket panggang sama persis, gambar 039 (5 titik) dan 047 (2 titik) sama per piksel.

## Sendi halus

`"sendiHalus": true` di `tentara.json` (pangkal, atau di satu orang). Bawaan mati. Disetujui user sebagai bagian dari sendi bantu (1 Jan 2027): cukup tulis `sendiBantu`, jangan dinyalakan sendiri.

- **Yang diperbaiki:** ketiak dan bahu sobek atau bergerigi, celana menyembul lewat jaket di pinggul, tali ransel terbang waktu tangan diangkat, ransel dan gulungan selimut peyot.
- **Caranya** (`engine/sendi-halus.js`, dipanggil `panggang-tokoh.cjs`): bobot tulang tiap titik dirata-rata dengan permukaan sekitarnya yang menghadap arah serupa; celana di balik jaket ikut jaket; ransel kaku di punggung, talinya ikut jaket; gulungan selimut ikut leher 45% supaya tidak masuk kepala yang mendongak. Bagian tiap titik dibaca dari `sm.userData.bagian` (`engine/ragam-tripo.js`).
- **Yang tidak berubah:** tulang, gerak, tangan, telapak, kepala, letak senapan, pemutar `motion/kit/tentara.js`, ukuran berkas, dan waktu render. Lutut dan siku hampir sama dengan sebelumnya, karena memang tidak penyok.
- **Hasil uji:** 42 resep tokoh; sisi segitiga yang melar lebih dari 4 cm turun 74–93% di semua tokoh dewasa; tangan dan telapak bergeser 0 mm; pilihan mati = hasil panggang 039 dan 045 sama persis; `cek-tembus` di lima adegan 039: temuannya sama dengan sebelumnya.
- **Sudah dicoba, jangan diulang:** memutar tiap titik mengelilingi pusatnya di pemutar (supaya sendi tetap tebal) malah membuat celana dan tali menyembul.
- **Sisa:** rok dan celemek yang tertembus paha tidak ikut diperbaiki. Pengukur melar tidak berlaku untuk tokoh anak (tulangnya berskala lain); tokoh anak hanya diperiksa lewat gambar.
- Halaman banding: `node tools/tripo/panggang-tokoh.cjs uji-sendi && node tools/tripo/banding-sendi.mjs`.

## Sendi bantu: twist dan corrective (`sendiBantu`)

`"sendiBantu": true` di `tentara.json` (pangkal). Bawaan mati. **Disetujui user sebagai stok (1 Jan 2027)**: dinyalakan di semua episode baru (`motion/PANDUAN.md` §3), jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu. Jangan dinyalakan di episode yang tentaranya sudah dipanggang tanpa ini (sampai 070). Ikut menyalakan sendi halus. Di galeri gerak selalu menyala.

- **Twist** (`engine/sendi-bantu.js`): putaran telapak dibagi bertahap sepanjang lengan bawah; lengan atas, paha, dan betis juga. Tanpa ini pergelangan terperas seperti bungkus permen.
- **Corrective**: satu tulang koreksi di bahu, siku, pergelangan, pinggul, lutut, dan mata kaki, supaya sendi tetap tebal waktu ditekuk dalam.
- Berlaku untuk semua tokoh dari cetakan Tripo, karena dihitung dari 65 tulang aslinya. Klip, letak tangan, telapak, dan benda di tangan tidak berubah. Pilihan mati = hasil panggang sama persis dengan sebelumnya.
- Halaman banding: `node tools/tripo/panggang-tokoh.cjs uji-sendi-bantu && node tools/tripo/banding-sendi.mjs --ep uji-sendi-bantu`.

## Pasukan perang (tentara sebanyak yang dibutuhkan)
Status: **belum disetujui user**. Pengecualian: `amerika18` dan `jerman18` di episode 039, tampilannya disetujui user (25 Des 2026).

- `engine/pasukan-perang.js`, dimuat **paling akhir** (sesudah `barang-tangan.js`).
- 29 pasukan dari zaman kerajaan sampai modern (`amerika18`, `jerman18` untuk episode 039; `nelayanSamaran` untuk 061, tanpa barang di tangan). Seragam sama, orangnya diracik otomatis: muka, kulit, rambut, badan, dan tugas.
  ```js
  YTPasukanPerang.rekrut('amerika44', 40);        // 40 id: 'amerika44-1' … 'amerika44-40'
  YTOrangTripo.barisan('laskar45', 24, { kolom: 6 }); // merekrut sendiri kalau kurang
  ```
- Nomor yang sama selalu orang yang sama, jadi satu tentara bisa muncul lagi di adegan lain.
- Tiap 12 orang satu regu: ada pemimpin, radio, medis (ban putih, tanpa palang), pengintai, pengangkut, dan yang terluka.
- Daftar pasukan: `Object.keys(YTPasukanPerang.PASUKAN)`. Uji 12 orang pertama tiap pasukan; nomor di atas itu memakai laci yang sama tapi belum dipotret.

## Tokoh cerita 061–077
Status: **semua disetujui user sebagai stok** (31 Des 2026). Pratinjau adegannya tetap harus disetujui dulu.

- `engine/orang-cerita.js`, dimuat sesudah `pasukan-perang.js`. Isinya hanya tambahan bernama baru; tokoh dan pasukan stok tidak berubah. Galeri dan `panggang-tokoh.cjs` memuatnya lewat `--perang`.
- Penerbang jet: `penerbangJet67`, `penerbangJet67-2`, `penerbangJet67-lepas` (tanpa helm, untuk 1972), `penerbangJet95`, `penerbangJet95-lepas`. Kaca helm turun: `"ubah": {"visor": "turun"}`.
- Isian resep `perlengkapan` (tali parasut, rompi, saku paha) dan topi `jet60` / `jet90` ikut tulang badan, jadi aman saat duduk, lari, dan menoleh.
- Pasukan baru, orangnya beda-beda: `penerjunJerman44` (066), `perdamaian61` (069), `pelaut88` (074). Pakai `YTPasukanPerang.rekrut(nama, n)` atau `YTOrangTripo.barisan()`; 12 orang pertama sudah terdaftar (`pelaut88-1` … `-12`).
- Orang satu-satu: `dokterLapangan44` dan `dokterLapangan44-helm` (071), `nelayanVietnam-1` dan `-2` (073), `awakKargo03-1` sampai `-3` (075).
- Topi baru: `penerjun` (helm terjun tanpa bibir) dan `pelindung` (topi berlidah).

## Barang di tangan
`engine/barang-tangan.js` (`YTBarangTangan`, muat sesudah `gerak-lapis.js`) memasang barang ke tangan 82 tokoh stok. **Stok, disetujui user 24 Des 2026.** Barangnya terpisah dari tokoh, jadi siapa pun bisa memegang apa pun. Buatan sendiri, tanpa kredit Tripo; senapan panjang tetap `assets/tokoh/senapan-tripo.glb`.
```js
const BT = YTBarangTangan, glb = {}; for (const n of BT.berkas(id)) glb[n] = (await muat(BT.jalur(n))).scene;   // id tokoh, mis. 'nakhoda'
const P = BT.pasang(THREE, R, glb, id, 0);      // 0 = barang bawaan, 1 dst. = pilihan lain; atau [{ barang: 'lentera', tangan: 'Left' }]
// tiap frame, sesudah badan(t):
P.tampil(BT.cocok(namaKlip, id, 0)); P.terap(t); GL.tabrak(R, { sisi: P.bebas });
```
- `MILIK` = siapa memegang apa, `BARANG` = daftar benda + sikap bawaannya. Satu tangan: `jinjing`, `gantung`, `tegak`, `acung`, `tulis`, `topang`, `kepit`, `telinga`, `tumpu`, `panggul`, `nampan` (palet). Dua tangan: `mata`, `baca`, `nampan`, `peluk`.
- Jari menekuk mengikuti tebal gagang (`tebal`, meter). Ruas jari diukur dari irisan mesh tangan; kalau menambah barang cukup isi `tebal` yang benar.
- Barang didorong keluar otomatis kalau menyentuh badan, rok, atau jubah. Bentuk badan diukur sekali per tokoh waktu `pasang()`.
- Laras (`senapan-lontak`, `karabin`): isi pembungkus senapan dengan `P.laras()` dan set `R.senapan = P.ukuran`, lalu semua gerak bersenjata jalan seperti biasa.
- `cocok(klip, id, ke)` false = gerak akrobat, kedua tangan terpakai, atau badan membungkuk rapat (duduk jongkok, murung) dengan barang besar; barang disembunyikan.
- Barang baru: satu fungsi di `tools/forma/kit-genggam.mjs` (titik 0 = genggaman), kompilasi, `tools/forma/tanam-tekstur.py`, potret, daftarkan di `BARANG`. Standar bentuk dan teksturnya: `tools/forma/PANDUAN-ASET.md` §3b.
- Lihat: `node tools/tripo/galeri-tripo.mjs --tambahan --barang`. Uji: `node tools/tripo/uji-barang.cjs <galeri>`; batasnya 1,5 cm masuk badan, 1 cm masuk tanah, 2 cm tangan meleset dari pegangan. Hasil 24 Des 2026 untuk bentuk kelas A: 556/556 (88 pasangan tokoh dan barang × 13 gerak, gerak yang menyimpan barang tidak dihitung). Tiga yang sempat gagal, dua karabin dan satu kantong koin, dibetulkan bentuknya lalu diuji ulang. Bentuk lama: 890/890 dengan pilihan gerak lain; popor senapan yang mengapit lengan bawah kanan tidak dihitung.

## Opa Jenderal dari cetakan
`engine/opa-tripo.js` (`YTOpaTripo`), dipakai lewat resep `opa` (muat berkas ini sebelum `ragam-tripo.js`). Tanpa kredit Tripo. Belum dipasang ke episode mana pun.
```js
const V = YTRagamTripo.terap(THREE, M, 'opa'), R = GL.rig(THREE, M, { tinggi: V.tinggi }), O = V.pasang(R, peta);
const kain = O.siapkan(t => { /* pasang tubuh lengkap */ return SN || null; }, durasi, { siklus });   // sekali per klip
kain(t, SN || null);                                                                                    // tiap frame, setelah pose
```
- Baret, telinga, kacamata, kumis, lencana: kaku di tulang Head. Epolet, sabuk, kancing atas: mengikuti campuran tulang kulit di bawahnya.
- Mantel bawah dihitung dari pose (paha mendorong, tangan dan senapan menekan, lantai menahan), lalu diratakan antar frame. Tanpa perataan waktu, titik kain meloncat sampai 27 cm walau tiap gambar tampak benar.
- Tata dada sama dengan Opa 2D: syal di kanan pemakai; tali emas dan pita jasa polos di kiri pemakai. Bentuk tali emas tetap, hanya ujung atasnya yang ditarik bahu.
- Ujung syal menggantung ke bawah saat badan condong, ditekan ke dada oleh lengan di depannya, dan bergeser ke samping kalau tidak muat. Geserannya juga diratakan per klip.
- `R.tebalKaki` (cm) = tebal mantel di atas paha, supaya tangan berhenti di permukaan mantel. `O.tanpaTeropong = true` untuk gerak yang tangannya menyentuh dada (`O.kenaTeropong()`); saat memegang senapan teropong hilang sendiri.
- Uji: `TOKOH=4 node tools/tripo/uji-kain.cjs <galeri>` di samping `uji-gerak.cjs`. Di dalam/luar mantel dihitung dari sudut ruang permukaan mantel tertutup, jadi tahan terhadap badan yang duduk atau menekuk. Angka tangan masih ikut naik saat tangan menekan kain (berkacak pinggang), jadi lihat juga gambarnya.

## Muka
`engine/muka-tripo.js` (`YTMukaTripo`) menempelkan muka di tulang Head: 15 ekspresi seri (`YTChars.MUKA`, termasuk `bidik`), kedip, lirikan, dan mulut bicara. **Gaya yang dipakai: `bulat`** (pilihan user 23 Des 2026, bawaan modul); `seri` dan `3d` hanya cadangan. Tokoh ber-rig berikutnya memakai gaya yang sama.
1. Sekali per tokoh: `node tools/tripo/peta-muka.cjs <tokoh.glb> assets/tokoh/<tokoh>.muka.json` (kulit muka harus polos dan terang).
2. `const F = YTMukaTripo.pasang(THREE, R, peta)`, lalu tiap frame `F.pose(t, { expr, talk, look })`. `expr` boleh berupa jadwal: `[[0,'neutral'],[1.2,'shock']]`.
3. Ekspresi bawaan tiap gerak: bagian `muka` di `tools/tripo/preset.json`.

Tokoh pahatan yang alis, mata, dan mulutnya menyatu dengan kepala (gaya pemain bola) memakai `bola/muka-pahat.js`; caranya di `bola/README.md`.

## Memilih gerak
1. Cari dulu di galeri: `node tools/tripo/galeri-tripo.mjs` → `dist/gerak-tripo.html`. User lebih suka gerak Tripo daripada mocap lama.
2. Hampir cocok → kembangkan dari gerak Tripo itu: potong, ubah kecepatan, ganti sikap senapan, atau gabungkan. Pustaka v3 hanya untuk 30 gerak bersenjata yang sudah ada.
3. Tidak ada yang cocok → ambil dari Tripo lewat MCP: preset (`tripo_list_motion_presets` → `tripo_retarget_model`) atau `tripo_text_to_motion`. Kirim bertahap, sekitar 7 tugas sekali jalan. Biaya kredit tidak terlihat dari MCP, jadi tanya user dulu.
4. Taruh klip `.glb` di satu folder, tambah entri di `preset.json`, lalu `node tools/tripo/padat.mjs <folder>`. Opsi: `jalan` (laju maju dibuang supaya bisa diulang, dicatat di `laju`), `potong` (buang N frame akhir yang rusak), `senjata`.

## Senapan: pilih cara bawa dari geraknya

| Sikap | Untuk |
|---|---|
| `bidik`, `tembak` | menembak; `tembak-klip` kalau badan di klip sudah menyerong sendiri |
| `siaga`, `sandang` | berdiri, jalan, lari; badan dan kepala ditegakkan |
| `peluk` | kena pukul, terjun, berguling: dua tangan, ikut putaran dada, pose klip utuh |
| `tenteng` | jatuh, kabur: tangan kanan saja, moncong rebah saat tangan dekat tanah |
| `punggung` | tinju, tendang, memanjat: kedua tangan bebas |
| `tanah` | duduk terluka: tergeletak di samping |

Sikap bisa berganti di tengah klip: `[[0,'siaga'],[0.16,'tembak']]` (pecahan durasi). `peluk` dan `tenteng` harus satu sikap untuk seluruh klip.

Gerak bersenjata baru dari preset Tripo ditulis di `preset.json` bagian `bersenjata`: `[klip dasar, kunci senjata.json]`, atau langsung `[klip dasar, { nama, catatan, sikap, muka }]` (`muka`: `[[detik, ekspresi], …]`, dipakai galeri).

### Kaget sambil pegang senapan (disetujui user sebagai stok, 26 Des 2026)
Pengganti klip kaget tanpa senapan, supaya senapan tidak hilang sebentar saat disambung dengan klip bersenjata.

| Klip | Pengganti untuk | Isi | Sambungan |
|---|---|---|---|
| `⚔tripo-kaget-mundur` (3,4 dtk) | `tripo:frightened` | mundur selangkah, senapan ditarik ke dada, celingukan | awal dan akhir siaga |
| `⚔tripo-kaget-merunduk` (2,6 dtk) | `tripo:afraid` | tersentak merunduk, lalu tegak | awal dan akhir siaga |
| `⚔tripo-takut-sandang` (3,3 dtk) | `tripo:scared_01` | gemetar dan menoleh, senapan didekap; bisa diulang | sikap `sandang`: sambung dengan klip sandang |

- Awal dan akhir dua klip kaget cocok dengan `⚔tripo-diam-siaga` (selisih senapan di bawah 3 cm dan 1°) dan `⚔tripo-patroli` (8 cm, 2°). Dengan `⚔berdiri-siaga` selisihnya ±30 cm dan 37°, jadi perlu perpindahan yang lebih panjang.
- Di `tentara.json` isi detik akhirnya, mis. `["⚔tripo-kaget-mundur", 0, 3.3, "shock"]`. Kalau 0, klip dianggap berulang dan badannya ikut maju pelan.
- Uji: 141/141 di cetakan (gerak lama ikut diuji), 3/3 di empat seragam, dan 193 tokoh stok tanpa gagal (sampel 3 dari 12 orang per pasukan perang). Tidak untuk anak kecil.

## Gerak racikan (tanpa kredit Tripo)
Gerak yang tidak ada di preset Tripo dibuat dari klip Tripo yang sudah ada: `node tools/tripo/racik-gerak.cjs [nama]`. Resepnya di `tools/tripo/racik/*.js`, dijalankan di halaman galeri, lalu dipanggang ke format `padat.mjs` (`assets/gerak/tripo/<nama>.json`). Jadi galeri, `uji-gerak.cjs`, dan `panggang-tokoh.cjs` langsung bisa membacanya (`tripo:<nama>`). Di `preset.json` entrinya ditandai `"racik"`, dan `padat.mjs` melewatinya.

**Status: kelompok 1–8 disetujui user sebagai stok (27 Des 2026)**: pakai ini dulu sebelum membuat gerak baru, dan jangan ubah geraknya tanpa izin user. Pratinjau adegannya tetap harus disetujui sebelum dipasang ke episode. Kelompok sesudahnya belum disetujui sampai dinyatakan.

| Klip | Isi | Dari |
|---|---|---|
| `tripo:naik_tangga` (6,0 dtk) | berdiri di lantai, naik 6 anak tangga satu kaki per anak, kaki dirapatkan di atas | badan atas `walk`, sikap awal/akhir `idle`; kaki diletakkan sendiri |
| `tripo:turun_tangga` (5,8 dtk) | berdiri di atas, turun 6 anak tangga, kaki dirapatkan di lantai bawah | sama; mendarat dengan bola kaki, lalu tumit |

- **Ukuran tangga ikut klipnya**: tinggi anak 17 cm, dalam 28 cm, mulai z = 0 (naik: muka anak pertama; turun: bibir lantai atas). Tokoh menghadap +z dan mulai di z −0,29 (naik) atau −0,20 (turun). Data ini ada di klip (`tangga: {arah, n, h, d, z0}`); galeri menggambar tangganya. Di adegan, pakai tangga seukuran itu dan pasang di tempat yang sama terhadap tokoh. Ukuran atau jumlah anak lain: ubah `RESEP` di `racik-gerak.cjs` dan racik ulang dengan nama baru.
- Klip ini sekali main dan membawa naik-turunnya sendiri (pinggul pindah 1,8 m ke depan dan ±1 m ke atas/bawah). Jangan dimajukan lagi dengan `laju`.
- `kakiTetap: true`: lapisan kaki galeri (lantai datar) tidak dipasang lagi, karena kakinya sudah diletakkan di anak tangga. Lapisan lengan dan kepala tetap jalan.
- Cara racik: telapak rata diukur dari kulit sol (tumit dan ujung sama tinggi); tiap telapak diletakkan dulu di anak tangganya, lalu tungkai di-IK ke situ. Saat tumit terangkat, telapak berputar di sendi bola kaki dan jari ditahan di lantai. Waktu terayun, kaki naik lurus dulu melewati bibir anak tangga, baru menjangkau. Pinggul mengikuti titik kunci dan diturunkan sendiri kalau tungkai tidak sampai (dihaluskan di waktu). Laju putar jari dibatasi 10°/frame.
- Sepatu tokoh ±31 cm, lebih panjang dari anak 28 cm. Waktu naik, tumit sedikit menggantung di bibir (pergelangan 3 cm di belakang muka anak), supaya ujung sepatu tidak kena anak berikutnya. Waktu turun, ujung sepatu menggantung di bibir.
- Uji: `node tools/tripo/uji-tangga.cjs <galeri> [klip] [--tokoh 0,1,2]`. Seluruh kulit dan benda tokoh dicek terhadap tangga (batas 1,5 cm), lalu titik sol yang menempel tidak boleh bergeser lebih dari 0,6 cm per frame. Hasil 27 Des 2026: 0,4 cm masuk, geser ≤0,3 cm/frame, di cetakan, `pejuang`, `inggris`, `baret`, `opa`, penjaga, astronot, dan `penjaga-3` (badan .24). `uji-gerak.cjs` juga lulus untuk dua klip ini.
- **Batasan**: tokoh berjubah panjang (`raja`) waktu turun: ujung jubah belakang masuk anak tangga di atasnya 3,2 cm saat lutut menekuk. Jubahnya ikut paha (stok yang disetujui, tidak diubah). Untuk tokoh seperti itu, pakai bidikan yang tidak memperlihatkan ujung jubah, atau minta izin user untuk mengubah jubahnya.
- Lembar kontak dan potret dekat: buat galeri dengan `--klip tripo:naik_tangga,tripo:turun_tangga`, lalu potret dari samping dan dari depan serong.

### Standar gerak racikan (wajib untuk setiap gerak racikan baru, 31 Des 2026)
Ditulis atas permintaan user dari cara kerja kelompok 1–8. Gerak yang belum memenuhi semua butir di bawah tidak boleh ditunjukkan ke user sebagai calon stok.

**1. Sebelum membuat**
- Cari dulu di katalog (`node katalog/katalog.cjs cari <kata> --jenis gerak`) dan di kelompok 1–8. Gerak yang sudah ada dipakai ulang (contoh: memapah di naskah 059 memakai `memapah_a`/`_b`).
- Dasarnya klip Tripo yang sudah ada atau pose diam. **Kredit Tripo tidak dipakai tanpa izin user**, dan hanya ditanyakan untuk gerak yang sama sekali tidak punya dasar, sekaligus dalam satu pertanyaan.
- Resep di `tools/tripo/racik/<kelompok>.js` dengan alat bersama `racik/alat.js`, terdaftar di `racik/daftar.cjs` dan `tools/tripo/preset.json` (kelompok galeri, keterangan "belum disetujui user").

**2. Bentuk klip**
- Tokoh utama di titik asal, menghadap +z (kiri = +x). Gerak beberapa orang: semua klipnya (`_a`, `_b`, `_c`) memakai titik asal yang sama, dan `meta.pasangan` di `_a` menyebut yang lain (satu nama atau daftar).
- Benda yang disentuh ikut di klip (`meta.benda`: kotak, silinder, bola; `gerak: true` kalau bergerak), dengan ukuran dan letak yang akan dipakai di adegan. Tangan diletakkan di benda, bukan benda dikejar tangan.
- Klip berulang: `jenis: 'siklus'` dan `laju` kalau berpindah tempat. Awal dan akhir harus menyambung tanpa loncatan.
- Pengecualian ditulis di klip, tidak dengan melonggarkan batas: `benda.abaikan` (tulang yang memang memegang benda itu), `meta.sentuh` (tulang yang boleh menyentuh pasangan), `meta.sentuhDiri` (`'kepala'`, `'paha'`, `'diri'`: hanya kalau sentuhannya memang cerita, mis. bercukur atau makan), `meta.tanpaPijak` (tidak menapak: duduk, digendong, berbaring), `meta.jok` dan `jokMaks` (dudukan; tokoh tebal diangkat paling tinggi 7 cm, atau 14 cm kalau dudukannya dangkal), `meta.lubang` (lantai berlubang).

**3. Uji angka: `node tools/tripo/uji-racik.cjs <galeri> <klip,…> --tokoh <tiga tokoh> --rinci`**
| Ukuran | Batas |
|---|---|
| sol masuk lantai, tangga, atau benda | 1,5 cm |
| badan masuk lantai atau benda | 1,5 cm |
| masuk tokoh pasangan | 1,5 cm |
| telapak yang menapak bergeser (kaki meluncur) | 0,6 cm per frame |
| menapak (kecuali `tanpaPijak`) | minimal separuh klip |
| lengan masuk badan sendiri | 1,5 cm |
| tangan atau lengan bawah masuk kepala | 1,5 cm |
| tangan masuk paha atau betis | 2,5 cm |

- Diuji di **9 tokoh**: 0 (cetakan), 1 (`pejuang`), 2 (`inggris`), 3 (`baret`), 4 (`opa`), 59 (`raja`, mantel), 66, 74, dan 99 (tebal). Tiga tokoh per perintah, berurutan.
- Kalau satu tokoh tetap gagal sesudah gerak dibetulkan (mis. barang gantung tokoh 4), catat di bagian Batasan kelompoknya beserta ukurannya dan cara menghindarinya di adegan. Batas tidak boleh dilonggarkan.
- Sesudah mengubah galeri, uji-racik, atau alat bersama: uji ulang beberapa klip lama yang mirip (mis. `salaman_a`, `bopong_a`, `naik_jip`), hasilnya harus sama.
- Klip stok yang disetujui sebelum cek badan sendiri ada di `tools/tripo/racik/pengecualian.json`: 29 klip, diukur di 9 tokoh (31 Des 2026), dengan ukuran terdalam dan tokoh yang kena. Yang `nyata` (kelihatan salah) sama dengan tabel di bawah; sisanya tangan menempel di muka, paha, atau dada. **Klip baru tidak boleh ditambahkan ke sana.**

**3b. Uji sendi manusia (wajib, 1 Jan 2027, permintaan user: "jangan sampai orang beneran gabisa ngelakuin itu")**
- `node tools/tripo/cek-manusia.cjs <galeri> <klip,…> --tokoh 1 --lapis 1`. Batas tiap sendi ada di `tools/tripo/manusia.js` (rentang gerak orang sehat + 10° untuk badan kartun). Hasil wajib "sendi aman"; kedutan paling besar 18 (gerak Tripo asli 15,6).
- Kalau ada sendi yang lewat, betulkan **dari pinggul ke luar**: letak dan condong pinggul dulu, lalu punggung, paha, lutut, kaki, baru bahu, siku, dan tangan. Jangan menahan sendi ujungnya saja.
- `racik-gerak.cjs` sudah membetulkan sisa kecil sendiri (`racik/manusiakan.js`). Tulisan `SENDI` di keluarannya memakai batas tanpa kelonggaran; yang menentukan `cek-manusia.cjs`.
- **Duduk:** `uji-racik` tidak menangkap badan yang melayang. Jalankan `tools/tripo/cek-duduk.cjs`, dan lihat dari samping persis: paha rebah, lutut menekuk, pantat di dudukan. Telapak diletakkan di bawah lutut, bukan dijulurkan. Cacat ini ketemu di `kemudi_a` (4,7 cm), `bersila` (8 cm), dan dua gerak kursi baru, sudah dibetulkan.

**4. Uji mata**
- Lembar kontak tiap klip dari **minimal dua sudut** (depan serong dan samping), cukup lebar supaya pasangan dan benda kelihatan, ditambah potret dekat di momen rawan (tangan di benda, tangan dekat kepala, badan membungkuk, kaki di tepi benda). Sudut yang terhalang benda diganti.
- Yang harus terbaca: geraknya bisa ditebak tanpa keterangan, tangan benar-benar di benda atau di badan pasangan, kaki tidak mengambang atau ambles.

**5. Menyerahkan ke user**
- Satu kelompok sekaligus: lembar gambar (`output/pratinjau/gerak-<kelompok>.jpg`) dan halaman galeri yang bisa diputar sebagai artifact ("dibuat" atau "diperbarui", bukan "diterbitkan").
- Catat di bagian kelompoknya di berkas ini: tabel gerak, hasil uji per tokoh, dan batasan; di `AGENTS.md` §5 satu kalimat. Semua dalam commit yang sama dengan klipnya.
- Status "belum disetujui user" sampai user menyetujui. Sesudah disetujui, ubah status di sini, di `AGENTS.md`, dan di `preset.json`/`daftar.cjs`, lalu jangan diubah lagi tanpa izin user.
- Tanpa logo, lambang, atau simbol di benda. Tidak dipasang ke episode sebelum user menyetujui pratinjau adegannya.

### Yang perlu dihindari kamera (dicek waktu digabung ke `main`, 27 Des 2026)
Sampai 31 Des 2026 `uji-racik.cjs` belum memeriksa lengan yang masuk ke badan sendiri (sekarang sudah, lihat standar di atas). `uji-gerak.cjs` memeriksanya: 141 gerak lama lulus semua, 23 dari 80 klip racikan ditandai di cetakan. Sesudah dilihat dari lima sudut di frame terparahnya:
| Klip | Yang terjadi | Cara pakai |
|---|---|---|
| `tunjuk_peta` | lengan kanan masuk ke badan (17 cm) waktu ditarik kembali, detik 4,46–5,00 | potong sebelum detik 4,4 |
| `kemudi_b`, `kemudi_c` | lengan yang jauh dari roda kemudi menembus dada (9–10 cm) sepanjang klip | ambil dari sisi pilot atau dari belakang, jangan dari depan penolongnya |
| `tarik_pintu` | lengan kiri menyenggol perut (6 cm), detik 2,21–2,71 | aman dari sisi pintu |
| lainnya (`ketuk_pintu`, `dorong_pintu`, `ambil_lantai`, `makan`, `angkat_peti_a`/`_b`, `naik_jip`, `turun_jip`, `berkuda`, `berunta`, `berpikir`, `berbisik`, `memalu`, `angkat_tangan`, `menahan_dahan`, `bercukur`, `tarik_air_a`, `berbaring`, `bangun_berbaring`) | tangan menempel di muka, paha, atau dada, atau telapak miring waktu duduk; tidak kelihatan salah di gambar | bebas |

### Kelompok 1: pindah tempat (27 Des 2026, disetujui user)
Resep di `tools/tripo/racik/pindah.js`, daftarnya `tools/tripo/racik/daftar.cjs`, alat bersama `tools/tripo/racik/alat.js` (`window.__RK`: telapak rata, IK kaki dan lengan, langkah, jejak, genggam, panggang). Racik: `node tools/tripo/racik-gerak.cjs <nama,…>`. Uji umum untuk semua racikan: `node tools/tripo/uji-racik.cjs <galeri> [klip,…] [--tokoh 0,1,…]` (lantai, tangga, benda di klip, pasangan; sol, badan, dan orang 1,5 cm, geser 0,6 cm/frame).

| Klip | Jenis | Isi |
|---|---|---|
| `tripo:jalan_mundur` | siklus, 0,64 m per 1,33 dtk | mundur, ujung menapak dulu |
| `tripo:geser_kiri`, `tripo:geser_kanan` | siklus, 0,28 m per 1,0 dtk | melangkah menyamping, kaki dirapatkan |
| `tripo:belok_kiri`, `tripo:belok_kanan`, `tripo:balik_badan` | sekali | belok 90° / 180° di tempat, kaki berputar di bola kaki |
| `tripo:mulai_jalan`, `tripo:berhenti_jalan` | sekali | dari diam ke irama `walk` dan sebaliknya; ujungnya menyambung ke `idle` dan `walk` |
| `tripo:jalan_terseok` | siklus, 0,62 m per 1,4 dtk | kaki kanan diseret, badan miring ke kiri |
| `tripo:naik_lereng`, `tripo:turun_lereng` | sekali | lereng 15° sepanjang 3,4 m; telapak mengikuti kemiringan |
| `tripo:naik_tangga_tegak`, `tripo:turun_tangga_tegak` | sekali, 6,2 dtk | tangga tegak 12 anak (jarak 28 cm, tiang di x ±0,37, z 0,34); tangan menggenggam anak tangga, tangan dan kaki bergantian |
| `tripo:lompat_parit` | sekali, 3,7 dtk | tiga langkah lari kecil, tolakan kaki kanan, melompati parit 80 cm (z 0…0,8), mendarat kaki kiri |
| `tripo:merangkak` | siklus, 0,26 m per 1,6 dtk | tangan dan lutut, kepala tegak |
| `tripo:merayap` | siklus, 0,36 m per 2,4 dtk | tiarap tanpa senjata, siku dan lutut menyamping bergantian |

- Benda yang dipakai (lereng, tangga, parit) disimpan di klipnya (`benda`, `lubang`); galeri menggambarnya. Di adegan, letakkan benda seukuran itu di tempat yang sama terhadap tokoh.
- Klip siklus dipanggang di tempat; majunya di `laju` (meter per putaran), seperti `walk`.
- Klip rendah (`rendah: true`, merangkak dan merayap): tokoh yang lebih tebal dari cetakan diangkat secukupnya oleh `YTGerakLapis.siapkanAngkat` (dihitung dari semua kulit, termasuk jubah). Galeri memanggilnya sendiri.
- Uji 27 Des 2026 (`uji-racik`): semua 16 klip lulus di cetakan, `pejuang`, `inggris`, `baret`, `opa`, tokoh 66, dan merangkak/merayap juga di `raja` (59) dan tokoh tebal 99.
- **Batasan**: tangga tegak di tokoh berbahu lebar (`raja`, 99): kelingking menyentuh tiang 1,8–1,9 cm, karena tangannya jatuh lebih ke luar. Tiangnya sudah dilebarkan ke ±0,37; untuk tokoh seperti ini pakai tangga lebih lebar atau bidikan yang tidak memperlihatkan tangan. Turun tangga biasa: batasan jubah `raja` di atas tetap berlaku.


### Kelompok 2: duduk dan bangun (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/duduk.js`. Semua sekali main kecuali `tidur` dan `terbaring_luka` (berulang).

| Klip | Isi |
|---|---|
| `tripo:duduk_kursi` (7,2 dtk) | berdiri di depan kursi, duduk dengan tangan di paha, lalu berdiri bertumpu di paha. Kursi: dudukan 45 cm, pusat z −0,32, sandaran di z −0,54 (ada di klip). Telapak tidak berpindah |
| `tripo:bersila` (9 dtk) | jongkok, tangan menumpu lantai di belakang, bersila dengan tangan di lutut, lalu berdiri |
| `tripo:berlutut` (6 dtk) | kaki kanan mundur, lutut kanan ke lantai (telapak berputar di ujung jari), tangan di paha kiri, lalu berdiri |
| `tripo:bangun_berbaring` (6 dtk) | telentang → duduk → telapak ditarik, tangan menumpu → jongkok → berdiri; berakhir 38 cm di depan |
| `tripo:berbaring` (6 dtk) | kebalikan `bangun_berbaring` |
| `tripo:tidur` (siklus 4 dtk) | rebah di sisi kanan, kepala ke −x, lutut ditekuk, tangan kanan di bawah kepala, napas pelan |
| `tripo:terbaring_luka` (siklus 3,2 dtk) | telentang, lutut kanan bergoyang, tangan kanan menekan perut, tangan kiri mencengkeram, kepala berpaling |

- Uji 27 Des 2026: semua lulus di cetakan, `pejuang`, `inggris`, `baret`; `bersila`, `berlutut`, berbaring, `tidur`, dan `terbaring_luka` juga di `opa`, `raja`, 66, dan 99 (yang rebah lewat `siapkanAngkat`).
- **Batasan**: `duduk_kursi` di tokoh tebal atau bermantel (`opa`, `raja`, 66, 99): paha atau mantel masuk dudukan 2,2 cm. Mengangkat badan membuat telapak melayang, jadi tidak dipakai. Untuk tokoh seperti ini pakai kursi lebih tinggi atau bidikan yang menutup dudukan.
- Perbaikan 27 Des 2026 untuk semua racikan: tinggi sol kiri dan kanan dipisah (`K.a0s`). Sebelumnya telapak kiri melayang ±1 cm saat diam. Klip kelompok 1 sudah diracik ulang.


### Kelompok 3: dua orang (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/dua.js`. Tiap gerak terdiri dari dua klip dengan titik asal yang sama: `<nama>_a` (tokoh utama, di asal, menghadap +z) dan `<nama>_b` (pasangan). Di adegan, pasang kedua tokoh di titik asal yang sama dan putar kedua klip bersamaan. Klip `_a` membawa `meta.pasangan` (galeri memutar keduanya) dan `meta.sentuh` (bagian yang memang bersentuhan, tidak dihitung tembus).

| Gerak | Isi |
|---|---|
| `salaman` (4,2 dtk) | berhadapan 84 cm, tangan kanan saling genggam, digoyang tiga kali, dilepas |
| `serah_terima` (4,4 dtk) | berhadapan 95 cm; peti kecil (26×14×30 cm, ada di klip) disodorkan dari bawah, dipegang berdua sebentar, lalu ditarik penerima ke dada |
| `menuntun` (siklus 1,2 dtk, 0,5 m/dtk) | `_a` jalan di depan sambil menggandeng tangan kiri `_b` ke belakang dan menoleh; `_b` 45 cm di belakang, 46 cm di kanan |
| `memapah` (siklus 1,4 dtk, 0,44 m/dtk) | `_b` jalan terseok (kaki kanan luka) di kanan `_a`, lengan kiri merangkul bahu, tangan kanan di perut; tangan kanan `_a` menahan pinggang belakang `_b` |
| `bopong` (siklus 1,4 dtk, 0,31 m/dtk) | `_a` membopong `_b` di depan dada: lengan kanan di bawah lutut, lengan kiri di punggung; `_b` telentang miring, lengan kanan merangkul bahu, lengan kiri terkulai. `bopong_b` juga membawa `meta.pasangan`, jadi diuji timbal balik (ransel `_b` terhadap `_a`) |

- Menggendong di punggung sudah dicoba dan **tidak dipakai**: ransel cetakan membuat yang digendong terlalu jauh di belakang, jadi kelihatan seperti berdiri. Diganti `bopong`.
- Uji 27 Des 2026: semua lulus di cetakan, `pejuang`, `inggris`, `baret`, `raja` (59), dan 66. **Batasan**: `memapah` di `opa`, tanda pangkat di bahu kena lengan teman (4,5 cm); `bopong` di 99, kepala besar kena lengan teman (3,6 cm); `bopong_b` dengan `opa` sebagai yang dibopong, mantel kena lengan penopang (3 cm).
- Tokoh pasangan di galeri tampil tanpa muka (tampilan galeri saja).
- Dipanggang ke jalur B (`panggang-tokoh.cjs`): klip pasangan yang berulang wajib diberi opsi `{"pasangan": true}` di `tentara.json` (sejak 29 Des 2026, contoh: 059). Tanpa itu tiap klip digeser ke tengah sendiri-sendiri, jarak antar dua orang hilang, dan mereka bertumpuk. 055 tidak memakainya karena jaraknya sudah digeser manual di adegan.
- Perbaikan alat: galeri memasang tokoh pasangan berurutan (dulu dua panggilan bersamaan membuat dua tokoh pasangan dan uji membaca yang diam); `K.putarAsal(yaw, C)` memutar seluruh pose di sekitar titik C; `K.tertinggi()`.

### Kelompok 4: pintu dan benda (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/benda.js`. Benda diletakkan dulu (ada di `meta.benda` klip, ukurannya meter), tangan menyusul. Di adegan, pasang aset seukuran di titik yang sama.

| Gerak | Isi |
|---|---|
| `ketuk_pintu` (3,4 dtk) | tangan kanan mengepal, mengetuk tiga kali; muka pintu di z 0,42 |
| `dorong_pintu` (3,8 dtk) | telapak kanan mendorong daun pintu sampai terbuka, pintu terus berayun; engsel di x 0,45, z 0,44 |
| `tarik_pintu` (4,2 dtk) | tangan kanan menggenggam gagang, menarik sambil mundur serong dua langkah (40 cm) sampai pintu terbuka sekitar 40°, lalu dilepas; engsel di x 0,8, z 0,5 |
| `ambil_lantai` (4,2 dtk) | jongkok condong, dua tangan di sisi peti kecil (20×12×15 cm) di lantai, diangkat lurus lalu dibawa di depan pinggang |
| `taruh_meja` (3,8 dtk) | peti kecil dari depan dada ke meja 74 cm, tangan diangkat dulu baru dilepas |
| `minum` (4,6 dtk) | botol air di tangan kanan ke mulut, dimiringkan, kepala menengadah |
| `makan` (siklus 2,4 dtk) | mangkuk di telapak kiri, tangan kanan menyendok lalu ke mulut |
| `baca_surat` (siklus 4 dtk) | dua tangan memegang ujung atas kertas, kepala mengikuti baris |
| `tunjuk_peta` (5,4 dtk) | condong ke meja 76 cm, telapak kiri bertumpu, telunjuk kanan ke tiga titik di peta |
| `dorong_gerobak` (siklus 1,24 dtk, 0,48 m/dtk) | jalan condong, dua tangan di ujung gagang gerobak tangan |
| `tarik_gerobak` (siklus 1,32 dtk, 0,45 m/dtk) | jalan di antara dua gagang, tangan memegang gagang di sisi pinggang, gerobak di belakang |
| `angkat_peti` `_a`/`_b` (5 dtk) | berhadapan 1,7 m, jongkok, pegang tali di ujung peti besar (45×35×90 cm), berdiri bersama |

- **Tangan ke titik benda (alat baru, berlaku untuk semua tokoh).** Klip menyimpan putaran tulang cetakan, jadi tokoh yang lengannya lebih panjang menekan meja atau peti 4–7 cm lebih dalam. Sekarang klip racikan yang memegang benda membawa `meta.tangan` = `{Left|Right: per frame [x, y, z, jari xyz, telapak xyz, bobot]}` (pergelangan dalam meter, bingkai sama dengan `meta.benda`), dan `YTGerakLapis.tanganKe(R, meta.tangan, t)` meraih titik itu dengan IK lengan tokoh sendiri lalu mengarahkan tangan lagi. Di resep cukup `K.pg = { Right: bobot }` per frame; `K.panggang` yang mencatat. Galeri memanggilnya sesudah klip, dan sekali lagi sesudah lapisan kain (kain bisa menggeser lengan). **Pemutar tentara di jalur B (`motion/kit/tentara.js`, `panggang-tokoh.cjs`) belum memanggilnya**: sambungkan dulu sebelum gerak ini dipakai di adegan.
- Alat resep baru: `K.terjauh(re, arah)` (titik kulit terjauh, sarung tangan dan mantel ikut), `K.genggam(s, w, ibu, {Index: .05})` (tekuk per jari, mis. telunjuk lurus), `K.rencanaJalan` dan `K.jalanRencana` (dipindah dari `dua.js` ke `alat.js`). Di `benda.js`: `raih()` (tangan berangkat dari posisinya di pose diam lewat garis lurus; mencampur pose diam dan pose akhir membuat jempol menyapu benda), `tempel()` (geser tangan sampai kulitnya tepat di permukaan).
- Uji 27 Des 2026: semua lulus di cetakan, `pejuang`, `inggris`, `baret`, `opa`, `raja` (59), 66, 74, dan 99 (`uji-racik.cjs`, sekarang dengan `--rinci` untuk titik terdalam). Klip kelompok lama diuji ulang di cetakan dan `pejuang`: tetap lulus.
- Batasan: pintu dan meja di klip berupa kotak; gagang `tarik_pintu` tegak. Tokoh 59 (berjanggut) minum dengan botol 2 cm dari janggut. Hasil panggang sedikit berbeda tiap kali dijalankan (bukan karena perubahan alat), jadi klip lama tidak dipanggang ulang tanpa perlu.
- Galeri: kelompok `benda` ("Pintu & benda") ditambahkan di `tools/tripo/preset.json`; tanpa itu klipnya tidak muncul di pilihan dan uji gagal saat ganti tokoh.

### Kelompok 5: kendaraan dan hewan (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/kendaraan.js`. Jip = stok `jip-40` (`tools/forma/kit-kendaraan-perang.mjs`), dibangun ulang sebagai kotak di `meta.benda` dengan ukuran yang sama: pusat jip di x −1,15, z 0,1 dari tokoh; lantai 51,5 cm; jok sopir 79 cm (sudut membulat r 7 cm, seperti kursi di kit); setir r 20 cm miring 48°, pusat (−0,79; 1,15; 0,31). Kuda, unta, dan sampan belum ada di stok: di klip berupa silinder dan kotak seukuran (kuda punggung 1,55 m, unta punuk 2 m, sampan 3,6 m).

| Gerak | Isi |
|---|---|
| `naik_jip` (6,2 dtk) | dari sisi kiri jip: tangan kanan ke tiang kaca, kaki kanan naik lewat ambang, kaki kiri menyusul, turun duduk, kaki kanan ke pedal, tangan kiri bertumpu di paha lalu dua tangan ke setir |
| `turun_jip` (6,2 dtk) | kebalikan `naik_jip` |
| `menyetir` (siklus 4 dtk) | duduk di jok, tumit di lantai dan ujung kaki di pedal, dua tangan di pelek setir yang berputar ±0,5 rad, kepala ikut menoleh |
| `berkuda` (siklus 1,2 dtk, 1,6 m/dtk) | duduk di pelana, kaki di sanggurdi, tangan memegang tali kekang; badan naik-turun dan bergoyang mengikuti langkah |
| `berunta` (siklus 1,6 dtk, 1,3 m/dtk) | duduk di pelana di atas punuk, kaki menggantung; ayunan ke samping dan ke depan-belakang lebih lebar |
| `mendayung` (siklus 2,4 dtk) | duduk di bangku sampan menghadap buritan, kaki bertumpu; condong ke depan, bilah masuk air, tarik sambil bersandar, bilah diangkat dan kembali. Sampan melaju ke arah punggung tokoh |

- **Jok untuk tokoh tebal (alat baru).** `meta.jok = [x0, x1, z0, z1, y]` (meter): galeri mengangkat tokoh yang paha atau pantatnya lebih tebal dari cetakan sampai kulitnya di atas dudukan itu, paling tinggi 7 cm (`YTGerakLapis.siapkanAngkat(..., { kotak })`, kulit 12 cm di bawah dudukan, mis. betis, tidak dihitung). Cetakan tidak terangkat. Di adegan dengan jok sungguhan, pakai angka yang sama.
- `uji-racik.cjs --rinci` sekarang juga menulis titik sol yang paling bergeser dan benda yang disentuhnya.
- Uji 27 Des 2026: keenam klip lulus di cetakan, `pejuang`, `inggris`, `baret`, dan 74. Hewan dan sampan juga lulus di 66 dan 99; `menyetir` di 66 dan 99 lebih 0,1 cm dari batas (1,6 cm).
- Batasan (belum lulus): tokoh 4 (barang gantung di pinggang) menembus jok dan bangku 2–5 cm; tokoh 59 (`raja`, mantel panjang) menembus pelana dan bangku 2–3 cm, dan lututnya kena dasbor jip; tokoh 99 lututnya kena dasbor saat `naik_jip`/`turun_jip` (6 cm); 66 dan 99 ambles 2 cm ke bangku sampan. Kabin jip-40 memang sempit: tokoh berbadan besar perlu jok dimundurkan di adegan. `duduk_kursi` di 59 juga sudah 2,2 cm sejak kelompok 2. Ujung sepatu kanan menyentuh dinding jip 0,9 cm saat naik.
- Galeri: kelompok `kendaraan` ("Kendaraan & hewan") di `tools/tripo/preset.json`.

### Kelompok 6: ngobrol (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/ngobrol.js`. Badan atas dari `tripo:idle`, telapak di tempat; kepala dan tangan digerakkan di atasnya. Tangan yang dekat muka memakai titik dari kulit kepala tokoh sendiri (dagu = kulit kepala terendah di depan leher), dan membawa `meta.tangan` supaya penghindar tabrakan galeri tidak mendorongnya menjauh dari muka.

| Gerak | Isi |
|---|---|
| `mengangguk` (siklus 2,4 dtk) | tiga anggukan setuju |
| `menggeleng` (siklus 2,4 dtk) | menoleh kiri-kanan dua setengah kali, makin pelan, dada ikut sedikit |
| `berpikir` (siklus 4 dtk) | kepalan kanan di bawah dagu, tangan kiri menyangga siku kanan, kepala miring dan melirik ke atas, telunjuk mengetuk dagu |
| `berbisik` (5 dtk) | condong dan menoleh ke kanan (lawan bicara di samping kanan), tangan kiri menutup sisi mulut, lalu tegak lagi |
| `berdebat` (siklus 3 dtk) | condong maju, tangan kanan menebas ke bawah tiga kali, tangan kiri terbuka menengadah, kepala menyentak |
| `menunjuk_arah` (4,6 dtk) | menoleh dan memutar badan ke kanan, lengan kanan lurus setinggi bahu dengan telunjuk, ditahan, lalu turun |
| `bicara_tangan` (siklus 4 dtk) | dua tangan bergantian membuka dan berputar di depan dada, telapak berganti menengadah, kepala mengangguk kecil |

- Uji 27 Des 2026: ketujuh klip lulus di cetakan, `pejuang`, `inggris`, `baret`, `opa`, 59, 66, 74, dan 99.
- Batasan: ekspresi muka tidak diubah (pakai `engine/muka-tripo.js` di adegan, mis. marah untuk `berdebat`). Ujung jari `berbisik` menyentuh janggut tokoh 59. Lawan bicara tidak ada di klip.
- Galeri: kelompok `ngobrol` ("Ngobrol") di `tools/tripo/preset.json`.

### Kelompok 7: kerja (27 Des 2026, disetujui user)
Resep `tools/tripo/racik/kerja.js`. Benda dulu, tangan menyusul ke gagangnya (`genggam()`: batang di sisi telapak, jari tegak lurus batang); semua benda ada di `meta.benda` (meter).

| Gerak | Isi |
|---|---|
| `memalu` (siklus 1 dtk) | condong di meja kerja 76 cm, palu 30 cm diangkat pelan lalu turun cepat ke paku, tangan kiri menahan papan |
| `menggergaji` (siklus 1,2 dtk) | papan menjorok dari meja, gergaji 50 cm miring 40° didorong-tarik 26 cm, badan ikut maju-mundur, tangan kiri menahan papan |
| `menimba` (5 dtk) | di depan sumur (bibir 70 cm, katrol 2 m): tali ditarik bergantian kanan-kiri empat kali, ember naik dari dalam sumur sampai di atas bibir, lalu ditahan. Tali dibuat dari potongan pendek supaya panjangnya bisa berubah |
| `memancing` (siklus 4 dtk) | joran 2,4 m di dua tangan, ujung dihentak kecil dua kali lalu diangkat pelan; senar menerus ke bawah tanah, jadi di adegan sembunyikan di bawah permukaan air |

- Uji 27 Des 2026: keempat klip lulus di cetakan, `pejuang`, `inggris`, `baret`, `opa`, 59, 66, 74, dan 99. Kaki depan meja `menggergaji` sengaja agak ke dalam (14 cm), kalau tidak tulang kering tokoh besar kena.
- Batasan: benda masih kotak dan silinder (belum ada palu, gergaji, sumur, atau joran di stok aset; pakai aset seukuran di titik yang sama). Palu dan gergaji tidak diuji tabrakan dengan papan. Jempol kiri menempel ke papan tepat di batas uji (1,5 cm).
- Galeri: memakai kelompok `kerja` yang sudah ada di `tools/tripo/preset.json`.
- Ketujuh kelompok selesai tanpa kredit Tripo: semua gerak punya dasar klip Tripo yang ada atau dibangun dari pose diam.

### Kelompok 8: gerak naskah 055–059 (27 Des 2026, disetujui user)
Diminta user sesudah kelompok 1–7 disetujui. Resep `tools/tripo/racik/tolong.js`, kelompok galeri `naskah`. Gerak berpasangan memakai aturan kelompok 3: semua klip satu gerak punya titik asal yang sama, `_a` di asal menghadap +z.

| Gerak | Naskah | Isi |
|---|---|---|
| `balut_a` / `balut_b` (siklus 2,4 dtk) | 055 | `_b` duduk di peti 42 cm menyodorkan lengan kiri; `_a` berlutut satu kaki, tangan kanan memutar gulungan perban mengelilingi lengan bawah `_b` (tiga lilitan), tangan kiri menyangga pergelangannya |
| `ambang_a` / `ambang_b` (4,5 dtk) | 055 | `_a` melangkahkan kaki kanan melewati ambang pintu 10 cm sambil bertumpu di kusen dan condong ke luar; `_b` di belakang-kiri meraih tali ransel `_a` dan menarik sambil mundur, `_a` melangkah balik. Tinggi telapak `_a` dihitung dari letaknya terhadap ambang, supaya tidak tersandung |
| `mengecat` (siklus 1,6 dtk) | 056 | kuas disapukan naik-turun di dinding atau lambung, kaleng cat di tangan kiri |
| `menahan_dahan` (siklus 3 dtk) | 056 | agak merunduk menahan dahan berdaun di atas kepala dengan dua tangan, kepala menengadah, dahan bergoyang sedikit |
| `kemudi_a` / `kemudi_b` / `kemudi_c` (4,5 dtk) | 057 | gerak tiga orang pertama: pilot duduk dengan dua tangan di roda kemudi, dua penolong berdiri di kiri dan kanan depan kursi dengan dua tangan di tanduk roda; tuas ditarik bersama ke arah pilot (pesawat naik), badan menahan tenaga, lalu ditahan |
| `angkat_tangan` (4 dtk) | 057 | menyerah: tangan naik lewat depan dada ke atas kepala, telapak terbuka ke depan, ditahan sambil sedikit gemetar |
| `tarik_air_a` / `tarik_air_b` (4,5 dtk) | 058 | `_a` berlutut dua kaki di tepi geladak 1,1 m, membungkuk meraih kedua pergelangan `_b`, lalu menarik sambil menegakkan badan; `_b` di air setinggi dada, terangkat sampai dadanya di tepi geladak |
| `gendong_a` / `gendong_b` (siklus 1,4 dtk, 0,3 m/dtk) | 059 | `_a` berjalan membungkuk menggendong `_b` di punggung (di belakang ransel), tangan menahan paha; lengan `_b` melingkar di depan bahu, kaki menggantung di samping |
| `bercukur` (siklus 2,4 dtk) | 059 | di depan cermin, kepala menoleh dan menengadah, pisau cukur turun di pipi kanan dua kali, jari kiri menahan pipi kiri |
| memapah orang jalan | 059 | sudah ada di kelompok 3: `memapah_a` / `memapah_b` |

- Galeri dan uji sekarang bisa memutar lebih dari satu tokoh pasangan: `meta.pasangan` boleh berupa daftar nama klip (`kemudi_a` membawa `kemudi_b` dan `kemudi_c`). `window.__pasanganSemua()` memberi semua tokoh pasangan, `__pasangan()` tetap yang pertama.
- `tarik_air`: galeri belum bisa menggambar lantai berlubang, jadi geladaknya panggung 1,1 m (`benda`), dan `_a` berlutut di atasnya (`berlutut1(..., {y0})`). Permukaan air di 0,93 m hanya gambar.
- Jangkauan lengan tokoh stok hanya sekitar 42 cm (kepala besar, bahu rendah). Benda yang dipegang harus dekat; ini yang menentukan jarak antarorang di gerak berpasangan.
- Uji 27 Des 2026: 15 klip lulus di cetakan, `pejuang`, `inggris`, `baret`, 59, 66, 74, dan 99. Tokoh 4 (`opa`) masih kena di tiga klip: barang gantung di pinggangnya menembus peti `balut_b` (11 cm) dan kursi `kemudi_a` (4 cm), dan menyentuh tepi geladak di `tarik_air_b` (2 cm). Di adegan, pakai tokoh lain untuk peran itu atau sembunyikan barangnya. Kursi dan peti dibuat dangkal (30 cm) dan memakai `meta.jok` dengan `jokMaks: .14` (galeri boleh mengangkat tokoh tebal sampai 14 cm, bawaannya 7 cm), supaya paha dan betis tokoh tebal tidak ambles. Klip lama (`salaman_a`, `serah_terima_a`, `bopong_a`, `memapah_a`, `angkat_peti_a`, `naik_jip`, `berkuda`) diuji ulang sesudah galeri bisa memutar banyak pasangan, dan hasilnya sama seperti sebelumnya.
- Batasan: benda masih kotak, silinder, dan bola (pintu, kuas, dahan, pisau cukur, roda kemudi; pakai aset seukuran di titik yang sama). Perban tidak ikut memanjang saat dililit, dan cat tidak menempel di dinding.

### Kelompok 9: menolong dan mengusung (31 Des 2026, **disetujui user sebagai stok**)
Paket 1 dari `docs/GERAK-060-077.md`. Resep `tools/tripo/racik/usung.js`, kelompok galeri `usung`. Aturan pasangan sama dengan kelompok 3 dan 8: semua klip satu gerak punya titik asal yang sama. Benda (tandu, rakit, perahu, palka, meja) ada di `meta.benda`; di adegan, pasang aset seukuran di titik yang sama.

| Gerak | Naskah | Isi |
|---|---|---|
| `usung_tandu_a` / `_b` / `_c` (siklus 1,2 dtk, 0,6 m/dtk) | 066, 071 | dua orang jalan searah memegang gagang, langkah berlawanan; `_c` telentang di tandu, lutut ditekuk |
| `tarik_rakit_a` / `_b` (3,8 dtk) → `bertahan_rakit_a` / `_b` (siklus 3 dtk) | 060 | `_a` duduk di rakit memegang kedua lengan `_b` lalu bersandar; `_b` naik dari air sampai dada menumpang di tepi |
| `tarik_celah_a` / `_b` (siklus 3 dtk, mundur 14 cm per putaran) | 064 | `_a` tiarap menarik bahu `_b`; `_b` telentang memeluk bom, tumit mendorong. Tinggi celah 60 cm |
| `tarik_kokpit_a` / `_b` (4 dtk) | 072 | `_a` berdiri di sayap, menarik ketiak dan bahu `_b` dua kali, gagal; `_b` jatuh lagi ke kursi |
| `angkat_perahu_a` / `_b` / `_c` (5,2 dtk) → `tutup_bambu_a` / `_b` (3 dtk) | 073 | `_a` di bahu, `_b` di lutut, `_c` yang diangkat, lalu `_a` menaruh bambu di atasnya |
| `tarik_palka_a` / `_b` (4 dtk) | 062 | `_a` di tangga menarik kedua lengan `_b`, turun sampai lantai; `_b` melorot dari tepi lubang |
| `oper_peluru_a` / `_b`, `oper_botol_a` / `_b` (siklus 2 dtk) | 060, 069 | berantai dari kiri ke kanan. Rantai panjang: ulangi pasangan ini tiap 1,60 m (peluru) atau 1,84 m (botol) |
| `jabat_duduk_a` / `_b` (4 dtk) | 068 | berjabat tangan di atas meja kecil sambil duduk |

- **Orang yang telentang harus tanpa ransel** (`usung_tandu_c`, `tarik_celah_b`, `angkat_perahu_c`, `tutup_bambu_b`): punggungnya direbahkan di alas, jadi ransel masuk ke lantai sekitar 10 cm. Galeri menggambar pasangan dengan cetakan beransel, jadi di sana ranselnya terlihat amblas; ini bukan salah geraknya.
- **Uji 31 Des 2026 dengan cek badan sendiri** (lengan masuk badan, tangan masuk kepala dan paha), klip lulus dari 24: pejuang (1) **24**, baret (3) 23, cetakan (0) 20, tokoh 66: 15, inggris (2) 12, Opa (4) 12, tokoh 74: 11, `raja` (59) 8, tokoh 99: 6. **Pakai tokoh berbadan biasa (1, 3); periksa dengan `uji-racik.cjs --tokoh` sebelum memakai tokoh lain.**
- Yang belum lulus di tokoh berbaju tebal atau berbadan besar (2, 4, 59, 66, 74, 99), siku atau lengan menekan baju (cm terdalam): `oper_peluru` 3,3–6,0, `bertahan_rakit_a` 2,3–6,0, `tarik_rakit_a` 2,0–4,9, `jabat_duduk` 1,8–5,0, `angkat_perahu_a`/`_b` 2,2–4,5 (kecuali 4), `tutup_bambu_a` 2,8 dan `oper_botol` 2,7 (99 saja). Tangan menyentuh paha: `usung_tandu_a`/`_b` 2,6–3,7 (59, 99), `tarik_kokpit_a` 2,8 (59), `angkat_perahu_a` 5,5 (59), `jabat_duduk` 2,6–3,7 (66, 99), `tutup_bambu_a` 3,1 (99). Momen terparahnya dilihat dari dua sudut di tokoh 2 (`bertahan_rakit_a`, `oper_peluru_a`) dan 66 (`angkat_perahu_a`, `jabat_duduk_a`): tidak terlihat tembus. Tokoh 99 belum dilihat: jangan diambil dekat ke lengannya. Sisanya ransel yang tertindih (di atas), barang di pinggang Opa, dan mantel.
- **Siku otomatis** (`K.sikuBebas = true` di `usung.js`): siku diputar mengelilingi garis bahu–tangan sampai lengan keluar dari badan sendiri, satu arah per klip dan dihaluskan di waktu; tangannya tidak bergeser dari benda. Kalau lengannya lurus menyilang dada, ini tidak menolong: ubah posisi badan atau letak tangannya. `pegang(..., { awal })` menjauhkan tangan dari paha sebelum memegang.
- `tarik_palka_a`: helm bertepi lebar atau topi besar (0, 74, 99) menyenggol paha `_b` 4–6 cm waktu turun, detik 2,3–2,4; pakai penutup kepala kecil.
- `tutup_bambu`: bambu bertumpu di muka dan lutut; di tokoh lain bisa masuk muka sampai 2 cm (batas uji 1,5). Naikkan sedikit bambunya kalau diambil dekat.
- Lengan pengangkat di `angkat_perahu` kurang sampai 10 cm waktu jongkok (detik 1,1–1,3), tertutup badan yang diangkat. Jangan ambil dekat ke tangan di detik itu.
- `uji-gerak.cjs` di tokoh 1: 21 dari 24 lulus. Tiga yang ditandai (`tarik_rakit_b`, `tarik_celah_b`, `angkat_perahu_c`) karena galeri itu menganggap lantai di nol, sedangkan orangnya di air atau telentang.
- `uji-racik.cjs` sekarang melewati titik kulit yang tidak dipakai segitiga mana pun (ransel dan helm yang sudah dilepas dari tokoh, tidak terlihat). Batasnya tidak diubah; 78 klip racikan lama di tokoh 1 hasilnya sama sebelum dan sesudah.

### Kelompok 10: tiarap dan ruang sempit (31 Des 2026, **disetujui user sebagai stok**)
Paket 2 dari `docs/GERAK-060-077.md`. Resep `tools/tripo/racik/rebah.js`, kelompok galeri `rebah`. Satu orang per klip, pinggul di titik asal, kepala ke +z. Benda ada di `meta.benda`; di adegan, pasang aset seukuran di titik yang sama.

| Gerak | Naskah | Isi |
|---|---|---|
| `tembak_tiarap` (siklus 2 dtk) → `tembak_tiarap_turun` (2,4 dtk) | 061 | dua rentetan senapan mesin ringan berkaki dua lewat celah papan; lalu popor turun, lengan kiri dilipat di atasnya, dahi turun ke lengan |
| `merayap_celah` (siklus 1,5 dtk, 18 cm per putaran) | 064 | merayap rata, siku dan lutut bergantian, seluruh badan di bawah 60 cm |
| `sembunyi_diam` (siklus 4 dtk), `sembunyi_menoleh` (3,4 dtk) | 073, 077 | tiarap, radio ditekan ke dada, tangan kiri di tanah; menoleh ke kiri lalu kanan |
| `sembunyi_angkat` (1,2 dtk) → `sembunyi_bisik` (siklus 4 dtk) → `sembunyi_turun` (1,2 dtk) | 073, 077 | radio dibawa ke mulut, tangan kiri menutupi mulut, berbisik, lalu kembali ke dada. Awal dan akhirnya sama dengan `sembunyi_diam` |
| `bertahan_rel` (siklus 4 dtk) | 062 | setengah rebah, tangan kiri memegang rel, tangan kanan menekan perut, sesekali mengencang |

- **Celah papan** di `tembak_tiarap`: tinggi 12–30 cm dari lantai, di z = 1,24 m. Laras 21 cm di atas lantai.
- **Rel** di `bertahan_rel`: yang dipegang rel tengah (tinggi 52 cm, 40 cm di kiri badan), bukan rel atas setinggi pinggang (95 cm), karena lengan tokoh cuma 40 cm. Lengannya memegang, tidak melingkar.
- Muka diatur lewat `raut`: mata terpejam (073-4), dahi berkerut (073-6), dan mulut berbisik tidak ada di klipnya.
- Uji `uji-racik.cjs` di 9 tokoh (0, 1, 2, 3, 4, 59, 66, 74, 99): semua lulus kecuali tokoh 74 (astronot, helm besar), 5 dari 9: `tembak_tiarap_turun` 1,7 cm dan `sembunyi_angkat`/`_bisik`/`_turun` 1,6–1,9 cm, benda masuk helm. Jangan pakai tokoh berhelm tertutup untuk berbisik.
- `uji-gerak.cjs` di tokoh 1: 5 dari 9 lulus; empat yang ditandai (`tembak_tiarap_turun`, `sembunyi_angkat`, `_bisik`, `_turun`) karena tangan menyentuh muka, memang ceritanya (`sentuhDiri: ['kepala']`).
- **Yang perlu dihindari kamera:** tangan kiri kurang sampai sekitar 4 cm ke mulut waktu berbisik, jadi dari kiri depan ada sela di antara dua tangan; paling rapat dari kanan depan. Dari depan lurus, papan `tembak_tiarap` menutupi muka.

### Kelompok 11: parasut (31 Des 2026, **disetujui user sebagai stok**)
Paket 3 dari `docs/GERAK-060-077.md`. Resep `tools/tripo/racik/parasut.js`, kelompok galeri `parasut`. Titik asal = lantai di bawah pinggul waktu diam, tokoh menghadap +z. Benda ada di `meta.benda`.

| Gerak | Naskah | Isi |
|---|---|---|
| `gantung_parasut` (siklus 3 dtk) | 063, 073, 077 | badan menggantung dan berayun, dua tangan di tali bahu, kaki lepas |
| `gantung_derek` (siklus 3 dtk) | 063 | dua tangan memeluk tali derek di depan dada, sabuk angkat di bawah ketiak |
| `lompat_pintu` (2 dtk) | 065 | merunduk di ambang, tangan kanan di kusen, melangkah keluar (lepas dari lantai di 1,08 dtk), jatuh meringkuk |
| `lepas_parasut` (2,8 dtk) → `tripo:run` | 077 | dua tangan di gesper dada, tali didorong lepas dari bahu (1,0–1,35 dtk), lalu mulai lari (dari 1,5 dtk) |

- **Tinggi:** di dua klip menggantung, telapak sekitar 55 cm di atas titik asal. Adegan yang menurunkan atau menarik badannya.
- **Tali parasut:** dua tali keluar dari bahu, di x ±16 cm dan 1,77 m di atas titik asal, tempat tali kit `DARURAT.parasut()` bertemu. Ayunannya berporos 5,8 m di atas titik asal; kubahnya harus ikut berayun di adegan.
- **Pintu:** bukaannya 86 cm × 1,6 m, tepi lantai di z = 0,16 m. Badan jatuh bebas sekitar 4 m sampai akhir klip. Angin yang menyeret badan ke belakang pesawat ditambahkan di adegan.
- **Racik ulang:** sejak 1 Jan 2027 tiap klip diracik di halaman sendiri, jadi hasilnya tidak lagi terpengaruh klip lain di perintah yang sama.
- `lepas_parasut`: yang jatuh cuma tali bahu; tali badan milik tokoh penerbang jet tetap terpasang. Kubah yang tergeletak dipasang di adegan.
- Uji `uji-racik.cjs` di 9 tokoh: 35 dari 36 lulus. Yang gagal tokoh 74 (astronot) di `gantung_parasut`: tangan masuk helm 3,9 cm. Lima penerbang jet (`penerbangJet67`, `-2`, `-lepas`, `penerbangJet95`, `-lepas`), pemakai utamanya, lulus di keempat gerak.
- `uji-gerak.cjs` di tokoh 1: 3 dari 4 lulus; `lompat_pintu` ditandai karena galeri itu menganggap lantai ada di mana-mana, sedangkan badannya jatuh ke bawah lantai.

### Kelompok 12: terlempar dan melompat (31 Des 2026, **disetujui user sebagai stok 1 Jan 2027**)
Paket 4 (P4.1) dan P3.2 dari `docs/GERAK-060-077.md`, diracik di sesi 065 atas permintaan user. Resep `tools/tripo/racik/hempas.js`, lembar gambar `output/pratinjau/gerak-hempas.jpg` (dibuat ulang dari galeri). Nomor 10 sudah dipakai "tiarap dan ruang sempit" di branch `claude/gerak-inventaris-060-077`.

| Klip | Isi | Ruang | Naskah |
|---|---|---|---|
| `tripo:terangkat_berlutut` 2,8 dtk | dua kaki lepas dari lantai (17 cm), tangan terlempar, jatuh ke dua lutut dan dua tangan, kepala terangkat; berakhir ditahan | bebas 0,9 m di depan | 062-5, 065-3, 074-4 |
| `tripo:terhempas_samping` 2,4 dtk | tersandung ke kiri, bahu kiri kena dinding, lalu bersandar; berakhir ditahan | dinding di x +0,66 dari titik berdiri | sama |
| `tripo:terhempas_belakang` 2,4 dtk | dua kaki terangkat, punggung kena dinding, melorot setengah jongkok, telapak di dinding; berakhir ditahan | dinding di z −0,74 | sama |
| `tripo:lompat_ambang` 3,2 dtk | merunduk di ambang (tangan kanan di kusen), melangkah keluar di detik 1,45, meringkuk memegang tali di dada, lalu terlentang | pintu selebar 0,84 m, tinggi 1,64 m, ambang di z +0,36 | 065-6 |

- **Hentakannya selalu di detik 0,35**, dindingnya kena di detik 0,74: samakan detik 0,35 dengan benturan di adegan. Untuk gerak lambat, isi waktu klip dengan `JW(t)`.
- Dinding miring atau lebih dekat: geser titik berdiri orangnya, jangan klipnya.
- `lompat_ambang`: sesudah detik 1,45 pinggul di klip hanya turun 90 cm. Jalur jatuh yang sebenarnya ditambahkan di adegan lewat `x`, `y`, `z`.
- **Uji** (`uji-racik.cjs`, tokoh 0, 1, 2, 3, 4, 16, 59, 66, 74, 99, 467): `terhempas_belakang` lulus 11 dari 11; `lompat_ambang` 10; `terangkat_berlutut` 9; `terhempas_samping` 8. Penerbang (16) lulus keempatnya.
- **Batasan**: Raja Swedia (59) betis lebarnya masuk lantai 4,0 cm di `terangkat_berlutut` dan 2,3 cm di `lompat_ambang`; penjaga penjara 3 (99) 3,4 cm di `terangkat_berlutut`. Di `terhempas_samping` mantel Opa (4) masuk dinding 2,6 cm, helm penerbang jet 1967 (467) 3,7 cm, helm astronot (74) lebih dari 5 cm. Untuk tokoh itu pakai `terhempas_belakang`.
- Uji tanpa `--barang`: tokoh yang memegang barang di galeri lengannya diatur barang itu, bukan klip, dan hasil ujinya salah (ketemu 31 Des: penerbang dengan peta).

### Kelompok 13: hentakan (1 Jan 2027, **disetujui user sebagai stok**)
Paket 4 dari `docs/GERAK-060-077.md`. Resep `tools/tripo/racik/hentak.js`, kelompok galeri `hentak`. Jangan ubah tanpa izin user; pratinjau adegannya tetap harus disetujui dulu.

Tiga gerak dinding dan lantainya sejalan dengan kelompok 12, tetapi memenuhi batas sendi manusia. Kelompok 12 dibuat sebelum batas itu ada. Diukur 1 Jan 2027 di tokoh 1: betis terpuntir 150° dan kedutan 114 di `terangkat_berlutut`, lengan bawah 152° dan kedutan 159 di `terhempas_samping`, lengan atas 137° di `terhempas_belakang`, lengan atas 152° dan pergelangan 69° ke samping di `lompat_ambang` (yang aman: `lompat_pintu`). Kelompok 12 tetap ada dan tidak diubah; untuk adegan baru dahulukan kelompok 13.

| Gerak | Naskah | Isi |
|---|---|---|
| `hempas_samping` (2,4 dtk) | 062, 065 | terlempar ke kiri, telapak kiri lalu bahu menahan dinding |
| `hempas_belakang` | 062, 065 | terlempar ke belakang, ransel kena dinding, dua telapak menahan di belakang |
| `hempas_angkat` | 065, 075 | kaki lepas dari lantai, jatuh berlutut, dua telapak menahan di lantai |
| `sentak_kursi` (2 dtk) | 072, 075 | duduk bersabuk, badan atas terlempar ke depan lalu balik ke sandaran |
| `angkat_kursi` (2,4 dtk) | 075 | terangkat dari dudukan tertahan sabuk, lalu terbanting duduk lagi |

- Kursi: dudukan 45 cm, z −0,28 sampai 0,02 m; sandaran lengan (`sentak_kursi`) 72,5 cm, x ±28,5 cm.
- **Ransel menembus sandaran** di dua gerak kursi: pakai penerbang atau tokoh tanpa ransel di adegan.
- Uji tokoh 1: 5 dari 5 lulus, sendi aman, kedutan paling besar 10,5. Di 9 tokoh, `hempas_samping` gagal di tokoh 2 (1,6 cm), `hempas_angkat` di 59 dan 99 (betis masuk lantai 2,7–3,3 cm), `hempas_belakang` di 2, 4, 66, 74 (1,6–2,0 cm). Dua gerak kursi gagal di tokoh beransel (0, 2, 74: ransel kena sandaran) dan tokoh tebal (4, 59, 66, 99: tangan menekan paha atau badan sampai 6 cm).

### Kelompok 14: kerja di kapal (1 Jan 2027, **disetujui user sebagai stok**)
Paket 5 dari `docs/GERAK-060-077.md`. Resep `tools/tripo/racik/kapal.js`, kelompok galeri `kapal`. Jangan ubah geraknya tanpa izin user; pratinjau adegannya tetap harus disetujui sebelum dipasang ke episode.

| Gerak | Naskah | Isi |
|---|---|---|
| `isi_laras` (2,8 dtk) | 060 | tabung dipeluk, maju selangkah, didorong masuk ke laras setinggi 98 cm |
| `turunkan_bom_a`/`_b` (5,4 dtk) | 064 | berdampingan di tepi geladak, tangan bergantian mengulur tali (0–4 dtk, berulang tiap 2 dtk), lalu tali dilepas |
| `tarik_kabel_kanan`/`_kiri` (siklus 2 dtk) | 074 | badan condong ke belakang, dua tangan di kabel setinggi 93 cm; nama = sisi badan tempat kabelnya |
| `tahan_pintu_bahu` (siklus 2 dtk) | 074 | bahu kiri di pintu, kaki mendorong di belakang, tangan kanan di tuas; pintu tersentak lalu didorong balik |
| `tutup_palka` (4,6 dtk) | 062 | dua tangan di roda palka, turun satu anak tangga sambil menutupnya, lalu memutar roda dua tarikan |
| `dayung_kayak` (siklus 2 dtk) | 061 | menghadap haluan, dayung dua daun, kiri dan kanan bergantian |
| `dayung_sampan` (siklus 2 dtk) | 073 | menghadap haluan, dayung satu daun di sisi kanan |
| `tempel_peledak_a`/`_b` (3,6 dtk) | 061 | yang depan menahan kayak ke lambung, yang belakang (1,1 m) menurunkan peledak dengan tongkat lalu menempelkannya |
| `putar_kapstan` (siklus 11,2 dtk) | 070 | berjalan melingkar mendorong batang setinggi 1,01 m |
| `lempar_tali` (2,4 dtk) | 061 | gulungan diayun ke belakang lalu ke depan, lepas di detik 1,16 |

- **Titik asal `putar_kapstan` = sumbu kapstan**, bukan orangnya. Orang lain memakai klip yang sama, diputar tiap 60° mengelilingi sumbu. Satu klip = satu putaran penuh, jadi kapstannya harus berputar 2π dalam 11,16 dtk.
- Enam orang penarik kabel: berselang-seling di dua sisi, jarak 80 cm, mulai hampir bersamaan (beda paling banyak 0,1 dtk) supaya kelihatan serempak.
- Dudukan: kayak 10 cm dan sampan 21 cm di atas lantai perahu. Di kayak, samakan lantai klip (y 0,05 m; `tempel_peledak` 0,60 m) dengan lantai perahunya.
- Bom dan talinya turun ke bawah y 0, jadi di galeri tertutup tanah; di adegan tokohnya berdiri di geladak.
- Benda di klip (laras, palka, kapstan, kayak, pintu) hanya bentuk sederhana untuk letak tangan; di adegan diganti aset.

### Kelompok 15: senjata dan salju (1 Jan 2027, **disetujui user sebagai stok**)
Paket 6. Resep `tools/tripo/racik/senjata.js`, kelompok galeri `senjata`. Jangan ubah geraknya tanpa izin user; pratinjau adegannya tetap harus disetujui sebelum dipasang ke episode.

| Gerak | Naskah | Isi |
|---|---|---|
| `ganti_sabuk` (5 dtk) | 066, 069 | berlutut di belakang senapan mesin (sumbu laras 56 cm): buka tutup, ambil sabuk dari peti, taruh, tutup, tarik kokang |
| `isi_magasin` (3 dtk) | 076 | tangan kiri ke kantong pinggang, magasin masuk dari bawah, ditepuk, senapan siap lagi |
| `raih_senapan` (2,8 dtk) | 071 | jongkok, dua tangan mengambil senapan, tegak, laras langsung naik |
| `taruh_senapan` (3,6 dtk) | 069 | jongkok pelan, meletakkan senapan, tegak dengan tangan kosong |
| `timbun_salju` (siklus 2 dtk) | 072 | berlutut, mengeruk salju lalu menekannya ke hidung pesawat |

- Senapannya ada di klip (benda `badan senapan` dan kawan-kawannya). Di adegan, pasang aset senapan mengikuti benda itu dan sembunyikan senapan bawaan tokoh.

**Hasil uji kelompok 14 dan 15:** tokoh 1: 18 dari 18 lulus `uji-racik`, sendi aman semua, kedutan paling besar 16,1 (`putar_kapstan`), duduk menempel (1–3 cm di atas dudukan). Di 9 tokoh uji:
- 130 dari 162 pasangan klip dan tokoh lulus. Lulus di semua 9 tokoh: `turunkan_bom_b`, dua `tarik_kabel`, `tahan_pintu_bahu`, `putar_kapstan`.
- Badan biasa (0, 1, 2, 3) lulus semua, kecuali `dayung_sampan` di tokoh 0: tangan menyentuh kepala 2,2 cm.
- Topi atau helm besar (74): tangan masuk kepala di `dayung_kayak` 4,8 cm, `dayung_sampan` 3,7 cm, `ganti_sabuk` 1,9 cm.
- Tokoh tebal (59, 66, 99): paha masuk dudukan 2,3–3,8 cm di empat gerak duduk, lutut masuk lantai 3,8–4,9 cm di `ganti_sabuk` dan `timbun_salju` (59, 99); tokoh 99 juga gagal di 7 gerak lain, 1,6–3,5 cm.
- Mantel (4): jangan dipakai untuk gerak duduk (mantel masuk perahu sampai 10,4 cm).
- Lutut dan paha tokoh tebal masuk 2–5 cm karena tulang koreksi `sendiBantu` menggembungkan lipatan, sedangkan pengangkat tokoh tebal (`siapkanAngkat`) mengukur tanpa tulang itu. Gerak berlutut dan duduk yang sudah jadi stok juga begitu (mis. `terangkat_berlutut` 8,6 cm di tokoh 59). Pakai tokoh berbadan biasa untuk duduk dan berlutut.
- `__manusiakan` punya pilihan baru `meta.manusia.tebal` (meter): menjauhkan siku dan lengan bawah dari badan untuk tokoh gemuk. Bawaan 0, jadi klip lama tidak berubah; kelompok 14 dan 15 memakai 3 cm.

### Kelompok 16: awak tank dan peluncur (2 Jan 2027, **disetujui user sebagai stok**)
Diminta episode 201 (*The Robson Files*), boleh dipakai episode lain. Jangan ubah gerak dan raut `bidik` tanpa izin user; pratinjau adegannya tetap harus disetujui sebelum dipasang ke episode. Resep `tools/tripo/racik/tank.js`, kelompok galeri `tank`.

| Gerak | Adegan 201 | Isi |
|---|---|---|
| `guncang_bahu_a` / `_b` (3,2 dtk) | 3 | _a mencengkeram bahu kanan teman di kirinya, empat guncangan (0,75–2,6); _b pingsan, kepalanya menyusul guncangan |
| `duduk_pingsan` (siklus 4 dtk) | 3, 4, 6, 7 dan seterusnya | punggung merosot, kepala di dada miring ke kanan, dua tangan lepas |
| `jatuh_pingsan` (2,4 dtk) | 2–3 | kepala jatuh ke dada lalu ke samping; akhirnya pose `duduk_pingsan` |
| `tarik_kaki_jepit` (4,2 dtk) | 4, 13 | dua tangan mencengkeram paha kanan, tarikan di 0,8 / 1,6 / 2,5, menyerah mulai 3,0; telapak kanan diam |
| `raih_lantai_duduk` (3,8 dtk) | 6, 7 | miring ke kiri, tangan kiri terentang, paling dekat di 2,4–2,9, lalu turun; tangan kanan menahan di paha |
| `kendali_macet` (4 dtk) | 11 | memutar, tersangkut di 1,4, disentak tiga kali, didorong dengan bahu 3,0–3,6 |
| `runduk_kaget` (2,4 dtk) | 9 | lutut menekuk, muka menengadah, tangan kanan melindungi kepala; tanpa senapan |
| `angkat_peluncur` (3,4 dtk) | 10 | membungkuk, memegang dua gagang (0,95), berdiri, peluncur sampai di bahu kanan di 2,45 |
| `bidik_peluncur` (siklus 4 dtk) | 1, 10, 11, 12, 14 | kuda-kuda membidik; awalnya sama dengan akhir `angkat_peluncur` |

**Letak di `tank-menara-tanpa-awak-25-dalam`** (meter, y ikut lantai ruang awak):
- Semua klip duduk: titik asal `[0, 0.51, 1.95]`, menghadap +z. `guncang_bahu_b` memakai titik asal yang sama dengan _a (sudah 62 cm di kirinya); klip sendirian untuk orang kedua: `[0.62, 0.51, 1.95]`. Kaki dan tinggi jok sudah benar di klip, jadi jangan ditambah opsi `duduk`.
- Radio di lantai: pusatnya di `[0.40, 0.54, 2.59]`. Letak lama (z 2,335) terlalu dekat: tangan akan sampai.
- Kendali: pusat putar `[0, 0.92, 2.49]`, gagang ±11,5 cm. Putaran z-nya mengikuti klip (lihat di bawah).
- Peluncur `meriam-panggul-64`: letak dan putaran GLB = benda pertama (`titik asal peluncur`). Selama `bidik_peluncur` = tulang `RightArm` + (−0,035; −0,13; +0,135) dalam arah hadap badan.
- Benda yang bergerak ada di berkas klipnya: `assets/gerak/tripo/<klip>.json`, `benda[i].f` (cari lewat `nama`), 30 per detik, `[x, y, z, qx, qy, qz, qw]` dari titik asal tokoh. Pemutar `motion/kit/tentara.js` belum memasangnya sendiri, jadi salin jalurnya ke adegan.

**Raut `bidik`** (baru, tambahan): mata kiri terpejam, mata kanan di teropong. Raut `wink` lama di tokoh Tripo ternyata tidak menutup mata (dua mata terbuka, setengah tersenyum); jangan dipakai untuk membidik. Muka lama tidak berubah: 320 gambar lama dan baru sama persis.

**Hasil uji:** tokoh 1 dan 3: 10 dari 10 lulus `uji-racik`; sendi aman semua, kedutan paling besar 13,3 (`runduk_kaget`); pantat 1–3 cm di atas jok. Tokoh episode 201 diuji langsung: `awakTank` (63) lulus 7 dari 7 gerak duduk, `gurunModern-1` dan `-4` (443, 446) lulus 3 dari 3 gerak berdiri. Di 9 tokoh uji 39 dari 90 pasangan lulus; yang gagal:
- **Tokoh beransel** (0, 2, 74): ransel masuk sandaran jok 2,5 cm di hampir semua gerak duduk. Joknya sempit seperti aslinya, jadi awak harus tanpa ransel.
- **Mantel** (4): mantel masuk jok 3 cm dan kena peluncur 6 cm. Hanya `runduk_kaget` yang aman.
- **Badan tebal** (59, 66, 99): paha masuk jok 3 cm dan tangan masuk paha 4–7 cm di gerak duduk.
- `bidik_peluncur` gagal di tokoh 59 dan 74 (muka atau topi kena tabung), `angkat_peluncur` di 59, 74, dan 99.
- Teropong di `meriam-panggul-64` ada di sisi kanan tabung, padahal kepala penembak di sisi kirinya. Asetnya stok yang sudah disetujui, jadi tidak diubah; hindari sudut dekat yang memperlihatkan mata menempel di teropong.

### Perbaikan sendi semua gerak racikan (1 Jan 2027, **disetujui user sebagai stok**)
117 klip kelompok 1–11 diperiksa sendi demi sendi lalu diracik ulang: batas sendi manusia, kedutan, dan kaki geser. Ceritanya sama, posenya yang dibetulkan.
- Episode yang dibuat sebelum 1 Jan 2027 dan memakai gerak racikan (055, 056, 057, 059, 060, 061, 062, 064, 066, 069, 070) tetap memakai gerak lama: `"gerakLama": true` di `tentara.json`-nya, berkasnya di `assets/gerak/arsip/racik-sebelum-sendi/`. Jangan dihapus, supaya videonya tidak berubah kalau dipanggang ulang.
- **Hasil di tokoh 1:** gerak yang punya sendi di luar batas manusia 88 dari 117 menjadi 0; kedutan di atas 18: 50 gerak menjadi 0 (terbesar 236 menjadi 16,5); `uji-racik` 117 dari 117 lulus, kaki geser di bawah 0,6 cm per frame.
- **Gerak Tripo asli tidak diubah.** Diukur 1 Jan 2027 di tokoh 1: 79 dari 101 melewati batas sendi, 37 di antaranya lebih dari 20°, paling sering pergelangan tangan (`frustrated_02`, `shoot`, `angry_01`, `sob`, `cheer`).
- **Harganya di tokoh lain:** gagal `uji-racik` di 8 tokoh lain naik dari 120 (dari 897 uji) menjadi 212 (dari 936 uji). Kebanyakan lengan menekan jaket tebal 1,6–3 cm, karena siku tidak lagi dipaksa menghindar ke arah yang mustahil. Yang terdalam tokoh 99 dan 4 (sampai 8 cm di `bertahan_rakit_a`, `tarik_rakit_a`, `duduk_kursi`): untuk adegan dekat pakai tokoh berbadan biasa.

## Urutan per frame
```js
const GL = YTGerakLapis, R = GL.rig(THREE, model);
// sekali per klip; pasang(t) = kembalikan tulang ke pose klip, lalu mixer.setTime(t)
const kal = GL.siapkanKlip(R, pasang, durasi, { siklus });
const badan = t => { pasang(t); GL.terapKlip(R, kal, t); model.updateMatrixWorld(true); };
const jalur = GL.siapkanSenjata(R, senapan, 'peluk', badan, durasi, { siklus });   // hanya peluk & tenteng
const jd = GL.jadwal('peluk', durasi);
// tiap frame
badan(t); const st = jd.pada(t); st.t = t; st.baku = jalur(t);
const s = GL.senjata(R, senapan, st);
GL.tabrak(R, { sisi: s.bebas || [] });   // tanpa senapan: ['Left', 'Right']
kepala(t, s.bebas || []);   // sekali per klip sebelumnya: kepala = GL.siapkanKepala(R, t => { /* semua langkah di atas */ return tanganBebas; }, durasi, { siklus })
```

## Tanah tidak rata dan duduk di kendaraan
```js
// tanah tidak rata: hitung semuanya seperti di tanah datar, lalu PALING AKHIR (sesudah senapan, tangan, kain):
model.position.set(x, MD.lembut(x, z), z);
GL.pijakMedan(R, MD.tinggi, { y0: model.position.y, ikut: [senapan] });   // ikut = benda lepas yang digeser bersama badan
// duduk: sesudah klip tripo:sit
GL.duduk(R, 'selonjor', yJok);   // nama di GL.DUDUK: kursi, rendah, lesehan, selonjor, motor, bonceng; atau { lantai, maju, buka, dongak, lutut, tangan } dalam meter
```
- Kecepatan maju model harus sama dengan kecepatan klip (`tripo-patroli` 0,81 m/dtk untuk tokoh 1 satuan; kalikan skala), kalau tidak kaki selip.
- `GL.duduk` mengembalikan `kurang`: jangkauan kaki/tangan yang tidak sampai. Kalau lebih dari 2 cm, kecilkan `maju` atau geser setirnya.
- Medan, kendaraan, dan contoh: `qa/perang/ASET-PERANG.md`.

## Aturan
1. **Klip asli dipertahankan.** Koreksi kecil, dibatasi, dan halus. Kalau hasil koreksi lebih aneh daripada klip mentah, koreksinya yang salah.
2. **Koreksi dihitung per klip lalu dihaluskan di waktu.** Penyelesai yang bebas per frame membuat telapak atau senapan berkedip walau tiap frame tampak benar.
3. **Benda dulu, tangan menyusul.** Letak senapan ditentukan dari badan, lalu lengan di-IK ke gagang. Tangan yang tidak terjangkau dilepas dengan sengaja, bukan dibiarkan mengambang di dekat benda.
4. **Tidak ada yang tembus**: lengan, senapan, badan, kaki, kepala, tanah, termasuk saat jatuh dan berguling.
5. **Lulus uji belum cukup.** Lihat lembar kontak dari minimal dua sudut dan dekatkan kamera ke momen rawan (tangan dekat kepala, badan membungkuk, menyentuh tanah).

## Gerbang
`node tools/tripo/uji-gerak.cjs dist/gerak-tripo.html [nama,nama]`

| Ukuran | Batas |
|---|---|
| lengan masuk badan, kaki tembus tanah | 1,5 cm |
| senapan masuk badan atau kaki | 3 cm; tidak boleh di bawah tanah |
| tangan ke gagang | 3 cm |
| tangan atau lengan bawah masuk kepala, helm, topi | 1,5 cm |
| tangan masuk paha atau betis | 2,5 cm |
| senapan ke pusat kepala | 12 cm saat membidik, 18 cm selain itu |
| kulit terendah | sol −1,5 cm, seluruh badan −2,5 cm |
| telapak menapak | miring 12°, angguk 8° |
| putar telapak (60 fps) | 400°/dtk atau 1,6 × klip mentah |

Getar moncong ikut dicetak tetapi belum menjadi syarat lulus. Hasil: 138/138 untuk cetakan, `pejuang`, `inggris`, `baret`, dan `opa`. Hasilnya harus sama dalam urutan pemutaran apa pun. Jangan melonggarkan batas supaya lulus.

## Jebakan
- **Jaket, rok, atau mantel jadi putih di video** (ketemu user di 066, 1 Jan 2027: "kok pake rok putih"): warnanya ada di titik dan motifnya di gambar, dan panggangan `tentara.json` membuang keduanya kalau tidak diminta. Tulis di orang itu, sejajar dengan `"resep"`: `"warnaTitik": "motif"` (kain bermotif, mis. loreng `penerjunJerman44`) atau `"warnaTitik": true` (kain polos). Alat panggang sekarang mencetak `PERINGATAN` kalau lupa.
- `AnimationMixer` hanya menulis tulang yang nilainya berubah. Kembalikan tulang ke pose klip sebelum `setTime`, kalau tidak koreksi menumpuk dan kaki terpuntir.
- Saat ganti klip, kembalikan semua tulang ke pose istirahat dulu. Klip acuan (`walk`) harus diukur sepanjang durasinya sendiri, bukan durasi klip yang sedang diputar.
- Klip sumber bisa rusak: `dive` meloncat 1,7 m di 2 frame terakhir. Periksa lompatan pinggul di awal dan akhir klip.
- Sambungan putaran klip dasar `menunggu` meloncat ±15 cm (`berdiri-siaga` dan sejenisnya). Potong adegan sebelum detik 6,4 sampai ini diperbaiki.
- Garis luar badan disambung lurus antar pita tinggi. Kalau dibaca per pita, siku yang melewati batas pita meloncat 4 cm.
- Klip bisa membawa salah pose telapak yang tetap (`golf`: miring 39°, tumit naik 25°). `kalibrasiTelapak` membetulkannya kalau telapaknya diam di sebagian besar klip.
- Tangan yang masuk paha mendatar dinaikkan ke atas paha. Kalau hanya didorong ke arah terdekat, tangan bisa masuk ke sela paha.
- Popor yang terjepit paha dan perut didorong bolak-balik kalau arah keluarnya selalu yang terdekat; pakai arah keluar tetap.
- Klip ayunan pedang tidak cocok langsung untuk senapan: larasnya menembus helm.
- Jari tokoh ini menyatu seperti sarung tangan, tetapi ruasnya bisa ditekuk bersama (dipakai `barang-tangan.js`). Jari di gagang senapan panjang belum ditekuk. Tali senapan di punggung belum ada.

## Lisensi
Paket Tripo berbayar: model boleh dipakai komersial. Paket gratis: tidak. Kredit di `assets/tokoh/CREDITS.md`. Repo ini publik.

## Tangan dari dekat (POV)
Tangan tokoh stok berbentuk sarung tinju, jadi tidak cukup untuk bidikan dekat. Pakai `assets/forma/tangan-{tulis,pegang,tahan}.glb` dari `tools/forma/pahat-tangan.py` (contoh: 039, adegan `tulis`, `nota`, `tutup`).
- Setelan yang disetujui di 039: skala 0,76 terhadap kertas ±20 × 26 cm; kulit warna polos kasar tanpa peta tekstur (peta tekstur menampakkan garis sambungan).
- Memegang kertas: jempol di depan, jari di belakang, di sudut bawah. Menulis: pensil lewat di antara jempol dan telunjuk, dan tangan satunya minggir sebelum baris terakhir.
- Cek: `tools/forma/cek-balik.py` (volume positif), jumlah segitiga tangan yang memotong kertas = 0, dan jarak kedua tangan di beberapa detik, bukan satu.
