# Helikopter China: `kit-alut-heli-8.mjs`, `kit-alut-heli-9.mjs`

10 aset luar + 1 interior, semua lolos kompilasi ketat dan dilihat dari depan-serong dan belakang-serong; gerak dilihat di posisi ujung. Cek kepala awak: 9 heli berawak, 0 menembus. Belum dilihat user.
Ukuran acuan L×P×T dihitung dari rotor pada sikap diam di berkas, bukan panjang total resmi. "cari" = angka/ciri dari hasil pencarian (ringkasan mesin pencari; halamannya tidak bisa dibuka dari sesi ini). "ingatan" = tidak dicari ulang.

| kunci | acuan | nyata L×P×T (m) | acuan L×P×T | selisih | KB | dicocokkan | catatan |
|---|---|---|---|---|---|---|---|
| `heli-angkut-perahu-94` | Changhe Z-8 (turunan SA 321) | 18.34 × 22.99 × 6.66 | 18.4 × 23.25 × 6.76 | 0% -1% -1% | 353 | cari | perut V + undakan perahu, pelampung bertopang, 3 mesin; sisi rotor ekor dari ingatan |
| `heli-angkut-tiga-mesin-14` | Changhe Z-18 | 18.34 × 22.99 × 6.9 | 18.4 × 23.25 × 7 | 0% -1% -1% | 394 | cari | wakil interior; pintu landai + pintu atas melipat ke dalam; `buka`: bukaa, ramp, pintub |
| `heli-angkut-badan-lebar-19` | Changhe Z-8L / Z-8D | 18.34 × 22.99 × 6.9 | 18.4 × 23.25 × 7 | 0% -1% -1% | 422 | cari (lebar kabin 2,4 m); T disamakan Z-18 | tambahan di luar §5; hidung radar |
| `heli-angkut-kipas-ekor-94` | Harbin Z-9W (turunan AS365N) | 11.29 × 13.34 × 4.04 | 11.47 × 13.45 × 4.06 | -2% -1% 0% | 315 | ingatan | versi bersenjata; kipas ekor 13 bilah berputar |
| `heli-pengintai-ski-98` | Changhe Z-11W (kerabat AS350) | 9.08 × 12.63 × 3.18 | 9.1 × 12.8 × 3.14 | 0% -1% +1% | 244 | ingatan | versi bersenjata, bola optik di atap supaya beda dari heli ski yang sudah ada |
| `heli-angkut-sedang-16` | Harbin Z-15 / AC352 (kembaran H175) | 13.94 × 17.29 × 5.16 | 14.07 × 18.02 × 5.34 | -1% -4% -3% | 302 | cari (H175) | P −4%, T −3%: rotor ekor diam dan kulai bilah |
| `heli-laut-lima-bilah-24` | Harbin Z-20F | 15.42 × 19.73 × 5.21 | 15.41 × 19.65 × 5.25 | 0% 0% -1% | 345 | cari ciri; ukuran dari Z-20 | torpedo kanan di rak rendah supaya pintu geser bebas: tafsiran sendiri |
| `heli-serbu-lima-bilah-25` | Harbin Z-20T | 15.42 × 19.73 × 5.21 | 15.41 × 19.65 × 5.2 | 0% 0% 0% | 422 | cari ciri; ukuran dari Z-20 | sayap tanpa batang topang: tafsiran sendiri |
| `heli-serang-berat-24` | Z-21 (ukuran perkiraan) | 15.42 × 19.68 × 5.24 | 15.41 × 19.65 × 5.2 | 0% 0% +1% | 368 | perkiraan | kelas ±10 t; ukuran mengikuti rotor Z-20, bentuk dari uraian berita |
| `drone-heli-kapal-25` | AR-2000 (ukuran perkiraan) | 7.91 × 9.2 × 2.88 | 7.87 × 9.29 × 2.85 | +1% -1% +1% | 143 | perkiraan | tambahan di luar §5 |

## Interior: `heli-angkut-tiga-mesin-14-dalam` (304 KB)
Kabin pasukan 18 kursi jaring, kokpit dua kursi, pintu landai berol dan berengsel, lampu terjun, tali terjun, derek pintu, papan juru muat, radio, pemadam, rakit penolong, rompi pelampung. `r_bukaa_*` = dinding kanan pilot. Titik: 20 duduk, 2 berdiri, 3 kamera di dalam ruang.
Diperiksa dengan membandingkan gambar luar dengan dan tanpa isi dari lima arah: tidak ada barang yang keluar dari perut atau atap.

## Kelemahan
- Semua heli di atas 260 KB kecuali heli ski dan drone heli (terbesar 422 KB), sama seperti kit heli lama.
- Z-20F, Z-20T, dan Z-21 dibuat dari uraian tulisan, bukan dibandingkan dengan foto. Letak gantungan senjatanya tafsiran.
- Z-8, Z-18, dan Z-8L memakai satu fungsi untuk punggung mesin, ekor, dan rotor; Z-20F dan Z-20T memakai badan dasar yang sama. Badan, perut, roda, dan senjatanya berbeda.
- `landai()` di `kit-alut-heli-alat.mjs` membuat pelat lantai lebih lebar daripada perut badan yang membulat, sehingga sudutnya menonjol. Di sini dipotong lewat `rampRapi`; `heli-angkut-rotor-ganda-64` masih menunjukkan sedikit gejala yang sama (tidak diubah).

## Sumber
- Z-8: https://en.wikipedia.org/wiki/A%C3%A9rospatiale_SA_321_Super_Frelon , https://migflug.com/aircraft/changhe-z-8/ · Z-18: https://en.wikipedia.org/wiki/Changhe_Z-18
- Z-8L/Z-8D: https://scramble.nl/military-news/changhe-z-8l-revealed , https://www.armyrecognition.com/news/aerospace-news/2026/chinas-z-8d-widebody-naval-helicopter-enters-service-aboard-type-075-amphibious-assault-ships
- Z-15/AC352: https://wikipedia.com/wiki/Eurocopter_EC175 , https://www.airport-technology.com/projects/airbus-h175-helicopter/
- Z-20F: https://www.globalsecurity.org/military/world/china/z-20-variants.htm · Z-20T: https://www.armyrecognition.com/news/aerospace-news/2025/chinas-new-z-20t-assault-helicopter-might-be-the-us-black-hawks-strongest-challenger , https://china-defense.blogspot.com/2025/07/z-20t-closer-look.html
- Z-21: https://www.janes.com/osint-insights/defence-news/defence/new-chinese-attack-helicopter-in-development , https://www.twz.com/land/chinas-new-heavy-attack-helicopter-spotted-for-the-first-time · AR-2000: https://en.wikipedia.org/wiki/AR-2000
