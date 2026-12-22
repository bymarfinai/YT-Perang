# Episode 032 — Lowongan pemecah sandi lewat TTS
Base Claude 0aa8af8. Produksi aset saja; naskah dan story asli di episodes/032-lowongan-sandi-tts. Tidak mengubah scene, status, efek layar atau VO.

## Inventaris
- `gedung-bletchley-park`: 621 part
- `barang-bilik-telepon-london`: 89 part
- `barang-mesin-enigma`: 165 part
- `barang-stopwatch-klasik`: 69 part
- `barang-pensil-kayu`: 8 part
- `barang-tumpuk-koran`: 27 part
- `barang-lapak-koran-london`: 31 part
- `perabot-meja-tes-1940`: 15 part
- `barang-surat-bersegel`: 6 part

Reuse: fasad-eropa, fasad-eropa2, fasad-ceko2, fasad-barak-kayu, mr-032-0, perabot-jam-dinding, perabot-meja-kantor, perabot-kursi, perabot-lampu-meja, map-rahasia, kota-lampu. Grid TTS yang berubah dan huruf animasi tetap scene; tidak merekonstruksi koran asli atau alat cipher fungsional.

## Referensi visual
- [Art Fund — mansion Bletchley Park](https://www.artfund.org/explore/museums-and-galleries/bletchley-park), [Historic England](https://historicengland.org.uk/listing/the-list/list-entry/1125409): bata, kubah hijau, gable, oriel, lengkung, cerobong; ukuran dan bagian belakang/samping perkiraan. Bukan survei 1:1.
- [Science Museum Group — K6](https://collection.sciencemuseumgroup.org.uk/objects/co33578/post-office-telephone-kiosk-no-6-1936-1968), [Historic England K6](https://historicengland.org.uk/listing/the-list/list-entry/1421434): 2,4 m, kotak merah, kubah dangkal, kisi; lambang ditiadakan.
- [Science Museum Group — Enigma](https://collection.sciencemuseumgroup.org.uk/objects/co35752/three-ring-enigma-cypher-machine-in-oak-wood-transit-case-enigma-machine): casing kayu, keyboard, lampboard, tutup. Visual nonfungsional, ukuran perkiraan.
- [Science Museum Group stopwatch](https://collection.sciencemuseumgroup.org.uk/objects/co430574/stopwatch-by-omega): bentuk mekanis umum, referensi lebih muda dari 1942; bukan model historis tertentu.
- [IWM London 1941](https://commons.wikimedia.org/wiki/File:London_in_the_Spring_of_1941-_Everyday_Life_in_London,_England_D2955.jpg), [London Museum](https://www.londonmuseum.org.uk/collections/v/object-795258/evening-star-newspaper-seller/): pedagang koran; lapak generik. Teks koran fiktif.
- [Foto kelas 1940](https://scholarworks.uni.edu/mplsphotos/81/): meja kayu; pensil, surat bersegel adalah properti generik.

## Rebuild
```sh
node tools/forma/kit-teka-teki-032.mjs
FORMA=/path/sculta node tools/forma-build.mjs gedung-bletchley-park,barang-bilik-telepon-london,barang-mesin-enigma,barang-stopwatch-klasik,barang-pensil-kayu,barang-tumpuk-koran,barang-lapak-koran-london,perabot-meja-tes-1940,barang-surat-bersegel
```
Final: 9 model, 1031 part, strict/reproducible/loader 9/9; 60 setup kamera numerik. Preview Sculta diperiksa semua; mansion dan K6 direvisi (atap, transom), posisi tulisan lapak diperbaiki. Fixture depan/belakang/atas/senja, dua detail tiap model; nyala dan part khusus. Hias di forma.js, hanya tambahan khusus 032. Native visual dan verifikasi piksel tulisan belum dilakukan. Menunggu Gerbang 1 reviewer. [QA](QA-TEKNIS.md) · [Preview](PREVIEW.md).
