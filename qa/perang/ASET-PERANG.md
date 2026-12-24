# Stok aset perang (74 benda)

Dibuat 24 Des 2026 untuk adegan perang umum, belum terikat episode. Status: **belum disetujui user**, belum dipasang ke episode.

## Berkas
- Generator: `tools/forma/kit-kendaraan-perang.mjs` (15), `kit-medan-perang.mjs` (27), `kit-kamp-perang.mjs` (32). Header tiap kit mencatat ukuran, part, dan sumbu.
- Daftar pakai: `tools/forma/stok-perang.mjs` (nama, `halus`, `poros`, `anak`, batas gerak). Isinya bisa langsung masuk ke opsi `formaAktor`.
- Pustaka jalur B: `motion/pustaka/glb-perang.txt`. Untuk satu adegan ambil yang dipakai saja (seluruhnya sekitar 40 MB, termasuk interior).
- Sesudah kompilasi ulang jalankan `node tools/forma/ringkas-glb.mjs <kunci>`: membuang catatan penyunting Sculta, bentuk tetap.
- Halaman lihat-lihat: `node tools/forma/gudang-aset.mjs --orang <tentara.json> --duduk <tentara-duduk.json>` → `dist/gudang-aset/`. Data tentara: `node tools/tripo/beku-tentara.cjs <galeri.html> amerika44-10 <tentara.json>` (duduk, semua gaya jok: ganti gerak dengan `--duduk`; galerinya butuh `--klip tripo:idle,tripo:sit,⚔angkat-bidik-tembak`).

## Tekstur (24 Des 2026)
- Lembar gambar: `lembar-luar-1.jpg` sampai `lembar-luar-3.jpg` (74 bagian luar), `lembar-dalam.jpg` (interior dari kamera dalam), `lembar-banding.jpg` (atas = sebelum, bawah = sesudah tekstur).
- Uji di mesin video: `motion/pustaka/uji-perang.js`. Uji jalan 11 kendaraan: `motion/tools/uji-medan.cjs`, semua lulus.
- Semua 107 berkas bertekstur sendiri (warna, kasar/logam/oklusi, normal) lewat `tools/forma/tanam-tekstur.py`, 1024–2048 px. Aturannya di `tools/forma/PANDUAN-ASET.md` §3b.
- Urutan kalau bentuknya diubah: kit → `forma-build` → `tanam-tekstur`. Kompilasi ulang menghapus tekstur. `ringkas-glb` tidak perlu lagi: `tanam-tekstur` sudah membuang catatan Sculta.
- Opsi `halus`, `cat`, dan `warna` di `formaAktor` tidak berpengaruh ke bagian bertekstur; `poros`, `anak`, `isi`, `jalan`, `malam`, dan `lampu` tetap jalan.

## Interior (33 benda)
Kendaraan, bangunan, tenda, parit, dan pos jaga punya isi lengkap di berkas terpisah (`isi` di stok-perang.mjs; akhiran `-dalam` atau `-isi`). `jip-40` dan `motor-gandeng` terbuka, jadi isinya di berkas utama.

```js
const s = STOK.find(x => x.kunci === 'truk-militer-kanvas');
const truk = formaAktor(s.kunci, { halus: s.halus, kotor: s.kotor, poros: s.poros, anak: s.anak, isi: s.isi });
formaBuka(truk, s.buka);          // tampilan potong: atap, dinding, atau kulit tank disembunyikan; formaBuka(truk, s.buka, false) = tutup lagi
s.titik.duduk[0]                  // [x, y, z, ry, peran]; y = permukaan dudukan. berdiri: y = lantai. rebah: y = alas. kamera: [dari xyz, ke xyz]
```
- Kedua kunci (`s.kunci` dan `s.isi`) harus ada di glb.txt episode. Adegan jauh cukup luarnya saja.
- Bagian isi yang ikut bergerak (meriam di menara, pintu) otomatis ikut part luarnya.
- Ruang dalam agak gelap: beri lampu di part `lampu` atau dekat kamera.
- Kaca bening = bahan `clearglass`.

Tinggi ruang: ambulans dan helikopter 1,98 m (petugas medis dan penembak pintu bisa berdiri), bunker 2 m dengan ranjang 1,95 m. Yang tetap sempit: gardu portal (satu orang), tenda prajurit (hanya rebah), tank (helm awak 1,5–4 cm di bawah palka tertutup).

### Awak duduk
Tinggi jok berbeda tiap kendaraan, jadi pose `tripo:sit` saja membuat kaki menembus lantai. Gaya duduk ada di `titik.duduk[i][5]` (kosong = kursi biasa):
```js
pasangKlip('tripo:sit');                       // badan atas
const d = s.titik.duduk[0];                    // [x, y, z, ry, peran, gaya]
GL.duduk(R, d[5] || 'kursi', yJokDunia);       // kaki ditata ke lantai kendaraan, tangan ke setir/setang kalau ada
```

## Kendaraan di tanah tidak rata (`motion/kit/medan.js`)
Kit kita sendiri, dipakai sesudah `forma.js`. Semuanya fungsi waktu t, jadi hasil render sama setiap kali.
```js
const MD = medanTempur({ w: 60, d: 40, benih: 7, kawah: [[x, z, jari, dalam]], jalan: [[x, z], …], datar: [[x, z, w, d, ry]] });
adegan.add(MD.grup);                           // datar = alas rata untuk bangunan, tenda, parit
const tank = formaAktor(k, { …, jalan: true });   // jalan: true = sepatu rantai bisa berjalan
const L = lajuKendaraan(tank, MD, { lintasan: [[x, z], …], laju: 3 });   // melambat sendiri di tanah kasar
const J = MD.jejak(L); adegan.add(J);          // bekas roda; rumput yang terlindas rebah
L.pose(t); J.sampai(t);                        // tiap frame
MD.taruh(benda, x, z, ry, { condong, benam }); // benda diam ikut miring
```
- Roda naik-turun sendiri-sendiri, rantai mengikuti roda dan permukaan tanah, badan bertumpu kalau perutnya kena bibir kawah.
- Tentara di tanah miring: `GL.pijakMedan(R, MD.tinggi, …)`, lihat `docs/GERAK-3D.md`.
- Rantai saja tanpa medan: `poseTrek(trek, jarak, [])`.
- Uji angka: `node motion/tools/uji-medan.cjs [kunci,…] [--benih n] [--foto folder]`. Contoh yang bisa diputar: `node tools/forma/medan-tempur.mjs --duduk <duduk.json>` → `dist/medan-tempur/`.

## Yang sudah dicek
- Kompilasi `--strict` 74/74.
- Potret depan dan belakang tiap benda dengan material asli `motion/kit/forma.js`, bersama tentara 1,75 m. Interior dipotret dari kamera dalam dan dengan awak di titik duduk/berdiri. Bagian gerak dipotret di ujung geraknya.
- 11 kendaraan darat di medan berlubang: `uji-medan.cjs` lulus 11/11 (benih bawaan), kaki tentara jalan di medan itu tembus tanah paling banyak 0,4 cm.
- Kaki dan tangan awak duduk di 11 kendaraan, dilihat dari luar dan dengan kulit terbuka.
- Bentuk dari ciri umum tiap jenis (perkiraan artistik), bukan salinan satu foto. Tanpa lambang, tulisan, angka, bendera, atau palang merah.

## Belum dicek
- Adegan motion sungguhan dengan efek layar seri (butuh skill motion-format).
- Sambungan berjajar `benteng-pagar-kayu`, `benteng-batu-kolonial`, `pagar-kayu-rusak`, `rintangan-bambu-runcing`, dan jembatan. Sambungan parit sudah dicoba.

## Modul sambung (sumbu x)
| Panjang | Aset |
|---|---|
| 3 m | tembok-karung-lurus |
| 4 m | parit-lurus, parit-gua, benteng-pagar-kayu, pagar-kayu-rusak, rintangan-bambu-runcing |
| 5 m | gerbang-benteng-kayu |
| 6 m | jembatan-kayu-darurat, benteng-batu-kolonial |
| 9 m | jembatan-hancur |

Parit belok: `parit-belok` ujung di (−3, 0) dan (0, +3), modul berikutnya diputar +90°. `parit-belok-dalam` ujung di (−3, 0) dan (0, −3), modul berikutnya −90°.

## Kekurangan yang diketahui
- `setengah-rantai`: di satu medan uji (benih 21) rantainya selip 13%, batasnya 12%. Tidak terlihat dari jarak sedang.
- Tank di bibir kawah curam: sebagian sepatu rantai menggantung sampai 27 cm (wajar, rantai aslinya juga begitu).
- `heli-angkut-68`: pintu ditutup penuh hanya kalau senapan pintunya dilipat dulu (mgl y −1,57, mgr y +1,57).
- `panser-roda`: laras menunduk penuh sambil menghadap depan nyaris menyentuh gagang palka (sisa ±1,4 cm, belum diuji).
- Air, lumpur basah, dan debu roda belum ada di `medan.js`.
- `kapal-pendarat`: di laut turunkan sekitar 0,75 m.
- `puing-tumpuk` dan `parit-gua` punya bagian di bawah tanah: jangan ditaruh di lantai tipis.
- `benteng-batu-kolonial`: kalau disambung, pasang interiornya di satu modul saja (tangga dan barang atas tembok ikut di sana).
