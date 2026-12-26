# Aset 047: Tank KV di Raseiniai (26 Des 2026)
Generator: `tools/forma/kit-raseiniai.mjs`, peta `tools/forma/kit-peta-cerita.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user (26 Des 2026).**

Tanknya **KV-1, bukan KV-2**: buktinya lebih kuat, tapi belum pasti (lihat `qa/FAKTA-042-048.md`).

Urutan baris mengikuti naskah pilihan user (26 Des 2026).

| Baris naskah | Benda | Kunci | Bagian bergerak |
|---|---|---|---|
| 1 · P: dari celah intip, truk terbakar | ruang dalam; jalan; **truk terbakar (baru)** | `ruang-tank-kv-41` (kamera `titik.kamera`), `jalan-hutan-lituania`, `truk-jerman-terbakar-41` (api dari `titik.api`) | tuas, pedal, jarum, senapan mesin |
| 2 · U: kilatan di baja | tank penuh bekas tembakan; ruang dalam | `tank-kv-penyok-41`, `ruang-tank-kv-41` | menara, laras, 16 roda, palka |
| 3 · L: tank utuh dari serong | tank utuh | `tank-berat-41` (stok) | sama |
| 4 · L: empat meriam (TRY 1) | meriam antitank utuh dan hancur | `meriam-antitank-jerman-38` (stok, letak `titik.meriam`), `meriam-antitank-38-hancur` | laras |
| 5 · L: meriam 88 didorong (TRY 2) | meriam 88 di roda; hancurnya | `meriam-88-ditarik-41`, `meriam-88-hancur-41` | roda, menara, laras |
| 6 · L: siluet merayap, ledakan malam (TRY 3) | peledak; tank penyok | `peledak-zeni-41`, `tank-kv-penyok-41` | laras bergerak lagi |
| 7 · S: tank kecil, 88 kedua, granat (TRY 4) | tank kecil; meriam 88; tank tembus | `tank-ringan-berpaku-35` (stok), `meriam-antiudara-88` (stok, warna pasir) atau `meriam-88-ditarik-41`, `tank-kv-tembus-41`, `granat-tongkat-24` (stok) | menara; lubang di `titik.granat` |
| 8 · E: gundukan tanah | jalan, makam | `jalan-hutan-lituania` (`titik.makam`), `gundukan-makam-41` | - |

Tidak wajib lagi: `peta-lituania-41`; naskah ini tidak memakai peta.

Pohon: `cemara-lituania`, `birch-lituania`, `semak-lituania`; letaknya di `titik.tanam` jalan hutan.

**Cek:** kedip paling tinggi 0,38% (ruang dalam tank), lainnya paling tinggi 0,10%; tekstur melar 0,0%. Pasangan difoto: tentara di samping meriam 88 dan tank, tank di jalan hutan.

**Belum pasti**
- Truk terbakar memakai bentuk stok `truk-jerman-40` (Opel Blitz); jenis truk di jalan itu tidak pasti.
- Letak bekas tembakan, dua lubang, dan rantai yang putus perkiraan.
- Isi ruang dalam disusun menurut tata letak umum KV-1.
- Seragam awak tank Soviet belum ada di tokoh stok.
- Foto asli tidak bisa diunduh di sesi ini, jadi kemiripan dicek dari ukuran tertulis, bukan dibandingkan dengan foto.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `tank-kv-penyok-41`: ujung laras `laras` 0, 2.14, 3.4; roda rantai: jarak tengah kiri–kanan 2.46 m, lebar 0.48 m; berdiri: (0.45, 0.54, 1.62 penembak depan) (0.32, 1.59, 0.13 komandan)
- `tank-kv-tembus-41`: ujung laras `laras` 0, 2.14, 3.4; roda rantai: jarak tengah kiri–kanan 2.46 m, lebar 0.48 m; berdiri: (0.45, 0.54, 1.62 penembak depan) (0.32, 1.59, 0.13 komandan); api: (0, 1.9, -1); granat: (-0.24, 2.23, -0.85) (0.2, 2.05, -0.85)
- `ruang-tank-kv-41`: ujung laras `mg` 0.62, 0.9, 0.66; ujung laras `meriam` -0.06, 1.57, -1.03; duduk: (0, 0.37, 0.35 sopir) (-0.45, 0.79, -1.02 penembak); celah: (0, 0.98, 1.35)
- `meriam-88-ditarik-41`: ujung laras `laras` 0, 2.39, 3.6; berdiri: (-1.35, 0, 1.2 pendorong) (1.35, 0, 1.2 pendorong) (-1.35, 0, -1.2 pendorong) (1.35, 0, -1.2 pendorong)
- `jalan-hutan-lituania`: tank: (0, 0.61, 0); meriam: (-20.3, 0.55, 118) (-11.5, 0.05, 123) (-0.3, 0.11, 118) (9, -0.1, 123); makam: (-7.6, 0.26, -6)
- `truk-jerman-terbakar-41`: api: (0.25, 1.45, 1.95) (0.5, 1.3, -1.2) (-0.4, 1.5, 0.6)
- `tank-berat-41`: ujung laras `laras` 0, 2.14, 3.4; roda rantai: jarak tengah kiri–kanan 2.46 m, lebar 0.48 m; duduk: (0.45, 0.58, 1.57 penembak depan); berdiri: (0.32, 1.59, 0.13 komandan)
- `meriam-antitank-jerman-38`: ujung laras `laras` 0, 0.84, 2.6; roda depan: jarak tengah kiri–kanan 1.55 m, lebar 0.19 m; berdiri: (-0.8, 0, -0.85 juru bidik) (0.9, 0, -1.4 pengisi) (-1.55, 0, -2.15 komandan)
- `meriam-antiudara-88`: ujung laras `laras` 0, 2.11, 3.6; duduk: (0.72, 1.04, -0.36 juru dongak) (0.72, 1.04, -1.08 juru arah); berdiri: (-0.95, 0, -1.5 pengisi) (-1.5, 0, -0.6 juru sumbu) (1.6, 0, -1.9 komandan)
- `tank-ringan-berpaku-35`: ujung laras `laras` 0.07, 1.81, 1.96; roda rantai: jarak tengah kiri–kanan 1.78 m, lebar 0.20 m; duduk: (0.34, 0.4, 0.77 sopir); berdiri: (-0.26, 1.24, -0.16 komandan)
