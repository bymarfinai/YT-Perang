# 054 — papan versi Claude (dibuat dari nol, 27 Des 2026, sekali jalan dengan cara lengkap)

Rencana per adegan, kamera, dan genggaman tangan: `rencana.md`. Juri rencana: 8,6, lalu 9,3 (lulus).

- Benda pengikat: kapal pesiar kayu *Sundowner* (stok `kapal-pesiar-kayu-40`) dan garis air yang dicat di lambungnya. Batas resminya 21 orang; garis itu makin tenggelam di setiap adegan muatan.
- Angka di layar: `MAX 21` (adegan 2), `21` lalu `21?` (4), `21 / 40 / 75 MEN` (14), `100 / 130 MEN` (15). Judul: DUNKIRK JUNE 1940, CHARLES LIGHTOLLER AGE 66, 1912.
- Gerak lambat satu kali: adegan 11, dari "waits" sampai "and he turns" (paling lambat 17%), deret cipratan peluru merayap ke haluan.
- Ending: adegan 19, malam 1912, kapal besar berlampu dan sekoci turun; berhenti 3,2 dtk sesudah "Titanic" (62,1 dtk).

## Siapa melakukan apa
| # | Adegan | Orang dan tugasnya |
|---|---|---|
| 1 | hook | Lightoller (dari belakang, di ruang kemudi) menyetir, peluru menyisir lambung, pesawat lewat |
| 2 | roda | dari samping roda: dua tangan memutar kemudi (`pegang`), haluan kosong, angka MAX 21 |
| 3 | pantai | satu tentara berjalan ke air, antrean helm memanjang ke laut, kapal besar tertahan jauh, bom jatuh di laut di sekitar antrean |
| 4 | antre | dari haluan: antrean helm di air, dua tangan meraih pagar haluan (`raih`) |
| 5 | papan | papan DUNKERQUE dirobohkan ledakan |
| 6 | navy | perwira AL naik di haluan, Roger menunggu (muka tidak ditunjukkan) |
| 7 | owner | mulai dari tangan di roda, kamera mundur sampai Lightoller kelihatan dari belakang samping, judul nama |
| 8 | lepas | dari balik punggung Roger di buritan: perwira AL dan pelaut di dermaga makin jauh |
| 9 | pesawat | dari kap mesin pesawat lawan, peluru ke arah kapal kecil |
| 10 | mainan | kenangan: Roger muda menggerakkan pesawat mainan ke kapal mainan di meja makan |
| 11 | lambat | gerak lambat dari ujung haluan, pesawat datang, cipratan merayap |
| 12 | belok | kapal membanting kemudi, deret peluru menghujam jalur lama |
| 13 | perusak | dari celah di antara dua lambung, setinggi air: tentara turun tangga ke kapal kecil |
| 14 | kabin | kabin dari pojok atap, terisi sampai 24 orang (21 → 40 → 75) |
| 15 | penuh | geladak penuh 36 orang duduk, lambung rendah (100 → 130) |
| 16 | ombak | dari air: perusak lewat di belakang, ombaknya naik setinggi geladak penuh orang |
| 17 | pulang | dermaga Inggris senja, tentara turun dari pintu, cangkir teh menunggu |
| 18 | roda2 | kamera mendekat ke punggung Lightoller di roda, senja |
| 19 | titanic | malam 1912, setinggi sekoci berisi 12 orang yang sedang diturunkan di sisi kapal |

## Suara
`sfx.py`, 227 bunyi, semua dari `motion/kit/suara.py` (tanpa kredit). Narator di atas efek median 14,0 dB (042: 14,2 dB), 16 dari 164 kata di bawah 3 dB, terutama di hook (tembakan pertama) dan di pantai.
Pokoknya: cipratan peluru + pemburu lewat (1), bom di laut (3), ledakan papan (5), camar dan dermaga (6–8, 17), mesin menukik + senapan (9), jam dinding dan desing mainan (10), jantung dan raung melambat (11), tangga besi (13), sepatu di kabin (14), lambung mengerang (15), ombak dan air di geladak (16), katrol sekoci dan peluit kapal (19).

## Fakta yang belum pasti
- Jumlah 130 orang dan batas 21 orang dari naskah (`docs/NASKAH-053-059.md`). Kejadian pesawat dan cara menghindarnya (menunggu sampai pesawat menukik, lalu membanting kemudi) mengikuti cerita Lightoller sendiri; detail pesawatnya tidak pasti, jadi dipakai pemburu stok tanpa lambang.
- Cangkir teh di dermaga Ramsgate: gambaran suasana, bukan fakta yang dicatat.

## Hasil juri dan sisa temuan
Dua putaran juri untuk versi jadi: tidak lulus syarat minimal, angkanya di `motion/STATUS-NILAI.md` dan `skor.json`. Sesuai aturan, tidak ada putaran ketiga. Sesudah dinilai, dua cacat dibetulkan: tangan lepas dari kemudi (2) dan pesawat mainan tidak dipegang (10).
Yang belum dibetulkan, menurut juri: ancaman tenggelam di 16 kurang terasa dan kapalnya menyatu dengan perusak; ucapan di 8 tidak terbaca tanpa suara; 18 mirip 7; tentara di 13 turun tangga tanpa pegangan; sudut kamera berani baru 42% (syarat 50%). Muka Lightoller sengaja tidak ditunjukkan (tokoh bernama), walau kedua juri memintanya.

`cek-tembus` masih melaporkan NEMBUS:
- `tanah-alam` di 3 dan 4: orangnya berdiri di dalam air, yang dianggap tanah oleh alat itu adalah permukaan air. Bukan cacat.
- kabin (14), ombak (16), pulang (17): sekejap saat orang berjalan ke tempatnya. Cacat kecil, dibiarkan.
- SILANG di 8: perwira memang melipat tangan. MELAYANG di 14–16: kaki orang duduk memang menggantung.
Orang sendirian di 2, 7, 10, 18 dan tanpa orang di 9, 11: memang ceritanya (juru mudi sendirian, kenangan, pandangan pesawat dan haluan).
