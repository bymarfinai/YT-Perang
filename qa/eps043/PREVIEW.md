# 043 USS Johnston: hasil cek pratinjau (26 Des 2026)

Pratinjau: artefak privat di akun user. Versi 4 (peta dan `hantu` pindah ke tempat aslinya, `kapten`, `dekat`, `tutup`, warna awan, dan pergantian adegan; lembar: `lembar-versi4.jpg`). Menunggu dinilai ulang, MP4 belum dirender.

| Cek | Hasil |
|---|---|
| Titik rusak (`cek-titik`) | 300 gambar, 0 rusak |
| Gerak (`cek-gerak`) | versi 4: semuanya disengaja; penjelasan di `papan-claude.md` |
| Lembar gerak | versi 3: semua 12 adegan yang dirombak dilihat (torpedo termasuk gerak lambat); versi 4: `kapten`, `induk`, `dekat`, `hantu`, `tutup` dilihat; perubahan kecil sesudahnya lewat potret |
| Tokoh (`cek-tembus`) | versi 1: 23 temuan (10 nembus, 9 melayang) → versi 2: 3 → versi 3: 7 temuan ringan (2 melayang, 3 selip, 2 nembus singkat) → versi 4: 9 ringan (2 melayang, 2 kaku, 3 selip, 2 nembus) |
| Bidikan (`cek-bidikan`) | versi 1: dekat 4%, muka 0%, kamera 0,10, 3,6 dtk/bidikan → versi 3: 16%, 17%, 0,25, 2,7 → versi 4: 21%, 24%, 0,29, 2,2 |
| Gerak lambat | 39,8–42,1 dtk, 2,2 dtk benar-benar lambat, dilihat 8 gambar/dtk |
| Orang (`cek-orang`) | 5 adegan tanpa orang (udara, peta, haluan pecah), alasannya di papan |
| Suara (`cek-campur`) | narator median 13,1 dB di atas efek; 11 dari 191 kata di bawah 0 dB; tidak pecah |
| Halaman (`cek-pub`) | lulus, tanpa galat, jeda 3,7 detik sesudah kata terakhir |

Belum dicek: kelancaran di perangkat user. Suara narator gratis belum didengar user.
Bikin ulang suara: `PLAFON=.90 motion/tools/suara.sh 043-uss-johnston`.
