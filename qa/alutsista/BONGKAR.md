# Interior dan adegan BONGKAR alutsista

Status 25 Des 2026: **gaya 5 contoh disetujui user; diteruskan ke semua aset yang punya ruang, mulai dari tank.** Tidak ada `.glb`, `.forma`, atau kit lama yang diubah: isi dan pembongkaran menempel dari luar.

## Cara kerja

1. **Pustaka komponen bersama**: `tools/forma/kit-isi.mjs` + `kit-isi-2.mjs` → `assets/forma/isi-<nama>.glb`. Kompilasi: `FORMA=<program sculta> node tools/forma/isi/bikin.mjs [nama …]`.
2. **Resep per aset** (teks JSON): `tools/forma/isi/resep/<kunci>.json`, dihasilkan `node tools/forma/isi/buat.mjs [kunci …]` dari fungsi keluarga di `tools/forma/isi/keluarga.mjs`. Ruang di dalam kulit diukur sendiri dari `.glb` (`isi/ukur.mjs`). Jangan edit resep langsung; ubah keluarganya atau pilihannya di `isi/daftar.mjs`.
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

Halaman contoh: `node tools/forma/bongkar-contoh.mjs` → `dist/bongkar/`; potret periksa di `dist/bongkar-cek/` (`semua.jpg` = ringkasan).

## Pemeriksaan

- `node tools/forma/cek-isi.mjs [kunci]`: komponen yang keluar kulit saat utuh. Kelima contoh lolos (208 komponen terpasang, batas 1 cm). Yang diperiksa contoh titik terluar tiap komponen, bukan semua titik. Rangka tidak diperiksa karena dibuat dari irisan kulit itu sendiri.
- `bongkar-contoh.mjs` melaporkan bagian yang bertumpuk: saat berjajar (t = 1) tidak ada, di kelima contoh. Angka saat melayang (t = .7) memakai kotak batas, jadi benda di dalam lambung terbuka memang tercatat; dinilai lewat gambar.
- Halaman dicoba di 390 px dan 1280 px: tanpa galat konsol, tanpa permintaan ke luar, tanpa geser mendatar, sentuh/klik menampilkan nama.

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
| Pustaka, 53 komponen | 973 KB `.glb` + 129 KB `.forma`, dipakai bersama. Tiga komponen di atas 60 KB: `mesin-kapal-v16` 86, `mesin-turbofan` 74, `mesin-v12` 69 |
| Resep | panser 4,0 KB, tank 5,9, jet 6,3, heli 8,3, kapal selam 10,9; rata-rata 7,1 KB (**di atas target 2–5 KB**; setelah gzip 1,2–2,6 KB) |
| `bongkar.js` | 45 KB, sekali saja |

Taksiran ±1.500 aset: resep ±11 MB + pustaka 1–3 MB (kalau komponennya bertambah) = **±12–14 MB**. Kalau satu berkas interior per aset (±340 KB): ±500 MB.

## Menambah aset sekeluarga

1. Tambah satu baris di `tools/forma/isi/daftar.mjs`: `['kunci', isiTank, { pilihan }]`.
2. `node tools/forma/isi/buat.mjs kunci`, lalu `node tools/forma/cek-isi.mjs kunci`.
3. `node tools/forma/bongkar-contoh.mjs --kunci kunci`, lihat potretnya, perbaiki lewat pilihan.

Uji nyata: `isiTank` tanpa pilihan apa pun dicoba di 6 tank lain (resepnya tidak disimpan).

| Tank | Hasil |
|---|---|
| Leopard 2A4 (`tank-menara-kotak-85`) | langsung lolos |
| M1 (`tank-pipih-turbin-81`) | 2 komponen keluar 3 cm |
| Leopard 1A3 (`tank-lincah-65`) | 2 komponen keluar 7 cm |
| T-54/55 (`tank-helm-58`) | 2 komponen keluar 14–16 cm |
| T-72A (`tank-bundar-73`) | 5 komponen keluar, sampai 70 cm |
| AMX-13 (`tank-menara-ayun-52`) | gagal: menara ayun butuh fungsi sendiri |

Artinya tank modern hampir otomatis, sisanya perlu penyetelan satu per satu. Jet, heli, panser, dan kapal selam baru dicoba di satu aset masing-masing; pilihan mereka lebih banyak (jet dan heli perlu daftar nama simpul), jadi **belum terbukti** secepat tank.

## Kelemahan

- Letak isi masuk akal dan rapi, bukan salinan aslinya. Letak mesin panser (melintang di hidung) hanya perkiraan. Ruang amunisi, rudal, dan torpedo sengaja bentuk umum saja.
- Tepi potongan sangat dekat kadang berbintik atau bergerigi kecil, di pertemuan dua kulit (mis. geladak luar kapal selam).
- Rotor heli tidak ikut dibelah, jadi satu bilah melintang di depan potongan dari sudut tertentu.
- Dilihat dari kiri, belahan kiri disembunyikan sesudah bergeser supaya tidak menutupi; kedua belahan terlihat dari sisi kanan.
- Pose aset harus netral saat ditukar dengan aktor bongkar. Tokoh awak belum ikut di dalamnya.
- Belum dicoba di adegan motion sungguhan, dan belum diukur di HP asli.

## Keluarga yang masih perlu dibuat

Tank menara ayun/tanpa menara, meriam gerak dan penghancur tank, kendaraan tempur infanteri dan pengangkut berantai, truk dan jip, jet bermesin dua, pesawat baling-baling (tempur, pengebom, angkut), pengebom jet, heli angkut dan heli dua rotor, drone, kapal permukaan (cepat, fregat/perusak, induk, pendarat), kapal selam nuklir, meriam tarik, peluncur rudal. Senjata genggam, bom, peluru, dan ranjau tidak punya ruang: usulnya tidak dibuatkan. Komponen yang kira-kira kurang: turbin uap/gas kapal, mesin V pesawat, reaktor (bentuk umum), ketel, lift hanggar, ruang jaga kapal.

## Daftar komponen

`mesin-v12` (mesin diesel V12), `mesin-kapal-v16` (mesin diesel kapal dengan generator), `mesin-lurus6` (mesin diesel 6 silinder), `mesin-turbofan` (mesin jet turbofan), `mesin-turboshaft` (mesin turbin helikopter), `mesin-bintang` (mesin bintang 9 silinder), `motor-listrik-kapal` (motor listrik penggerak), `transmisi-tank` (transmisi dan rem), `gearbox-truk` (gearbox dan pembagi tenaga), `gardan` (gardan dan as roda), `poros` (poros penggerak), `gearbox-heli` (gearbox rotor utama), `gearbox-sudut` (gearbox rotor ekor), `batang-torsi` (batang torsi (pegas roda)), `peredam` (peredam kejut dan per), `radiator` (radiator dan kipas), `kipas-bundar` (kipas pendingin), `tangki-bbm` (tangki bahan bakar), `tangki-lonjong` (tabung udara bertekanan), `aki` (aki), `pipa-kabel` (pipa dan kabel), `pompa` (pompa), `kotak-elektronik` (kotak elektronik), `rak-elektronik` (lemari elektronik), `pemadam` (tabung pemadam api), `kursi-awak` (kursi awak), `kursi-lipat` (kursi pasukan), `kursi-bulat` (kursi penembak), `kemudi-tank` (kemudi, pedal, dan panel sopir), `kemudi-truk` (setir dan panel sopir), `panel-alat` (panel alat), `radio` (radio), `periskop-dalam` (teropong bidik), `keranjang-menara` (keranjang menara (lantai berputar)), `peti` (peti perbekalan), `ransel` (ransel dan bekal), `pangkal-meriam` (pangkal meriam), `rak-peluru` (rak amunisi), `rak-peluru-rebah` (rak amunisi belakang menara), `drum-peluru` (drum peluru), `kotak-amunisi` (kotak amunisi), `radar-hidung` (radar hidung), `tongkat-kemudi` (tongkat kemudi dan pedal), `kotak-sayap` (balok sayap), `lensa-hidung` (kamera dan alat bidik), `tabung-torpedo` (tabung torpedo), `rak-torpedo` (rak dan torpedo cadangan), `ranjang-susun` (tempat tidur susun), `meja-kendali` (meja kendali dan layar), `meja-peta` (meja peta), `periskop-kapal` (periskop), `baterai-selam` (ruang baterai), `dapur` (dapur kapal).
