# 062: lanjut dari sini (sesudah revisi 2, 1 Jan 2027)

Branch `claude/sharp-sagan-vlnynf`, digabung ke `main` 1 Jan 2027. Pratinjau revisi 2: https://claude.ai/artifact/SC2khWSy5vZ7CbnfSXrJ8S (versi sebelumnya: https://claude.ai/artifact/7XHqHJ458ZZvPZghrTcdfj dan https://claude.ai/artifact/EQQRuBoXVapzgWnwMi98pq). Menunggu user menonton.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 062-growler`, lalu `python3 motion/tools/ep-urai.py 062-growler`.

## Sudah jadi
- 54 dtk, 17 adegan, suara narator, efek suara (`sfx.py`), ekspresi sebagai jadwal, asap, percikan, dan air.
- Letak semua orang dari `ukur-ruang.cjs` (14 dari 14 MUAT), ukuran badan 100%, tinggi 1,68 m di semua adegan.
- Gerbang: GAGAL 0, LEMAH 0, NEMBUS 0. Lembar gerak 17 adegan sudah dilihat.
- Narator 12 dB di atas efek (059 yang disetujui: 12,6 dB); 7 dari 153 kata kalah keras dari efek (batasnya 1 dari 15).

## Gerak pengganti
| Gerak | Adegan | Pengganti sekarang | Keadaan |
|---|---|---|---|
| P2.4 setengah rebah bertahan di pagar | 1, 3, 12, 13, 17 | – | **sudah dipasang (1 Jan 2027, revisi 2): `tripo:bertahan_rel`**, x 0,61, z −3,35 di anjungan, tangan kiri `pegang` di palang tengah (1,01 · 0,5 · −3,48) |
| P4.1 terhempas ke dinding | 10 (sisipan di dalam, 31,2–32,5 dtk) | `tripo:hit_to_side` | belum dibuat |

## Letak yang perlu diketahui
- Anjungan dipasang di y 9,49 pada badan kapal, bukan 9,27 seperti 050: di 9,27 lantainya tertutup pelat kapal 18 cm dan kaki orang tenggelam.
- Ruang bawah palka berdiri sendiri di (0, 60, −400). Bagian anjungan bawaan kapal selam (`parts.atas`) disembunyikan karena diganti anjungan rinci.
- Haluan utuh dilipat di kode (`lipat(k)`) menurut rumus aset bengkok, lalu di adegan 11 asetnya ditukar.
- Muka kapten sesudah tertembak tidak boleh tampil: sejak revisi 2 kameranya selalu dari belakang bahunya (1, 12, 13) atau dari atas (17). Kalau kamera adegan itu diubah, cek lagi.
- Topi perwira stok (`topi: "pet"`) puncaknya tertembus kepala kalau dilihat dari atas. Di episode ini ditutup bulatan kain kecil yang ikut tulang `Head` (di kode, dekat `TIANG`); stoknya tidak diubah.
- `kt('=kata')` dengan kata yang tidak ada di naskah gagal tanpa pesan. Itu sebabnya deret peluru adegan 3 tidak muncul di Tahap 1.
- Adegan 16: arah bulan digeser di kode (`ARAH_MATAHARI`), karena berkas cahayanya menarik garis hantu di belakang peluru. Palet dipasang ulang sendiri di adegan berikutnya.
- Kata "You" di 30,43 dtk diukur −7 dB, tapi sebagian besar angkanya dari hening sebelum bunyi "You"; dari 30,48 dtk narator di atas efek.
