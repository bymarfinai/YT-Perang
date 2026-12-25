# Senjata infanteri dan amunisi negara lain, gelombang 1 (152 aset)

Status: **disetujui user sebagai stok 25 Des 2026**, belum dipasang ke episode. Properti visual untuk animasi: bentuk luar dan bagian yang bergerak saja.
Baris `kit-alut-senjata-10` (92 senjata) dan `kit-alut-amunisi-10` (60 amunisi) di `tools/forma/ALUTSISTA.md` §6, dipecah jadi sembilan kit.

| Generator | Jumlah | Kelompok |
|---|---|---|
| `tools/forma/kit-alut-senjata-10.mjs` | 21 | Senjata tajam & kuno |
| `tools/forma/kit-alut-senjata-11.mjs` | 19 | Senjata tajam & kuno, Senapan kokang & semiotomatis, Pistol |
| `tools/forma/kit-alut-senjata-12.mjs` | 14 | Senapan serbu, Senapan serbu magasin belakang, Senapan runduk |
| `tools/forma/kit-alut-senjata-13.mjs` | 10 | Senapan mesin, Senapan mesin berat & gatling |
| `tools/forma/kit-alut-senjata-14.mjs` | 14 | Pistol, Pistol mitraliur |
| `tools/forma/kit-alut-senjata-15.mjs` | 14 | Granat & pelontar granat, Peluncur roket & rudal panggul, Penyembur api |
| `tools/forma/kit-alut-amunisi-10.mjs` | 24 | Rudal udara ke udara, Rudal serang darat & antikapal |
| `tools/forma/kit-alut-amunisi-11.mjs` | 21 | Rudal serang darat & antikapal, Rudal antiudara, Bom raksasa & nuklir, Bom |
| `tools/forma/kit-alut-amunisi-12.mjs` | 15 | Torpedo, roket & tabung meriam, Ranjau & penjinak, Peluru |

**Cara baca dan pakai**
- "Nyata" = kotak batas GLB yang diukur `potret.mjs` (meter); "Acuan" = `DATA.ukuran`; "–" = tidak dibandingkan. Semua selisih ≤ 5%.
- Angka lebar/tinggi rudal bersirip X lebih kecil dari rentang sirip, karena rentang diukur diagonal.
- Titik pegang, `DATA.tangan`, `DATA.geser`, `DATA.moncong`, dan part gerak mengikuti `kit-alut-senjata.md`.
- Rudal, bom, dan torpedo di ganjal kayu `r_dudukan_*` (sembunyikan saat terbang atau jatuh). `r_pendorong` = roket pendorong lepas ke belakang, `r_sayapl/r` = sayap melipat, `r_payung`, `r_baling`, `r_jarum`.
- `pelontar-bom-laut-42`: enam ayunan (`ayun1`–`ayun6`) mengayun menyamping, satu ayunan membawa empat bom.

**Pemeriksaan**
- Ke-152 aset dipotret dan dilihat dari depan dan belakang (d34, b34). Pose ujung (`--ujung`) dilihat untuk contoh tiap keluarga bentuk, bukan untuk semua aset; arah putar yang salah sudah dibalik.
- Tidak ada kunci atau nama kembar di seluruh `kit-alut-*`. Berkas terbesar 70 KB.
- Tidak menjiplak tulisan, nomor, atau lambang. Nama tipe hanya di `acuan`.

**Kelemahan**
- Sebagian besar ukuran diisi dari ingatan (lihat "Sumber"); yang bertanda "perkiraan" tidak punya angka resmi yang ditemukan.
- Pistol dan pistol mitraliur modern masih agak kotak; lekuk gagang disederhanakan.
- Pengaturan alas `pelontar-bom-laut-42` dan kaki tiga `rudal-kaki-tiga-jarak-jauh-11` adalah perkiraan.
- Warna garis pada rudal dan bom hanya hiasan umum, bukan kode warna yang diteliti.
- Rudal jelajah dan bom bersayap tampil dengan sayap terbuka; posisi terlipat hanya lewat part gerak.
- Uji pegang di tangan tokoh belum dilakukan; `tangan` diisi otomatis dengan cara kit lama.

**Dilewati karena sudah ada di stok:** FN FNC (bentuknya sama dengan SS1), L115A3 (AWM). SAMP/T sudah ada sebagai kendaraan; di sini hanya rudalnya.

## Sumber

Dicocokkan ke sumber saat dibuat:

| Aset | Yang dicocokkan | Sumber |
|---|---|---|
| `senapan-mesin-regu-22` | panjang 1.063 mm dengan peredam (semula 1,21 m, sudah dibetulkan) | <https://en.wikipedia.org/wiki/M250_light_machine_gun> |
| `senapan-serbu-nusantara-ringkas-08` | 770 mm terbuka | <https://en.wikipedia.org/wiki/Pindad_SS2> |
| `senapan-serbu-jepang-20` | popor terbuka 850 mm, laras 330 mm | <https://en.wikipedia.org/wiki/Howa_Type_20> |
| `pistol-rusia-15` | 205–207 mm (semula 220 mm, sudah dibetulkan) | <https://en.wikipedia.org/wiki/Lebedev_pistol> |
| `rudal-kaki-tiga-jarak-jauh-11` | tabung dan rudal saja | <https://www.targikielce.pl/storage/file/core_files/2022/8/10/1fe55abc77af0aa7fd6fea8926564627/smSkifEnN.pdf> |
| `rudal-lepas-jauh-24` | 5,03 m, 0,34 m, rentang 1,08 m (angka Wikipedia berbeda; dipakai lembar fakta Angkatan Laut AS) | <https://www.navy.mil/Resources/Fact-Files/Display-FactFiles/Article/4580875/aim-174b-gunslinger-sm-6-air-launched-configuration/> |
| `rudal-jelajah-komet-auri-53` | 8,29 m, 1,2 m, rentang 4,77 m | <https://en.wikipedia.org/wiki/KS-1_Komet> |
| `rudal-lepas-ramjet-09` | 5,38 m, 0,38 m; lebar 0,96 m hanya dari satu sumber | <https://missilethreat.csis.org/missile/asmp/>, <https://www.globalsecurity.org/wmd/world/france/asmp.htm> |
| `rudal-lepas-jelajah-turki-11` | panjang ±4 m saja; rentang dan penampang perkiraan | <https://roketsan.com.tr/en/products/som-stand-missile> |
| `amunisi-cerdas-drone-15` | 1 m, 160 mm | <https://roketsan.com.tr/en/products/mam-l-smart-micro-munition> |
| `rudal-antikapal-alri-60` | 5,8 m, 0,76 m, rentang 2,4 m | <https://en.wikipedia.org/wiki/P-15_Termit> |
| `rudal-antiudara-kapal-prancis-01` | 4,9 m, 180 mm, rentang pendorong 0,79 m; garis tengah pendorong dari sumber lemah (forum) | <https://seaforces.org/wpnsys/SURFACE/Aster-SAM.htm> |
| `bom-pandu-roket-07` | 3,1 m, rentang 0,78 m | <https://armyrecognition.com/military-products/army/missiles/bombs/aasm-hammer> |
| `bom-kecil-tiga-pencari-20` | 1,76 m, 15–18 cm, rentang 1,68 m | <https://www.airandspaceforces.com/weapons-platforms/gbu-53-sdbii/>, <https://designation-systems.net/dusrm/app5/stormbreaker.html> |
| `bom-100kg-indonesia-12` | 1,1 m, 273 mm | <https://en.wikipedia.org/wiki/P-100_Bomb>, <https://dahana.id/bomb-p-series/> |
| `bom-nuklir-mini-61` | 79 × 28 cm | <https://en.wikipedia.org/wiki/Davy_Crockett_(nuclear_device)> |
| `torpedo-berat-tni-al-80` | 6,15 m, 533 mm, lisensi PTDI | <https://ekonomi.bisnis.com/read/20210116/257/1343737/mengenal-torpedo-sut-buatan-dirgantara-indonesia> |
| `ranjau-serang-atas-21` | tinggi 510 mm, garis tengah 220 mm | <https://roe.ru/en/production/land-forces/engineer-equipment/ptkm-1r/> |

Aset lain (134 dari 152) **dari ingatan**, tidak dicek ke sumber. Yang dicari tapi tidak ketemu: ukuran Talos, Durandal, Sea Cat, dan bom Cooper.
Tahun di `DATA` = kira-kira mulai dipakai atau diperkenalkan, juga dari ingatan.

## Daftar aset

### Senjata tajam & kuno (`senjata-10`, 21)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pedang-sabit-mesir` | khopesh (1300 SM) | 0.03×0.09×0.54 | –×–×0.54 | dipegang |
| `perisai-bundar-yunani` | aspis prajurit hoplit (480 SM) | 0.92×0.14×0.92 | 0.92×–×0.92 | dipegang |
| `pedang-pendek-romawi` | gladius (50) | 0.06×0.07×0.64 | –×–×0.64 | dipegang |
| `lembing-romawi` | pilum (50) | 0.05×0.05×2 | –×–×2 | dipegang |
| `perisai-lengkung-romawi` | scutum (50) | 0.66×0.25×1.07 | 0.66×–×1.07 | dipegang |
| `kapak-perang-berjanggut` | kapak Viking (900) | 0.04×0.18×0.92 | –×–×0.92 | dipegang |
| `pedang-panjang-ksatria` | longsword abad ke-14 (1350) | 0.04×0.21×1.11 | –×–×1.12 | dipegang |
| `tombak-kapak` | halberd (1500) | 0.05×0.31×2.19 | –×–×2.2 | dipegang |
| `gada-bola-berduri` | morning star (1450) | 0.18×0.18×0.82 | –×–×0.82 | dipegang |
| `pedang-dua-tangan-raksasa` | zweihänder (1530) | 0.2×0.38×1.73 | –×–×1.73 | dipegang |
| `pedang-tusuk-ramping` | rapier (1620) | 0.13×0.22×1.14 | –×–×1.14 | dipegang |
| `pedang-lengkung-usmani` | kilij (1600) | 0.03×0.17×0.97 | –×–×0.97 | dipegang |
| `belati-tinju-india` | katar (1700) | 0.11×0.03×0.45 | –×–×0.45 | dipegang |
| `pisau-bengkok-nepal` | khukuri (1890) | 0.03×0.08×0.4 | –×–×0.4 | dipegang |
| `tombak-bilah-lengkung-jepang` | naginata (1200) | 0.08×0.1×2.12 | –×–×2.1 | dipegang |
| `pedang-moro-kampilan` | kampilan (1750) | 0.04×0.12×1.05 | –×–×1.05 | dipegang |
| `badik` | badik Bugis-Makassar (1700) | 0.03×0.08×0.32 | –×–×0.32 | dipegang |
| `celurit` | celurit Madura (1850) | 0.04×0.25×0.53 | –×–×0.53 | dipegang |
| `kujang` | kujang Sunda (1400) | 0.03×0.07×0.37 | –×–×0.37 | dipegang |
| `sumpit-dayak` | sumpit (blowgun) Kalimantan (1800) | 0.04×2.05×0.06 | –×2.05×– | dipegang |
| `busur-lengkung-balik` | busur komposit Mongol (1220) | 0.06×0.74×1.18 | –×–×1.18 | dipegang; titik terendah 6 mm di atas z = 0 |

### Senjata tajam & kuno (`senjata-11`, 4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-batu-api-22` | Brown Bess (Land Pattern) (1722) | 0.06×1.49×0.22 | –×1.49×– | gerak: ayam, pemantik, pelatuk; dipegang |
| `senapan-lengkung-afganistan` | jezail (1840) | 0.05×1.72×0.36 | –×1.72×– | gerak: ayam, pemantik, pelatuk; dipegang |
| `senapan-mulut-terompet` | blunderbuss (1770) | 0.09×0.76×0.22 | –×0.76×– | gerak: ayam, pemantik, pelatuk; dipegang |
| `senapan-lantak-53` | Enfield 1853 (1853) | 0.05×1.4×0.21 | –×1.4×– | gerak: ayam, pelatuk; dipegang |

### Senapan kokang & semiotomatis (`senjata-11`, 13)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-jarum-41` | Dreyse (1841) | 0.04×1.41×0.23 | –×1.42×– | gerak: pelatuk; dipegang |
| `senapan-tuas-bawah-71` | Martini-Henry (1871) | 0.04×1.24×0.17 | –×1.245×– | gerak: tuas, pelatuk; dipegang |
| `senapan-tuas-gelang-73` | Winchester 1873 (1873) | 0.04×1.1×0.21 | –×1.1×– | gerak: tuas, pelatuk, ayam; dipegang |
| `senapan-kokang-belanda-71` | Beaumont M1871 (KNIL) (1871) | 0.09×1.32×0.19 | –×1.32×– | gerak: pelatuk; dipegang |
| `senapan-kokang-hindia-belanda-95` | Hembrug Mannlicher M95 (KNIL) (1895) | 0.08×1.29×0.18 | –×1.29×– | gerak: pelatuk; dipegang |
| `senapan-kokang-panjang-05` | Arisaka Tipe 38 (1905) | 0.08×1.28×0.18 | –×1.28×– | gerak: pelatuk; dipegang |
| `senapan-kokang-panjang-98` | Gewehr 98 (1898) | 0.08×1.25×0.2 | –×1.25×– | gerak: pelatuk; dipegang |
| `karabin-hutan-44` | Lee-Enfield No. 5 (1944) | 0.07×1×0.2 | –×1×– | gerak: pelatuk; dipegang |
| `senapan-kokang-italia-91` | Carcano M91 (1891) | 0.08×1.29×0.18 | –×1.285×– | gerak: pelatuk; dipegang |
| `senapan-kokang-prancis-36` | MAS-36 (1936) | 0.07×1.02×0.19 | –×1.02×– | gerak: pelatuk; dipegang |
| `senapan-semiotomatis-hindia-belanda-41` | Johnson M1941 (dipesan KNIL) (1941) | 0.08×1.16×0.21 | –×1.165×– | gerak: pelatuk; dipegang |
| `senapan-gentel-parit-17` | Winchester 1897 Trench Gun (1917) | 0.05×1×0.2 | –×1×– | gerak: palu, pelatuk; dipegang |
| `senapan-gentel-tempur-79` | Franchi SPAS-12 (1979) | 0.06×1.04×0.2 | –×1.041×– | gerak: pelatuk, popor; dipegang |

### Pistol (`senjata-11`, 2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `revolver-koboi-73` | Colt Single Action Army (1873) | 0.04×0.32×0.18 | –×0.318×– | gerak: silinder, palu, pelatuk; dipegang |
| `pistol-enam-laras-37` | pepperbox Allen & Thurber (1837) | 0.05×0.21×0.14 | –×0.21×– | gerak: laras, palu; dipegang |

### Senapan serbu (`senjata-12`, 7)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-terjun-payung-42` | FG 42 (model awal) (1942) | 0.42×0.97×0.32 | –×0.975×– | gerak: pelatuk, kaki; dipegang |
| `senapan-serbu-pendek-79` | AKS-74U (1979) | 0.06×0.73×0.27 | –×0.73×– | gerak: pelatuk, popor; dipegang |
| `senapan-serbu-senyap-87` | AS Val (1987) | 0.06×0.87×0.22 | –×0.875×– | gerak: pelatuk, popor; dipegang |
| `senapan-serbu-ruang-ganda-94` | AN-94 (1994) | 0.06×0.94×0.28 | –×0.943×– | gerak: pelatuk, popor; dipegang |
| `senapan-serbu-swiss-90` | SIG SG 550 (1990) | 0.06×1×0.29 | –×0.998×– | gerak: pelatuk, popor, kaki; dipegang |
| `senapan-serbu-jepang-20` | Howa Tipe 20 (2020) | 0.05×0.85×0.28 | –×0.854×– | gerak: pelatuk; dipegang |
| `senapan-serbu-nusantara-ringkas-08` | Pindad SS2-V5 (2008) | 0.06×0.77×0.29 | –×0.77×– | gerak: pelatuk, popor; dipegang |

### Senapan serbu magasin belakang (`senjata-12`, 2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-serbu-balok-90` | HK G11 (1990) | 0.07×0.75×0.22 | –×0.752×– | gerak: kokang, pelatuk; dipegang |
| `senapan-serbu-membulat-01` | FN F2000 (2001) | 0.08×0.69×0.28 | –×0.694×– | gerak: pelatuk; dipegang |

### Senapan runduk (`senjata-12`, 5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-antitank-18` | Mauser Tankgewehr M1918 (1918) | 0.54×1.7×0.38 | –×1.691×– | gerak: pelatuk, kaki; dipegang |
| `senapan-antitank-panjang-41` | PTRD-41 (1941) | 0.58×2.02×0.39 | –×2.02×– | gerak: pelatuk, kaki; dipegang |
| `senapan-antitank-finlandia-39` | Lahti L-39 (1939) | 0.41×2.24×0.55 | –×2.24×– | gerak: pelatuk, kokang, kaki; dipegang |
| `senapan-runduk-presisi-72` | HK PSG-1 (1972) | 0.07×1.23×0.26 | –×1.23×– | gerak: pelatuk; dipegang |
| `senapan-antimateriel-20mm-98` | Denel NTW-20 (1998) | 0.54×1.79×0.42 | –×1.795×– | gerak: pelatuk, kaki; dipegang |

### Senapan mesin (`senjata-13`, 6)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-mesin-hindia-belanda-02` | Madsen (KNIL) (1902) | 0.46×1.14×0.5 | –×1.143×– | gerak: kokang, pelatuk, kaki; dipegang |
| `senapan-mesin-magasin-sabit-15` | Chauchat M1915 (1915) | 0.46×1.14×0.31 | –×1.143×– | gerak: pelatuk, kaki; dipegang |
| `senapan-mesin-jepang-36` | Tipe 96 (1936) | 0.48×1.07×0.52 | –×1.07×– | gerak: pegangan, pelatuk, kaki; dipegang |
| `senapan-mesin-regu-drum-44` | RPD (1944) | 0.5×1.04×0.34 | –×1.037×– | gerak: tutup, pelatuk, kaki; dipegang |
| `senapan-mesin-serbaguna-15` | HK MG5 (2015) | 0.5×1.16×0.36 | –×1.16×– | gerak: tutup, pegangan, pelatuk, popor, kaki; dipegang |
| `senapan-mesin-regu-22` | SIG M250 (dengan peredam) (2022) | 0.48×1.06×0.37 | –×1.063×– | gerak: tutup, pelatuk, kaki; dipegang; panjang termasuk peredam |

### Senapan mesin berat & gatling (`senjata-13`, 4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `senapan-mesin-berat-jepang-32` | Tipe 92 (1932) | 0.72×1.22×0.57 | –×1.22×– | gerak: putar, laras |
| `senapan-mesin-roda-43` | SG-43 Goryunov (kereta Degtyarev) (1943) | 0.73×1.62×0.56 | –×1.62×– | gerak: putar, laras, tutup, pelatuk |
| `meriam-laras-jajar-73` | Nordenfelt lima laras (tiang geladak) (1873) | 0.49×1.45×1.25 | –×1.45×– | gerak: putar, laras, tuas |
| `gatling-tiga-laras-83` | GAU-19/A (tiang pendek) (1983) | 0.45×1.38×0.98 | –×1.38×– | gerak: putar, laras, putaran |

### Pistol (`senjata-14`, 7)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-jepang-25` | Nambu Tipe 14 (1925) | 0.03×0.23×0.15 | –×0.23×– | gerak: pelatuk; dipegang |
| `pistol-saku-31` | Walther PPK (1931) | 0.03×0.15×0.12 | –×0.155×– | gerak: palu, pelatuk; dipegang; panjang -3% |
| `pistol-dinas-nusantara-35` | Browning Hi-Power (Pindad P1) (1935) | 0.04×0.2×0.14 | –×0.2×– | gerak: palu, pelatuk; dipegang |
| `pistol-lempeng-42` | FP-45 Liberator (1942) | 0.03×0.14×0.13 | –×0.141×– | gerak: pelatuk; dipegang |
| `revolver-magnum-55` | Colt Python (laras 6 inci) (1955) | 0.04×0.29×0.16 | –×0.29×– | gerak: silinder, palu, pelatuk; dipegang |
| `pistol-polimer-98` | FN Five-seveN (1998) | 0.03×0.21×0.15 | –×0.208×– | gerak: pelatuk; dipegang |
| `pistol-rusia-15` | Kalashnikov PL-15 (2015) | 0.03×0.2×0.14 | –×0.207×– | gerak: pelatuk; dipegang; panjang -3% |

### Pistol mitraliur (`senjata-14`, 7)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `pistol-mitraliur-lipat-atas-43` | PPS-43 (1943) | 0.06×0.82×0.28 | –×0.82×– | gerak: pelatuk, popor; dipegang |
| `pistol-mitraliur-jepang-42` | Tipe 100 (1942) | 0.25×0.89×0.19 | –×0.89×– | gerak: pelatuk; dipegang |
| `pistol-mitraliur-nusantara-59` | Beretta M12 (Pindad PM1) (1959) | 0.06×0.65×0.28 | –×0.645×– | gerak: pelatuk, popor; dipegang |
| `pistol-mitraliur-kecil-61` | vz. 61 Škorpion (1961) | 0.04×0.52×0.21 | –×0.517×– | gerak: pelatuk, popor; dipegang |
| `pistol-mitraliur-kotak-70` | MAC-10 (1970) | 0.05×0.55×0.29 | –×0.548×– | gerak: pelatuk; dipegang |
| `pistol-mitraliur-tabung-96` | PP-19 Bizon (1996) | 0.07×0.69×0.18 | –×0.69×– | gerak: pelatuk, popor; dipegang |
| `pistol-mitraliur-polimer-09` | CZ Scorpion EVO 3 A1 (2009) | 0.06×0.67×0.3 | –×0.67×– | gerak: pelatuk, popor; dipegang |

### Granat & pelontar granat (`senjata-15`, 5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `botol-bakar-39` | bom botol (Molotov) (1939) | 0.08×0.09×0.29 | –×–×0.287 | dipegang |
| `granat-telur-39` | Eihandgranate 39 (1939) | 0.06×0.06×0.1 | –×–×0.1 | dipegang |
| `granat-jepang-37` | Tipe 97 (1937) | 0.05×0.05×0.1 | –×–×0.1 | dipegang |
| `pelontar-granat-samping-09` | M320 (versi lepas, popor keluar) (2009) | 0.06×0.56×0.23 | –×0.56×– | gerak: laras, pelatuk, bidik; dipegang |
| `pelontar-granat-drum-94` | RG-6 (1994) | 0.15×0.68×0.26 | –×0.68×– | gerak: drum, pelatuk; dipegang |

### Peluncur roket & rudal panggul (`senjata-15`, 8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-panggul-serat-75` | M47 Dragon (1975) | 0.86×1.15×0.61 | –×1.154×– | gerak: pelatuk, kaki; dipegang |
| `peluncur-roket-kepala-besar-87` | Panzerfaust 3 (1987) | 0.15×1.2×0.25 | –×1.2×– | gerak: pelatuk; dipegang |
| `peluncur-roket-tabung-panjang-89` | RPG-29 Vampir (1989) | 0.15×1.85×0.41 | –×1.85×– | gerak: pelatuk, kaki; dipegang |
| `peluncur-roket-serbu-84` | Mk 153 SMAW (dengan tabung roket) (1984) | 0.62×1.37×0.48 | –×1.371×– | gerak: pelatuk, kaki; dipegang |
| `peluncur-roket-sekali-pakai-91` | Instalaza C90 (1991) | 0.16×0.94×0.25 | –×0.94×– | gerak: pelatuk; dipegang |
| `rudal-antipesawat-kepala-besar-75` | Blowpipe (1975) | 0.22×1.38×0.37 | –×1.39×– | gerak: pelatuk; dipegang |
| `rudal-antipesawat-berkursi-77` | RBS 70 (1977) | 1.21×1.75×1.35 | –×1.75×– | gerak: putar, laras |
| `rudal-kaki-tiga-jarak-jauh-11` | Stugna-P (tabung 130 mm + koper kendali) (2011) | 1.09×1.73×0.74 | –×1.73×– | gerak: putar, laras, koper; alas kaki tiga perkiraan; tabung sedikit terlalu gemuk |

### Penyembur api (`senjata-15`, 1)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `penyembur-api-cincin-42` | Flamethrower Portable No. 2 "Lifebuoy" (1942) | 0.66×1×0.62 | –×–×– | gerak: tongkat; dipegang |

### Rudal udara ke udara (`amunisi-10`, 12)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-gemuk-56` | AIM-4 Falcon (1956) | 0.36×2.02×0.38 | –×2.02×– | rentang 0,51 m diukur diagonal (sirip X) |
| `roket-udara-raksasa-57` | AIR-2 Genie (1957) | 0.71×2.96×0.78 | –×2.95×– |  |
| `rudal-lepas-auri-61` | K-13 (AURI) (1961) | 0.38×2.83×0.39 | –×2.83×– |  |
| `rudal-lepas-inggris-64` | Red Top (1964) | 0.65×3.33×0.68 | –×3.32×– |  |
| `rudal-lepas-pencegat-70` | R-40 (1970) | 1.03×6.23×1.08 | –×6.22×– |  |
| `rudal-lepas-mungil-73` | R-60 (1973) | 0.28×2.09×0.3 | –×2.09×– |  |
| `rudal-lepas-prancis-76` | R.550 Magic (1976) | 0.47×2.73×0.49 | –×2.72×– |  |
| `rudal-lepas-kupu-83` | R-27 (1983) | 0.69×4.09×0.72 | –×4.08×– |  |
| `rudal-lepas-prancis-96` | MICA (1996) | 0.4×3.11×0.42 | –×3.1×– |  |
| `rudal-lepas-polos-98` | ASRAAM (1998) | 0.32×2.92×0.34 | –×2.9×– |  |
| `rudal-lepas-sirip-banyak-06` | Python 5 (2006) | 0.46×3.11×0.48 | –×3.1×– |  |
| `rudal-lepas-jauh-24` | AIM-174B (2024) | 0.77×5.04×0.82 | –×5.03×– |  |

### Rudal serang darat & antikapal (`amunisi-10`, 12)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-lepas-kendali-radio-59` | AGM-12 Bullpup (1959) | 0.67×3.23×0.71 | –×3.2×– |  |
| `bom-luncur-kamera-67` | AGM-62 Walleye (1967) | 0.83×3.44×0.87 | –×3.44×– | gerak: baling |
| `rudal-jelajah-bomber-60` | AGM-28 Hound Dog (1960) | 3.7×12.95×2.2 | 3.7×12.95×– |  |
| `rudal-jelajah-bomber-62` | Kh-22 (1962) | 3×11.71×2.31 | 3×11.65×– |  |
| `rudal-jelajah-komet-auri-53` | KS-1 Komet (AURI, di pengebom Tu-16) (1953) | 4.77×8.38×2.23 | 4.77×8.29×– |  |
| `rudal-lepas-kamera-80` | Kh-29T (1980) | 0.78×3.92×0.84 | –×3.9×– |  |
| `rudal-lepas-jelajah-82` | AGM-86 ALCM (1982) | 3.66×6.38×1.26 | 3.66×6.32×– | gerak: sayapl, sayapr |
| `rudal-lepas-jelajah-siluman-90` | AGM-129 ACM (1990) | 3.1×6.36×0.86 | 3.1×6.35×– | gerak: sayapl, sayapr; sayap menyapu ke depan, melipat ke depan |
| `bom-luncur-kotak-98` | AGM-154 JSOW (1998) | 2.7×4.11×0.76 | 2.7×4.1×– | gerak: sayapl, sayapr |
| `rudal-lepas-ramjet-09` | ASMP-A (2009) | 0.96×5.39×0.67 | 0.96×5.38×– |  |
| `rudal-lepas-jelajah-turki-11` | SOM (rentang dan penampang perkiraan) (2011) | 2.6×4.04×0.75 | 2.6×4×– | gerak: sayapl, sayapr |
| `amunisi-cerdas-drone-15` | MAM-L (rentang perkiraan) (2015) | 0.26×1.01×0.29 | –×1×– |  |

### Rudal serang darat & antikapal (`amunisi-11`, 2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-antikapal-alri-60` | P-15 Termit (ALRI) (1960) | 2.4×5.98×1.99 | 2.4×5.8×– | panjang +3% karena ujung pendorong menonjol ke belakang |
| `rudal-antikapal-raksasa-83` | P-700 Granit (1983) | 2.6×10.03×1.96 | 2.6×10×– |  |

### Rudal antiudara (`amunisi-11`, 4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-antiudara-kapal-62` | Sea Cat (TNI AL) (1962) | 0.46×1.5×0.49 | –×1.48×– |  |
| `rudal-antiudara-ramjet-59` | RIM-8 Talos (1959) | 2×9.95×2.11 | 1.98×9.8×– |  |
| `rudal-antiudara-kapal-13` | RIM-174 SM-6 (2013) | 0.8×6.55×0.9 | –×6.55×– | rentang 1,08 m diukur diagonal; r_pendorong bisa lepas |
| `rudal-antiudara-kapal-prancis-01` | Aster 30 (2001) | 0.56×4.92×0.64 | –×4.9×– |  |

### Bom raksasa & nuklir (`amunisi-11`, 4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `rudal-balistik-laut-64` | UGM-27 Polaris A-3 (1964) | 1.63×10.06×1.58 | –×9.86×– | +2% karena corong di luar panjang acuan |
| `rudal-balistik-laut-90` | UGM-133 Trident II (1990) | 2.51×13.86×2.43 | –×13.58×– | +2% karena corong di luar panjang acuan |
| `bom-hidrogen-raksasa-54` | Mk 17 (1954) | 1.84×7.56×2.02 | –×7.52×– |  |
| `bom-nuklir-mini-61` | M388 Davy Crockett (1961) | 0.32×0.8×0.33 | –×0.787×– |  |

### Bom (`amunisi-11`, 11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `bom-kecil-pir-16` | bom Cooper 20 lb (1916) | 0.16×0.62×0.19 | –×0.62×– | gerak: baling |
| `bom-pantul-43` | bom Upkeep (1943) | 1.81×1.28×1.4 | 1.82×1.27×– | gerak: tong; lebar termasuk dudukan kayu; bom sendiri 1,52 m |
| `bom-tong-besar-41` | bom HC 4000 lb Cookie (1941) | 0.9×2.96×0.98 | –×2.94×– |  |
| `bom-pandu-radio-43` | Fritz X (1943) | 1.24×3.36×1.16 | –×3.32×– |  |
| `bom-roket-bersayap-43` | Hs 293 (1943) | 3.1×3.89×1.09 | 3.1×3.82×– |  |
| `bom-seret-rendah-62` | FAB-500 M62 (1962) | 0.52×2.47×0.53 | –×2.47×– |  |
| `bom-tandan-68` | Mk 20 Rockeye II (1968) | 0.61×2.36×0.67 | –×2.34×– |  |
| `bom-landasan-77` | Durandal (1977) | 0.31×2.54×0.35 | –×2.49×– |  |
| `bom-pandu-roket-07` | AASM Hammer 250 (2007) | 0.55×3.11×0.6 | –×3.1×– |  |
| `bom-kecil-tiga-pencari-20` | GBU-53/B (2020) | 1.68×1.76×0.37 | 1.68×1.76×– | gerak: sayapl, sayapr |
| `bom-100kg-indonesia-12` | P-100L buatan Indonesia (TNI AU) (2012) | 0.36×1.1×0.36 | –×1.1×– |  |

### Torpedo, roket & tabung meriam (`amunisi-12`, 6)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `torpedo-pertama-1866` | torpedo Whitehead 1866 (1866) | 0.42×3.35×0.48 | –×3.35×– | gerak: baling |
| `torpedo-raksasa-jepang-33` | Tipe 93 (Long Lance) (1933) | 0.73×8.98×0.7 | –×9×– | gerak: baling1, baling2 |
| `torpedo-roket-77` | VA-111 Shkval (1977) | 0.63×8.24×0.67 | –×8.2×– |  |
| `torpedo-berat-tni-al-80` | SUT 533 mm (TNI AL, kepala latih) (1980) | 0.63×6.16×0.61 | –×6.15×– | gerak: baling1, baling2; tanpa selongsong kabel (dengan selongsong 6,62 m) |
| `pelontar-bom-laut-42` | Hedgehog (tata letak dan alas perkiraan) (1942) | 2.32×2.5×1.22 | –×–×– | gerak: ayun1, ayun2, ayun3, ayun4, ayun5, ayun6, engkol |
| `roket-pesawat-82-37` | RS-82 (1937) | 0.14×0.61×0.16 | –×0.606×– | gerak: baling |

### Ranjau & penjinak (`amunisi-12`, 4)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `ranjau-dasar-kerucut-80` | Manta MN103 (1980) | 0.98×0.98×0.44 | 0.98×–×0.44 |  |
| `ranjau-kaki-karet-58` | PMN (1958) | 0.16×0.11×0.06 | –×–×– | lebar termasuk sumbat dan cincin; badan 112 mm |
| `ranjau-pasak-kawat-42` | POMZ-2 (panjang kawat perkiraan) (1942) | 0.12×0.72×0.42 | –×–×– |  |
| `ranjau-serang-atas-21` | PTKM-1R (rentang kaki perkiraan) (2021) | 0.56×0.59×0.51 | –×–×0.51 | gerak: badan |

### Peluru (`amunisi-12`, 5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Catatan |
|---|---|---|---|---|
| `klip-peluru-40` | peluru Bofors 40 mm L/60 (1936) | 0.26×0.07×0.46 | –×–×0.455 |  |
| `peluru-meriam-88` | 8,8 cm Flak 36 / KwK 36 (88 × 571 mm) (1940) | 0.45×0.57×0.93 | –×–×0.932 |  |
| `peluru-kapal-tempur-406` | 16 inci Mk 8 (kantong isian perkiraan) (1939) | 1.02×0.81×1.83 | –×–×1.829 |  |
| `peluru-mortir` | 60 mm, 81 mm, dan 120 mm (panjang perkiraan) (1950) | 0.62×0.2×0.74 | –×–×– |  |
| `peluru-pandu-155` | M982 Excalibur (rentang sirip perkiraan) (2007) | 0.38×1×0.4 | –×0.99×– |  |
