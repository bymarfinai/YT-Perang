# 060: Tahap 2 selesai, menunggu user menilai (31 Des 2026)

Branch `claude/060-tahap1-50dtk`. Pratinjau privat: https://claude.ai/artifact/2Vp2ft87GymfPwgLwHbhUu. Belum disetujui user.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 060-selat-sunda`, `python3 motion/tools/ep-urai.py 060-selat-sunda`, lalu lanjut di `output/mf/060-selat-sunda/ep.src`. Suara: `PLAFON=.90 motion/tools/suara.sh 060-selat-sunda`.

## Keadaan
- 51 dtk, 18 adegan. Gerak lambat sekali: 35,0–36,7 dtk, paling lambat 17%.
- Gerbang: GAGAL 0. NEMBUS 0, ruang 21/21 MUAT, temuan gerak 0.
- Suara: narator di atas efek median 15,7 dB, 1 dari 140 kata di bawah 0 dB ("her" di 34,5 dtk, -6 dB, tepat di hantaman torpedo), tidak pecah.

## LEMAH 6 (user yang memutuskan)
| Adegan | Kata alat |
|---|---|
| 3 lima puluh kapal | cuma kamera yang gerak (isi berubah 5%, batas 7%) |
| 4 kamar peluru | cuma kamera yang gerak (3%) |
| 5 peta | awal mirip akhir (9% layar berubah, batas 13%) |
| 12 peluru latihan | cuma kamera yang gerak (5%); orang belakang kaku (6,6 cm selama 3,9 dtk) |
| 17 pistol suar | cuma kamera yang gerak (1%) |

## Gerak yang kurang (sudah dilaporkan ke user, sekali)
Memasukkan tabung suar ke meriam (P5.1), adegan 17: diganti pistol suar yang diangkat.

## Belum
- MP4 belum dirender; menunggu pratinjau disetujui.
- Suara dan kelancaran di HP belum bisa dinilai dari sini.
- `motion/kit/kapal-malam.js` dan 3 bunyi baru di `racikan.py` hasil panen, belum dinilai user. Adegan 060 sendiri masih memakai kode di `scene.ed`.
