# Episode 024 — penutupan produksi aset 3D
**20 model khusus episode 024 tersedia, source reproducible 20/20, Sculta 0.4.7 strict 20/20, loader asli 20/20.** Status produksi mesh: selesai untuk cakupan narasi saat ini dengan reuse pustaka; menunggu Gerbang 1 visual. Tidak ada storyboard/animasi atau scene integration pada batch ini.

## Daftar aset dan cakupan
- Kota: bioskop-rialto, fasad-kafetaria-broadway, gedung-sudut-moderne, fasad-toko-foto-deco, gedung-hotel-bata, gedung-menara-deco-la, gedung-komersial-prewar-la. Revisi sebelumnya dipertahankan. [Catatan kota](kota/REVISI-CLAUDE.md).
- Permukiman/infrastruktur/industri: fasad-rumah-spanish-la42, fasad-rumah-craftsman-la42, barang-lampu-jalan-la42, barang-lampu-jalan-ganda-la42, barang-sirene-kota-la42, gedung-gudang-kilang-la42. [Galeri sipil](ASET-SIPIL.md).
- Batch penutup: tujuh model di bawah. Semua prop generik, bukan identifikasi peralatan aktual peristiwa atau replika fungsional.

| Kebutuhan narasi | Aset khusus 024 | Reuse / catatan |
|---|---|---|
| Kota, blackout, kerumunan | 7 gedung, 2 rumah, 2 lampu jalan, sirene, tiang utilitas | kendaraan-taksi, barang-pagar-putih; karakter seri |
| Pesisir dan industri | gudang servis, tangki industri generik | kapal-selam (representasi generik, bukan identifikasi kapal historis), tangki-bbm opsional |
| Radar dan sorot | kendaraan-radio, konsol radar, lampu sorot | kendaraan komunikasi generik; bukan replika radar aktual. Grafik layar/sinar hanya saat integrasi |
| Adegan historis artileri | siluet dekoratif nonfungsional, untuk bidikan jauh | barang-karung-pasir; bukan replika spesifik atau model operasional |
| Konferensi pers | kamera pers | mr-024-0 / ruang-aula-pers, perabot-podium, perabot-kursi, perabot-meja-kantor |
| Analogi Opa | rumah, tiang utilitas | karakter seri; efek dan aksi nanti |

Aset reuse sudah ada di pustaka dan tidak dimodifikasi; beberapa merupakan legacy (bukan hasil strict baru). Kesesuaian tipe historis, framing dan interaksi akhir perlu persetujuan visual.

## Referensi dan batas
- [National WWII Museum, California searchlight, 1942–44](https://www.ww2online.org/image/night-view-army-searchlight-california) dan [arsip Pershing Square 1941](https://commons.wikimedia.org/wiki/File:Pershing_Square,_1941.jpg): konteks visual era, bukan ukuran terukur.
- [IWM CH15178](https://commons.wikimedia.org/wiki/File:Royal_Air_Force_Radar,_1939-1945._CH15178.jpg): bentuk kabinet layar bulat periode. Panel, warna, ukuran, dan susunan fiktif; tidak ada rangkaian atau parameter operasi.
- Truk, tangki, kamera bellows dan tiang utilitas: interpretasi generik visual periode; detail/ukuran/rear diperkirakan. Siluet artileri adalah bentuk dekoratif solid, bukan desain senjata.
- Tidak ada logo, tanda negara, sistem mekanis/kelistrikan nyata atau layout fasilitas aktual.

## Galeri batch penutup (compiler F/R/T/ISO, kadang ISO belakang menggantikan sudut depan)
### barang-lampu-sorot-la42
![barang-lampu-sorot-la42](prop/barang-lampu-sorot-la42.png)
[GLB](../../assets/forma/barang-lampu-sorot-la42.glb) · [Source](../../assets/forma/src/barang-lampu-sorot-la42.forma)

### kendaraan-radio-la42
![kendaraan-radio-la42](prop/kendaraan-radio-la42.png)
[GLB](../../assets/forma/kendaraan-radio-la42.glb) · [Source](../../assets/forma/src/kendaraan-radio-la42.forma)

### perabot-konsol-radar-la42
![perabot-konsol-radar-la42](prop/perabot-konsol-radar-la42.png)
[GLB](../../assets/forma/perabot-konsol-radar-la42.glb) · [Source](../../assets/forma/src/perabot-konsol-radar-la42.forma)

### barang-tangki-industri-la42
![barang-tangki-industri-la42](prop/barang-tangki-industri-la42.png)
[GLB](../../assets/forma/barang-tangki-industri-la42.glb) · [Source](../../assets/forma/src/barang-tangki-industri-la42.forma)

### barang-tiang-utilitas-la42
![barang-tiang-utilitas-la42](prop/barang-tiang-utilitas-la42.png)
[GLB](../../assets/forma/barang-tiang-utilitas-la42.glb) · [Source](../../assets/forma/src/barang-tiang-utilitas-la42.forma)

### barang-kamera-pers-la42
![barang-kamera-pers-la42](prop/barang-kamera-pers-la42.png)
[GLB](../../assets/forma/barang-kamera-pers-la42.glb) · [Source](../../assets/forma/src/barang-kamera-pers-la42.forma)

### barang-siluet-meriam-la42
![barang-siluet-meriam-la42](prop/barang-siluet-meriam-la42.png)
[GLB](../../assets/forma/barang-siluet-meriam-la42.glb) · [Source](../../assets/forma/src/barang-siluet-meriam-la42.forma)

## Rebuild
```bash
node tools/forma/kit-prop-la42.mjs
FORMA=/path/to/sculta-wrapper node tools/forma-build.mjs "$(grep -v '^#' motion/pustaka/glb-eps024-lengkap.txt | paste -sd, -)"
```
Semua source dari 5 generator (kit-teater, kit-kota-la42, kit-gedung-la42, kit-sipil-la42, kit-prop-la42) diregenerasi dan diperiksa SHA-256 sama dengan source sebelumnya. Build gabungan 20 ok, 0 gagal. Tidak memakai no-strict untuk 20 aset ini.

## QA teknis
Uji GLB menggunakan GLTFLoader r128, formaAktor, formaDandani, formaSiap asli; adapter kanvas Node hanya untuk tekstur/teks, tidak merender piksel. Hasil: 20/20 termuat, semua vertex position finite, bounds finite, tapak y=0 (toleransi pembulatan), kontrol lampu pada 4 prop berubah numerik 0→2,1, pivot dekoratif kepala lampu terkonfigurasi, 141 setup kamera finite. Laporan numerik: [QA-TEKNIS.md](QA-TEKNIS.md).
```bash
THREE_R128=/path/to/three-r128/build/three.js node qa/eps024/qa-loader.cjs
```
Compiler previews batch penutup diperiksa visual, sambungan bumper, mount kamera, lensa gelap dan sambungan siluet dikoreksi. Render native visual belum dijalankan: skill Motion-format berlisensi tidak tersedia pada workspace. Tidak menyatakan Gerbang 1 lulus.

## Fixture seluruh aset (untuk nanti)
```bash
GLB_UJI=motion/pustaka/glb-eps024-lengkap.txt UJI_JS=motion/pustaka/uji-eps024-lengkap.js motion/tools/uji-aset.sh 002-ghost-army forma
```
141 setup: ¾ depan/belakang, atap, senja mati/nyala, dua detail tiap model, satu pose pivot. Semua efek layar, aset lama dan episode lain tetap tidak berubah. Tidak ada merge atau PR.
