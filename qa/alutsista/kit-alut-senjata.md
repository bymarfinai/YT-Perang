# Senjata infanteri dan amunisi (221 aset)

Status: **disetujui user sebagai stok 25 Des 2026**, belum dipasang ke episode. Properti visual, bentuk luar saja; tanpa interior.

| Generator | Jumlah | Kelompok |
|---|---|---|
| `tools/forma/kit-alut-senjata.mjs` | 27 | Pistol, Pistol mitraliur |
| `tools/forma/kit-alut-senjata-2.mjs` | 45 | Senapan kokang & semiotomatis, Senapan serbu, Senapan serbu magasin belakang, Senapan runduk |
| `tools/forma/kit-alut-senjata-3.mjs` | 23 | Senapan mesin, Senapan mesin berat & gatling |
| `tools/forma/kit-alut-senjata-4.mjs` | 54 | Granat & pelontar granat, Peluncur roket & rudal panggul, Penyembur api, Senjata tajam & kuno |
| `tools/forma/kit-alut-amunisi.mjs` | 35 | Rudal udara ke udara, Rudal serang darat & antikapal, Torpedo, roket & tabung meriam |
| `tools/forma/kit-alut-amunisi-2.mjs` | 37 | Peluru, Bom, Bom raksasa & nuklir, Ranjau & penjinak |

**Cara baca dan pakai**
- "Nyata" = kotak batas GLB yang diukur `potret.mjs` (meter); "Acuan" = `DATA.ukuran`; "–" = tidak dibandingkan.
- Angka acuan ditulis dari ingatan, tidak dicocokkan ke sumber luar. Yang benar-benar taksiran ditandai di bagian "Yang belum pas".
- Senjata tangan: laras ke depan (−y), titik nol di genggaman kanan, `DATA.tangan` + `DATA.geser` dalam koordinat engine. Tuas dan genggaman sengaja ±15% lebih gemuk, panjang total tetap.
- Rudal, bom, dan torpedo berbaring di ganjal kayu: part `r_dudukan_*`, sembunyikan kalau benda terbang atau jatuh. `DATA.sumbu` = tinggi sumbu badan.
- `DATA.anak` sudah diurutkan dari yang paling dalam; urutan itu harus dipertahankan saat memutar bagian bertingkat.
- Kabel dan selang memakai `lentur()` di `kit-alut-senjata.mjs`.

## Pistol (14)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-lutut-08` | Luger P08 (1908) | 0.04×0.22×0.15 | –×0.222×– | bagian: kokang, pelatuk; dipegang |
| `pistol-dinas-11` | M1911A1 (1911) | 0.04×0.22×0.14 | –×0.216×– | bagian: palu, pelatuk; dipegang |
| `pistol-gagang-sapu-96` | Mauser C96 (1896) | 0.04×0.29×0.16 | –×0.288×– | bagian: palu, pelatuk; dipegang |
| `revolver-patah-15` | Webley Mk VI (1915) | 0.05×0.28×0.16 | –×0.286×– | bagian: silinder, palu, pelatuk; dipegang |
| `revolver-dinas-95` | Nagant M1895 (1895) | 0.04×0.23×0.14 | –×0.235×– | bagian: silinder, palu, pelatuk; dipegang |
| `pistol-lurus-33` | TT-33 (1933) | 0.04×0.19×0.14 | –×0.194×– | bagian: palu, pelatuk; dipegang |
| `pistol-laras-terbuka-38` | Walther P38 (1938) | 0.04×0.22×0.15 | –×0.216×– | bagian: palu, pelatuk; dipegang |
| `pistol-saku-51` | Makarov PM (1951) | 0.03×0.16×0.12 | –×0.161×– | bagian: palu, pelatuk; dipegang |
| `pistol-geser-terbuka-76` | Beretta 92 / M9 (1976) | 0.04×0.22×0.14 | –×0.217×– | bagian: palu, pelatuk; dipegang |
| `pistol-polimer-82` | Glock 17 (1982) | 0.03×0.2×0.15 | –×0.204×– | bagian: pelatuk; dipegang |
| `pistol-raksasa-83` | Desert Eagle .50 (1983) | 0.04×0.27×0.17 | –×0.27×– | bagian: palu, pelatuk; dipegang |
| `pistol-modular-17` | SIG P320 / M17 (2017) | 0.04×0.2×0.15 | –×0.203×– | bagian: pelatuk; dipegang |
| `pistol-dinas-nusantara-09` | Pindad G2 Combat (2009) | 0.04×0.21×0.15 | –×0.211×– | bagian: palu, pelatuk; dipegang |
| `pistol-suar-30` | pistol suar 26,5 mm (1930) | 0.04×0.23×0.16 | –×0.23×– | bagian: laras, palu, pelatuk; dipegang |

## Pistol mitraliur (13)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-mitraliur-18` | MP 18 (1918) | 0.22×0.83×0.19 | –×0.832×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-40` | MP 40 (1940) | 0.06×0.83×0.3 | –×0.833×– | bagian: pelatuk, popor; dipegang |
| `pistol-mitraliur-drum-28` | Thompson M1928 (1928) | 0.13×0.85×0.22 | –×0.852×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-pipa-41` | Sten Mk II (1941) | 0.33×0.76×0.15 | –×0.762×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-drum-41` | PPSh-41 (1941) | 0.15×0.84×0.21 | –×0.843×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-pompa-42` | M3 Grease Gun (1942) | 0.08×0.74×0.33 | –×0.745×– | bagian: tutup, pelatuk, kokang; dipegang |
| `pistol-mitraliur-magasin-atas-41` | Owen Gun (1941) | 0.06×0.81×0.39 | –×0.813×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-kotak-54` | Uzi (1954) | 0.05×0.64×0.27 | –×0.64×– | bagian: pelatuk, popor; dipegang |
| `pistol-mitraliur-polisi-66` | MP5A2 (1966) | 0.06×0.68×0.29 | –×0.68×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-futuris-90` | FN P90 (1990) | 0.06×0.5×0.2 | –×0.5×– | bagian: pelatuk; dipegang |
| `pistol-mitraliur-saku-01` | MP7A1 (2001) | 0.04×0.64×0.28 | –×0.638×– | bagian: gagang2, pelatuk; dipegang |
| `pistol-mitraliur-siku-09` | KRISS Vector (2009) | 0.05×0.62×0.29 | –×0.617×– | bagian: pelatuk, popor; dipegang |
| `pistol-mitraliur-nusantara-06` | Pindad PM2-V1 (2006) | 0.06×0.71×0.27 | –×0.71×– | bagian: pelatuk, popor; dipegang; ukuran perkiraan |

## Senapan kokang & semiotomatis (12)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-kokang-moncong-pesek-07` | Lee-Enfield SMLE Mk III (1907) | 0.07×1.13×0.2 | –×1.13×– | bagian: pelatuk; dipegang |
| `senapan-kokang-35` | Mauser Karabiner 98k (1935) | 0.07×1.11×0.18 | –×1.11×– | bagian: pelatuk; dipegang |
| `senapan-kokang-panjang-30` | Mosin-Nagant M91/30 (1930) | 0.08×1.23×0.19 | –×1.232×– | bagian: pelatuk; dipegang |
| `senapan-kokang-ramping-03` | Springfield M1903 (1903) | 0.07×1.1×0.19 | –×1.097×– | bagian: pelatuk, pisir; dipegang |
| `senapan-kokang-kaki-kawat-39` | Arisaka Tipe 99 (1939) | 0.1×1.12×0.22 | –×1.118×– | bagian: pelatuk, kaki; dipegang |
| `senapan-tabung-86` | Lebel M1886 (1886) | 0.09×1.3×0.19 | –×1.3×– | bagian: pelatuk; dipegang |
| `senapan-semiotomatis-36` | M1 Garand (1936) | 0.06×1.1×0.21 | –×1.1×– | bagian: pelatuk; dipegang |
| `karabin-ringan-42` | M1 Carbine (1942) | 0.05×0.9×0.2 | –×0.904×– | bagian: pelatuk; dipegang |
| `senapan-semiotomatis-40` | SVT-40 (1940) | 0.06×1.23×0.21 | –×1.226×– | bagian: pelatuk; dipegang |
| `senapan-semiotomatis-43` | Gewehr 43 (1943) | 0.06×1.13×0.19 | –×1.13×– | bagian: pelatuk; dipegang |
| `karabin-bayonet-lipat-45` | SKS (1945) | 0.06×1.02×0.2 | –×1.02×– | bagian: pelatuk, bayonet; dipegang |
| `senapan-tempur-kayu-57` | M14 (1957) | 0.05×1.12×0.22 | –×1.118×– | bagian: pelatuk; dipegang |

## Senapan serbu (19)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-serbu-kayu-47` | AK-47 (1947) | 0.06×0.87×0.27 | –×0.87×– | bagian: pelatuk; dipegang |
| `senapan-serbu-popor-lipat-59` | AKMS (1959) | 0.06×0.89×0.27 | –×0.89×– | bagian: pelatuk, popor; dipegang |
| `senapan-serbu-polimer-91` | AK-74M (1991) | 0.06×0.94×0.27 | –×0.943×– | bagian: pelatuk, popor; dipegang |
| `senapan-serbu-rel-18` | AK-12 (2018) | 0.06×0.94×0.28 | –×0.94×– | bagian: pelatuk, popor; dipegang |
| `senapan-serbu-gurun-72` | IMI Galil ARM (1972) | 0.07×0.98×0.31 | –×0.979×– | bagian: pelatuk, popor, kaki, pegangan; dipegang |
| `senapan-serbu-hindia-98` | INSAS 5,56 (1998) | 0.08×0.96×0.26 | –×0.96×– | bagian: pelatuk, pegangan; dipegang |
| `senapan-serbu-pelopor-44` | StG 44 (1944) | 0.06×0.94×0.33 | –×0.94×– | bagian: tutup, pelatuk; dipegang |
| `senapan-serbu-gagang-angkut-67` | M16A1 (1967) | 0.06×0.99×0.23 | –×0.986×– | bagian: tutup, pelatuk; dipegang |
| `karabin-serbu-94` | M4A1 (1994) | 0.05×0.84×0.3 | –×0.838×– | bagian: tutup, pelatuk; dipegang |
| `karabin-serbu-piston-04` | HK416 (2004) | 0.05×0.89×0.28 | –×0.893×– | bagian: tutup, pelatuk; dipegang |
| `senapan-serbu-peredam-22` | XM7 / NGSW-R (2022) | 0.05×1.08×0.3 | –×1.08×– | bagian: tutup, pelatuk; dipegang; panjang termasuk peredam, perkiraan |
| `senapan-serbu-semenanjung-84` | Daewoo K2 (1984) | 0.06×0.97×0.29 | –×0.97×– | bagian: pelatuk, popor; dipegang |
| `senapan-tempur-panjang-53` | FN FAL (1953) | 0.06×1.09×0.23 | –×1.09×– | bagian: pelatuk, pegangan; dipegang |
| `senapan-tempur-rol-59` | HK G3A3 (1959) | 0.06×1.03×0.23 | –×1.025×– | bagian: pelatuk; dipegang |
| `senapan-serbu-teropong-atas-97` | HK G36 (1997) | 0.05×1×0.3 | –×0.999×– | bagian: pelatuk, popor; dipegang |
| `senapan-tempur-modular-09` | FN SCAR-H (2009) | 0.06×0.96×0.25 | –×0.965×– | bagian: pelatuk, popor; dipegang |
| `senapan-serbu-tiongkok-19` | QBZ-191 (2019) | 0.06×0.94×0.31 | –×0.94×– | bagian: tutup, pelatuk; dipegang |
| `senapan-serbu-nusantara-91` | Pindad SS1-V1 (1991) | 0.06×1×0.29 | –×0.997×– | bagian: pelatuk, pegangan, popor; dipegang |
| `senapan-serbu-nusantara-05` | Pindad SS2-V1 (2005) | 0.06×0.99×0.31 | –×0.99×– | bagian: pelatuk, popor; dipegang |

## Senapan serbu magasin belakang (5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-serbu-terompet-78` | FAMAS F1 (1978) | 0.07×0.76×0.27 | –×0.757×– | bagian: pelatuk, kaki; dipegang |
| `senapan-serbu-lengkung-77` | Steyr AUG A1 (1977) | 0.05×0.79×0.3 | –×0.79×– | bagian: gagang2, pelatuk; dipegang |
| `senapan-serbu-inggris-02` | L85A2 (2002) | 0.06×0.78×0.3 | –×0.785×– | bagian: pelatuk; dipegang |
| `senapan-serbu-ringkas-09` | IWI Tavor X95 (2009) | 0.06×0.58×0.31 | –×0.58×– | bagian: pelatuk; dipegang |
| `senapan-serbu-tiongkok-95` | QBZ-95 (1995) | 0.05×0.75×0.31 | –×0.746×– | bagian: pelatuk; dipegang |

## Senapan runduk (9)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-runduk-42` | Mosin-Nagant PU (1942) | 0.08×1.23×0.24 | –×1.232×– | bagian: pelatuk; dipegang |
| `senapan-runduk-41` | K98k + ZF42 (1941) | 0.07×1.11×0.25 | –×1.11×– | bagian: pelatuk; dipegang |
| `senapan-runduk-63` | Dragunov SVD (1963) | 0.07×1.22×0.24 | –×1.225×– | bagian: pelatuk; dipegang |
| `senapan-runduk-88` | M24 SWS (1988) | 0.24×1.09×0.31 | –×1.092×– | bagian: pelatuk, kaki; dipegang |
| `senapan-runduk-jauh-08` | L115A3 (2008) | 0.25×1.3×0.31 | –×1.3×– | bagian: popor, pelatuk, kaki; dipegang |
| `senapan-antimateriel-82` | Barrett M82A1 (1982) | 0.32×1.45×0.36 | –×1.448×– | bagian: pelatuk, kaki; dipegang |
| `senapan-runduk-ekstrem-01` | CheyTac M200 (2001) | 0.3×1.4×0.33 | –×1.4×– | bagian: pelatuk, kaki; dipegang |
| `senapan-antimateriel-nusantara-07` | Pindad SPR-2 (2007) | 0.32×1.75×0.35 | –×1.755×– | bagian: pelatuk, kaki; dipegang |
| `senapan-runduk-69` | Steyr SSG 69 (1969) | 0.09×1.14×0.24 | –×1.14×– | bagian: pelatuk; dipegang |

## Senapan mesin (12)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-mesin-piring-14` | Lewis (1914) | 0.32×1.28×0.37 | –×1.28×– | bagian: mag, pelatuk, kaki; dipegang |
| `senapan-mesin-magasin-18` | BAR M1918A2 (1918) | 0.31×1.21×0.32 | –×1.215×– | bagian: pelatuk, kaki; dipegang |
| `senapan-mesin-magasin-atas-38` | Bren Mk I (1938) | 0.32×1.16×0.44 | –×1.156×– | bagian: pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-piring-lebar-28` | DP-28 (1928) | 0.33×1.27×0.33 | –×1.27×– | bagian: mag, pelatuk, kaki; dipegang |
| `senapan-mesin-selubung-34` | MG 34 (1934) | 0.31×1.22×0.32 | –×1.219×– | bagian: pelatuk, kaki; dipegang |
| `senapan-mesin-selubung-42` | MG 42 (1942) | 0.32×1.22×0.32 | –×1.22×– | bagian: tutup, pelatuk, kaki; dipegang |
| `senapan-mesin-sabuk-69` | PKM (1969) | 0.31×1.19×0.31 | –×1.192×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-regu-61` | RPK (1961) | 0.28×1.04×0.3 | –×1.04×– | bagian: pelatuk, kaki; dipegang |
| `senapan-mesin-sabuk-57` | M60 (1957) | 0.32×1.1×0.34 | –×1.105×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-serbaguna-58` | FN MAG / M240 (1958) | 0.32×1.27×0.32 | –×1.263×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-regu-74` | FN Minimi / M249 (1974) | 0.3×1.04×0.31 | –×1.038×– | bagian: tutup, pelatuk, pegangan, kaki; dipegang |
| `senapan-mesin-regu-97` | IWI Negev (1997) | 0.3×1.02×0.29 | –×1.02×– | bagian: pelatuk, popor, kaki; dipegang |

## Senapan mesin berat & gatling (11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `gatling-roda-62` | Gatling 1862 (1862) | 1.56×2.14×1.41 | –×–×– | bagian: laras, kluster, engkol |
| `senapan-mesin-roda-10` | Maxim M1910 (kereta Sokolov) (1910) | 0.54×1.31×0.67 | 0.52×1.3×0.68 | bagian: putar, laras, pelatuk, kokang |
| `senapan-mesin-luncur-08` | MG 08 (1908) | 0.45×1.3×0.54 | –×–×– | bagian: putar, laras, pelatuk, kokang |
| `senapan-mesin-air-12` | Vickers Mk I (1912) | 0.75×1.26×0.55 | –×–×– | bagian: putar, laras, pelatuk, kokang |
| `senapan-mesin-piringan-pendingin-97` | Hotchkiss 1897 (1897) | 0.87×1.52×0.63 | –×–×– | bagian: putar, laras, pelatuk |
| `senapan-mesin-udara-19` | Browning M1919A4 (1919) | 0.66×1.21×0.43 | –×–×– | bagian: putar, laras, tutup, pelatuk |
| `senapan-mesin-berat-33` | Browning M2HB (kaki tiga M3) (1933) | 0.82×1.94×0.52 | –×–×– | bagian: putar, laras, tutup, pelatuk |
| `gatling-listrik-63` | M134 Minigun (1963) | 0.84×1.16×0.86 | –×–×– | bagian: putar, laras, pelatuk, kluster; saluran peluru ikut berputar dengan laras, lepas dari kotaknya |
| `senapan-mesin-berat-38` | DShK 1938 (1938) | 0.82×1.96×0.65 | –×–×– | bagian: putar, laras, pelatuk |
| `senapan-mesin-berat-98` | Kord 6P50 (kaki tiga 6T7) (1998) | 0.87×1.98×0.45 | –×–×– | bagian: putar, laras, tutup, pelatuk |
| `senapan-mesin-super-berat-49` | KPV 14,5 mm (1949) | 0.96×2.38×0.65 | –×–×– | bagian: putar, laras, pelatuk |

## Granat & pelontar granat (13)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `granat-nanas-18` | Mk 2 (1918) | 0.06×0.06×0.12 | –×–×0.114 | bagian: tuas; dipegang |
| `granat-tongkat-24` | Stielhandgranate 24 (1924) | 0.07×0.08×0.37 | –×–×0.365 | dipegang |
| `granat-lonjong-15` | Mills No. 36 (1915) | 0.06×0.07×0.1 | –×–×0.102 | bagian: tuas; dipegang |
| `granat-limun-41` | F-1 (1941) | 0.06×0.06×0.12 | –×–×0.117 | bagian: tuas; dipegang |
| `granat-telur-54` | RGD-5 (1954) | 0.06×0.06×0.12 | –×–×0.117 | bagian: tuas; dipegang |
| `granat-bola-68` | M67 (1968) | 0.07×0.07×0.09 | –×–×0.09 | bagian: tuas; dipegang |
| `granat-asap-42` | M18 (1942) | 0.06×0.07×0.15 | –×–×0.146 | bagian: tuas; dipegang |
| `granat-kejut-95` | M84 (1995) | 0.05×0.06×0.14 | –×–×0.133 | bagian: tuas; dipegang |
| `pelontar-granat-patah-61` | M79 (1961) | 0.06×0.73×0.27 | –×0.731×– | bagian: laras, pelatuk; dipegang |
| `senapan-pelontar-69` | M16A2 + M203 (1969) | 0.05×1×0.29 | –×1.003×– | bagian: pelatuk; dipegang |
| `pelontar-granat-silinder-83` | Milkor MGL (1983) | 0.15×0.78×0.3 | –×0.778×– | bagian: drum, pelatuk; dipegang |
| `pelontar-granat-otomatis-67` | Mk 19 (1967) | 0.82×1.39×0.53 | –×–×– | bagian: putar, laras, tutup, pelatuk |
| `pelontar-granat-otomatis-drum-71` | AGS-17 (1971) | 0.73×1.06×0.47 | –×–×– | bagian: putar, laras, pelatuk |

## Peluncur roket & rudal panggul (20)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `peluncur-roket-tabung-42` | Bazooka M1 (1942) | 0.12×1.37×0.22 | –×1.37×– | bagian: pelatuk; dipegang |
| `peluncur-roket-perisai-43` | Panzerschreck RPzB 54 (1943) | 0.36×1.64×0.38 | –×1.64×– | bagian: pelatuk; dipegang |
| `peluncur-roket-sekali-pakai-43` | Panzerfaust 60 (1943) | 0.15×1.04×0.19 | –×1.045×– | bagian: pelatuk, pisir; dipegang |
| `peluncur-roket-pegas-43` | PIAT (1943) | 0.1×0.99×0.4 | –×0.99×– | bagian: pelatuk; dipegang |
| `peluncur-roket-kayu-54` | RPG-2 (1954) | 0.08×1.2×0.19 | –×1.2×– | bagian: pelatuk; dipegang |
| `peluncur-roket-corong-61` | RPG-7 + PG-7V (1961) | 0.11×1.34×0.23 | –×1.34×– | bagian: pelatuk; dipegang |
| `peluncur-roket-teleskop-63` | M72 LAW (1963) | 0.08×0.89×0.21 | –×0.893×– | bagian: pejera, pisir; dipegang |
| `peluncur-roket-sekali-pakai-87` | AT4 (1987) | 0.13×1.02×0.22 | –×1.016×– | bagian: sandar; dipegang |
| `meriam-panggul-64` | Carl Gustaf M2/M3 (1964) | 0.22×1.07×0.36 | –×1.065×– | bagian: corong, pelatuk, kaki; dipegang |
| `rudal-panggul-ringan-09` | NLAW (2009) | 0.2×1.02×0.29 | –×1.016×– | bagian: pelatuk; dipegang |
| `rudal-panggul-atas-96` | FGM-148 Javelin (1996) | 0.4×1.2×0.31 | –×1.2×– | dipegang |
| `rudal-kaki-tiga-70` | BGM-71 TOW (M220) (1970) | 1.15×2.21×0.99 | –×2.21×– | bagian: putar, laras |
| `rudal-kaki-tiga-rendah-98` | 9M133 Kornet (1998) | 1.02×1.36×0.66 | –×–×– | bagian: putar, laras |
| `rudal-kaki-tiga-kecil-72` | MILAN (1972) | 0.66×1.2×0.53 | –×–×– | bagian: putar, laras |
| `rudal-kaki-tiga-optik-97` | Spike LR (1997) | 0.74×1.28×0.61 | –×–×– | bagian: putar, laras |
| `rudal-antipesawat-panggul-68` | Strela-2 (1968) | 0.09×1.44×0.27 | –×1.44×– | bagian: pelatuk; dipegang |
| `rudal-antipesawat-panggul-83` | 9K38 Igla (1983) | 0.1×1.7×0.24 | –×1.7×– | bagian: pelatuk; dipegang |
| `rudal-antipesawat-panggul-81` | FIM-92 Stinger (1981) | 0.29×1.52×0.27 | –×1.52×– | bagian: pelatuk, antena; dipegang |
| `rudal-antipesawat-tiga-97` | Starstreak LML (1997) | 0.93×1.4×1.44 | –×–×– | bagian: putar, laras |
| `rudal-antipesawat-kursi-88` | Mistral (1988) | 1.06×2×1.32 | –×–×– | bagian: putar, laras |

## Penyembur api (3)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `penyembur-api-43` | M2-2 (1943) | 0.54×1.13×0.64 | –×–×– | bagian: tongkat; dipegang |
| `penyembur-api-35` | Flammenwerfer 35 (1935) | 0.55×1.26×0.57 | –×–×– | bagian: tongkat; dipegang |
| `peluncur-api-88` | RPO-A Shmel (1988) | 0.13×0.92×0.25 | –×0.92×– | bagian: pelatuk; dipegang |

## Senjata tajam & kuno (18)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `bayonet-pisau-98` | bayonet S84/98 (1898) | 0.03×0.06×0.38 | –×–×0.385 | dipegang |
| `pisau-komando-41` | Fairbairn–Sykes (1941) | 0.03×0.05×0.3 | –×–×0.298 | dipegang |
| `kelewang-marsose-11` | Klewang Marechaussee (1911) | 0.06×0.09×0.74 | –×–×0.755 | dipegang |
| `parang` | parang Nusantara (1900) | 0.03×0.05×0.59 | –×–×0.6 | dipegang |
| `golok` | golok Betawi/Ciomas (1900) | 0.03×0.17×0.46 | –×–×0.47 | dipegang |
| `mandau` | mandau Dayak (1800) | 0.03×0.08×0.75 | –×–×0.73 | dipegang |
| `rencong` | rencong Aceh (1700) | 0.03×0.1×0.34 | –×–×0.33 | dipegang |
| `pedang-perwira` | pedang kavaleri/perwira abad ke-19 (1850) | 0.05×0.1×0.94 | –×–×0.96 | dipegang |
| `katana` | katana (1600) | 0.08×0.08×1 | –×–×1 | dipegang |
| `tombak-pusaka` | tombak Jawa (1700) | 0.04×0.06×2.2 | –×–×2.2 | dipegang |
| `busur-panah` | busur panjang (1400) | 0.06×0.77×1.61 | –×–×1.6 | dipegang |
| `busur-silang` | crossbow abad ke-15 (1450) | 0.71×0.85×0.14 | 0.7×0.85×– | bagian: picu, pelatuk; dipegang |
| `senapan-sumbu` | istinggar / matchlock abad ke-16 (1550) | 0.07×1.35×0.2 | –×1.35×– | bagian: ular, pelatuk; dipegang |
| `pistol-batu-api` | pistol flintlock laut abad ke-18 (1756) | 0.06×0.42×0.18 | –×0.42×– | bagian: ayam, pelatuk; dipegang |
| `meriam-lela` | lela Melayu (1700) | 0.66×1.3×0.79 | –×1.3×– | bagian: putar, laras |
| `meriam-rentaka` | rentaka (1650) | 1×0.95×0.75 | –×0.95×– | bagian: putar, laras |
| `perisai-talawang` | talawang Dayak (1800) | 0.42×0.11×1.22 | 0.42×–×1.22 | dipegang |
| `tameng-huru-hara` | tameng polikarbonat (1980) | 0.59×0.13×0.9 | 0.56×–×0.9 | dipegang |

## Rudal udara ke udara (11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-pemburu-panas-78` | AIM-9L (1978) | 0.46×2.87×0.47 | –×2.87×– | ganjal bisa disembunyikan |
| `rudal-lepas-pemburu-panas-03` | AIM-9X (2003) | 0.32×3.04×0.33 | –×3.02×– | ganjal bisa disembunyikan |
| `rudal-lepas-radar-91` | AIM-120 (1991) | 0.45×3.67×0.47 | –×3.66×– | ganjal bisa disembunyikan |
| `rudal-lepas-radar-58` | AIM-7 (1958) | 0.72×3.67×0.75 | –×3.66×– | ganjal bisa disembunyikan |
| `rudal-lepas-jarak-jauh-74` | AIM-54 (1974) | 0.66×4.02×0.71 | –×4.01×– | ganjal bisa disembunyikan |
| `rudal-lepas-ramjet-16` | Meteor (2016) | 0.47×3.71×0.49 | –×3.7×– | ganjal bisa disembunyikan |
| `rudal-lepas-lincah-05` | IRIS-T (2005) | 0.32×2.94×0.34 | –×2.94×– | ganjal bisa disembunyikan |
| `rudal-lepas-lincah-84` | R-73 (1984) | 0.36×2.94×0.39 | –×2.93×– | ganjal bisa disembunyikan |
| `rudal-lepas-sirip-kisi-94` | R-77 (1994) | 0.62×3.61×0.62 | –×3.6×– | ganjal bisa disembunyikan |
| `rudal-lepas-jarak-jauh-14` | R-37M (2014) | 0.54×4.07×0.6 | –×4.06×– | ganjal bisa disembunyikan |
| `rudal-lepas-radar-16` | PL-15 (2016) | 0.43×4.01×0.46 | –×4×– | ganjal bisa disembunyikan |

## Rudal serang darat & antikapal (19)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-heli-84` | AGM-114 Hellfire (1984) | 0.24×1.64×0.26 | –×1.63×– | ganjal bisa disembunyikan |
| `rudal-lepas-kamera-72` | AGM-65 Maverick (1972) | 0.51×2.5×0.56 | –×2.49×– | ganjal bisa disembunyikan |
| `rudal-lepas-antiradar-83` | AGM-88 HARM (1983) | 0.78×4.11×0.82 | –×4.1×– | ganjal bisa disembunyikan |
| `rudal-lepas-antikapal-77` | AGM-84 Harpoon (1977) | 0.65×3.85×0.7 | –×3.84×– | ganjal bisa disembunyikan |
| `rudal-lepas-antikapal-79` | AM39 Exocet (1979) | 0.78×4.7×0.83 | –×4.69×– | ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-83` | BGM-109 Tomahawk (1983) | 2.67×5.57×1 | 2.67×5.56×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-siluman-03` | Storm Shadow / SCALP (2003) | 2.84×5.11×0.85 | 2.84×5.1×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-siluman-05` | Taurus KEPD 350 (2005) | 2.06×5.11×0.85 | 2.064×5.1×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-siluman-09` | AGM-158 JASSM (2009) | 2.4×4.28×0.88 | 2.4×4.27×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-antikapal-siluman-18` | AGM-158C LRASM (2018) | 2.4×4.28×0.88 | 2.4×4.27×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-antikapal-12` | Naval Strike Missile (2012) | 1.36×3.96×0.55 | 1.36×3.96×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-antiradar-ramjet-88` | Kh-31 (1988) | 0.8×4.71×0.85 | –×4.7×– | ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-panjang-12` | Kh-101 (2012) | 3×7.45×1.02 | 3×7.45×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-hipersonik-17` | Kh-47M2 Kinzhal (2017) | 1.11×7.4×1.25 | –×7.4×– | ganjal bisa disembunyikan |
| `rudal-lepas-jelajah-kapal-94` | 3M14 Kalibr (1994) | 3.08×6.2×1.03 | 3.08×6.2×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `rudal-lepas-supersonik-02` | P-800 Oniks (2002) | 1.21×8.32×1.31 | –×8.3×– | ganjal bisa disembunyikan |
| `rudal-lepas-supersonik-06` | BrahMos (2006) | 1.11×8.4×1.2 | –×8.4×– | ganjal bisa disembunyikan |
| `rudal-lepas-hipersonik-23` | 3M22 Zircon (2023) | 0.86×8.5×0.94 | –×8.5×– | ganjal bisa disembunyikan |
| `rudal-lepas-supersonik-84` | P-270 Moskit (1984) | 1.49×9.41×1.6 | –×9.39×– | ganjal bisa disembunyikan |

## Torpedo, roket & tabung meriam (5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `torpedo-ringan-66` | Mk 46 (1966) | 0.39×2.59×0.39 | –×2.59×– | bagian: baling1, baling2; ganjal bisa disembunyikan |
| `torpedo-berat-72` | Mk 48 (1972) | 0.63×5.79×0.61 | –×5.79×– | bagian: baling1; ganjal bisa disembunyikan |
| `roket-pesawat-70mm` | FFAR / Hydra 70 (1948) | 0.9×1.43×0.26 | –×1.4×– | ganjal bisa disembunyikan |
| `tabung-roket-19` | LAU-61 / M261 (1965) | 0.47×1.65×0.49 | –×1.65×– | ganjal bisa disembunyikan |
| `tabung-meriam-20mm` | SUU-23/A (1965) | 0.66×5.05×0.72 | –×5.05×– | bagian: laras; ganjal bisa disembunyikan |

## Peluru (4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `peluru-kaliber-kecil` | 9 mm sampai 30 mm (1950) | 0.4×0.08×0.31 | 0.4×–×– |  |
| `peluru-meriam-105` | M1 105 mm dengan selongsong (1941) | 0.41×0.37×0.79 | –×–×0.79 |  |
| `peluru-tank-125` | 3OF26 dan 3BM 125 mm (1970) | 0.51×0.17×0.68 | –×–×0.68 |  |
| `peluru-meriam-155` | M107 / M795 155 mm (1980) | 0.56×0.47×0.86 | –×–×0.85 |  |

## Bom (11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `bom-250kg-39` | SC 250 (1939) | 0.43×1.64×0.48 | –×1.64×– | ganjal bisa disembunyikan |
| `bom-seret-rendah-kecil` | Mk 82 (1954) | 0.31×2.22×0.35 | –×2.22×– | ganjal bisa disembunyikan |
| `bom-seret-rendah-besar` | Mk 84 (1954) | 0.53×3.28×0.59 | –×3.28×– | ganjal bisa disembunyikan |
| `bom-tandan-86` | CBU-87 (1986) | 0.69×2.33×0.66 | –×2.33×– | bagian: tutup; ganjal bisa disembunyikan |
| `bom-bakar-tangki-63` | BLU-1/B (1963) | 0.57×3.3×0.62 | –×3.3×– | ganjal bisa disembunyikan |
| `bom-kedalaman-39` | Mk VII (1939) | 0.83×1.54×0.67 | –×–×– |  |
| `bom-sayap-luncur-23` | FAB-1500 + UMPK (2023) | 2.4×2.8×0.83 | 2.4×2.8×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `bom-pandu-satelit-99` | GBU-31 JDAM (1999) | 0.57×3.88×0.59 | –×3.88×– | ganjal bisa disembunyikan |
| `bom-pandu-laser-76` | GBU-12 Paveway II (1976) | 0.8×3.27×0.86 | –×3.27×– | ganjal bisa disembunyikan |
| `bom-kecil-sayap-wajik-06` | GBU-39 SDB (2006) | 1.38×1.8×0.38 | 1.38×1.8×– | bagian: sayapl, sayapr; ganjal bisa disembunyikan |
| `bom-parasut` | bom layar parasut (gaya BLU-82/ranjau udara) (1942) | 2.3×2.3×4.35 | –×–×– | bagian: parasut |

## Bom raksasa & nuklir (10)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `bom-gempa-44` | Tallboy (1944) | 1.12×6.35×1.1 | –×6.35×– | ganjal bisa disembunyikan |
| `bom-gempa-raksasa-45` | Grand Slam (1945) | 1.35×7.74×1.35 | –×7.74×– | ganjal bisa disembunyikan |
| `bom-raksasa-udara-03` | GBU-43/B MOAB (2003) | 1.65×9.19×1.88 | –×9.19×– | ganjal bisa disembunyikan |
| `bom-penembus-raksasa-11` | GBU-57 MOP (2011) | 1.25×6.2×1.43 | –×6.2×– | ganjal bisa disembunyikan |
| `bom-penembus-91` | GBU-28 (1991) | 1.08×5.7×1.16 | –×5.7×– | ganjal bisa disembunyikan |
| `bom-atom-ramping-45` | Little Boy (1945) | 0.86×3×0.91 | –×3×– | ganjal bisa disembunyikan |
| `bom-atom-gemuk-45` | Fat Man (1945) | 1.73×3.25×1.91 | –×3.25×– | ganjal bisa disembunyikan |
| `bom-hidrogen-raksasa-61` | AN602 (Tsar Bomba) (1961) | 2.47×8×2.7 | –×8×– | ganjal bisa disembunyikan |
| `bom-nuklir-ramping-68` | B61 (1968) | 0.41×3.56×0.44 | –×3.56×– | ganjal bisa disembunyikan |
| `hulu-ledak-banyak-86` | MIRV di bus Peacekeeper/W87 (1986) | 2.28×2.37×2.17 | –×–×– |  |

## Ranjau & penjinak (12)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `ranjau-laut-tanduk-08` | ranjau kontak M08 (1908) | 1.01×1.05×1.52 | –×–×– |  |
| `ranjau-dasar-laut-83` | Mk 65 / Quickstrike (1983) | 0.62×2.7×0.69 | –×2.7×– | ganjal bisa disembunyikan |
| `ranjau-lompat-35` | S-Mine 35 (1935) | 0.26×0.25×0.19 | –×–×– |  |
| `ranjau-piring-42` | Tellermine 42/43 (1942) | 0.32×0.36×0.1 | 0.32×–×– |  |
| `ranjau-arah-60` | M18A1 Claymore (1960) | 0.23×0.33×0.19 | –×–×– |  |
| `ranjau-kupu-kupu` | PFM-1 (1970) | 0.26×0.24×0.02 | –×–×– |  |
| `ranjau-antitank-62` | TM-62M (1962) | 0.32×0.35×0.13 | 0.32×–×– |  |
| `bom-pinggir-jalan` | jeriken 20 liter (2004) | 0.96×1.22×0.46 | –×–×– |  |
| `detektor-ranjau` | AN/PSS-14 / VMH (2006) | 0.28×1.15×0.87 | –×1.15×– | dipegang |
| `robot-penjinak-02` | TALON / PackBot (2002) | 0.54×0.94×0.83 | –×–×– | bagian: meja, lengan1, lengan2, jepit |
| `kotak-peledak` | plunger awal abad ke-20 (1910) | 0.36×0.72×0.55 | –×–×– |  |
| `tnt-tali-peledak` | dinamit dan sumbu (1900) | 0.38×0.28×0.28 | –×–×– |  |

## Yang dilewati

- Keris, bambu runcing, dan torpedo umum: sudah ada di stok (`genggam-*`, `torpedo*`).
- V-1: ada di kit rudal (`bom-terbang-rel-44`).
- Martel: ditandai dilewati di daftar.

## Yang belum pas

- Ukuran taksiran: `pistol-dinas-nusantara-09`, `pistol-mitraliur-nusantara-06`, `senapan-serbu-tiongkok-19`, `senapan-serbu-peredam-22` (panjang dengan peredam), rentang sayap `rudal-lepas-jelajah-panjang-12`, serta bentuk dan ukuran `rudal-lepas-hipersonik-23`.
- Mirip satu sama lain karena aslinya mirip: `rudal-lepas-supersonik-02` dan `-06`; `rudal-lepas-jelajah-siluman-09` dan `rudal-lepas-antikapal-siluman-18`; `bom-gempa-44` dan `bom-gempa-raksasa-45` (beda utamanya ukuran).
- Tinggi `granat-nanas-18` dan `granat-kejut-95` serta lebar `tameng-huru-hara` lebih sekitar 5% (hitungan milimeter: tuas granat dan bingkai tameng).
- Tali sandang, selang, dan kabel kaku; tidak ikut melentur saat senjata digerakkan.
- Sabuk peluru tidak ikut bergerak saat tutup atas dibuka. Saluran peluru `gatling-listrik-63` ikut berputar dengan laras dan lepas dari kotaknya.
- `bom-kecil-sayap-wajik-06`: sayap hanya boleh berayun sedikit (0,3 rad); kalau dilipat penuh bilahnya menembus badan dan sirip.
- `bom-tandan-86` digambar dengan tutup terbuka; tutup rapat di ujung gerak `tutup`.
- `ranjau-lompat-35`: badan `dalam` melompat 1,2 m; kalau dipotret di ujung gerak, kaleng dan badan terpisah (memang begitu).
- Titik tangan (`DATA.tangan`) belum dicoba di karakter ber-rig, baru dihitung dari letak genggaman.
