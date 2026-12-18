# 024 — LA 1942, batch aset sipil tambahan
Status: enam model baru telah dikompilasi strict (Sculta 0.4.7, 6/6). Aset terdahulu tidak diubah. Menunggu Gerbang 1; belum ada render studio native.
## Referensi dan batas rekonstruksi
- Spanish Colonial Revival dan Craftsman: [Historic Places LA](https://hpla.lacity.org/report/b5ecb729-7f52-4742-a864-86bc95a65fd6), [SurveyLA](https://planning.lacity.gov/preservation-design/historic-resources-survey). Dua rumah generik dengan atap, serambi, bukaan, dan utilitas berbeda; bukan bangunan pada alamat tertentu.
- Lampu jalan: [arsip Water and Power](https://waterandpower.org/museum/Early_Bureau_of_Power_and_Light_Streetlights_Page_2.html), [LA Bureau of Street Lighting](https://www.lalights.lacity.org/about/history.html). Tiang ornamental tunggal dan ganda, prop generik, bukan replika persis.
- Sirene: siluet tiang peringatan sipil generik, bukan model mekanisme fungsional. Gudang kilang: bangunan servis industri generik, tanpa tata letak fasilitas aktual. Ukuran, warna, detail belakang dan atap diperkirakan.
## Rebuild
```bash
node tools/forma/kit-sipil-la42.mjs
FORMA=/path/to/sculta-wrapper node tools/forma-build.mjs fasad-rumah-spanish-la42,fasad-rumah-craftsman-la42,barang-lampu-jalan-la42,barang-lampu-jalan-ganda-la42,barang-sirene-kota-la42,gedung-gudang-kilang-la42
```
## Preview compiler (depan, kanan, atas, ISO; sebagian objek memakai ISO belakang pada slot depan)
### fasad-rumah-spanish-la42
![fasad-rumah-spanish-la42](sipil/fasad-rumah-spanish-la42.png)
[GLB](../../assets/forma/fasad-rumah-spanish-la42.glb) · [Source](../../assets/forma/src/fasad-rumah-spanish-la42.forma)

### fasad-rumah-craftsman-la42
![fasad-rumah-craftsman-la42](sipil/fasad-rumah-craftsman-la42.png)
[GLB](../../assets/forma/fasad-rumah-craftsman-la42.glb) · [Source](../../assets/forma/src/fasad-rumah-craftsman-la42.forma)

### barang-lampu-jalan-la42
![barang-lampu-jalan-la42](sipil/barang-lampu-jalan-la42.png)
[GLB](../../assets/forma/barang-lampu-jalan-la42.glb) · [Source](../../assets/forma/src/barang-lampu-jalan-la42.forma)

### barang-lampu-jalan-ganda-la42
![barang-lampu-jalan-ganda-la42](sipil/barang-lampu-jalan-ganda-la42.png)
[GLB](../../assets/forma/barang-lampu-jalan-ganda-la42.glb) · [Source](../../assets/forma/src/barang-lampu-jalan-ganda-la42.forma)

### barang-sirene-kota-la42
![barang-sirene-kota-la42](sipil/barang-sirene-kota-la42.png)
[GLB](../../assets/forma/barang-sirene-kota-la42.glb) · [Source](../../assets/forma/src/barang-sirene-kota-la42.forma)

### gedung-gudang-kilang-la42
![gedung-gudang-kilang-la42](sipil/gedung-gudang-kilang-la42.png)
[GLB](../../assets/forma/gedung-gudang-kilang-la42.glb) · [Source](../../assets/forma/src/gedung-gudang-kilang-la42.forma)

## Native fixture (belum dieksekusi)
```bash
GLB_UJI=motion/pustaka/glb-sipil-la42.txt UJI_JS=motion/pustaka/uji-sipil-la42.js motion/tools/uji-aset.sh 002-ghost-army forma
```
42 bidikan direncanakan: ¾ depan/belakang, atas, senja nyala/padam, dua close-up per aset. Lampu kecil diberi part lamps, kontrol melalui kotaNyala. Tidak ada perubahan efek layar, scene, animasi, renderer atau aset lama.
