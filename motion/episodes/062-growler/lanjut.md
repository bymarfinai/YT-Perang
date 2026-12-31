# 062: lanjut dari sini (sesudah revisi 1, 31 Des 2026)

Branch `claude/sharp-sagan-vlnynf`, belum di `main`. Pratinjau revisi 1: https://claude.ai/artifact/7XHqHJ458ZZvPZghrTcdfj (versi sebelumnya: https://claude.ai/artifact/EQQRuBoXVapzgWnwMi98pq). Menunggu user menonton.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 062-growler`, lalu `python3 motion/tools/ep-urai.py 062-growler`.

## Sudah jadi
- 54 dtk, 17 adegan, suara narator, efek suara (`sfx.py`), ekspresi sebagai jadwal, asap, percikan, dan air.
- Letak semua orang dari `ukur-ruang.cjs` (14 dari 14 MUAT), ukuran badan 100%, tinggi 1,68 m di semua adegan.
- Gerbang: GAGAL 0, LEMAH 0, NEMBUS 0. Lembar gerak 17 adegan sudah dilihat.
- Narator 12 dB di atas efek (059 yang disetujui: 12,6 dB); 7 dari 153 kata kalah keras dari efek (batasnya 1 dari 15).

## Gerak pengganti
| Gerak | Adegan | Pengganti sekarang | Keadaan |
|---|---|---|---|
| P2.4 setengah rebah bertahan di pagar | 1, 3, 12, 13, 17 | `tripo:terbaring_luka` + `pegang` di tiang pagar, x 1,01, z −3,8 di anjungan | **sudah ada di stok sejak 31 Des: `tripo:bertahan_rel`** (memegang rel tengah, tinggi 52 cm, 40 cm di kiri badan). Belum dipasang: mengubah 5 adegan, menunggu izin user |
| P4.1 terhempas ke dinding | 10 (sisipan di dalam, 31,2–32,5 dtk) | `tripo:hit_to_side` | belum dibuat |

## Letak yang perlu diketahui
- Anjungan dipasang di y 9,49 pada badan kapal, bukan 9,27 seperti 050: di 9,27 lantainya tertutup pelat kapal 18 cm dan kaki orang tenggelam.
- Ruang bawah palka berdiri sendiri di (0, 60, −400). Bagian anjungan bawaan kapal selam (`parts.atas`) disembunyikan karena diganti anjungan rinci.
- Haluan utuh dilipat di kode (`lipat(k)`) menurut rumus aset bengkok, lalu di adegan 11 asetnya ditukar.
- Muka kapten sesudah tertembak tidak boleh tampil: di adegan 1 dan 17 kepalanya ditundukkan (`nunduk`) supaya tertutup topi. Kalau kamera dua adegan itu diubah, cek lagi.
- `kt('=kata')` dengan kata yang tidak ada di naskah gagal tanpa pesan. Itu sebabnya deret peluru adegan 3 tidak muncul di Tahap 1.
- Adegan 16: arah bulan digeser di kode (`ARAH_MATAHARI`), karena berkas cahayanya menarik garis hantu di belakang peluru. Palet dipasang ulang sendiri di adegan berikutnya.
- Kata "You" di 30,43 dtk diukur −7 dB, tapi sebagian besar angkanya dari hening sebelum bunyi "You"; dari 30,48 dtk narator di atas efek.
