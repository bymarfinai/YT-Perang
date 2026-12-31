# 062: lanjut dari sini (sesudah Tahap 1, 31 Des 2026)

Branch `claude/sharp-sagan-vlnynf`. Container baru: PANDUAN §1, `motion/tools/siapkan.sh 062-growler`, lalu `python3 motion/tools/ep-urai.py 062-growler`.

## Sudah jadi
- Suara narator dan waktu per kata, 17 adegan bentuk kasar, letak semua orang dari `ukur-ruang.cjs` (14 dari 14 MUAT).
- Ukuran badan 100%, tinggi 1,68 m untuk semua orang di semua adegan.
- `cek-tembus.cjs`: NEMBUS 0. `cek-alur.py`: lolos.

## Menunggu gerak baru (adegannya sudah jalan dengan pengganti)
| KURANG | Adegan | Pengganti sekarang |
|---|---|---|
| P2.4 setengah rebah bertahan di pagar (`docs/GERAK-060-077.md`) | 1, 3, 12, 13, 17 | `tripo:terbaring_luka` + `pegang` di tiang pagar, x 1,01, z −3,8 di anjungan |
| P4.1 terhempas ke dinding | 10 (sisipan di dalam, 31,2–32,5 dtk) | `tripo:hit_to_side` |

## Letak yang perlu diketahui
- Anjungan dipasang di y 9,49 pada badan kapal, bukan 9,27 seperti 050: di 9,27 lantainya tertutup pelat kapal 18 cm dan kaki orang tenggelam.
- Ruang bawah palka berdiri sendiri di (0, 60, −400). Bagian anjungan bawaan kapal selam (`parts.atas`) disembunyikan karena diganti anjungan rinci.
- Haluan utuh dilipat di kode (`lipat(k)`) menurut rumus aset bengkok, lalu di adegan 11 asetnya ditukar.

## Untuk Tahap 2
- Adegan 1: tangan di tiang dilihat dari dekat (`--tangan 48`), ibu jarinya kelihatan terpisah.
- Adegan 2: lengan menutupi tuasnya di akhir; naikkan kamera supaya jari dan tuas merahnya kelihatan.
- Adegan 9: semburan air di bawah haluan masih kecil dan seperti cincin.
- Adegan 13: awak ketiga hampir tertutup tiang periskop.
- Adegan 14: kepala wakil kapten tertutup teks di akhir.
- Efek suara, ekspresi sebagai jadwal, dan asap belum dipasang.
