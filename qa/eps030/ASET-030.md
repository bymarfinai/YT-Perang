# Episode 030 — Operation Paperclip / produksi aset
Base Claude `e56b530`. Naskah aktual: `episodes/030-operation-paperclip/narasi.txt`, storyboard lama `story.js`. Tidak ada perubahan scene, narasi, VO, renderer, efek layar, status episode, atau branch lain.

## Inventaris
- `roket-saturnus-pajangan`: 90 pernyataan bagian.
- `wahana-modul-bulan`: 96 pernyataan bagian.
- `menara-pameran-angkasa`: 220 pernyataan bagian.
- `fasad-reruntuhan-eropa-1945`: 390 pernyataan bagian.
- `terowongan-industri-lengkung`: 100 pernyataan bagian.
- `barang-gangway-kapal-klasik`: 56 pernyataan bagian.
- `perabot-timbangan-klasik`: 22 pernyataan bagian.
- `barang-lilin-peringatan`: 9 pernyataan bagian.
- `barang-paspor-klasik`: 12 pernyataan bagian.
- `barang-klip-kertas`: 58 pernyataan bagian.
- `barang-stempel-kayu`: 6 pernyataan bagian.

Reuse yang ada pada base: kapal-kargo, dermaga-kayu, kota-lampu, fasad-eropa, fasad-eropa2, mr-030-0, perabot-meja-kantor, map-rahasia, map-terbuka, perabot-lampu-meja, barang-peti, barang-tangga. Karakter, air, bulan, asap, bayangan, pembengkokan penggaris, teks dokumen, dan animasi tetap tanggung jawab scene. Tidak membuat model V-2 baru; visual historis dapat memakai siluet nonteknis yang sudah ada pada story. Tidak mengubah prop legacy.

## Referensi
- [Smithsonian Saturn V](https://www.si.edu/object/nasm_A19790128000), [NASA Apollo 11](https://www.nasa.gov/mission/apollo-11/), [NASA galeri Apollo 11](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/images11.html): siluet, blok putih-hitam, menara merah, modul Bulan bersegi, kaki dan tangga. Semua model berupa eksterior artistik nonfungsional, bukan ukuran teknik, tidak ada mekanisme internal.
- [LOC reruntuhan Berlin](https://www.loc.gov/item/94509443/), [National WWII Museum](https://www.ww2online.org/image/war-damaged-buildings-postwar-germany-7): bukaan kosong, pasangan bata dan puing; bukan rekonstruksi lokasi.
- [LOC gangway 1942](https://www.loc.gov/item/2017693636/): bentuk gangway generik.
- [London Museum balance](https://www.londonmuseum.org.uk/collections/v/object-495828/scale-balance-scale/): dua piring bundar dan tiang. Pivot beam/pan disediakan untuk analogi. Paspor generik, klip, stempel, lilin, dan terowongan adalah interpretasi artistik dari kebutuhan scene; bukan artefak asli. Paspor polos tanpa identitas atau lambang.

## Rebuild
```sh
node tools/forma/kit-paperclip-030.mjs
FORMA=/path/to/sculta node tools/forma-build.mjs roket-saturnus-pajangan,wahana-modul-bulan,menara-pameran-angkasa,fasad-reruntuhan-eropa-1945,terowongan-industri-lengkung,barang-gangway-kapal-klasik,perabot-timbangan-klasik,barang-lilin-peringatan,barang-paspor-klasik,barang-klip-kertas,barang-stempel-kayu
```

Status: 11 model, 1059 pernyataan bagian, strict 11/11, source reproducible 11/11, loader asli 11/11, 59 setup kamera numerik. Preview compiler diperiksa; 3 model direvisi (wahana Bulan, reruntuhan, klip). Menunggu Gerbang 1 visual oleh reviewer. Tidak ada potret studio asli. Lihat `qa/eps030/QA-TEKNIS.md`, `qa/eps030/PREVIEW.md` dan fixture `motion/pustaka/uji-paperclip-030.js`.
