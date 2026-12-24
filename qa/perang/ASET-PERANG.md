# Stok aset perang (74 benda)

Dibuat 24 Des 2026 untuk adegan perang umum, belum terikat episode. Status: **belum disetujui user**, belum dipasang ke episode.

## Berkas
- Generator: `tools/forma/kit-kendaraan-perang.mjs` (15), `kit-medan-perang.mjs` (27), `kit-kamp-perang.mjs` (32). Header tiap kit mencatat ukuran, part, dan sumbu.
- Daftar pakai: `tools/forma/stok-perang.mjs` (nama, `halus`, `poros`, `anak`, batas gerak). Isinya bisa langsung masuk ke opsi `formaAktor`.
- Pustaka jalur B: `motion/pustaka/glb-perang.txt`. Untuk satu adegan ambil yang dipakai saja (seluruhnya sekitar 22 MB).
- Sesudah kompilasi ulang jalankan `node tools/forma/ringkas-glb.mjs <kunci>`: membuang catatan penyunting Sculta, bentuk tetap.
- Halaman lihat-lihat: `node tools/forma/gudang-aset.mjs --orang <tentara.json>` → `dist/gudang-aset/`. Data tentara: `node tools/tripo/beku-tentara.cjs <galeri.html> amerika44-10 <tentara.json>`.

## Yang sudah dicek
- Kompilasi `--strict` 74/74.
- Potret depan dan belakang tiap benda dengan material asli `motion/kit/forma.js`, bersama tentara 1,75 m. Bagian gerak dipotret di ujung geraknya.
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
- Rantai tank tidak berjalan: untuk tank melaju putar rodanya, beri debu, hindari close-up rantai.
- Kaca truk, ambulans, dan helikopter gelap: sopirnya tidak kelihatan.
- `kapal-pendarat`: di laut turunkan sekitar 0,75 m.
- `puing-tumpuk` dan `parit-gua` punya bagian di bawah tanah: jangan ditaruh di lantai tipis.
- `benteng-batu-kolonial`: baloknya masih rapi, dan tangga kayunya ikut di tiap modul.
- `panji-polos`: jangan diayun jauh ke belakang, kainnya dekat dengan tiang.
