# 060: LEMAH dibetulkan, menunggu user menilai (31 Des 2026)

Branch `claude/060-tahap1-50dtk`. Pratinjau privat: https://claude.ai/artifact/RXTrL6aQhzCEfoenLLiFQG (versi sebelum revisi: https://claude.ai/artifact/2Vp2ft87GymfPwgLwHbhUu). Belum disetujui user.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 060-selat-sunda`, `python3 motion/tools/ep-urai.py 060-selat-sunda`, lalu lanjut di `output/mf/060-selat-sunda/ep.src`. Suara: `PLAFON=.90 motion/tools/suara.sh 060-selat-sunda`.

## Keadaan
- 51 dtk, 18 adegan. Gerak lambat sekali: 35,0–36,7 dtk, paling lambat 17%.
- Gerbang: GAGAL 0. NEMBUS 0, ruang 21/21 MUAT, temuan gerak 0.
- Suara: narator di atas efek median 15,7 dB, 1 dari 140 kata di bawah 0 dB ("her" di 34,5 dtk, -6 dB, tepat di hantaman torpedo), tidak pecah.

## LEMAH 0 (tadinya 6, dibetulkan atas permintaan user)
| Adegan | Yang diubah |
|---|---|
| 3 lima puluh kapal | teluk mulai gelap, lalu cahaya bulan membuka armadanya saat hitungan naik |
| 4 kamar peluru | dua peluru lewat, lalu rantai berhenti: tangan kosong, badan tegak, semua menatap kita, lampu meredup |
| 5 peta | noda merah menyebar menutup teluk; dua pion kita lebih besar |
| 12 peluru latihan | pelurunya diserahkan ke teman, empat tangan menopang; kamera bergeser ke tengah keduanya |
| 17 pistol suar | geladak terang saat ditembakkan, jejak asap lebih panjang |

Suara: ditambah lampu padam (4) dan bunyi serah terima (12). Sudut kamera lain tidak diubah.

## Gerak yang kurang (sudah dilaporkan ke user, sekali)
Memasukkan tabung suar ke meriam (P5.1), adegan 17: diganti pistol suar yang diangkat.

## Belum
- MP4 belum dirender; menunggu pratinjau disetujui.
- Suara dan kelancaran di HP belum bisa dinilai dari sini.
- `motion/kit/kapal-malam.js` dan 3 bunyi baru di `racikan.py` hasil panen, belum dinilai user. Adegan 060 sendiri masih memakai kode di `scene.ed`.
