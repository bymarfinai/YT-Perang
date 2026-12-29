# 059: keadaan sesudah Tahap 2 (29 Des 2026)

Branch `claude/eps-059-dua-tahap`. **Pratinjau privat sudah jadi, menunggu penilaian user.** https://claude.ai/artifact/9MZGrNb6vBJy5A2uMrovEr
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 059-cabanatuan`, `python3 motion/tools/ep-urai.py 059-cabanatuan`.

## Hasil cek
- Gerbang: GAGAL 0, LEMAH 5, NEMBUS 0, kotak hitam 0.
- Suara: narator 12,5 dB di atas efek (median, patokan 14), 3 dari 127 kata di bawah efek ("The" 33,6; "the" 47,6; "The" 43,8), tidak ada yang pecah.
- Cek orang tidak selesai dalam batas 420 detik gerbang karena orangnya 85. Dijalankan sendiri (`cek-orang.cjs 059-cabanatuan --kerja 4`, sekitar 6 menit) dan selesai: peta tanpa orang, pilot sendirian, keduanya memang begitu di rencana.

## LEMAH (user yang memutuskan)
- 1 hook dan 14 curiga: awal mirip dengan akhir (12% dan 11%, batas 13%)
- 5 peta dan 6 barak: isi adegannya sedikit berubah, 6% (batas 7%)
- 10 pilot: badannya kaku sejak 35,3

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| tiarap mengintip diam | `merayap` diperlambat | 1, 3 |
| merayap sambil membawa senapan | `merayap` tangan kosong | 3, 7, 8, 11 |
| tiarap membidik dan menembak | `merunduk-bidik`, `kuda-kuda-tembak` | 12, 13 |
| mencoba berdiri lalu jatuh duduk | `duduk_kursi` dimundurkan lalu dimajukan | 6 |
| mendorong orang keluar | memapah, menuntun, bopong | 15 |

## Belum
- Dinilai user, digabung ke `main`, dan dirender MP4: hanya kalau diminta.
