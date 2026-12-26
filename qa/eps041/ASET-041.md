# Aset 041 — Tanker Ohio (dibuat ulang dari nol, 25 Des 2026)
Generator: `tools/forma/kit-malta.mjs`. Semua bertekstur kelas A; cek kedip 0,00–0,01%, tekstur melar 0,0%. **Belum disetujui user sebagai stok.**

| Kunci | Isi |
|---|---|
| `kapal-tanker-malta-42` | tanker utuh: haluan, blok anjungan tengah, buritan, tiang |
| `titian-pipa-dek`, `mulut-tangki-minyak`, `rumpun-katup-dek`, `bolder-tarik-kapal` | perlengkapan geladak |
| `nosel-selang-api` | nosel untuk tangan (dipegang lewat `senapan` tentara stok) |
| `telepon-kapal`, `gagang-telepon-kapal`, `panel-tekanan-mesin` | alat di dalam kapal |
| `kota-benteng-malta` | dermaga, tembok, dan kota batu kuning |
| `peti-dek-kayu-42` | salinan bertekstur dari `barang-peti` (aslinya tidak diubah) |

Dari stok, tanpa diubah: penukik, pengebom cepat, kapal perusak, meriam 20 mm, torpedo, bom, cangkir, dan 13 tokoh Tripo. Bangkai pesawat dilipat di adegan, bukan di asetnya.

**Cek gerak:** `cek-gerak.cjs` menemukan 5 hal, semuanya memang kejadiannya (torpedo dan bom meledak, titian hancur, satu ganti kamera). Lembar gerak ke-17 adegan dilihat satu-satu.
**Suara:** `cek-campur` median 12,9 dB dengan VO sementara (039: 17,5 dB). Wajib diukur ulang sesudah VO asli masuk. Belum didengar manusia.
