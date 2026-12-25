# Tanam tekstur massal

Daftar yang belum bertekstur per 25 Des 2026: `belum-25des.tsv` (1.589 baris: kunci, kelompok, kit, KB). 1.483 alutsista gelombang 2 + 106 komponen `isi-*`.

## Pasang (di luar repo, jangan di-commit)
```bash
python3 -m venv <kerja>/v && <kerja>/v/bin/pip install bpy==5.3.1 pillow numpy
cd <kerja> && npm install sculta-3d
```
`FORMA` = berkas skrip kecil yang bisa dijalankan: `exec node <kerja>/node_modules/sculta-3d/bin/sculta.mjs "$@"` (hanya untuk kapal).

## Urutan per kloter (sekitar 100–150 aset)
1. `node tools/forma/cek-kedip.mjs <kunci…>` pada bentuk polos; di atas 0,5% dibetulkan di generatornya dulu.
2. `KERJA=<kerja> PY=<kerja>/v/bin/python bash tools/forma/massal/jalan.sh <kunci…>` (4 proses, bisa diulang, repo tidak disentuh).
3. `cek-sama.py <kerja>/akar/assets/forma <kerja>/jadi <kunci…>` dan `tools/forma/cek-melar.py <kerja>/jadi/<kunci>.glb …`.
4. Lihat gambar **setiap** aset (lembar kontak), beberapa dari dekat, sebelum disalin ke `assets/forma/`. Commit dan push per kloter.

## Jebakan
- **Kapal**: 55 kapal di repo sudah kehilangan nama bagian (`--rapatkan`), padahal pola tekstur dipilih dari nama. Pakai `KAPAL=1 FORMA=…` untuk semua kapal supaya dikompilasi ulang dari `.forma` dulu. Jangan jalankan `--rapatkan` sesudah tekstur.
- **`isi-*`** memakai `BESAR=1`. Sesudah ditanam, semua bahannya melebur jadi satu (`aset`), sedangkan `motion/kit/bongkar.js` mewarnai ulang bahan `paint` menurut `warna` di resep (1.661 resep) dan menarik komponen (`ulur`), jadi teksturnya ikut tertarik. Interior sudah disetujui user: jangan timpa `isi-*` sebelum adegan bongkar terbukti sama warnanya, sebelum dan sesudah.
- Kit gelombang 2 memakai nama bagian yang belum pernah dilihat alat tekstur. Coba 3–5 aset per kelompok dulu, lihat dari dekat, baru massal.
- Lama per aset 30–110 detik, 4 proses bareng, di mesin 4 inti.
