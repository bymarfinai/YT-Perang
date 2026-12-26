# Tanam tekstur massal

Daftar kerja gelombang 2: `belum-25des.tsv` (1.589 baris: kunci, kelompok, kit, KB): 1.483 alutsista + 106 komponen `isi-*`. Keadaannya sekarang dan hasil ceknya: `qa/alutsista/TEKSTUR-GELOMBANG-2.md`.

## Pasang (di luar repo, jangan di-commit)
```bash
python3 -m venv <kerja>/v && <kerja>/v/bin/pip install bpy==5.3.1 pillow numpy
cd <kerja> && npm install sculta-3d
```
`FORMA` = berkas skrip kecil yang bisa dijalankan: `exec node <kerja>/node_modules/sculta-3d/bin/sculta.mjs "$@"` (hanya untuk kapal).

## Urutan per kloter (sekitar 100–150 aset)
1. **Cek berkas basi.** Banyak `.forma`/`.glb` lama belum dibangun ulang sesudah generatornya dibetulkan. Bangun ulang `.forma`-nya dari generator, bandingkan dengan yang di repo. Kalau berbeda dan asetnya berkedip, pakai yang baru (`.forma` + `.glb`) SEBELUM dibakar.
2. `node tools/forma/cek-kedip.mjs --simpul 1 <kunci…>` pada bentuk polos. Di atas 0,5% dibetulkan di generatornya dulu. `--simpul 1` wajib: tanpa itu dua bagian yang bahannya sama tidak terbaca, padahal sesudah bertekstur tetap berkedip.
3. `KERJA=<kerja> PY=<kerja>/v/bin/python bash tools/forma/massal/jalan.sh <kunci…>` (4 proses, bisa diulang, repo tidak disentuh). Hasil di `<kerja>/jadi`, salin ke `<kerja>/siap`.
4. `cek-sama.py <kerja>/akar/assets/forma <kerja>/siap <kunci…>`: ukuran, nama bagian, poros.
5. `urut.py assets/forma <kerja>/siap <kunci…>`: Blender mengacak urutan bagian, padahal resep bongkar (`tools/forma/isi/`) menunjuk bagian lewat urutannya. Alat ini mengembalikan urutan dan nama seperti GLB polos di repo. **Wajib**, dan harus jalan SEBELUM GLB polosnya ditimpa.
6. `tools/forma/cek-melar.py <kerja>/jadi/<kunci>.glb …` (wajib di bawah 1%), lalu `cek-kedip.mjs --akar <kerja>/siap <kunci…>` pada hasil bertekstur.
7. Lihat gambar **setiap** aset (lembar kontak), beberapa dari dekat, baru salin ke `assets/forma/`. Commit dan push per kloter: GitHub menolak sekali push di atas 2 GB.

## Jebakan
- **Kapal**: 55 kapal di repo sudah kehilangan nama bagian (`--rapatkan`), padahal pola tekstur dipilih dari nama. Pakai `KAPAL=1 FORMA=…` untuk semua kapal supaya dikompilasi ulang dari `.forma` dulu. Jangan jalankan `--rapatkan` sesudah tekstur.
- **`isi-*`** (selesai 25 Des 2026): tidak perlu `BESAR=1`. Bahan `paint`-nya tetap terpisah, jadi pewarnaan `bongkar.js` jalan. Sudah dibandingkan di 6 keluarga adegan bongkar: susunan dan warnanya sama, cuma sedikit lebih terang. Paket komponennya membesar dari sekitar 0,2 MB jadi 13–18 MB per adegan; kecilkan dengan `kunci @1024` di `glb.txt`.
- Kit gelombang 2 memakai nama bagian yang belum pernah dilihat alat tekstur. Coba 3–5 aset per kelompok dulu, lihat dari dekat, baru massal.
- Loreng rudal: di lambung berhidung landai, lorengnya bisa menempel di lereng hidung. Isi `K.pusatLoreng = { lambung: [0, 0, <tinggi dasar lambung>] }` sebelum `ranpur(…)`.
- Lama per aset 20–110 detik, 4 proses bareng, di mesin 4 inti.
