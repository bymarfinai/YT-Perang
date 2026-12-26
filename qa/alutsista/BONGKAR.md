# Interior dan adegan BONGKAR alutsista

Status 25 Des 2026: **seluruh interior (2.370 aset) disetujui user sebagai stok; jangan ubah tampilannya tanpa izin user.** Keluarga pertama, **tank dan semua kendaraan berantai (348 aset), selesai**: 346 punya resep, 2 dilewati. Keluarga kedua, **kendaraan beroda, meriam gerak, dan kereta (351 aset yang punya ruang), selesai**: 337 punya resep (termasuk Anoa dari 5 contoh), 14 dilewati; 154 meriam tarik dan mortir memang tidak punya ruang. Keluarga ketiga, **peluncur, rudal di kendaraan, radar, meriam antiudara swagerak, gerbong, peti kemas, silo, dan bunker (363 aset), selesai**: 306 punya resep, 57 dilewati. Keluarga **pesawat dan drone (671 aset)**: 655 punya resep (termasuk F-16 dari 5 contoh), 16 dilewati. Keluarga **helikopter (123 aset)**: 122 punya resep, 1 dilewati; keluarga **kapal dan kapal selam (621 aset)**: 606 punya resep, 15 dilewati (12 di antaranya memang pemandangan ruang dalam). Tidak ada `.glb`, `.forma`, atau kit lama yang diubah: isi dan pembongkaran menempel dari luar.

## Cara kerja

1. **Pustaka komponen bersama**: `tools/forma/kit-isi.mjs`, `kit-isi-2.mjs`, `kit-isi-3.mjs`, `kit-isi-4.mjs`, `kit-isi-5.mjs`, `kit-isi-6.mjs` (pesawat), `kit-isi-7.mjs` (kapal) → `assets/forma/isi-<nama>.glb`. Kompilasi: `FORMA=<program sculta> node tools/forma/isi/bikin.mjs [nama …]`.
2. **Resep per aset** (teks JSON): `tools/forma/isi/resep/<kunci>.json`, dihasilkan `node tools/forma/isi/buat.mjs [kunci …]` dari fungsi keluarga di `tools/forma/isi/keluarga.mjs` (5 contoh) `isi/tank.mjs` (semua kendaraan berantai), `isi/roda.mjs` (panser beroda, truk, jip, kereta), `isi/rudal.mjs` (peluncur, radar, gerbong, peti kemas, silo, bunker), `isi/pesawat.mjs` (jet, baling-baling, pesawat besar, drone), `isi/heli.mjs` (helikopter), dan `isi/kapal.mjs` (kapal dan kapal selam). Ruang di dalam kulit diukur sendiri dari `.glb` (`isi/ukur.mjs`). Jangan edit resep langsung; ubah keluarganya atau pilihannya di `isi/daftar.mjs`.
3. **Mesin** `motion/kit/bongkar.js`: menyayat kulit saat dimuat, membuat rangka (gading, sekat, geladak) mengikuti bentuk kulit, memasang komponen, lalu menggerakkan semuanya dari `(t, k)`.
4. **Nama awam** semua bagian: `tools/forma/isi/nama.mjs`.

Dipakai di adegan motion:

```js
await formaSiap(); const BK = bongkarAktor('tank-kavaleri-nusantara-17', RESEP, {halus: 22, kotor: .55, kamus: NAMA}); S.add(BK.grup);
BK.pose(t, k);      // t 0..1 = utuh → terurai → berjajar di tanah, mundurkan untuk memasang lagi; k 0..1 = belah samping (saat t = 0)
BK.kotak(t, k);     // kotak batas untuk kamera
BK.kiri(false);     // sembunyikan belahan kiri supaya potongannya terlihat bersih
```

GLB yang harus dimuat: kunci aset + `bongkarPerlu(RESEP)`. Hasilnya fungsi dari `(t, k)` saja, jadi aman dirender per frame. Pada t = 0 dan k = 0 yang tampil adalah kulit aslinya. Menyusun aktor 0,6–2,1 detik sekali di awal (diukur di mesin tanpa GPU). Jarak dekat kamera (`near`) jangan terlalu kecil untuk benda besar: rangka bisa berbintik tembus kulit dari jauh.

Halaman contoh: `node tools/forma/bongkar-contoh.mjs [--pilihan contoh|tank|roda|rudal|pesawat|heli|kapal|semua] [--kunci a,b]` → `dist/bongkar/`; potret periksa di `dist/bongkar-cek/`. `contoh` = 5 contoh pertama (bawaan), `tank` = 12 tank paling beragam (`PILIHAN` di `isi/daftar-tank.mjs`), `roda` = 12 kendaraan beroda, meriam gerak, dan kereta (`PILIHAN_RODA` di `isi/daftar-roda.mjs`; ringkasannya `dist/bongkar-cek/roda.jpg`), `rudal` = 12 peluncur, radar, meriam antiudara, gerbong, silo, dan bunker (`PILIHAN_RUDAL` di `isi/daftar-rudal.mjs`; ringkasannya `dist/bongkar-cek/rudal.jpg`), `pesawat` = 12 jet, pesawat baling-baling, pesawat besar, kapal udara, dan drone (`PILIHAN_PESAWAT` di `isi/daftar-pesawat.mjs`; ringkasannya `dist/bongkar-cek/pesawat.jpg`), `heli` = 4 helikopter (`PILIHAN_HELI` di `isi/daftar-heli.mjs`; ringkasannya `dist/bongkar-cek/heli.jpg`), `kapal` = 8 kapal dan kapal selam (`PILIHAN_KAPAL` di `isi/daftar-kapal.mjs`; ringkasannya `dist/bongkar-cek/kapal.jpg`), `semua` = semuanya.

## Pemeriksaan

- `node tools/forma/cek-isi.mjs [kunci]`: komponen yang keluar kulit saat utuh. Kelima contoh lolos (208 komponen terpasang, batas 1 cm). Yang diperiksa contoh titik terluar tiap komponen, bukan semua titik. Rangka tidak diperiksa karena dibuat dari irisan kulit itu sendiri. Komponen yang memang dipasang di kolong truk (di antara rel rangka, daftar `kolong` di resep) tidak punya kulit, jadi diperiksa terhadap kotak kolong yang diukur ulang dari `.glb`: lebar rel, dari sedikit di bawah gandar sampai 50 cm di atas rel.
- `bongkar-contoh.mjs` melaporkan bagian yang bertumpuk: saat berjajar (t = 1) tidak ada, di kelima contoh. Angka saat melayang (t = .7) memakai kotak batas, jadi benda di dalam lambung terbuka memang tercatat; dinilai lewat gambar.
- Halaman dicoba di 390 px dan 1280 px: tanpa galat konsol, tanpa permintaan ke luar, tanpa geser mendatar, sentuh/klik menampilkan nama.

## Keluarga berantai (348 aset, kit-alut-tank*)

Semua diisi satu fungsi, `isiRantai(st, pilihan)` di `tools/forma/isi/tank.mjs`:

- `sifat(st)` memilih jenis mesin, letak mesin, susunan awak, dan cara mengisi menurut jenis dan zamannya: mesin empat silinder di tengah ruang untuk tank awal, mesin bintang untuk keluarga Sherman tertentu, V12 lama, V12 berpendingin udara, V8, enam silinder, mesin rebah, sampai turbin; menara tanpa awak untuk yang terbaru; korsel hanya bentuk umum.
- `isi/ruang.mjs` membuat petak-petak 4 cm dari kulit aset. Tiap komponen mencari tempatnya sendiri: digeser, dikecilkan sewajarnya, atau tidak dipasang kalau memang tidak muat (dicetak `buat.mjs` sebagai "tidak muat").
- Aturan yang sama untuk semua ditulis sekali di `BK_DASAR.rantai` (`motion/kit/bongkar.js`); resep cukup menyebut `dasar: "rantai"`, jadi kecil.
- Anggota diambil otomatis dari stok menurut kelompoknya. Setelan tangan dan yang dilewati ada di `isi/daftar-tank.mjs`: 6 aset disetel (Whippet, ISU-122, AMR 33, Bob Semple, ASU-57, BT-7), sisanya otomatis.

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Tank Perang Dunia I | 8 | 8 | 13 | 1,8 KB | 2 |
| Tank antarperang | 23 | 23 | 19 | 2,5 KB | 11 |
| Tank Perang Dunia II | 76 | 76 | 23 | 3,0 KB | 25 |
| Penghancur tank dan meriam serbu | 43 | 43 | 19 | 2,3 KB | 17 |
| Tank Perang Dingin | 56 | 56 | 24 | 2,9 KB | 10 |
| Tank modern | 37 | 37 | 25 | 3,0 KB | 6 |
| Tank generasi terbaru | 24 | 24 | 25 | 3,0 KB | 6 |
| Kendaraan tempur infanteri | 29 | 29 | 30 | 3,2 KB | 13 |
| Pengangkut pasukan berantai | 27 | 27 | 23 | 2,3 KB | 7 |
| Kendaraan teknik dan robot rantai | 25 | 23 | 19 | 2,0 KB | 4 |
| **Jumlah** | **348** | **346** | 23 | **2,7 KB** (total 946 KB) | 101 |

Dilewati: `peledak-kendali-kabel-42` (Goliath; robot setinggi lutut tanpa ruang awak) dan `robot-gendong-rantai-19` (THeMIS; dek terbuka, tidak punya ruang dalam).

Yang diperiksa pada ke-346 aset (Leopard 2RI memakai resep contoh yang lama):

- `cek-isi.mjs`: 0 komponen keluar kulit lebih dari 1 cm (7.878 komponen). Yang diperiksa titik contoh tiap komponen, bukan semua titik.
- Berjajar di tanah (t = 1): 0 pasangan bertumpuk.
- Utuh (t = 0, k = 0): jumlah titik yang tampil sama dengan `.glb` aslinya, selisih letak rata-rata di bawah 0,1 mm.
- Dilihat di lembar potret belah samping + terurai t = .7, 24 aset per lembar. Sesudah putaran itu, yang aturannya berubah (tanpa menara, menara ayun, dan yang disetel tangan) dipotret dan dilihat lagi; sisanya tidak dipotret ulang karena yang berubah hanya nama bagian.
- Kelima contoh: resep tidak berubah, dan potret 4 pose memakai `bongkar.js` lama dan baru sama persis.

Kelemahan keluarga ini:

- Jenis mesin, letaknya, dan jumlah awak dari ingatan, tidak dicek ke sumber satu per satu. Cocokkan dulu kalau asetnya jadi fokus cerita.
- 101 aset kehilangan sebagian isi karena ruangnya sempit: radio (39), pangkal meriam (36), kursi atau keranjang menara (±30). Di kendaraan meriam terbuka pangkalnya memang sudah ada di asetnya; di menara mungil (FT-17, Panzer I, T-60, T-37A) benar-benar tidak terlihat.
- Carden-Loyd Mk VI tidak punya mesin: mesin aslinya di antara dua awak, sedangkan ruang itu lubang terbuka di asetnya. Kendaraan terbuka lain (Universal Carrier, M5, Lorraine, Bv 206) isinya sedikit.
- Ruang belakang Merkava dan beberapa Sherman bermesin bintang tampak agak kosong. Peti dan rak kadang berdiri di tempat yang tidak lazim.
- 7 aset yang sudah punya interior sendiri (T-72A, M113A1, Bradley, Panther G, dll.) memperlihatkan dinding dalam berwarna cat aslinya, bukan abu-abu gading seperti yang lain.

## Keluarga beroda, meriam gerak, dan kereta (kit-alut-roda*, kit-alut-artileri*)

Dua kit ini berisi 505 aset. 154 di antaranya tidak punya ruang dan dilewati per kelompok: meriam dan howitzer sampai 1945 (37), meriam antitank (19), meriam raksasa dan pantai (20), howitzer tarik modern (23), meriam antiudara (26), mortir dan meriam ringan (29). Di kelompok meriam raksasa ada dua yang sebenarnya berumah, `kasemat-meriam-pantai-42` (bangunan) dan `meriam-rel-berumah-amerika-18`; keduanya dikerjakan bersama keluarga rudal di bawah. Sisanya 351 aset.

- **Panser, mobil lapis baja, antiranjau**: `isiPanserRoda`, memakai perakit tank tanpa batang torsi dan transmisi tank. Letak mesin dibaca dari kisi atau hidung kendaraannya. Laras kecil (senapan mesin, meriam otomatis) memakai kotak amunisi, bukan rak peluru besar.
- **Truk, jip, pikap, setengah rantai terbuka, meriam di atas truk**: `isiTruk`. Mesin di dalam kap, rumah mesin, atau hidung; kalau kabinnya di atas mesin, di kolong antara dua rel rangka. Gearbox, poros, radiator, dan aki menyusul. Kabin tertutup yang modelnya kosong diberi kursi dan setir; boks komando diberi meja dan lemari alat; ambulans diberi usungan.
- **Meriam gerak beroda rantai**: `isiMeriamGerak`, sama dengan tank, tetapi mesin depan, tengah, atau belakang dibaca dari kisinya.
- **Kereta lapis baja**: `isiKereta`. Gerbong tidak bermesin (kursi, peti, radio, rak); lokomotif berisi komponen baru `ketel-uap` (39 KB), satu-satunya komponen baru di tahap ini.

**26 Des 2026:** resep 61 kendaraan yang kini berkaca bening dan berkabin disusun ulang; jok dan setirnya sudah ada di asetnya, jadi tidak ditambahkan lagi (daftar di `TEKSTUR-GELOMBANG-2.md`).

**26 Des 2026 (2):** resep 31 kendaraan rudal, radar, dan meriam gerak yang kini berkaca bening ikut disusun ulang; isi yang sudah ada di kabinnya tidak ditaruh dua kali.

Anggota diambil otomatis menurut kelompok. Yang disetel tangan 50 aset, di `RODA` (`isi/daftar-roda.mjs`), kebanyakan hanya satu pilihan (letak mesin, bagian mana yang jadi badan, memakai fungsi mana). Jenis mesin meriam gerak tertentu disebut di tabel di berkas yang sama.

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Mobil lapis baja lama | 33 | 33 | 16 | 2,3 KB | 24 |
| Kendaraan intai lapis baja | 11 | 11 | 20 | 2,6 KB | 8 |
| Panser Perang Dingin | 20 | 20 | 23 | 2,6 KB | 11 |
| Panser bermeriam | 12 | 12 | 23 | 2,9 KB | 12 |
| Kendaraan antiranjau | 20 | 20 | 18 | 2,1 KB | 1 |
| Mobil taktis lapis baja ringan | 18 | 18 | 14 | 1,9 KB | 11 |
| Panser angkut pasukan | 38 | 38 | 27 | 2,8 KB | 20 |
| Jip & mobil lapangan | 29 | 26 | 6 | 0,8 KB | 5 |
| Pikap & buggy bersenjata | 9 | 8 | 6 | 0,7 KB | 3 |
| Truk angkut lama | 18 | 18 | 6 | 0,7 KB | 2 |
| Truk angkut modern | 21 | 21 | 6 | 0,8 KB | 2 |
| Pengangkut berat & traktor | 3 | 3 | 5 | 0,8 KB | 0 |
| Kendaraan berat & penarik | 7 | 7 | 6 | 0,8 KB | 0 |
| Truk khusus | 8 | 8 | 9 | 1,0 KB | 1 |
| Meriam gerak di atas truk dan panser | 25 | 25 | 10 | 1,4 KB | 4 |
| Motor & sepeda lapangan | 10 | 1 | 2 | 0,4 KB | 1 |
| Zeni & jihandak | 4 | 3 | 8 | 1,0 KB | 0 |
| Kereta lapis baja | 3 | 3 | 22 | 1,7 KB | 0 |
| Howitzer gerak beratap, roda rantai | 27 | 27 | 23 | 2,8 KB | 17 |
| Meriam gerak terbuka, roda rantai | 9 | 9 | 19 | 2,0 KB | 9 |
| Meriam gerak Perang Dunia II | 13 | 13 | 18 | 2,1 KB | 12 |
| Mortir gerak | 13 | 13 | 22 | 2,4 KB | 9 |
| **Jumlah** | **351** | **337** | 16 | **1,9 KB** (total 639 KB) | 152 |

Dilewati (14), alasannya tertulis di `RODA`:

- Rangka terbuka, mesinnya sudah kelihatan dari luar (7): `motor-kurir-amerika-42`, `motor-kurir-inggris-42`, `motor-lipat-payung-42`, `motor-sespan-jerman-41`, `motor-sespan-timur-57`, `motor-trail-militer`, `motor-roda-empat-08`.
- Sepeda (2): `sepeda-infanteri-jepang-41`, `sepeda-lipat-payung-42`.
- Alas atau rangka pipa terbuka (3): `gerobak-motor-amerika-57`, `mobil-lapangan-mungil-59`, `buggy-gurun-91`.
- Ruang mesinnya tidak ada di model (1): `mobil-lapangan-austria-71`. Robot pipih setinggi lutut (1): `robot-jihandak-05`.

Yang diperiksa pada ke-336 resep baru:

- `cek-isi.mjs`: 0 komponen keluar kulit atau kotak kolong lebih dari 1 cm (4.999 komponen, titik contoh).
- Berjajar di tanah (t = 1): 0 pasangan bertumpuk. Utuh (t = 0, k = 0): sama dengan `.glb` aslinya. Semua bagian punya nama awam.
- Dilihat semua di lembar potret (belah samping + terurai t = .7) dari resep akhir. 33 yang diubah sesudah itu dipotret dan dilihat lagi.
- Resep 5 contoh dan 345 kendaraan berantai otomatis: tidak berubah satu huruf pun sesudah dibuat ulang. Potret 5 contoh (4 pose) dan 12 tank pilihan (2 pose) dengan `bongkar.js` lama dan baru sama persis.

Kelemahan keluarga ini:

- Jenis, letak, dan ukuran mesin serta susunan kursi dari ingatan dan dari bentuk aset, tidak dicek ke sumber satu per satu.
- 152 aset kehilangan sebagian isi kecil karena ruangnya sempit, paling sering teropong, lantai menara, pangkal meriam, dan kursi tambahan.
- Mesin sekitar 50 aset dikecilkan sampai di bawah separuh ukuran komponennya, terutama jip, mobil kecil, dan beberapa truk berkabin di atas mesin (Typhoon-K, Tatra 815, DITA).
- Truk berkabin di atas mesin: mesin di kolong sebagian tertutup roda dan rangka waktu dibelah; paling jelas saat terurai.
- Truk, jip, dan kendaraan terbuka isinya sedikit (rata-rata 6 komponen). Ruang belakang Ratel, Fuchs, Griffon, Fennek, dan `kendaraan-antiranjau-rusia-14` tampak agak kosong.
- Mesin V-300 melintang dan mesin panser modern sering di tengah-depan, bukan di sisi kanan seperti aslinya.
- Kursi gerbong pasukan di sisi yang dibelah berdiri di depan potongan; bagian dalam laci peluru dan muatan truk tidak dibuat.

## Keluarga rudal, roket, radar, dan meriam antiudara (kit-alut-rudal*)

359 aset dari kit-alut-rudal*, ditambah `kasemat-meriam-pantai-42`, `meriam-rel-berumah-amerika-18`, dan dua truk peluncur drone (`truk-peluncur-kawanan-20`, `truk-peluncur-antiradar-24`; kelompoknya sama, "Peluncur roket"). Jumlahnya 363.

- **Truk dan kereta tempel peluncur, truk radar, truk pengacau**: `isiPeluncur`, memakai perakit truk (`isiTruk`). Ruang operator diberi lemari elektronik, meja kendali, dan kursi; sebelum 1950 meja peta dan radio. Kotak pembangkit diberi `genset` (33 KB), satu-satunya komponen baru di tahap ini. Kalau kabinnya terlalu rendah, mesinnya di antara rel di belakang kabin.
- **Berantai dan panser**: `isiLuncurLapis`, memakai perakit tank dan panser.
- **Gerbong, peti kemas, kasemat, meriam rel, kapsul kendali**: `isiBangunan`, kulitnya disebut di daftar, isinya hanya di bagian yang tidak dilalui peluncur.
- **Silo (5)**: `isiSilo`. Modelnya sudah digambar terpotong, jadi tidak ditambah isi: rudal keluar lewat sisi terbuka, pintu terangkat, lantai kerja maju.
- **Rudal dan roket** dilepas utuh: yang pendek meluncur keluar dari tabungnya, yang panjang atau di atas rel terangkat. Isi rudal tidak dibuat.

Anggota diambil otomatis menurut kelompok. Yang disetel tangan 49 aset, di `RUDAL` (`isi/daftar-rudal.mjs`), kebanyakan jenis atau letak mesin.

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Rudal balistik | 91 | 77 | 8 | 1,0 KB | 4 |
| Rudal jelajah dan pantai | 33 | 30 | 8 | 1,1 KB | 1 |
| Rudal antiudara | 25 | 8 | 8 | 0,9 KB | 0 |
| Rudal antiudara di kendaraan | 80 | 80 | 13 | 1,4 KB | 13 |
| Radar dan pengacau | 42 | 29 | 14 | 1,1 KB | 0 |
| Meriam antiudara swagerak | 27 | 27 | 22 | 2,4 KB | 13 |
| Peluncur roket | 63 | 53 | 10 | 1,2 KB | 7 |
| Kasemat dan meriam rel berumah | 2 | 2 | 10 | 0,9 KB | 0 |
| **Jumlah** | **363** | **306** | 12 | **1,3 KB** (total 396 KB) | 38 |

Dilewati (57), daftar lengkap dan alasannya di `LEWAT` (`isi/daftar-rudal.mjs`):

- Peluncur tarik atau gerobak terbuka: hanya alas, rel, dan rudalnya (30).
- Rudal yang berdiri di landasan, dengan meja dan menara (10).
- Radar atau alat tarik terbuka: hanya alas, tiang, dan antena (9).
- Kaki tiga, rel lepas, atau alat genggam (6).
- Gedung radar yang modelnya satu blok tertutup dari luar (1): `radar-gedung-dua-muka-21`. Kendaraan rangka pipa terbuka (1): `pengacau-drone-buggy-19`.

17 rudal kapal lepas dari kit amunisi memakai nama kelompok yang sama; juga dilewati, di luar hitungan di atas.

Yang diperiksa pada ke-306 resep akhir:

- `cek-isi.mjs`: 0 komponen keluar kulit atau kotak kolong lebih dari 1 cm (titik contoh).
- Berjajar di tanah (t = 1): 0 pasangan bertumpuk. Utuh (t = 0, k = 0): sama dengan `.glb` aslinya. Semua bagian punya nama awam.
- Semua dilihat di lembar potret (belah samping + terurai t = .7). Yang resepnya berubah sesudah itu dipotret dan dilihat lagi; 16 yang terakhir berubah hanya letak bidang potongnya, jadi hanya belahnya yang dilihat lagi.
- 686 resep lama (5 contoh, tank, roda) tidak berubah satu huruf pun sesudah dibuat ulang. Potret 5 contoh, 12 tank, dan 12 kendaraan pilihan (3 pose: utuh, belah, terurai) dengan `bongkar.js` lama dan baru sama persis.

Kelemahan keluarga ini:

- Jenis dan letak mesin serta susunan ruang operator dari ingatan dan dari bentuk aset, tidak dicek ke sumber satu per satu. Meja dan lemarinya bentuk yang sama di semua kendaraan.
- Isi truk peluncur sedikit: kabin, mesin di kolong, dan kadang satu kotak alat atau pembangkit. Yang menarik di keluarga ini urutan peluncur dan rudalnya, bukan interiornya.
- Sekitar 95 mesin dikecilkan sampai di bawah separuh ukuran komponennya, terutama truk berkabin rendah dan truk penarik; sebagian tertutup roda dan rangka waktu dibelah.
- Di peluncur bertabung banyak hanya sedikit roket yang terpisah di modelnya (biasanya satu), jadi tabung atau peti lain tampak kosong waktu dibelah.
- Supaya rudal di tabung kiri kelihatan, bidang potong beberapa truk digeser ke kiri sampai ikut memotong ban. Truk berkabin dua (BM-30) kabinnya tidak ikut terpotong.
- Rudal di atas rel tidak dibelah, dan rudal panjang (> 7,6 m) terangkat menembus letak tabungnya, bukan meluncur ke depan seperti aslinya.
- Ruang kendaraan Osa, Tochka, Oka, Lance, dan peluncur berantai panjang tampak agak kosong. Kapsul kendali silo dan kasemat berisi perabot seperlunya.
- Radar raksasa (Voronezh, menara Chain Home) isinya hanya di kotak atau gardu kecil di kakinya, hampir tidak terlihat dari jauh.

## Keluarga pesawat dan drone (671 aset, kit-alut-jet*, -baling*, -besar*, -drone*)

Perakitnya di `tools/forma/isi/pesawat.mjs`: `isiJet`, `isiBaling`, `isiBesar`, `isiDrone`, dan `isiKapalUdara`; aturan urainya `BK_DASAR.pesawat`. 652 resep dibuat otomatis; F-16 memakai resep contoh yang lama, dua truk peluncur drone sudah selesai di keluarga rudal.

- **Kulit**: badan dibelah mendatar, sayap jadi kulit atas dan bawah dengan rusuk di dalamnya. Bagian-bagiannya dikenali dari nama dan letaknya di `.glb`; badan yang digabung di asetnya dipecah menurut benda yang tidak bersambung.
- **Jet**: mesin menurut zamannya (sentrifugal, turbojet, turbofan, roket), saluran udara, kursi, panel, radar, kotak elektronik, tangki, amunisi meriam.
- **Baling-baling**: mesin putar, segaris, V, bintang, bintang ganda, datar, atau turboprop di hidung dan di sayap; kokpit, tangki, meriam sayap, ruang bom, kursi atau peti di pesawat angkut. Pesawat kain memakai rangka kayu.
- **Pesawat besar**: kokpit; ruang belakang menurut jenisnya: palet dan bangku pasukan, konsol operator, tangki tambahan, atau ruang bom; mesin di sayap.
- **Kapal udara**: 14 sel gas di dalam rangka, mesin di gondola.
- **Drone**: baterai, papan elektronik, motor atau mesin kecil, tangki. Isi kepala peledak tidak dibuat.
- 68 aset disetel di `PESAWAT` (`isi/daftar-pesawat.mjs`), kebanyakan jenis atau letak mesin.

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Jet siluman | 15 | 15 | 12 | 2,7 KB | 0 |
| Jet perintis 1942–1955 | 32 | 32 | 10 | 2,7 KB | 10 |
| Jet supersonik 1955–1965 | 29 | 29 | 12 | 2,9 KB | 8 |
| Jet serang | 28 | 28 | 12 | 3,2 KB | 7 |
| Jet Perang Dingin 1960–1970 | 10 | 10 | 11 | 3,3 KB | 0 |
| Jet latih bersenjata | 20 | 20 | 10 | 3,0 KB | 4 |
| Jet tempur 1970–1990 | 16 | 16 | 11 | 3,6 KB | 2 |
| Jet tempur modern | 31 | 31 | 11 | 3,4 KB | 3 |
| Pesawat tempur Perang Dunia II | 78 | 78 | 14 | 2,8 KB | 2 |
| Pengintai ringan dan latih | 32 | 32 | 9 | 2,3 KB | 1 |
| Pesawat serang dan torpedo | 23 | 23 | 12 | 3,0 KB | 0 |
| Pesawat Perang Dunia I | 25 | 25 | 2 | 2,1 KB | 0 |
| Serang ringan baling-baling | 6 | 6 | 13 | 3,1 KB | 2 |
| Pengebom Perang Dunia II | 38 | 37 | 21 | 4,5 KB | 2 |
| Angkut, glider, dan amfibi | 13 | 12 | 30 | 4,4 KB | 0 |
| Balon dan kapal udara | 2 | 1 | 14 | 2,3 KB | 0 |
| Pesawat angkut | 48 | 45 | 41 | 5,1 KB | 0 |
| Pesawat patroli laut | 22 | 21 | 50 | 5,8 KB | 0 |
| Pengebom jet | 28 | 27 | 34 | 5,3 KB | 0 |
| Pesawat pengintai | 10 | 10 | 44 | 5,0 KB | 0 |
| Pesawat tanker | 9 | 9 | 35 | 5,1 KB | 0 |
| Pesawat khusus | 11 | 11 | 58 | 6,0 KB | 0 |
| Pesawat radar terbang | 17 | 16 | 57 | 5,8 KB | 0 |
| Drone kecil | 19 | 19 | 4 | 1,1 KB | 3 |
| Drone tempur dan pengintai | 36 | 36 | 14 | 3,0 KB | 0 |
| Drone jet dan siluman | 34 | 34 | 15 | 2,5 KB | 3 |
| Drone peledak | 24 | 23 | 5 | 1,3 KB | 0 |
| Drone multirotor dan heli | 12 | 7 | 7 | 1,4 KB | 1 |
| Pos kendali dan truk peluncur drone | 3 | 2 | 8 | 1,0 KB | 0 |
| **Jumlah** | **671** | **655** | 19 | **3,4 KB** (total 2.218 KB) | 48 |

Dilewati (16), alasannya di `LEWAT_PESAWAT`:

- Sudah punya berkas interior sendiri (`-dalam`), jadi tidak ditumpuk (9): C-47, B-17G, C-54, C-130H, C-17A, E-3, AG600, B-52H, dan pos kendali drone.
- Drone rangka terbuka, baterai dan alatnya sudah terlihat (4): `drone-fpv-kabel-24`, `drone-fpv-peledak-22`, `drone-penjatuh-granat-22`, `drone-pencegat-peluru-25`.
- `drone-heli-saku-13` badannya selebar 2 cm; `balon-pengamat-16` hanya berisi gas; `rak-peluncur-drone-23` berisi drone yang sudah punya resep sendiri.

Yang diperiksa pada ke-652 resep akhir:

- `cek-isi.mjs`: 0 komponen keluar kulit lebih dari 1 cm (titik contoh, bukan semua titik).
- Berjajar di tanah (t = 1): 0 pasangan bertumpuk. Utuh (t = 0, k = 0): sama dengan `.glb` aslinya. Semua bagian punya nama awam.
- Semua dilihat di lembar potret (belah samping, terurai, berjajar), 12 aset per lembar. Gambarnya kecil (±330 px per pose), jadi cacat kecil bisa terlewat. Tujuh jet besar yang semula tanpa mesin dan empat jet yang mesinnya salah letak ketahuan dari sini dan dari hitungan, lalu diperbaiki.
- 1.718 resep lama (tank, roda, rudal, heli, kapal, dan contoh) di repo tidak berubah satu huruf pun; 43 di antaranya dibuat ulang sebagai contoh dan hasilnya sama. Potret 5 contoh dan 36 pilihan tank, roda, dan rudal (3 pose) dengan `bongkar.js` sebelum dan sesudah tahap ini: 0 piksel berbeda.
- Halaman 65 pilihan dicoba di 390 px dan 1280 px dengan satu jet: tanpa galat konsol, tanpa permintaan ke luar, tanpa geser mendatar, sentuh menampilkan nama.

Kelemahan keluarga pesawat:

- Jenis mesin, letak tangki, dan isi ruang belakang dari ingatan dan dari bentuk aset, tidak dicek ke sumber satu per satu.
- Mesin di sayap tidak tampak waktu dibelah samping, karena potongannya di tengah badan; baru terlihat waktu terurai.
- Pesawat dengan empat mesin di pangkal sayap (Vulcan, Valiant, Victor, M-4, Nimrod) hanya mendapat satu mesin per sisi.
- 48 aset kehilangan sebagian isi yang tidak muat, terutama saluran udara (30) dan tangki (12). Jet bermulut hidung tidak dibuatkan saluran udara.
- 7 pesawat mesinnya dikecilkan sampai di bawah separuh ukuran komponennya karena badannya sempit: A-37, Sea Hawk, A-6E, Alpha Jet, Blériot XI, Wilga, Piper L-4.
- Yang agak kosong: badan belakang pesawat tempur kecil, SR-71, perahu terbang besar (Emily, H6K), dan beberapa pesawat angkut yang hanya berisi bangku (C-119, Noratlas, MC-130J). Sayap tengah pesawat bersayap tiga tanpa rusuk.
- Rudal dan bom satu sisi yang di asetnya terbenam di lorong mesin Su-34 dan Su-35S tidak ikut dibongkar.
- Tanpa mesin: glider Waco dan Horsa (memang tidak punya); beberapa drone kecil motornya terlihat dari luar atau tidak muat (Raven, FlyEye, Luna, Molniya-2, Kargu-2, dua drone kargo berlengan, robot serigala); drone ramjet D-21 hanya pipa lurus.
- Drone kecil isinya sedikit (rata-rata 4 komponen).

## Keluarga helikopter (123 aset, kit-alut-heli*)

Diisi satu fungsi, `isiHeliUmum` di `tools/forma/isi/heli.mjs`; aturan urainya `BK_DASAR.heli`.

- Susunan rotor dibaca dari `.glb`: rotor tunggal, tandem, tumpuk, silang, dan rotor miring. Rotor, pintu, roda atau kaki luncur, dan senjata terlepas.
- Mesin piston atau turbin menurut jenis dan zamannya, girboks utama, poros ekor atau poros penghubung, kursi pilot, panel, tuas, kursi penumpang atau peti, tangki, kotak elektronik; heli serang ditambah amunisi.
- 3 aset disetel tangan di `HELI` (`isi/daftar-heli.mjs`); AH-64E memakai resep contoh yang lama.

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Helikopter perintis | 8 | 7 | 4 | 0,9 KB | 6 |
| Helikopter pengintai dan latih | 22 | 22 | 7 | 1,3 KB | 11 |
| Helikopter laut | 16 | 16 | 11 | 1,7 KB | 8 |
| Helikopter angkut pasukan | 27 | 27 | 10 | 1,7 KB | 5 |
| Helikopter angkut berat | 18 | 18 | 12 | 1,9 KB | 7 |
| Helikopter serang | 25 | 25 | 12 | 2,0 KB | 3 |
| Rotor miring dan generasi baru | 6 | 6 | 10 | 1,6 KB | 0 |
| Drone multirotor dan heli | 1 | 1 | 4 | 1,0 KB | 1 |
| **Jumlah** | **123** | **122** | 10 | **1,7 KB** (total 203 KB) | 41 |

Dilewati (1): `heli-layang-kapal-selam-42`, layang-layang rotor tanpa mesin dan tanpa badan.

Kelemahan:

- Jenis dan letak mesin, tangki, dan jumlah kursi dari ingatan dan dari bentuk aset, tidak dicek ke sumber satu per satu.
- 41 aset kehilangan sebagian isi karena sempit: peti (15), poros ekor (10), girboks (8), tangki (8), mesin (±10). Heli mungil atau terbuka (H-13, C.30, Fl 282, TH-55, Alouette) paling banyak kurangnya; sebagian mesinnya memang sudah terlihat di asetnya.
- Rotor tidak ikut dibelah, sama dengan contoh AH-64E.

## Keluarga kapal dan kapal selam (621 aset, kit-alut-laut*)

Dua fungsi di `tools/forma/isi/kapal.mjs`: `isiSelamUmum` (141 kapal selam, torpedo berawak, dan drone selam) dan `isiKapalUmum` (464 lainnya). Aturan urainya `BK_DASAR.selam` dan `BK_DASAR.kapal`. KRI Cakra memakai resep contoh yang lama.

- **Kapal permukaan**: lambung dibelah menjadi geladak atas dan bawah, masing-masing tiga ruas. Geladak antara ditumpuk tiap ±2,5 m dan perabotnya diulang, bukan dibesarkan. Isinya ruang mesin (ketel dan turbin uap, mesin uap torak, diesel, turbin gas, atau reaktor sebagai blok tertutup, menurut zaman), poros, mesin kemudi, genset, pompa, tangki, ranjang, meja makan, dapur, ruang kendali, dan anjungan.
- **Barbet dan peluru** di bawah menara meriam, **sel rudal** di bawah geladak peluncur tegak, **hanggar** dengan pesawat berlipat di kapal induk, **geladak kendaraan** di kapal pendarat.
- **Kapal layar dan dayung**: tanpa mesin; geladak meriam, buaian, tong, peti, dan bangku dayung. Kapal besi abad ke-19 mendapat ketel dan mesin uap.
- **Kapal selam**: tabung dan rak torpedo, ranjang, pusat kendali dan periskop, baterai, diesel atau reaktor (blok tertutup), motor, poros, tabung balistik kalau ada. Yang mini dan tanpa awak: baterai, motor, elektronik. Hunley diputar tangan, jadi hanya bangku pendayung.
- 32 aset disetel di `KAPAL` (`isi/daftar-kapal.mjs`), kebanyakan hanya jenis tenaganya.
- Tambahan kecil di mesin, tidak mengubah resep lama: `cermin` (pasangan kiri ditulis sekali), `baku` (sifat geladak, sekat, gading ditulis sekali), `pecah` dan `potong`, serta `renggang` (celah tipis di antara dua kulit yang berimpit, hanya untuk kapal dan kapal selam).

| Kelompok | Aset | Punya resep | Komponen rata-rata | Resep rata-rata | Ada isi yang tidak muat |
|---|---|---|---|---|---|
| Kapal dayung dan layar kuno | 23 | 23 | 41 | 4,3 KB | 3 |
| Kapal layar meriam dan kapal besi | 21 | 21 | 93 | 6,0 KB | 8 |
| Kapal perang 1900–1918 | 19 | 19 | 214 | 7,8 KB | 16 |
| Kapal tempur dan penjelajah | 47 | 47 | 291 | 10,0 KB | 30 |
| Penjelajah dan perusak Perang Dingin | 40 | 40 | 218 | 7,0 KB | 34 |
| Kapal perusak modern | 18 | 18 | 244 | 7,8 KB | 12 |
| Fregat dan korvet Perang Dingin | 26 | 26 | 114 | 5,1 KB | 22 |
| Fregat modern | 36 | 36 | 190 | 6,5 KB | 26 |
| Korvet dan kapal pesisir modern | 18 | 18 | 107 | 4,9 KB | 14 |
| Kapal cepat modern | 12 | 12 | 31 | 2,7 KB | 9 |
| Kapal cepat dan patroli Perang Dingin | 18 | 18 | 27 | 2,6 KB | 12 |
| Kapal patroli dan pembantu modern | 29 | 29 | 185 | 6,1 KB | 14 |
| Kapal serbu dan pendarat modern | 24 | 24 | 247 | 7,3 KB | 20 |
| Kapal bantalan udara dan perahu serbu | 14 | 12 | 16 | 2,1 KB | 7 |
| Kapal selam Perang Dingin | 54 | 54 | 253 | 8,1 KB | 6 |
| Kapal selam modern | 43 | 43 | 262 | 8,2 KB | 7 |
| Kapal tanpa awak | 22 | 22 | 8 | 1,5 KB | 12 |
| Kapal induk | 25 | 25 | 320 | 8,7 KB | 22 |
| Kapal perusak dan pengawal | 23 | 23 | 91 | 5,2 KB | 20 |
| Kapal selam lama | 33 | 33 | 99 | 4,6 KB | 16 |
| Kapal pendarat dan pembantu | 31 | 30 | 145 | 5,1 KB | 22 |
| Kapal induk Perang Dingin | 12 | 12 | 326 | 8,3 KB | 11 |
| Kapal induk modern | 14 | 14 | 345 | 9,1 KB | 14 |
| Kapal cepat dan patroli | 7 | 7 | 12 | 1,9 KB | 5 |
| Ruang dalam kapal | 12 | 0 | — | — | — |
| **Jumlah** | **621** | **606** | 181 | **6,4 KB** (total 3.875 KB) | 362 |

Dilewati (15):

- Ruang dalam kapal (12): asetnya memang sudah pemandangan bagian dalam, jadi tidak ditumpuk.
- `perahu-karet-serbu-85` dan `kayak-lipat-komando-54`: terbuka, tanpa ruang dan tanpa mesin.
- `dermaga-apung-empat-kaki-44`: ponton kotak kosong, bukan kapal.

Jet ski hanya mendapat mesin dan tangki. Ekranoplan `kapal-terbang-rendah-rudal-87` tanpa mesin di lambung karena mesinnya di luar.

Yang diperiksa pada ke-726 resep otomatis kedua keluarga ini (121 heli, 605 kapal):

- `cek-isi.mjs`: 0 komponen keluar kulit lebih dari 1 cm (±110.500 komponen, titik contoh, bukan semua titik).
- Berjajar di tanah (t = 1): 0 pasangan bertumpuk. Utuh (t = 0, k = 0): sama dengan `.glb` aslinya. Semua bagian punya nama awam.
- Semua dilihat di lembar potret resep akhir (belah samping + terurai t = .7), 24 aset per lembar. Gambarnya kecil (±310 px per pose), jadi cacat kecil di kapal besar bisa terlewat.
- 992 resep yang sudah ada dibuat ulang: tidak berubah satu huruf pun. Potret 5 contoh dan 36 pilihan tank, roda, dan rudal (3 pose) dengan `bongkar.js` lama dan baru: 0 piksel berbeda.
- Halaman 12 pilihan dicoba di 390 px dan 1280 px: tanpa galat konsol, tanpa permintaan ke luar, tanpa geser mendatar, sentuh menampilkan nama.
- Lama menyusun aktor di mesin tanpa GPU yang sedang sibuk: Yamato 2,9 detik (1,0 juta segitiga, 95 bagian), kapal induk Midway 2,2, USS South Dakota 1,8, USS Constitution 1,8, kapal selam Belgorod 1,2, Chinook 0,6.

Kelemahan keluarga kapal:

- Tata ruang bentuk umum, bukan denah kapal aslinya. Jenis tenaga ditebak dari tahun, panjang, dan kelompok; yang ketahuan salah disetel tangan, sisanya tidak dicek ke sumber satu per satu.
- Resep rata-rata 6,4 KB dan paling besar 14,7 KB (`kapal-selam-torpedo-raksasa-25`), **di atas target 1–4 KB**, karena letak ratusan ranjang, meja, dan kursi ditulis satu per satu.
- Kapal terbesar ±1 juta segitiga setelah diisi: aman untuk satu benda di adegan, berat kalau dipakai beberapa sekaligus atau di HP lama. Belum diukur di HP asli.
- Di kapal di atas 150 m, perabot berukuran wajar hampir tidak terbaca dari jauh; yang terbaca susunan geladak, mesin, barbet, dan hanggar. Kamera harus mendekat ke satu ruang.
- 362 aset kehilangan sebagian isi yang tidak muat, kebanyakan perabot di bangunan atas (ranjang, elektronik, makan, kursi). Barbet tidak muat di 18 kapal, antara lain monitor `kapal-monitor-meriam-raksasa-16`.
- Kapal dan drone kecil isinya sedikit; `drone-laut-katamaran-mungil-16` lambungnya terlalu tipis sampai hampir kosong. Lambung kembar hanya diisi di badan tengahnya.
- Drone selam nuklir Poseidon diisi baterai dan motor seperti drone selam lain, bukan reaktor.
- Lift hanggar tidak dibuat. Layar, tiang, dan meriam geladak kapal layar terangkat sebagai satu kelompok.

## Lima contoh dan ukuran luar

| Aset | Ukuran aset | Ukuran nyata | Selisih |
|---|---|---|---|
| `tank-kavaleri-nusantara-17` | P 9,63 L 3,64, atap ±2,5 | Leopard 2A4: 9,67 × 3,70, atap 2,48–2,64 | < 5% |
| `panser-angkut-indonesia-09` | P 6,23 L 2,46, atap lambung 2,17 | Anoa: 6,0 × 2,5, atap 2,17 | P +4% |
| `jet-tempur-ringan-78` | P 15,39 (dengan pipa hidung) L 9,93 T 5,05 | F-16: 14,8–15,03 × 9,8, tinggi 4,8–5,09 | P +2–4%, **T +5% dari 4,8** (cocok dengan 5,09) |
| `heli-serang-radar-tiang-11` | P 17,78 L 14,22 T 4,94 | AH-64E: 17,73, rotor 14,63, tinggi 4,7–4,95 | < 5% (lebar diukur dengan bilah diagonal) |
| `kapal-selam-serang-kecil-80` | P 59,22, badan 6,3 | Type 209/1300: 59,5 × 6,2–6,3, sarat 5,4–5,5 | < 1% |

Tidak ada yang meleset jelas di atas 5%; tidak ada yang diubah. Tidak ditemukan sumber khusus Leopard 2RI, jadi dibandingkan dengan 2A4.

Sumber:
- Tank: https://www.canada.ca/en/army/services/equipment/vehicles/leopard-2a4-tank.html , https://knds.com/en/products/leopard/leopard-2A4 , https://www.inetres.com/gp/military/cv/tank/Leopard2.html , https://armyvehicles.dk/leopard2a4.htm
- Panser: https://en.wikipedia.org/wiki/Anoa_(armoured_personnel_carrier) , https://deagel.com/Armies/Panser/a002593
- Jet: https://www.af.mil/About-Us/Fact-Sheets/Display/Article/104505/f-16-fighting-falcon/ , https://www.wads.ang.af.mil/About-Us/Fact-Sheets/Article/633011/f-16-fighting-falcon/
- Heli: https://www.boeing.com/defense/military-rotorcraft/ah-64-apache , https://www.mindef.gov.sg/news-and-events/latest-releases/2013nov19-news-releases-00049/
- Kapal selam: https://en.wikipedia.org/wiki/KRI_Cakra_(401) , https://www.nti.org/media/pdfs/type209_1300_cakra_class.pdf , https://www.globalsecurity.org/military/world/indonesia/kri-cakra.htm

## Hitungan ukuran berkas

| | Nyata |
|---|---|
| Pustaka, 65 komponen | 1.345 KB `.glb`, dipakai bersama. Tiga komponen di atas 60 KB: `mesin-kapal-v16` 86, `mesin-turbofan` 74, `mesin-v12` 69 |
| Resep 345 kendaraan berantai otomatis | rata-rata 2,7 KB |
| Resep 336 kendaraan beroda, meriam gerak, kereta | rata-rata 1,9 KB |
| Resep 306 peluncur, radar, gerbong, silo, bunker | rata-rata 1,3 KB |
| Resep 652 pesawat dan drone otomatis | rata-rata 3,4 KB, paling besar 7,3 KB |
| 19 komponen pesawat (`kit-isi-6.mjs`) | 400 KB `.glb`, terbesar 48 KB |
| Resep 121 helikopter otomatis | rata-rata 1,7 KB |
| Resep 605 kapal dan kapal selam otomatis | rata-rata 6,4 KB, paling besar 14,7 KB |
| 22 komponen kapal (`kit-isi-7.mjs`) | 359 KB `.glb`, terbesar 33 KB |
| Resep 5 contoh | panser 4,0 KB, tank 5,9, jet 6,3, heli 8,3, kapal selam 10,9; rata-rata 7,1 KB (**di atas target 2–5 KB**; setelah gzip 1,2–2,6 KB) |
| `bongkar.js` | ±80 KB, sekali saja |

Taksiran ±1.500 aset: resep ±4–8 MB (2,7 KB seperti tank sampai 5 KB) + pustaka 1,5–3 MB = **±6–11 MB**. Kalau satu berkas interior per aset (±340 KB): ±500 MB.

## Menambah aset sekeluarga

1. Tambah satu baris di `tools/forma/isi/daftar.mjs`: `['kunci', isiTank, { pilihan }]`.
2. `node tools/forma/isi/buat.mjs kunci`, lalu `node tools/forma/cek-isi.mjs kunci`.
3. `node tools/forma/bongkar-contoh.mjs --kunci kunci`, lihat potretnya, perbaiki lewat pilihan.

Kendaraan berantai baru: cukup masuk ke salah satu `KELOMPOK` di `isi/daftar-tank.mjs`, lalu langkah 2–3. Kendaraan beroda sama, lewat `KELOMPOK_RODA` di `isi/daftar-roda.mjs`; peluncur dan radar lewat `KELOMPOK_RUDAL` di `isi/daftar-rudal.mjs`; pesawat dan drone lewat `KELOMPOK` di `isi/daftar-pesawat.mjs`; heli lewat `KELOMPOK_HELI` di `isi/daftar-heli.mjs`; kapal otomatis dari `KELOMPOK_KAPAL` di `isi/daftar-kapal.mjs`.

## Kelemahan

- Letak isi masuk akal dan rapi, bukan salinan aslinya. Letak mesin panser (melintang di hidung) hanya perkiraan. Ruang amunisi, rudal, dan torpedo sengaja bentuk umum saja.
- Tepi potongan sangat dekat kadang berbintik atau bergerigi kecil, di pertemuan dua kulit (mis. geladak luar kapal selam).
- Rotor heli tidak ikut dibelah, jadi satu bilah melintang di depan potongan dari sudut tertentu.
- Dilihat dari kiri, belahan kiri disembunyikan sesudah bergeser supaya tidak menutupi; kedua belahan terlihat dari sisi kanan.
- Pose aset harus netral saat ditukar dengan aktor bongkar. Tokoh awak belum ikut di dalamnya.
- Belum dicoba di adegan motion sungguhan, dan belum diukur di HP asli.

## Keluarga yang masih perlu dibuat

Tidak ada lagi keluarga besar yang tersisa. Meriam tarik, mortir, senjata genggam, bom, peluru, dan ranjau tidak punya ruang: usulnya tidak dibuatkan. Komponen yang kira-kira kurang: lift hanggar.

## Daftar komponen

`mesin-v12` (mesin diesel V12), `mesin-kapal-v16` (mesin diesel kapal dengan generator), `mesin-lurus6` (mesin diesel 6 silinder), `mesin-turbofan` (mesin jet turbofan), `mesin-turboshaft` (mesin turbin helikopter), `mesin-bintang` (mesin bintang 9 silinder), `motor-listrik-kapal` (motor listrik penggerak), `transmisi-tank` (transmisi dan rem), `gearbox-truk` (gearbox dan pembagi tenaga), `gardan` (gardan dan as roda), `poros` (poros penggerak), `gearbox-heli` (gearbox rotor utama), `gearbox-sudut` (gearbox rotor ekor), `batang-torsi` (batang torsi (pegas roda)), `peredam` (peredam kejut dan per), `radiator` (radiator dan kipas), `kipas-bundar` (kipas pendingin), `tangki-bbm` (tangki bahan bakar), `tangki-lonjong` (tabung udara bertekanan), `aki` (aki), `pipa-kabel` (pipa dan kabel), `pompa` (pompa), `kotak-elektronik` (kotak elektronik), `rak-elektronik` (lemari elektronik), `pemadam` (tabung pemadam api), `kursi-awak` (kursi awak), `kursi-lipat` (kursi pasukan), `kursi-bulat` (kursi penembak), `kemudi-tank` (kemudi, pedal, dan panel sopir), `kemudi-truk` (setir dan panel sopir), `panel-alat` (panel alat), `radio` (radio), `periskop-dalam` (teropong bidik), `keranjang-menara` (keranjang menara (lantai berputar)), `peti` (peti perbekalan), `ransel` (ransel dan bekal), `pangkal-meriam` (pangkal meriam), `rak-peluru` (rak amunisi), `rak-peluru-rebah` (rak amunisi belakang menara), `drum-peluru` (drum peluru), `kotak-amunisi` (kotak amunisi), `radar-hidung` (radar hidung), `tongkat-kemudi` (tongkat kemudi dan pedal), `kotak-sayap` (balok sayap), `lensa-hidung` (kamera dan alat bidik), `tabung-torpedo` (tabung torpedo), `rak-torpedo` (rak dan torpedo cadangan), `ranjang-susun` (tempat tidur susun), `meja-kendali` (meja kendali dan layar), `meja-peta` (meja peta), `periskop-kapal` (periskop), `baterai-selam` (ruang baterai), `dapur` (dapur kapal), `mesin-v12-lama` (V12 zaman lama), `mesin-v8` (V8), `mesin-v12-udara` (V12 berkipas atas), `mesin-datar` (mesin rebah), `mesin-bensin4` (empat silinder awal), `transmisi-depan` (transmisi depan zaman lama), `korsel` (rak melingkar, bentuk umum), `pangkal-otomatis` (pangkal senjata kecil), `tuas-kemudi` (dua tuas sopir), `winci` (penggulung kabel), `ketel-uap` (ketel uap lokomotif), `genset` (mesin listrik lapangan), dari `kit-isi-6.mjs`: `mesin-turbojet` (mesin turbojet), `mesin-sentrifugal` (mesin jet sentrifugal), `mesin-turbofan-besar` (mesin turbofan besar), `mesin-turboprop` (mesin turboprop), `mesin-v-pesawat` (mesin V pesawat), `mesin-bintang-ganda` (mesin bintang dua baris), `mesin-putar` (mesin putar), `mesin-segaris` (mesin segaris), `mesin-boxer-kecil` (mesin datar kecil), `mesin-roket` (mesin roket), `meriam-pesawat` (meriam pesawat), `rak-bom` (rak bom), `palet-kargo` (palet kargo), `tangki-sayap` (tangki sayap), `sel-gas` (sel gas kapal udara), `baterai-drone` (baterai drone), `papan-drone` (papan elektronik drone), `motor-listrik-kecil` (motor listrik kecil), `antena-piring` (antena piring), dan dari `kit-isi-7.mjs`: `baling-lipat` (pesawat baling-baling berlipat), `bangku-dayung` (bangku dayung), `barbet` (menara putar di bawah kubah meriam), `buaian` (tempat tidur gantung), `heli-lipat` (heli berlipat), `jet-lipat` (jet berlipat), `ketel-kapal` (ketel uap kapal), `konsol-anjungan` (konsol anjungan), `meja-makan` (meja makan awak), `meriam-kayu` (meriam di kereta kayu), `mesin-kemudi` (mesin kemudi), `mesin-uap-torak` (mesin uap torak), `peluru-berdiri` (peluru besar berdiri), `reaktor` (reaktor, blok tertutup), `roda-kemudi` (roda kemudi), `sel-rudal` (sel peluncur tegak), `tabung-balistik` (tabung rudal balistik), `tank-muatan` (tank muatan), `tong` (tong), `truk-muatan` (truk muatan), `turbin-gas` (turbin gas), `turbin-uap` (turbin uap).
