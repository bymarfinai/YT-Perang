# Pemain bola kartun (titipan sementara)

549 pemain **aktif** dari 61 timnas, dibuat dari cetakan karakter yang sama dengan seri Opa Jenderal. Folder ini dititipkan di sini sampai repo cerita bola dibuat; tidak dipakai episode mana pun. **Belum disetujui user.**

## Isi

| Berkas | Isi |
|---|---|
| `pemain.js` | satu baris per pemain: nama, nomor timnas, kulit, rambut, brewok, ciri muka dan badan. Arti kodenya di atas berkas |
| `klub.js` | jersey kandang 192 klub musim 2026/27 |
| `pindah.js` | siapa main di klub mana, dan nomornya (dicek 23 Des 2026) |
| `tim.js` | jersey kandang 61 timnas, dan pembaca semua berkas di atas |
| `potret.mjs` | potret kecil semua pemain → `dist/bola/timnas.webp`, `klub.webp` |
| `pratinjau.mjs` | halaman pencarian + pemain 3D yang bisa diputar → `dist/bola/index.html` |

## Pakai

Muat berurutan: `engine/three.iife.min.js`, `three-gltf.iife.min.js`, `gerak-lapis.js`, `chars.js`, `muka-tripo.js`, `ragam-tripo.js`, `orang-tripo.js`, lalu `bola/pemain.js`, `klub.js`, `pindah.js`, `tim.js`.

```js
YTBola.TIM.IDN                                 // daftar id pemain Indonesia
YTBola.KLUB['Real Madrid']                     // daftar id pemain di klub itu
YTBola.resep('IDN-jay-idzes')                  // baju timnas
YTBola.resep('IDN-jay-idzes', 'klub')          // baju klubnya sekarang
YTBola.resep('IDN-jay-idzes', 'Arsenal', 9)    // baju tim mana pun, nomor bebas
const V = YTRagamTripo.terap(THREE, M, resep), R = YTGerakLapis.rig(THREE, M, { tinggi: V.tinggi }); V.pasang(R, peta);
```

- Pemain pindah klub: pindahkan id-nya di `pindah.js`. Pemain baru: tambah satu baris di `pemain.js` dan id-nya di `pindah.js`.
- Gerak bola yang sudah ada: `football_pass`, `football_save`, `football_catch` (+ lari, lompat, selebrasi). Bolanya sendiri belum ada.

## Yang harus diketahui

- **Mirip = karikatur**, dari rambut, brewok, alis, hidung, dan postur. Ditulis dari ingatan, bukan dari foto, jadi tingkat miripnya tidak sama. Rambut pemain sering berganti. Ciri yang tidak ditulis diberi beda kecil dari namanya supaya satu tim tidak kembar.
- **Jersey**: warna, motif, kerah, celana, dan kaus kaki dari ringkasan pencarian, bukan dari foto resminya. Kode warna, warna nomor, dan jumlah garis adalah perkiraan. Kerahnya selalu bentuk kemeja kecil walau aslinya bundar.
  - Tanpa desain musim ini (pakai warna khas): Guinea dan 28 klub di `YTKlubBolaBelum`.
  - Warna baju kiper sebagian besar perkiraan.
- **Nomor**: nomor timnas ditulis dari ingatan. Nomor klub dicek; tanda `~` di `pindah.js` = sumbernya lama, bentrok, atau cuma satu.
- Tanpa lambang federasi/klub, sponsor, logo merek, dan garis bahu khas merek. Jangan ditambah.
- Memakai rupa dan nama orang sungguhan untuk video komersial ada risikonya (hak atas citra diri), dan aturannya beda tiap negara. Putuskan dulu sebelum tayang; jangan membuat adegan yang menjatuhkan atau mengarang kelakuan orangnya.

## Memindahkan ke repo sendiri

Salin folder ini, tujuh berkas mesin di atas, `assets/tokoh/infantri-tripo.glb` + `infantri-tripo.muka.json`, dan `assets/gerak/tripo/`. Untuk halaman pratinjau perlu juga `tools/tripo/` dan `assets/gerak/v3/`.
