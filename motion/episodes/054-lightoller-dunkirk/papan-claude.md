# 054 — papan versi Claude (dibuat dari nol, 27 Des 2026, sekali jalan dengan cara lengkap)

Rencana per adegan, kamera, dan genggaman tangan: `rencana.md`. Juri rencana: 8,6, lalu 9,3 (lulus).

- Benda pengikat: kapal pesiar kayu *Sundowner* (stok `kapal-pesiar-kayu-40`) dan garis air yang dicat di lambungnya. Batas resminya 21 orang; garis itu makin tenggelam di setiap adegan muatan.
- Angka di layar: `MAX 21` (adegan 2), `21` lalu `21?` (4), `21 / 40 / 75 MEN` (14), `100 / 130 MEN` (15). Judul: DUNKIRK JUNE 1940, CHARLES LIGHTOLLER AGE 66, 1912.
- Gerak lambat satu kali: adegan 11, dari "waits" sampai "and he turns" (paling lambat 17%), deret cipratan peluru merayap ke haluan.
- Ending: adegan 19, malam 1912, kapal besar berlampu dan sekoci turun; berhenti 3,6 dtk sesudah "Titanic" (61,7 dtk).

## Siapa melakukan apa
| # | Adegan | Orang dan tugasnya |
|---|---|---|
| 1 | hook | Lightoller (dari belakang, di ruang kemudi) menyetir, peluru menyisir lambung, pesawat lewat |
| 2 | roda | dari mata juru mudi: tangan di roda (`pegang`), haluan kosong, angka MAX 21 |
| 3 | pantai | satu tentara berjalan ke air, antrean helm memanjang ke laut, kapal besar tertahan jauh |
| 4 | antre | dari haluan: antrean helm di air, dua tangan meraih pagar haluan (`raih`) |
| 5 | papan | papan DUNKERQUE dirobohkan ledakan |
| 6 | navy | perwira AL naik di haluan, Roger menunggu (muka tidak ditunjukkan) |
| 7 | owner | Lightoller dari belakang, tangan di roda, judul nama |
| 8 | lepas | perwira AL dan pelaut di dermaga, kapal menjauh |
| 9 | pesawat | dari kap mesin pesawat lawan, peluru ke arah kapal kecil |
| 10 | mainan | kenangan: Roger muda menggerakkan pesawat mainan ke kapal mainan di meja makan |
| 11 | lambat | gerak lambat dari ujung haluan, pesawat datang, cipratan merayap |
| 12 | belok | kapal membanting kemudi, deret peluru menghujam jalur lama |
| 13 | perusak | tentara memanjat tangga dari geladak perusak turun ke kapal kecil |
| 14 | kabin | kabin dari pojok atap, terisi sampai 24 orang (21 → 40 → 75) |
| 15 | penuh | geladak penuh 36 orang duduk, lambung rendah (100 → 130) |
| 16 | ombak | ombak perusak menyapu haluan, orang di haluan menahan diri |
| 17 | pulang | dermaga Inggris senja, tentara turun dari pintu, cangkir teh menunggu |
| 18 | roda2 | Lightoller di roda, kamera turun ke laut tenang |
| 19 | titanic | malam 1912, kapal besar berlampu, sekoci turun |

## Suara
`sfx.py`, 228 bunyi, semua dari `motion/kit/suara.py` (tanpa kredit). Narator di atas efek median 13,6 dB (042: 14,2 dB), 15 dari 164 kata di bawah 3 dB, terutama di hook (tembakan pertama) dan di pantai.
Pokoknya: cipratan peluru + pemburu lewat (1), bom di pasir (3), ledakan papan (5), camar dan dermaga (6–8, 17), mesin menukik + senapan (9), jam dinding dan desing mainan (10), jantung dan raung melambat (11), tangga besi (13), sepatu di kabin (14), lambung mengerang (15), ombak dan air di geladak (16), katrol sekoci dan peluit kapal (19).

## Fakta yang belum pasti
- Jumlah 130 orang dan batas 21 orang dari naskah (`docs/NASKAH-053-059.md`). Kejadian pesawat dan cara menghindarnya (menunggu sampai pesawat menukik, lalu membanting kemudi) mengikuti cerita Lightoller sendiri; detail pesawatnya tidak pasti, jadi dipakai pemburu stok tanpa lambang.
- Cangkir teh di dermaga Ramsgate: gambaran suasana, bukan fakta yang dicatat.
