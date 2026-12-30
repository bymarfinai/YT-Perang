# 059: selesai, masuk `main` (30 Des 2026)

Branch `claude/eps-059-dua-tahap`. **Disetujui user ("udh ok sih masuk ke main aja") dan digabung ke `main`.** Pratinjau privat: https://claude.ai/artifact/9MZGrNb6vBJy5A2uMrovEr
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 059-cabanatuan`, `python3 motion/tools/ep-urai.py 059-cabanatuan`.

## Hasil cek
- Gerbang: GAGAL 0, LEMAH 0, NEMBUS 0, kotak hitam 0 (revisi 5 LEMAH: gerbang sebagian di kelima adegan itu).
- Suara: narator 12,6 dB di atas efek (median, patokan 14; dirakit dengan `PLAFON=.84`), 3 dari 127 kata di bawah efek ("The" 33,6; "the" 47,6; "The" 43,8), tidak ada yang pecah.
- Cek orang tidak selesai dalam batas 420 detik gerbang karena orangnya 85. Dijalankan sendiri (`cek-orang.cjs 059-cabanatuan --kerja 4`, sekitar 6 menit) dan selesai: peta tanpa orang, pilot sendirian, keduanya memang begitu di rencana.

## LEMAH yang sudah dibetulkan (user: "Betulkan 5 LEMAH")
| Adegan | Dulu → sekarang (batas) | Yang diubah |
|---|---|---|
| 1 hook | 12% → 13,2% (13%) | penjaga melintas, berhenti, matanya menyapu lewat atas kepala ranger; ranger menunduk (versi menatap langsung ditolak: terbaca seperti sudah ketahuan) |
| 5 peta | 6% → 20% (7%) | garis depan tergambar, 14 penanda musuh berdatangan sebelum pion menyeberang |
| 6 barak | 6% → 10% (7%) | mulai dari setengah berdiri yang gemetar, merosot di "walk", temannya memegang bahunya |
| 10 pilot | kaku → bergerak terus | tangan bekerja, badan ikut goyang, lalu condong ke kaca sambil menyeringai |
| 14 curiga | 11% → 18% (13%) | ranger berjalan mendekat dari pintu lalu mengulurkan tangan; lampunya ikut |

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| tiarap mengintip diam | `merayap` diperlambat | 1, 3 |
| merayap sambil membawa senapan | `merayap` tangan kosong | 3, 7, 8, 11 |
| tiarap membidik dan menembak | `merunduk-bidik`, `kuda-kuda-tembak` | 12, 13 |
| mencoba berdiri lalu jatuh duduk | `duduk_kursi` dimundurkan lalu dimajukan | 6 |
| mendorong orang keluar | memapah, menuntun, bopong | 15 |

## Belum
- Angka nilai dari user dan render MP4: hanya kalau diminta.
