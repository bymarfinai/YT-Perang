# Senjata infanteri dan amunisi China (84 aset)

Status: **disetujui user sebagai stok 25 Des 2026**, belum dipasang ke episode. Properti visual, bentuk luar saja; tanpa interior.
Kelanjutan `kit-alut-senjata.md` untuk baris `kit-alut-senjata-5` dan `kit-alut-amunisi-3` di `tools/forma/ALUTSISTA.md` §5, dipecah jadi lima kit.

| Generator | Jumlah | Kelompok |
|---|---|---|
| `tools/forma/kit-alut-senjata-5.mjs` | 20 | Senjata tajam & kuno, Senapan kokang & semiotomatis, Senapan serbu, Senapan serbu magasin belakang, Senapan runduk |
| `tools/forma/kit-alut-senjata-6.mjs` | 14 | Senapan mesin, Senapan mesin berat & gatling, Pistol, Pistol mitraliur |
| `tools/forma/kit-alut-senjata-7.mjs` | 15 | Granat & pelontar granat, Peluncur roket & rudal panggul |
| `tools/forma/kit-alut-amunisi-3.mjs` | 19 | Rudal udara ke udara, Rudal serang darat & antikapal |
| `tools/forma/kit-alut-amunisi-4.mjs` | 16 | Bom raksasa & nuklir, Bom, Torpedo, roket & tabung meriam, Ranjau & penjinak |

`kit-alut-senjata-alat.mjs` dan `kit-alut-amunisi-alat.mjs` hanya alat (salinan fungsi keluarga yang tidak diekspor kit lama), tidak membuat aset.

**Cara baca dan pakai**
- "Nyata" = kotak batas GLB yang diukur `potret.mjs` (meter); "Acuan" = `DATA.ukuran`; "–" = tidak dibandingkan.
- Titik pegang, `DATA.tangan`, `DATA.geser`, `DATA.moncong`, dan part gerak mengikuti `kit-alut-senjata.md`.
- Rudal dan bom di ganjal kayu `r_dudukan_*` (sembunyikan saat terbang atau jatuh). Rudal bertingkat: `r_luncur` = kepala lepas ke depan, `r_roket` = pendorong lepas ke belakang, `r_tutup`, `r_payung`.
- Senapan mesin sabuk: tutup umpan membawa serta bidikannya; sabuk pelurunya diam.
- Di luar daftar §5 ditambahkan 5 benda: `tombak-rumbai-merah`, `tombak-sabit-ji`, `karabin-serbu-tiongkok-19`, `rudal-jelajah-kapal-tiongkok-15`, dan `ranjau-antitank-tiongkok-72` (baris "Type 72" dibuat dua: antiorang dan antitank).

## Senjata tajam & kuno (8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pedang-lurus-jian` | jian Dinasti Ming (0,94 m + rumbai) (1400) | 0.04×0.09×1.09 | –×–×1.09 | dipegang |
| `golok-besar-dadao` | dadao pasukan Republik (0,92 m + pita) (1933) | 0.04×0.17×0.97 | –×–×0.97 | dipegang |
| `tombak-bulan-sabit-guandao` | guandao (1100) | 0.09×0.15×2.21 | –×–×2.2 | dipegang |
| `tombak-rumbai-merah` | hongying qiang (1930) | 0.1×0.1×2.3 | –×–×2.3 | dipegang |
| `tombak-sabit-ji` | ji (200) | 0.09×0.21×2.25 | –×–×2.25 | dipegang |
| `busur-silang-berulang` | chu-ko-nu (1200) | 0.85×0.84×0.26 | 0.84×0.84×– | bagian: tuas; dipegang |
| `tombak-api` | huo qiang Dinasti Song (1132) | 0.08×0.14×2.1 | –×–×2.1 | dipegang |
| `meriam-tangan-perunggu` | meriam tangan Heilongjiang (1288) | 0.09×1.15×0.13 | –×1.15×– | dipegang |

## Senapan kokang & semiotomatis (2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-kokang-tiongkok-95` | Hanyang 88 (1895) | 0.08×1.25×0.18 | –×1.25×– | bagian: pelatuk; dipegang |
| `senapan-otomatis-tiongkok-63` | Tipe 63 (1963) | 0.06×1.03×0.21 | –×1.029×– | bagian: pelatuk, bayonet; dipegang |

## Senapan serbu (5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-serbu-tiongkok-56` | Tipe 56 (bayonet lipat) (1956) | 0.06×0.87×0.27 | –×0.874×– | bagian: pelatuk, bayonet; dipegang |
| `senapan-serbu-tiongkok-81` | Tipe 81 (1981) | 0.06×0.95×0.27 | –×0.955×– | bagian: pelatuk; dipegang |
| `senapan-serbu-tiongkok-03` | QBZ-03 (2003) | 0.06×0.95×0.3 | –×0.95×– | bagian: pelatuk, popor; dipegang |
| `karabin-serbu-tiongkok-19` | QBZ-192 (ukuran perkiraan) (2019) | 0.06×0.78×0.3 | –×0.78×– | bagian: tutup, pelatuk; dipegang |
| `senapan-pelontar-cerdas-11` | QTS-11 (ukuran perkiraan) (2011) | 0.1×0.93×0.36 | –×0.93×– | bagian: pelatuk; dipegang |

## Senapan serbu magasin belakang (1)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-serbu-tiongkok-10` | QBZ-95-1 (2010) | 0.05×0.75×0.35 | –×0.755×– | bagian: pelatuk; dipegang |

## Senapan runduk (4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-runduk-tiongkok-97` | QBU-88 (1997) | 0.24×0.92×0.33 | –×0.92×– | bagian: pelatuk, kaki; dipegang |
| `senapan-antimateriel-tiongkok-10` | QBU-10 (2010) | 0.32×1.38×0.36 | –×1.38×– | bagian: pelatuk, kaki; dipegang |
| `senapan-runduk-tiongkok-19` | QBU-191 (ukuran perkiraan) (2019) | 0.26×1.08×0.33 | –×1.08×– | bagian: tutup, pelatuk, kaki; dipegang |
| `senapan-runduk-tiongkok-12` | CS/LR4 (2012) | 0.25×1.12×0.31 | –×1.125×– | bagian: popor, pelatuk, kaki; dipegang |

## Senapan mesin (6)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-mesin-magasin-atas-26` | ZB-26 (1926) | 0.32×1.16×0.42 | –×1.161×– | bagian: pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-sabuk-tiongkok-67` | Tipe 67 (1967) | 0.31×1.14×0.31 | –×1.143×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-sabuk-tiongkok-88` | QJY-88 (1988) | 0.3×1.15×0.31 | –×1.151×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-regu-tiongkok-95` | QJB-95 (1995) | 0.26×0.84×0.29 | –×0.84×– | bagian: pelatuk, kaki; dipegang |
| `senapan-mesin-regu-tiongkok-20` | QJB-201 (ukuran perkiraan) (2020) | 0.3×0.96×0.35 | –×0.96×– | bagian: tutup, pelatuk, kaki; dipegang |
| `senapan-mesin-serbaguna-tiongkok-20` | QJY-201 (2020) | 0.3×1.17×0.35 | –×1.17×– | bagian: tutup, pelatuk, kaki, pegangan; dipegang |

## Senapan mesin berat & gatling (2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-mesin-berat-tiongkok-89` | QJZ-89 (dengan kaki tiga) (1989) | 0.79×2.12×0.48 | –×2.119×– | bagian: putar, laras, tutup, pelatuk |
| `senapan-mesin-berat-tiongkok-17` | QJZ-171 (dengan kaki tiga, ukuran perkiraan) (2017) | 0.76×1.95×0.47 | –×1.95×– | bagian: putar, laras, tutup, pelatuk |

## Pistol (3)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-saku-tiongkok-64` | Tipe 64 (1964) | 0.03×0.15×0.12 | –×0.155×– | bagian: palu, pelatuk; dipegang |
| `pistol-dinas-tiongkok-92` | QSZ-92 (1998) | 0.04×0.19×0.14 | –×0.19×– | bagian: palu, pelatuk; dipegang |
| `pistol-senyap-tiongkok-06` | QSW-06 (dengan peredam) (2006) | 0.04×0.38×0.14 | –×0.376×– | bagian: palu, pelatuk; dipegang |

## Pistol mitraliur (3)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-mitraliur-tiongkok-79` | Tipe 79 (1979) | 0.06×0.74×0.26 | –×0.74×– | bagian: pelatuk, popor; dipegang |
| `pistol-mitraliur-senyap-05` | QCW-05 (2005) | 0.05×0.5×0.25 | –×0.5×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-tiongkok-17` | QCQ-171 (ukuran perkiraan) (2017) | 0.06×0.67×0.32 | –×0.67×– | bagian: pelatuk, gagang; dipegang |

## Granat & pelontar granat (5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `granat-tongkat-tiongkok-67` | Tipe 67 (1967) | 0.05×0.05×0.2 | –×–×0.204 | dipegang |
| `pelontar-granat-otomatis-tiongkok-87` | QLZ-87 (1987) | 0.66×1.14×0.49 | –×–×– | bagian: putar, laras, pelatuk |
| `pelontar-granat-otomatis-tiongkok-04` | QLZ-04 (ukuran perkiraan) (2004) | 0.79×1.18×0.45 | –×–×– | bagian: putar, laras, tutup, pelatuk |
| `pelontar-granat-bawah-laras-10` | QLG-10 (ukuran perkiraan) (2010) | 0.06×0.33×0.2 | –×0.33×– | bagian: pelatuk, bidik; dipegang |
| `pelontar-granat-runduk-11` | QLU-11 (ukuran perkiraan) (2011) | 0.32×1.1×0.38 | –×1.1×– | bagian: pelatuk, kaki; dipegang |

## Peluncur roket & rudal panggul (10)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `peluncur-roket-tiongkok-89` | PF-89 (1989) | 0.13×0.9×0.23 | –×0.9×– | bagian: pelatuk, gagang, sandar; dipegang |
| `peluncur-roket-termobarik-tiongkok-97` | PF-97 (ukuran perkiraan) (1997) | 0.12×0.92×0.27 | –×0.92×– | bagian: pelatuk, bidik; dipegang |
| `peluncur-roket-berat-tiongkok-98` | PF-98 (versi panggul, kaki dua) (1998) | 0.36×1.19×0.43 | –×1.191×– | bagian: pelatuk, kaki; dipegang |
| `peluncur-roket-sekali-pakai-08` | DZJ-08 (ukuran perkiraan) (2008) | 0.12×0.97×0.25 | –×0.971×– | bagian: pelatuk, gagang, pisir, pejera; dipegang |
| `rudal-koper-tiongkok-73` | HJ-73 (1973) | 0.83×0.94×0.45 | –×–×– | bagian: tuas |
| `rudal-kaki-tiga-tiongkok-84` | HJ-8 (1984) | 0.97×1.55×0.83 | –×1.566×– | bagian: putar, laras |
| `rudal-kaki-tiga-tiongkok-99` | HJ-9 (kaki tiga) (1999) | 1.11×1.36×0.8 | –×–×– | bagian: putar, laras |
| `rudal-panggul-atas-tiongkok-14` | HJ-12 (2014) | 0.35×1.25×0.29 | –×1.25×– | dipegang |
| `rudal-antipesawat-panggul-tiongkok-98` | QW-2 (1998) | 0.1×1.59×0.24 | –×1.59×– | bagian: pelatuk, pisir; dipegang |
| `rudal-antipesawat-panggul-tiongkok-00` | FN-6 (2000) | 0.25×1.5×0.25 | –×1.495×– | bagian: pelatuk, antena; dipegang |

## Rudal udara ke udara (6)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-tiongkok-86` | PL-5 (1986) | 0.47×2.9×0.48 | –×2.893×– | ganjal bisa disembunyikan |
| `rudal-lepas-tiongkok-88` | PL-8 (1988) | 0.58×2.96×0.6 | –×2.95×– | ganjal bisa disembunyikan |
| `rudal-lepas-tiongkok-13` | PL-10 (2013) | 0.41×3.08×0.44 | –×3.05×– | ganjal bisa disembunyikan |
| `rudal-lepas-tiongkok-92` | PL-11 (1992) | 0.71×3.9×0.74 | –×3.89×– | ganjal bisa disembunyikan |
| `rudal-lepas-tiongkok-05` | PL-12 (2005) | 0.48×3.94×0.51 | –×3.93×– | ganjal bisa disembunyikan |
| `rudal-lepas-tiongkok-23` | PL-17 (ukuran perkiraan) (2023) | 0.53×6.06×0.57 | –×6×– | ganjal bisa disembunyikan |

## Rudal serang darat & antikapal (13)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-antikapal-tiongkok-99` | YJ-83K (1999) | 0.87×5.15×0.92 | –×5.145×– | ganjal bisa disembunyikan |
| `rudal-lepas-serang-darat-tiongkok-06` | KD-88 (ukuran perkiraan) (2006) | 0.87×4.91×0.92 | –×4.9×– | ganjal bisa disembunyikan |
| `rudal-lepas-pesawat-tiongkok-02` | KD-63 (2002) | 2.4×7.37×1.22 | –×7.36×– | ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-tiongkok-09` | CJ-20 (ukuran perkiraan) (2009) | 2.7×6.31×1.04 | 2.7×6.3×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-heli-tiongkok-12` | AKD-10 (2012) | 0.24×1.78×0.26 | –×1.775×– | ganjal bisa disembunyikan |
| `rudal-lepas-antiradar-tiongkok-05` | YJ-91 (2005) | 0.77×4.71×0.82 | –×4.7×– | ganjal bisa disembunyikan |
| `rudal-lepas-supersonik-tiongkok-15` | YJ-12 (2015) | 1.4×6.32×1.48 | –×6.3×– | ganjal bisa disembunyikan |
| `rudal-lepas-supersonik-tiongkok-25` | YJ-15 (parade 2025, ukuran perkiraan) (2025) | 0.98×5.01×1.04 | –×5×– | ganjal bisa disembunyikan |
| `rudal-lepas-luncur-tiongkok-25` | YJ-17 (parade 2025, ukuran perkiraan) (2025) | 0.78×7.62×0.86 | –×7.6×– | ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-hipersonik-tiongkok-25` | YJ-19 (parade 2025, ukuran perkiraan) (2025) | 0.66×7.02×0.73 | –×7×– | ganjal bisa disembunyikan |
| `rudal-lepas-kerucut-ganda-tiongkok-25` | YJ-20 (parade 2025, ukuran perkiraan) (2025) | 1.01×9.03×1.12 | –×9×– | ganjal bisa disembunyikan |
| `rudal-lepas-balistik-antikapal-tiongkok-22` | YJ-21 (panjang ±8,3 m, garis tengah perkiraan) (2022) | 0.74×8.32×0.83 | –×8.3×– | ganjal bisa disembunyikan |
| `rudal-jelajah-kapal-tiongkok-15` | YJ-18 (ukuran perkiraan) (2015) | 2.6×8.2×0.85 | 2.6×8.2×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |

## Bom raksasa & nuklir (6)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-balistik-laut-tiongkok-86` | JL-1 (1986) | 1.67×10.89×1.61 | –×10.7×– | ganjal bisa disembunyikan |
| `rudal-balistik-laut-tiongkok-15` | JL-2 (2015) | 2.38×13.26×2.31 | –×13×– | ganjal bisa disembunyikan |
| `rudal-balistik-laut-tiongkok-25` | JL-3 (parade 2025, ukuran perkiraan) (2025) | 2.68×14.24×2.59 | –×14×– | ganjal bisa disembunyikan |
| `rudal-balistik-udara-tiongkok-25` | JingLei-1 (parade 2025, ukuran perkiraan) (2025) | 2.31×12×2.24 | –×12×– | ganjal bisa disembunyikan |
| `bom-atom-tiongkok-64` | bom atom pertama China (uji menara 1964; ukuran perkiraan) (1964) | 1.6×1.6×2.07 | –×–×– |  |
| `bom-hidrogen-tiongkok-67` | bom hidrogen pertama China (dijatuhkan dengan payung 1967; ukuran perkiraan) (1967) | 1.77×6.59×1.93 | –×6.5×– | ganjal bisa disembunyikan |

## Bom (3)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `bom-luncur-sayap-tiongkok-06` | LS-6 500 kg (ukuran perkiraan) (2006) | 2.3×3×0.56 | 2.3×3×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `bom-pandu-laser-tiongkok-03` | LT-2 (2003) | 0.68×3.58×0.75 | –×3.58×– | ganjal bisa disembunyikan |
| `bom-luncur-siluman-tiongkok-14` | GB-6 (ukuran perkiraan) (2014) | 2.4×3.5×0.58 | 2.4×3.5×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |

## Torpedo, roket & tabung meriam (4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `torpedo-berat-tiongkok-05` | Yu-6 (panjang perkiraan) (2005) | 0.63×6.49×0.61 | –×6.5×– | bagian: baling1, baling2; ganjal bisa disembunyikan |
| `torpedo-ringan-tiongkok-94` | Yu-7 (1994) | 0.39×2.6×0.37 | –×2.6×– | bagian: baling1, baling2; ganjal bisa disembunyikan |
| `torpedo-roket-tiongkok-06` | Yu-8 (ukuran perkiraan) (2006) | 0.67×5.2×0.77 | –×5.2×– | ganjal bisa disembunyikan |
| `torpedo-berat-tiongkok-15` | Yu-10 (ukuran perkiraan) (2015) | 0.63×6.8×0.61 | –×6.8×– | bagian: baling1; ganjal bisa disembunyikan |

## Ranjau & penjinak (3)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `ranjau-lompat-tiongkok-69` | Tipe 69 (1969) | 0.18×0.18×0.17 | –×–×– |  |
| `ranjau-plastik-tiongkok-72` | Tipe 72 (antiorang) (1972) | 0.08×0.08×0.04 | 0.078×–×– |  |
| `ranjau-antitank-tiongkok-72` | Tipe 72 (antitank) (1972) | 0.28×0.31×0.1 | 0.27×–×– |  |

## Sumber

Dicocokkan lewat WebSearch 24 Des 2026 (yang terbaca ringkasan hasil pencarian; halaman twz.com tidak bisa dibuka dari sesi ini, **tidak ada foto yang dilihat**):

| Tipe | Yang dicocokkan | Tautan |
|---|---|---|
| YJ-15, YJ-17, YJ-19, YJ-20 | hanya uraian bentuk: YJ-15 terkecil, mirip YJ-12; YJ-17 kepala luncur pipih segitiga; YJ-19 corong di bawah hidung; YJ-20 dua kerucut, terbesar. **Tidak ada ukuran resmi** | https://www.navalnews.com/naval-news/2025/09/chinese-military-parade-highlights-naval-drones-and-missiles/ · https://twz.com/land/all-the-new-chinese-missiles-spotted-during-its-massive-military-parade-rehearsal · https://news.cgtn.com/news/2025-11-28/A-look-at-the-designs-of-China-s-newly-unveiled-hypersonic-missiles-1IFlXgzjCMM/p.html |
| YJ-21 | panjang ±8,3 m; garis tengah taksiran | https://en.wikipedia.org/wiki/YJ-21 |
| PL-17 | ±6 m × ±0,30 m (taksiran sumbernya), empat sirip ekor kecil | https://en.wikipedia.org/wiki/PL-17 |
| PL-10, YJ-91, KD-63, KD-10 (dipakai untuk AKD-10) | panjang dan garis tengah; angka KD-63 ditandai meragukan oleh hasil pencarian | https://chinese-military-aviation.blogspot.com/p/missiles-ii.html · https://military-history.fandom.com/wiki/YJ-91 |
| YJ-12 | 6,3 m × 0,756 m; sumber lain menyebut ±7 m | https://armyrecognition.com/news/navy-news/2014/new-chinese-supersonic-anti-ship-missile-qyj-12q-fitted-on-plans-h-6g-bomber |
| JL-1 | 10,7 × 1,4 m | https://nuke.fas.org/guide/china/slbm/jl-1.htm |
| JL-2 | 13 × 2 m | https://missilethreat.csis.org/?p=529 |
| JL-3 | taksiran sumber 13–14+ m × 2–2,3 m; bentuk hidung tidak ditemukan | https://thedefensewatch.com/defense-systems/jl-3-submarine-missile/ |
| JingLei-1 | versi udara keluarga DF-21, ekor tiga sirip; ukuran tidak diumumkan | https://en.wikipedia.org/wiki/JL-1_(air-launched_ballistic_missile) · https://theaviationist.com/2025/04/06/h-6n-albm-clearest-image/ |
| QJY-201 | 1170 mm, laras 600 mm | https://en.wikipedia.org/wiki/QJY-201 |
| QBU-191 | laras 550 mm; panjang total taksiran | https://en.wikipedia.org/wiki/QBZ-191 |
| PF-98 | 1191 mm | https://en.wikipedia.org/wiki/PF-98 |
| HJ-9 | tabung 1200 × 152 mm | https://en.wikipedia.com/wiki/HJ-9 |
| HJ-12 | tabung 1250 × 170 mm | https://www.globalmilitary.net/missiles/hj-12 |

Semua tipe lain, bentuk maupun angkanya, ditulis **dari ingatan**. Yang bertanda "(ukuran perkiraan)" tidak punya angka yang bisa dipegang.

## Yang dilewati

- Pistol Tipe 54 dan RPG Tipe 69: tiruan persis Soviet, sudah ada di stok (sesuai `S/CHINA.md`).
- QBZ-95, QBZ-191, PL-15: sudah ada (`senapan-serbu-tiongkok-95`, `senapan-serbu-tiongkok-19`, `rudal-lepas-radar-16`).

## Yang belum pas

- Rudal parade 2025 (YJ-15/17/19/20, JL-3, JingLei-1) dibangun dari uraian tulisan, bukan foto. Letak sirip, panjang tingkat, dan warna adalah tebakan.
- `bom-atom-tiongkok-64` dan `bom-hidrogen-tiongkok-67`: bentuk selubung dari ingatan, tanpa sumber. Bingkai kaki empat bom 1964 rekaan. Cocokkan dengan foto museum sebelum dipakai di adegan yang menyebutnya.
- `senapan-pelontar-cerdas-11`, `pelontar-granat-runduk-11`, `pelontar-granat-bawah-laras-10`, `senapan-mesin-berat-tiongkok-17`, `senapan-mesin-regu-tiongkok-20`, `pistol-mitraliur-tiongkok-17`: siluet umum benar menurut ingatan, rincian (bidikan, popor, magasin) disederhanakan.
- `senapan-serbu-tiongkok-03` memakai pejera gelang dan lekuk penerima yang disederhanakan; mirip keluarga 95/81, bukan salinan garis demi garis.
- `rudal-lepas-supersonik-tiongkok-15`: badan 540 mm + corong; angka 756 mm dibaca sebagai garis tengah terbesar.
- `pelontar-granat-otomatis-tiongkok-87`: garpu kaki tiga ditinggikan supaya drum tidak menembus kaki saat diputar, jadi duduknya lebih tinggi dari aslinya.
- Magasin/drum yang dilepas penuh (ujung gerak `r_mag`) bisa turun sampai menyentuh tanah kalau senjata tergeletak; sama dengan kit lama.
- Gerak diperiksa di ujung kisaran untuk wakil tiap keluarga (sekitar 30 aset), bukan semua 84.
