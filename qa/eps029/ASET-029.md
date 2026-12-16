# 029 — Football War: aset stadion dan lingkungan sipil
Base Claude e56b530. Episode tetap HOLD (user 5 Des 2026); tidak mengubah EPISODES.md, meta.json, narasi, VO, story, renderer atau efek layar. 11 model baru, menunggu Gerbang 1 visual.

## Inventaris
| Kelompok | Aset baru | Reuse / batas |
|---|---|---|
| Stadion | Tribun beton terbuka, tribun beratap, bola kulit, gawang, lampu stadion, papan skor | Modul generik, bukan rekonstruksi stadion pertandingan. Rumput, penonton, skor/teks dan aksi saat integrasi. |
| Pertanian dan pengungsian | Rumah adobe, rumah papan, jagung, papan pengumuman | fasad-adobe, fasad-adobe2, barang-gerobak, barang-karung, barang-karung-rebah; karakter dan medan dari scene. |
| Diplomasi | Palu sidang | mr-029-0, perabot-meja-rapat, perabot-telepon, perabot-meja-kantor. |
| Analogi | Bola dan rumah miniatur dapat direuse | barang-jerigen sudah tersedia; tidak memproduksi perangkat atau efek baru. |
| Narasi konflik | Tidak ada model persenjataan baru | Pesawat generik yang tersedia di pustaka; visual aksi belum dikerjakan. |

## Acuan dan batas interpretasi
- [Fundación ICA, foto udara 1966–1968](https://artsandculture.google.com/asset/estadio-azteca-compa%C3%B1ia-mexicana-aerofoto/3AFqaBQr-Mv7Ag) dan [foto stadion 1966](https://www.eluniversal.com.mx/galeria/metropoli/cdmx/2016/05/28/la-ciudad-en-el-tiempo-estadio-azteca-50-anos/): tribun berlapis, beton, bagian terbuka dan beratap. Modul generik, bukan layout lokasi aktual.
- [National Football Museum, 1966](https://nationalfootballmuseum.com/stories/when-football-came-home-the-60th-anniversary-of-1966/) dan [arsip bola FIFA](https://inside.fifa.com/tournaments/mens/worldcup/1970mexico/news/telstar-story-fifa-world-cup-ball-3073424): bola kulit berpanel merupakan ciri periode. Pola jahitan dan warna model adalah interpretasi, bukan bola pertandingan 1969 yang teridentifikasi.
- [Foto rumah Honduras, Agustus 1961](https://prahadigital.org/s/flmm_en/item?uid=a9c51b45-2927-11ef-a756-0242ac190002): rumah kayu bertiang, jendela dua daun, atap pelana. Rumah adobe beratap genteng generik sesuai arsitektur pedesaan; ukuran, warna, sisi belakang dan detail servis diperkirakan.
- Jagung, gawang, palu, papan dan lampu: bentuk generik; tanpa merek, logo atau bendera. Panel teks kosong untuk hias engine. Tidak ada klaim replika 1:1.

## Galeri compiler (depan, kanan, atas, ISO)
### tribun-stadion-1969
![tribun-stadion-1969](sepakbola/tribun-stadion-1969.png)
[GLB](../../assets/forma/tribun-stadion-1969.glb) · [Source](../../assets/forma/src/tribun-stadion-1969.forma)

### tribun-stadion-atap-1969
![tribun-stadion-atap-1969](sepakbola/tribun-stadion-atap-1969.png)
[GLB](../../assets/forma/tribun-stadion-atap-1969.glb) · [Source](../../assets/forma/src/tribun-stadion-atap-1969.forma)

### barang-bola-kulit-1969
![barang-bola-kulit-1969](sepakbola/barang-bola-kulit-1969.png)
[GLB](../../assets/forma/barang-bola-kulit-1969.glb) · [Source](../../assets/forma/src/barang-bola-kulit-1969.forma)

### barang-gawang-sepakbola-klasik
![barang-gawang-sepakbola-klasik](sepakbola/barang-gawang-sepakbola-klasik.png)
[GLB](../../assets/forma/barang-gawang-sepakbola-klasik.glb) · [Source](../../assets/forma/src/barang-gawang-sepakbola-klasik.forma)

### menara-lampu-stadion-klasik
![menara-lampu-stadion-klasik](sepakbola/menara-lampu-stadion-klasik.png)
[GLB](../../assets/forma/menara-lampu-stadion-klasik.glb) · [Source](../../assets/forma/src/menara-lampu-stadion-klasik.forma)

### barang-papan-skor-stadion
![barang-papan-skor-stadion](sepakbola/barang-papan-skor-stadion.png)
[GLB](../../assets/forma/barang-papan-skor-stadion.glb) · [Source](../../assets/forma/src/barang-papan-skor-stadion.forma)

### fasad-rumah-adobe-honduras
![fasad-rumah-adobe-honduras](sepakbola/fasad-rumah-adobe-honduras.png)
[GLB](../../assets/forma/fasad-rumah-adobe-honduras.glb) · [Source](../../assets/forma/src/fasad-rumah-adobe-honduras.forma)

### fasad-rumah-papan-honduras
![fasad-rumah-papan-honduras](sepakbola/fasad-rumah-papan-honduras.png)
[GLB](../../assets/forma/fasad-rumah-papan-honduras.glb) · [Source](../../assets/forma/src/fasad-rumah-papan-honduras.forma)

### tanaman-jagung-dewasa
![tanaman-jagung-dewasa](sepakbola/tanaman-jagung-dewasa.png)
[GLB](../../assets/forma/tanaman-jagung-dewasa.glb) · [Source](../../assets/forma/src/tanaman-jagung-dewasa.forma)

### barang-palu-sidang-klasik
![barang-palu-sidang-klasik](sepakbola/barang-palu-sidang-klasik.png)
[GLB](../../assets/forma/barang-palu-sidang-klasik.glb) · [Source](../../assets/forma/src/barang-palu-sidang-klasik.forma)

### barang-papan-pengumuman-desa
![barang-papan-pengumuman-desa](sepakbola/barang-papan-pengumuman-desa.png)
[GLB](../../assets/forma/barang-papan-pengumuman-desa.glb) · [Source](../../assets/forma/src/barang-papan-pengumuman-desa.forma)

## Build dan QA
```bash
node tools/forma/kit-sepakbola-029.mjs
FORMA=/path/to/sculta-wrapper node tools/forma-build.mjs "$(paste -sd, motion/pustaka/glb-sepakbola-029.txt)"
THREE_R128=/path/to/three-r128/build/three.js node qa/eps029/qa-loader.cjs
```
Strict 11/11, source reproducible 11/11, loader asli 11/11. Vertex dan bounds finite; tapak y=0. Lampu berubah 0→2.1, part net tersedia, pivot palu numerik valid. Semua preview compiler dilihat; daun jagung diperhalus dengan loft dan garis papan rumah dibersihkan dari bukaan. [QA teknis](QA-TEKNIS.md).

```bash
GLB_UJI=motion/pustaka/glb-sepakbola-029.txt UJI_JS=motion/pustaka/uji-sepakbola-029.js motion/tools/uji-aset.sh 002-ghost-army forma
```
78 setup kamera valid secara numerik, belum potret native karena skill Motion-format berlisensi tidak tersedia. QA loader memakai adapter kanvas Node tanpa renderer. Gerbang 1 dan status hold tetap pending.
