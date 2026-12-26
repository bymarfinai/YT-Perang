# 043 USS Johnston: hasil cek pratinjau (26 Des 2026)

Pratinjau: artefak privat di akun user. Versi 3 (penggambaran adegan dirombak, sesudah versi 2 membetulkan gerak, orang nembus, dan gerak lambat). Menunggu dinilai ulang, MP4 belum dirender.

| Cek | Hasil |
|---|---|
| Titik rusak (`cek-titik`) | 300 gambar, 0 rusak (sebelum satu orang di `kena` digeser) |
| Gerak (`cek-gerak`) | versi 3: semuanya disengaja; penjelasan di `papan-claude.md` |
| Lembar gerak | versi 3: semua 12 adegan yang dirombak dilihat (torpedo termasuk gerak lambat); perubahan kecil sesudahnya dicek lewat potret |
| Tokoh (`cek-tembus`) | versi 1: 23 temuan (10 nembus, 9 melayang) → versi 2: 3 → versi 3: 7 temuan ringan (2 melayang, 3 selip, 2 nembus singkat) |
| Bidikan (`cek-bidikan`) | versi 1: dekat 4%, muka 0%, kamera 0,10, 3,6 dtk/bidikan → versi 3: 16%, 17%, 0,25, 2,7 |
| Gerak lambat | 39,8–42,1 dtk, 2,2 dtk benar-benar lambat, dilihat 8 gambar/dtk |
| Orang (`cek-orang`) | 7 adegan tanpa orang (udara, peta, siluet penutup), alasannya di papan |
| Suara (`cek-campur`) | narator median 13,7 dB di atas efek; 11 dari 191 kata di bawah 0 dB; tidak pecah |
| Halaman (`cek-pub`) | lulus, tanpa galat, jeda 3,7 detik sesudah kata terakhir |

Belum dicek: kelancaran di perangkat user. Suara narator gratis belum didengar user.
Bikin ulang suara: `PLAFON=.90 motion/tools/suara.sh 043-uss-johnston`.
