# 027 — aset perkeretaapian dan industri
Status: 10 model baru selesai strict compile, 10/10 source reproducible, 10/10 loader asli, menunggu Gerbang 1 visual. Base Claude `68d3b68`; khusus episode 027. Tidak ada perubahan scene, storyboard, animasi atau efek layar.

## Inventaris dan batas produksi
| Kelompok visual | Aset baru | Reuse / batas |
|---|---|---|
| Transportasi rel | Rel tunggal generik, lokomotif uap, tender, gerbong barang kosong | Tidak merekonstruksi lokasi, jalur khusus atau operasi persenjataan |
| Bengkel dan lingkungan | Bengkel bata, gantri industri dekoratif, tenda kanvas | Hangar, fasad-bunker, menara-kontrol, barang-karung-pasir, barang-peti, barang-palet, barang-drum tersedia |
| Perbandingan dan analogi | Sedan era 1930-an, jam meja | truk-30, barang-kardus, perabot-meja-kantor, pesawat generik dan karakter seri tersedia |
| Objek utama | Miniatur pameran kereta meriam stylized pada alas | Bentuk nonfungsional, monolit tertutup, bukan replika Gustav terukur; tidak ada mekanisme, bore, amunisi atau spesifikasi. Adegan close-up teknis tidak tercakup. |

Aset reuse tidak dibangun ulang atau diklaim strict baru. Environment, penempatan, teks, aksi dan efek adalah lingkup integrasi berikutnya. Miniatur dibuat untuk visual edukatif skala meja, bukan pengganti 1:1. Warna, dimensi, sisi belakang dan detail yang tidak terlihat adalah perkiraan artistik.

## Acuan
- [Foto lokomotif di bengkel, 1938](https://commons.wikimedia.org/wiki/File:01_046_RAW_Nied_1938.jpg): motif visual boiler bundar, kabin, cerobong, roda besar. Model generik, bukan identifikasi tipe historis.
- [Arsip gerbong datar](https://commons.wikimedia.org/wiki/Category:Flat_railway_wagons_of_Germany): lantai terbuka, sasis dan roda. Tidak membuat gerbong muatan persenjataan.
- [Sedan 1938, The Henry Ford](https://www.thehenryford.org/collections/explore/artifact/136805?AssetId=THF201210): bentuk sedan periode, kap, fender dan kabin, tanpa merek.
- Bengkel, gantri, tenda, tender, jam dan miniatur adalah desain generik sesuai periode. Tidak diklaim rekonstruksi foto 1:1 atau gambar teknik.

## Galeri 4 sudut (compiler, bukan studio native)
### barang-rel-kereta-klasik
![barang-rel-kereta-klasik](kereta/barang-rel-kereta-klasik.png)
[GLB](../../assets/forma/barang-rel-kereta-klasik.glb) · [Source](../../assets/forma/src/barang-rel-kereta-klasik.forma)

### kendaraan-lokomotif-uap-klasik
![kendaraan-lokomotif-uap-klasik](kereta/kendaraan-lokomotif-uap-klasik.png)
[GLB](../../assets/forma/kendaraan-lokomotif-uap-klasik.glb) · [Source](../../assets/forma/src/kendaraan-lokomotif-uap-klasik.forma)

### kendaraan-tender-uap-klasik
![kendaraan-tender-uap-klasik](kereta/kendaraan-tender-uap-klasik.png)
[GLB](../../assets/forma/kendaraan-tender-uap-klasik.glb) · [Source](../../assets/forma/src/kendaraan-tender-uap-klasik.forma)

### kendaraan-gerbong-datar-klasik
![kendaraan-gerbong-datar-klasik](kereta/kendaraan-gerbong-datar-klasik.png)
[GLB](../../assets/forma/kendaraan-gerbong-datar-klasik.glb) · [Source](../../assets/forma/src/kendaraan-gerbong-datar-klasik.forma)

### kendaraan-sedan-1930
![kendaraan-sedan-1930](kereta/kendaraan-sedan-1930.png)
[GLB](../../assets/forma/kendaraan-sedan-1930.glb) · [Source](../../assets/forma/src/kendaraan-sedan-1930.forma)

### gedung-bengkel-kereta-klasik
![gedung-bengkel-kereta-klasik](kereta/gedung-bengkel-kereta-klasik.png)
[GLB](../../assets/forma/gedung-bengkel-kereta-klasik.glb) · [Source](../../assets/forma/src/gedung-bengkel-kereta-klasik.forma)

### barang-derek-gantri-industri
![barang-derek-gantri-industri](kereta/barang-derek-gantri-industri.png)
[GLB](../../assets/forma/barang-derek-gantri-industri.glb) · [Source](../../assets/forma/src/barang-derek-gantri-industri.forma)

### barang-tenda-kanvas-klasik
![barang-tenda-kanvas-klasik](kereta/barang-tenda-kanvas-klasik.png)
[GLB](../../assets/forma/barang-tenda-kanvas-klasik.glb) · [Source](../../assets/forma/src/barang-tenda-kanvas-klasik.forma)

### perabot-jam-meja-klasik
![perabot-jam-meja-klasik](kereta/perabot-jam-meja-klasik.png)
[GLB](../../assets/forma/perabot-jam-meja-klasik.glb) · [Source](../../assets/forma/src/perabot-jam-meja-klasik.forma)

### barang-miniatur-kereta-meriam
![barang-miniatur-kereta-meriam](kereta/barang-miniatur-kereta-meriam.png)
[GLB](../../assets/forma/barang-miniatur-kereta-meriam.glb) · [Source](../../assets/forma/src/barang-miniatur-kereta-meriam.forma)

## Rebuild dan uji
```bash
node tools/forma/kit-perkeretaapian-027.mjs
FORMA=/path/to/sculta-wrapper node tools/forma-build.mjs "$(paste -sd, motion/pustaka/glb-kereta-027.txt)"
THREE_R128=/path/to/three-r128/build/three.js node qa/eps027/qa-loader.cjs
```
Sculta 0.4.7: strict 10/10, tanpa no-strict. Source SHA-256 reproducible 10/10. GLTFLoader r128 + formaAktor, formaDandani, formaSiap asli: 10/10, vertex finite, tapak y=0. Lampu sedan/lokomotif 2/2 berubah intensitas; pivot dua jarum jam 2/2 valid secara numerik; 71 konfigurasi kamera finite. Adapter kanvas Node hanya untuk pengujian teknis, bukan render. [QA teknis](QA-TEKNIS.md).

```bash
GLB_UJI=motion/pustaka/glb-kereta-027.txt UJI_JS=motion/pustaka/uji-kereta-027.js motion/tools/uji-aset.sh 002-ghost-army forma
```
Fixture: ¾ depan/belakang, atas, senja mati/nyala, dua detail tiap model dan pose jarum jam; belum dirender karena skill Motion-format berlisensi tidak tersedia di workspace. Potret compiler dilihat untuk setiap model; seam sedan, ujung bracing gantri dan part jarum jam disesuaikan. Tidak mengklaim lolos Gerbang 1.
