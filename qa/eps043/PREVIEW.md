# 043 USS Johnston: hasil cek pratinjau (26 Des 2026)

Pratinjau: artefak privat di akun user. **Versi 6** (sudut kamera berani dan tangan memegang benar; lembar: `lembar-versi6.jpg`). Menunggu dinilai ulang user, MP4 belum dirender.

| Cek | Hasil versi 6 |
|---|---|
| Kartu skor (juri) | versi 4: 8,3 → versi 5: 9,2 (kartu lama) → versi 6: **9,5 lulus** (kartu baru, sudut berani 55%) |
| Titik rusak (`cek-titik`) | 94 gambar, 0 rusak |
| Gerak (`cek-gerak`) | semuanya disengaja; penjelasan di `papan-claude.md` |
| Tokoh (`cek-tembus`) | 10 ringan: NEMBUS 0, 4 melayang (3 di pintu kapal pendarat, 1 di rakit), 6 selip |
| Tangan (`--tangan`) | tidak ada yang tembus; semua kotak dilihat sebelum perubahan kecil terakhir di adegan 3, 6, dan 22 |
| Bidikan (`cek-bidikan`) | dekat 15%, muka 15%, kamera 0,32, 2,1 dtk/bidikan (versi 4: 21%, 24%, 0,29, 2,2) |
| Gerak lambat | 39,8–42,1 dtk, 2,2 dtk benar-benar lambat |
| Orang (`cek-orang`) | 9 adegan tanpa orang: kapal, peta, laut dari udara, dan panel listrik memang yang diceritakan |
| Suara (`cek-campur`) | narator median 12,7 dB di atas efek; 10 dari 191 kata di bawah 0 dB, paling parah "it." (16,0 dtk); tidak pecah |
| Halaman (`cek-pub`) | lulus, tanpa galat, jeda 3,7 detik sesudah kata terakhir |

**Versi 7 (60 detik, atas permintaan user), menggantikan versi 6 di pratinjau:** 59,9 detik, 19 adegan; `cek-titik` 0 dari 75; `cek-pub` lulus; `cek-tembus` 7 ringan, NEMBUS 0; `cek-gerak` hanya yang disengaja; narator median 14,2 dB di atas efek, 13 dari 165 kata di bawah 0 dB. Tidak dinilai ulang juri.

**Versi 8 (berhenti di adegan 17, sengaja menggantung, permintaan user), yang sekarang di pratinjau:** 50,9 detik, 17 adegan; `cek-titik` 0 dari 64; `cek-pub` lulus; `cek-tembus` 7 ringan, NEMBUS 0; narator median 11,8 dB di atas efek, 13 dari 135 kata di bawah 0 dB. Tidak dinilai ulang juri.

Belum dicek: kelancaran di perangkat user. Suara narator gratis belum didengar user.
Bikin ulang suara: `PLAFON=.90 motion/tools/suara.sh 043-uss-johnston`.
