# Senjata infanteri, gelombang 2: kuno, api awal, kokang/semi, serbu, runduk (134 aset)

Status: **belum dilihat user**, belum dipasang ke episode. Properti visual untuk animasi: bentuk luar dan bagian yang bergerak saja.
Sisa baris `kit-alut-senjata` di `tools/forma/ALUTSISTA.md` §6 bagian Kuno, Api awal, Kokang/semi, Serbu, dan Runduk.

| Generator | Jumlah | Kelompok |
|---|---|---|
| `tools/forma/kit-alut-senjata-20.mjs` | 24 | Senjata tajam & kuno |
| `tools/forma/kit-alut-senjata-21.mjs` | 11 | Senjata tajam & kuno |
| `tools/forma/kit-alut-senjata-22.mjs` | 14 | Senjata tajam & kuno, Senapan kokang & semiotomatis, Pistol |
| `tools/forma/kit-alut-senjata-23.mjs` | 8 | Senapan kokang & semiotomatis |
| `tools/forma/kit-alut-senjata-24.mjs` | 10 | Senapan kokang & semiotomatis |
| `tools/forma/kit-alut-senjata-25.mjs` | 11 | Senapan serbu, Senapan runduk, Senapan serbu magasin belakang |
| `tools/forma/kit-alut-senjata-26.mjs` | 15 | Senapan serbu |
| `tools/forma/kit-alut-senjata-27.mjs` | 13 | Senapan serbu, Senapan serbu magasin belakang |
| `tools/forma/kit-alut-senjata-28.mjs` | 17 | Senapan runduk |
| `tools/forma/kit-alut-senjata-29.mjs` | 11 | Senapan runduk |

**Cara baca**
- "Nyata" = kotak batas GLB yang diukur `potret.mjs` (meter); "Acuan" = `DATA.ukuran`; "–" = tidak dibandingkan.
- Panjang ditarik otomatis ke acuan. Tinggi dan lebar pada tabel ini diisi dari hasil model, jadi selisih 0% di situ BUKAN bukti kecocokan dengan benda asli. Yang bermakna hanya panjang (atau tinggi, untuk senjata tajam yang berdiri).
- Sumber "ingatan" = tidak dicocokkan ke web. W1–W17 lihat daftar sumber.
- † = tambahan di luar §6 (10 aset, senjata Nusantara dan satu pedang pelaut).
- Sumbu dan titik pegang: kepala `tools/forma/kit-alut-senjata.mjs`. Berkas terbesar 89 KB (`senapan-serbu-marinir-10`).

**Sudah dicek**: kompilasi ketat semua lolos; potret samping, depan, dan belakang semua aset dilihat; potret gerak di ujung batas untuk semua kit 23–29, busur silang, busur Jepang, dan senapan kit 22; alas menapak; kunci dan nama tidak kembar dengan stok alutsista dan stok perang; isi `src` sama dengan hasil generator.

### Senjata tajam & kuno (`senjata-20`, 24)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `helm-tertutup-yunani` | helm Korintus (500 SM) | 0.21×0.36×0.38 | –×–×0.38 | ingatan | – |
| `tombak-raksasa-makedonia` | sarissa (335 SM) | 0.05×0.05×6.1 | –×–×6.1 | ingatan | – |
| `tombak-panjang-infanteri` | pike abad ke-17 (1640) | 0.04×0.05×4.9 | –×–×4.9 | ingatan | – |
| `pedang-golok-ksatria` | falchion (1270) | 0.03×0.18×0.89 | –×–×0.9 | ingatan | – |
| `pedang-dua-tangan-skotlandia` | claymore (1500) | 0.05×0.33×1.39 | –×–×1.4 | ingatan | – |
| `kapak-perang-berkuda` | kapak kavaleri abad ke-16 (1550) | 0.05×0.21×0.72 | –×–×0.72 | ingatan | – |
| `gada-bersirip` | flanged mace (1480) | 0.11×0.11×0.64 | –×–×0.64 | ingatan | – |
| `pedang-pendek-pelaut` | cutlass angkatan laut 1804 (1804) † | 0.09×0.14×0.84 | –×–×0.84 | ingatan | – |
| `belati-jarum-italia` | stiletto abad ke-16 (1580) | 0.03×0.08×0.3 | –×–×0.3 | ingatan | – |
| `bayonet-jarum-segitiga` | bayonet soket senapan batu api (1750) | 0.03×0.06×0.53 | –×–×0.53 | ingatan | – |
| `gada-parit-17` | trench club Perang Dunia I (1917) | 0.08×0.08×0.48 | –×–×0.48 | ingatan | – |
| `busur-silang-berengkol` | crossbow + cranequin abad ke-15 (1480) | 0.69×0.78×0.16 | 0.7×0.78×– | ingatan | engkol |
| `pedang-lengkung-persia` | shamshir (1650) | 0.03×0.22×0.95 | –×–×0.95 | ingatan | – |
| `pedang-cakram-india` | talwar (1700) | 0.07×0.15×0.88 | –×–×0.92 | ingatan | – |
| `pedang-pendamping-jepang` | wakizashi (1600) | 0.06×0.08×0.7 | –×–×0.72 | ingatan | – |
| `belati-jepang` | tanto (1550) | 0.05×0.05×0.39 | –×–×0.4 | ingatan | – |
| `tombak-silang-jepang` | jumonji yari (1580) | 0.04×0.16×2.5 | –×–×2.5 | ingatan | – |
| `busur-tinggi-jepang` | yumi (1550) | 0.05×0.94×2.22 | –×–×2.21 | ingatan | – |
| `lembing-lempar-afrika` | assegai lempar (isijula) (1800) | 0.03×0.04×1.72 | –×–×1.72 | ingatan | – |
| `tombak-tusuk-zulu` | iklwa (1820) | 0.04×0.07×1.22 | –×–×1.22 | ingatan | – |
| `perisai-kulit-zulu` | isihlangu (1850) | 0.64×0.08×1.52 | 0.64×–×1.52 | ingatan | – |
| `bumerang-berburu` | bumerang Aborigin (kylie) (1770) | 0.05×0.44×0.48 | –×–×0.48 | ingatan | – |
| `pedang-kayu-obsidian` | macuahuitl (1500) | 0.04×0.14×0.78 | –×–×0.8 | W11 | – |
| `tombak-obsidian` | tepoztopilli (1500) | 0.04×0.17×1.78 | –×–×1.8 | W11 | – |

### Senjata tajam & kuno (`senjata-21`, 11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `pedang-berluk-moro` | kris/kalis Moro (1850) | 0.03×0.13×0.63 | –×–×0.62 | W1 | – |
| `tombak-trisula` | tombak trisula Jawa/Bali (1700) | 0.04×0.15×2.05 | –×–×2.05 | W10 | – |
| `kerambit` | kerambit Minangkabau (1800) † | 0.03×0.1×0.21 | –×–×0.21 | W7 | – |
| `pedang-panjang-aceh` | sikin panjang (peudeueng) (1870) † | 0.03×0.08×0.75 | –×–×0.74 | W2 | – |
| `pedang-kepala-naga-nias` | balato Nias (1880) † | 0.04×0.12×0.66 | –×–×0.66 | W3 | – |
| `wedhung` | wedhung keraton Jawa (1850) † | 0.03×0.05×0.33 | –×–×0.33 | W5 | – |
| `cabang` | cabang/tekpi (1700) † | 0.03×0.15×0.48 | –×–×0.47 | W9 | – |
| `perisai-salawaku` | salawaku (1800) † | 0.15×0.1×0.9 | 0.15×–×0.9 | W4 | – |
| `sewar` | sewar Sumatra (1850) † | 0.03×0.07×0.3 | –×–×0.31 | W6 | – |
| `tumbuk-lada` | tumbuk lada Melayu (1850) † | 0.03×0.07×0.28 | –×–×0.28 | W6 | – |
| `pedang-rambut-kuda-timor` | surik Timor (1850) † | 0.06×0.06×0.77 | –×–×0.78 | W8 | – |

### Senjata tajam & kuno (`senjata-22`, 5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-sumbu-bertongkat` | arquebus/musket sumbu ±1600 dengan tongkat garpu (1600) | 0.09×1.55×1.17 | –×1.55×– | ingatan | ayam |
| `senapan-batu-api-prancis-77` | Charleville 1777 (1777) | 0.06×1.52×0.22 | –×1.515×– | ingatan | ayam, pemantik, pelatuk |
| `senapan-pemburu-panjang-amerika` | Kentucky/Pennsylvania rifle (1775) | 0.05×1.55×0.27 | –×1.55×– | ingatan | ayam, pemantik, pelatuk |
| `senapan-alur-inggris-00` | Baker rifle + bayonet pedang (1800) | 0.07×1.77×0.22 | –×1.77×– | ingatan | ayam, pemantik, pelatuk |
| `senapan-lantak-amerika-61` | Springfield 1861 + bayonet soket (1861) | 0.05×1.89×0.21 | –×1.88×– | ingatan | ayam, pelatuk |

### Senapan kokang & semiotomatis (`senjata-22`, 8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-blok-samping-66` | Snider (juga dipakai KNIL) (1866) | 0.05×1.25×0.21 | –×1.25×– | ingatan | ayam, pelatuk, blok |
| `senapan-jarum-prancis-66` | Chassepot + bayonet yatagan (1866) | 0.08×1.88×0.19 | –×1.88×– | ingatan | pelatuk |
| `karabin-tabung-popor-63` | Spencer carbine (1863) | 0.06×0.99×0.21 | –×0.99×– | ingatan | ayam, tuas, pelatuk |
| `senapan-tuas-kuningan-60` | Henry rifle (1860) | 0.04×1.13×0.23 | –×1.135×– | ingatan | tuas, pelatuk, ayam |
| `senapan-bison-blok-jatuh-74` | Sharps 1874 (1874) | 0.05×1.22×0.25 | –×1.22×– | ingatan | ayam, tuas, pelatuk, pisir |
| `senapan-blok-putar-67` | Remington Rolling Block (1867) | 0.04×1.28×0.21 | –×1.28×– | ingatan | ayam, blok, pelatuk |
| `karabin-selubung-88` | Karabiner 88 (Gewehr 88 versi pendek) (1888) | 0.05×0.95×0.19 | –×0.95×– | ingatan | pelatuk |
| `senapan-kokang-pintu-samping-92` | Krag–Jørgensen (model Amerika) (1892) | 0.07×1.25×0.18 | –×1.245×– | ingatan | pelatuk, pintu |

### Pistol (`senjata-22`, 1)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `revolver-laut-51` | Colt 1851 Navy (1851) | 0.04×0.33×0.18 | –×0.33×– | ingatan | silinder, tuas, palu, pelatuk |

### Senapan kokang & semiotomatis (`senjata-23`, 8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `karabin-tarik-lurus-95` | Steyr-Mannlicher M1895 Stutzen (1895) | 0.08×1×0.18 | –×1.003×– | ingatan | pelatuk |
| `senapan-kokang-prancis-16` | Berthier Mle 1907-15 M16 (1916) | 0.08×1.31×0.18 | –×1.306×– | ingatan | pelatuk |
| `senapan-tarik-lurus-kanada-10` | Ross Mk III (1910) | 0.08×1.29×0.25 | –×1.285×– | ingatan | pelatuk, pisir |
| `senapan-kokang-telinga-17` | M1917 Enfield / P14 (1917) | 0.07×1.17×0.21 | –×1.175×– | ingatan | pelatuk |
| `senapan-kokang-inggris-41` | Lee-Enfield No. 4 Mk I + bayonet paku (1941) | 0.07×1.36×0.21 | –×1.36×– | ingatan | pelatuk |
| `karabin-bayonet-samping-44` | Mosin-Nagant M1944 (1944) | 0.08×1.02×0.19 | –×1.016×– | ingatan | pelatuk, bayonet |
| `karabin-tarik-lurus-swiss-31` | Schmidt-Rubin K31 (1931) | 0.06×1.1×0.18 | –×1.105×– | ingatan | pelatuk |
| `karabin-senyap-komando-43` | De Lisle (1943) | 0.08×0.89×0.2 | –×0.895×– | ingatan | pelatuk |

### Senapan kokang & semiotomatis (`senjata-24`, 10)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-otomatis-soviet-36` | AVS-36 (1936) | 0.06×1.26×0.22 | –×1.26×– | ingatan | pelatuk |
| `senapan-semiotomatis-jerman-41` | Gewehr 41(W) (1941) | 0.06×1.14×0.2 | –×1.14×– | ingatan | pelatuk |
| `senapan-semiotomatis-prancis-49` | MAS-49 (1949) | 0.07×1.1×0.2 | –×1.1×– | ingatan | pelatuk |
| `senapan-semiotomatis-belgia-49` | FN-49 (SAFN) (1949) | 0.06×1.12×0.21 | –×1.116×– | ingatan | pelatuk |
| `senapan-semiotomatis-mesir-50` | Hakim (1950) | 0.04×1.22×0.21 | –×1.216×– | ingatan | pelatuk |
| `senapan-gentel-pompa-37` | Ithaca 37 (versi militer) (1937) | 0.05×1×0.18 | –×1.005×– | ingatan | pelatuk |
| `senapan-gentel-polisi-51` | Remington 870 (taktis) (1951) | 0.07×1.06×0.21 | –×1.06×– | ingatan | pelatuk |
| `senapan-gentel-marinir-99` | Benelli M4 / M1014 (1999) | 0.06×1.01×0.21 | –×1.01×– | ingatan | pelatuk |
| `senapan-gentel-magasin-97` | Saiga-12 (1997) | 0.07×1.14×0.22 | –×1.145×– | ingatan | pelatuk, popor |
| `senapan-gentel-otomatis-05` | AA-12 (2005) | 0.05×0.97×0.29 | –×0.966×– | ingatan | pelatuk |

### Senapan serbu (`senjata-25`, 8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-serbu-ceko-58` | vz. 58 (1958) | 0.06×0.84×0.26 | –×0.845×– | ingatan | pelatuk |
| `senapan-serbu-seri-seratus-01` | AK-103 (dengan teropong samping) (2001) | 0.06×0.94×0.3 | –×0.943×– | ingatan | pelatuk, popor |
| `senapan-serbu-imbang-78` | AEK-971 (1978) | 0.06×0.96×0.27 | –×0.96×– | ingatan | pelatuk, popor |
| `senapan-serbu-imbang-18` | A-545 (2018) | 0.06×0.96×0.28 | –×0.96×– | ingatan | pelatuk, popor |
| `karabin-serbu-hungaria-65` | AMD-65 (1965) | 0.06×0.85×0.26 | –×0.851×– | ingatan | pelatuk, popor |
| `senapan-serbu-yugoslavia-70` | Zastava M70 (1970) | 0.06×0.94×0.27 | –×0.94×– | ingatan | pelatuk, bidik |
| `senapan-serbu-afrika-selatan-80` | Vektor R4 (1980) | 0.26×1.01×0.33 | –×1.005×– | ingatan | pelatuk, popor, kaki |
| `senapan-serbu-gurun-08` | IWI Galil ACE 23 (2008) | 0.06×0.85×0.27 | –×0.847×– | ingatan | pelatuk |

### Senapan runduk (`senjata-25`, 1)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-runduk-senyap-87` | VSS (1987) | 0.06×0.89×0.23 | –×0.894×– | ingatan | pelatuk |

### Senapan serbu magasin belakang (`senjata-25`, 2)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-serbu-pelontar-94` | OTs-14 Groza (1994) | 0.06×0.7×0.3 | –×0.7×– | ingatan | pelatuk |
| `senapan-serbu-dua-alam-13` | ADS (2013) | 0.05×0.66×0.34 | –×0.66×– | ingatan | pelatuk |

### Senapan serbu (`senjata-26`, 15)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-serbu-modular-ringan-09` | FN SCAR-L (hitam, dengan pelontar granat) (2009) | 0.06×0.89×0.29 | –×0.889×– | ingatan | pelatuk, popor |
| `karabin-serbu-senyap-15` | SIG MCX (dengan peredam) (2015) | 0.04×0.99×0.3 | –×0.99×– | ingatan | tutup, pelatuk, popor |
| `senapan-serbu-ceko-11` | CZ 805 BREN A1 (2011) | 0.06×0.91×0.28 | –×0.91×– | ingatan | pelatuk, popor |
| `senapan-serbu-ceko-16` | CZ BREN 2 (2016) | 0.05×0.85×0.3 | –×0.85×– | ingatan | pelatuk, popor |
| `senapan-serbu-italia-90` | Beretta AR70/90 (1990) | 0.28×0.99×0.32 | –×0.998×– | ingatan | pelatuk, kaki |
| `senapan-serbu-italia-08` | Beretta ARX160 (2008) | 0.07×0.92×0.29 | –×0.92×– | ingatan | pelatuk |
| `senapan-serbu-polandia-17` | FB MSBS Grot C16 (2017) | 0.07×0.9×0.31 | –×0.9×– | ingatan | pelatuk |
| `senapan-serbu-rol-68` | HK33 (popor tarik) (1968) | 0.06×0.86×0.28 | –×0.865×– | ingatan | pelatuk |
| `senapan-serbu-jerman-17` | HK433 (ukuran perkiraan) (2017) | 0.06×0.93×0.28 | –×0.934×– | ingatan | pelatuk, popor |
| `karabin-serbu-jerman-21` | G95A1 / HK416A8 (ukuran perkiraan) (2021) | 0.05×0.9×0.33 | –×0.9×– | ingatan | tutup, pelatuk |
| `senapan-serbu-marinir-10` | M27 IAR (2010) | 0.28×0.94×0.33 | –×0.94×– | ingatan | tutup, pelatuk, kaki |
| `senapan-tempur-aluminium-56` | ArmaLite AR-10 (1956) | 0.05×1.05×0.25 | –×1.05×– | ingatan | tutup, pelatuk |
| `senapan-serbu-empat-rel-98` | M16A4 (1998) | 0.05×1×0.31 | –×1.006×– | ingatan | tutup, pelatuk |
| `karabin-serbu-hutan-67` | CAR-15 / XM177E2 (1967) | 0.05×0.83×0.23 | –×0.826×– | ingatan | tutup, pelatuk |
| `karabin-jarak-dekat-08` | Mk 18 Mod 1 (2008) | 0.05×0.76×0.3 | –×0.762×– | ingatan | tutup, pelatuk |

### Senapan serbu (`senjata-27`, 8)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-tempur-jepang-64` | Howa Tipe 64 (1964) | 0.28×0.99×0.3 | –×0.99×– | ingatan | pelat, pelatuk, kaki |
| `senapan-serbu-jepang-89` | Howa Tipe 89 (1989) | 0.26×0.92×0.3 | –×0.916×– | ingatan | pelatuk, kaki |
| `karabin-serbu-korea-81` | Daewoo K1A (1981) | 0.06×0.84×0.28 | –×0.838×– | ingatan | tutup, pelatuk |
| `senapan-serbu-dua-laras-10` | S&T K11 (2010) | 0.07×0.86×0.35 | –×0.86×– | ingatan | pelatuk |
| `senapan-serbu-heliks-88` | Tipe 88 Korea Utara (magasin heliks) (1988) | 0.08×0.94×0.18 | –×0.94×– | ingatan | pelatuk, popor |
| `senapan-tempur-turki-14` | MPT-76 (2014) | 0.05×0.92×0.26 | –×0.92×– | ingatan | tutup, pelatuk |
| `karabin-serbu-nusantara-ringkas-95` | Pindad SS1-V5 (1995) | 0.06×0.77×0.28 | –×0.77×– | ingatan | pelatuk, popor |
| `senapan-tempur-nusantara-17` | Pindad SS3 (2017) | 0.27×1.11×0.34 | –×1.11×– | W12 | pelatuk, popor, kaki |

### Senapan serbu magasin belakang (`senjata-27`, 5)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-serbu-singapura-99` | SAR 21 (1999) | 0.05×0.8×0.31 | –×0.805×– | W17 | pelatuk |
| `senapan-serbu-australia-15` | EF88 Austeyr (2015) | 0.06×0.8×0.3 | –×0.802×– | ingatan | pelatuk |
| `senapan-serbu-kroasia-13` | HS VHS-2 (2013) | 0.05×0.76×0.35 | –×0.765×– | ingatan | pelatuk |
| `senapan-serbu-iran-04` | KH-2002 (2004) | 0.05×0.78×0.3 | –×0.78×– | W17 | pelatuk |
| `senapan-serbu-ukraina-03` | Vepr (IPI Malyuk awal) (2003) | 0.06×0.7×0.29 | –×0.702×– | ingatan | pelatuk |

### Senapan runduk (`senjata-28`, 17)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-runduk-austria-08` | Steyr SSG 08 (2008) | 0.26×1.13×0.32 | –×1.13×– | ingatan | pelatuk, popor, kaki |
| `senapan-runduk-arktik-82` | Accuracy International L96A1 / AW (1982) | 0.26×1.18×0.33 | –×1.18×– | ingatan | pelatuk, kaki |
| `senapan-runduk-marinir-09` | M40A5 (2009) | 0.26×1.12×0.32 | –×1.124×– | ingatan | pelatuk, kaki |
| `senapan-runduk-magnum-10` | M2010 ESR (dengan peredam) (2010) | 0.28×1.4×0.37 | –×1.4×– | ingatan | pelatuk, popor, kaki |
| `senapan-runduk-multikaliber-21` | Mk 22 MRAD (2021) | 0.28×1.22×0.38 | –×1.22×– | ingatan | pelatuk, popor, kaki |
| `senapan-runduk-prancis-86` | FR F2 (1986) | 0.27×1.2×0.35 | –×1.2×– | ingatan | pelatuk, kaki |
| `senapan-runduk-rusia-98` | SV-98 (dengan peredam) (1998) | 0.26×1.27×0.31 | –×1.27×– | ingatan | pelatuk, kaki |
| `senapan-runduk-presisi-rusia-11` | Orsis T-5000 (2011) | 0.28×1.22×0.36 | –×1.22×– | ingatan | pelatuk, popor, kaki |
| `senapan-runduk-nusantara-03` | Pindad SPR-1 (panjang perkiraan; laras 650) (2003) | 0.26×1.12×0.31 | –×1.12×– | W13 (laras saja; panjang perkiraan) | pelatuk, kaki |
| `senapan-runduk-nusantara-10` | Pindad SPR-3 (2010) | 0.28×1.25×0.36 | –×1.25×– | W13 | pelatuk, popor, kaki |
| `senapan-runduk-rol-90` | HK MSG90 (1990) | 0.27×1.16×0.35 | –×1.165×– | ingatan | pelatuk, kaki |
| `senapan-runduk-semi-08` | M110 SASS (dengan peredam) (2008) | 0.27×1.18×0.35 | –×1.181×– | ingatan | tutup, pelatuk, kaki |
| `senapan-runduk-penerjun-95` | SVDS (1995) | 0.06×1.14×0.23 | –×1.135×– | ingatan | pelatuk, popor |
| `senapan-runduk-ringkas-91` | OTs-03 SVU (1991) | 0.24×0.9×0.35 | –×0.9×– | ingatan | pelatuk, kaki |
| `senapan-runduk-rusia-17` | SVCh Chukavin (laras 410) (2017) | 0.27×1.01×0.35 | –×1.015×– | W16 | pelatuk, kaki |
| `senapan-runduk-senyap-94` | VSK-94 (1994) | 0.06×0.93×0.26 | –×0.932×– | ingatan | pelatuk |
| `senapan-runduk-senyap-besar-04` | VKS / VSSK Vykhlop (ukuran perkiraan) (2004) | 0.28×1.12×0.37 | –×1.12×– | ingatan | pelatuk, kaki |

### Senapan runduk (`senjata-29`, 11)

| Kunci | Acuan | Nyata L×P×T (m) | Acuan L×P×T (m) | Sumber ukuran | Part gerak |
|---|---|---|---|---|---|
| `senapan-antimateriel-ringkas-95` | Barrett M95 (1995) | 0.3×1.15×0.39 | –×1.143×– | ingatan | pelatuk, kaki |
| `senapan-antimateriel-prancis-93` | PGM Hécate II (1993) | 0.3×1.38×0.4 | –×1.38×– | ingatan | pelatuk, kaki |
| `senapan-antimateriel-tiongkok-05` | AMR-2 / CS/LR9 (ukuran perkiraan) (2005) | 0.31×1.42×0.4 | –×1.42×– | ingatan | pelatuk, kaki |
| `senapan-antimateriel-rusia-96` | OSV-96 (1996) | 0.32×1.75×0.42 | –×1.746×– | ingatan | pelatuk, lipat, kaki |
| `senapan-antimateriel-ringkas-rusia-97` | KSVK / ASVK (1997) | 0.31×1.42×0.4 | –×1.42×– | ingatan | pelatuk, kaki |
| `senapan-antimateriel-serbia-93` | Zastava M93 (1993) | 0.31×1.67×0.4 | –×1.67×– | ingatan | pelatuk, kaki |
| `senapan-antimateriel-azerbaijan-08` | IST-14.5 Istiglal (2008) | 0.38×2.25×0.49 | –×2.256×– | W15 | pelatuk, kaki |
| `senapan-antimateriel-ukraina-20` | Snipex Alligator (2020) | 0.36×2×0.48 | –×2×– | W14 | pelatuk, kaki |
| `senapan-antitank-semi-41` | PTRS-41 (1941) | 0.34×2.12×0.36 | –×2.108×– | ingatan | mag, pelatuk, kaki |
| `senapan-antitank-inggris-37` | Boys Mk I (1937) | 0.17×1.57×0.46 | –×1.575×– | ingatan | pelatuk |
| `senapan-antitank-jerman-39` | Panzerbüchse 39 (1939) | 0.32×1.62×0.34 | –×1.62×– | ingatan | popor, pelatuk, kaki |

## Sumber web

- W1 Kris Moro: https://en.wikipedia.org/wiki/Kalis
- W2 Sikin panjang: https://en.wikipedia.org/wiki/Sikin_Panyang , https://www.mandarinmansion.com/item/very-good-sikin-panjang
- W3 Balato: https://en.wikipedia.org/wiki/Balato_(sword) , https://www.dorotheum.com/en/l/2782309
- W4 Salawaku: https://artgallery.yale.edu/collections/objects/159727 , https://www.horniman.ac.uk/object/31.3.50/79
- W5 Wedhung: https://en.wikipedia.org/wiki/Wedung
- W6 Sewar dan tumbuk lada: https://en.wikipedia.org/wiki/Sewar , https://en.wikipedia.org/wiki/Tumbok_lada
- W7 Kerambit: https://en.wikipedia.org/wiki/Karambit
- W8 Surik: https://en.wikipedia.org/wiki/Surik_(sword)
- W9 Cabang/tekpi: https://en.wikipedia.org/wiki/Tekpi
- W10 Trisula Jawa: michaelbackmanltd.com (mata ±20 cm, seluruhnya ±52 cm sebagai mata tombak; panjang batang dari ingatan)
- W11 Macuahuitl dan tepoztopilli: Wikipedia
- W12 SS3: https://en.wikipedia.org/wiki/Pindad_SS2 , weaponsystems.net
- W13 SPR-1 dan SPR-3: https://en.wikipedia.org/wiki/Pindad_SPR
- W14 https://en.wikipedia.org/wiki/Snipex_Alligator
- W15 modernfirearms.net (Istiglal)
- W16 https://en.wikipedia.org/wiki/Chukavin_sniper_rifle
- W17 Wikipedia (KH-2002, SAR 21)

Yang dibaca adalah teks uraian. Gambar rujukan Wikipedia tidak bisa diunduh (429 dan host gambar ditolak proxy), jadi bentuk tidak pernah dibandingkan langsung dengan foto.

## Dilewati

- **Kembar dengan aset gelombang 1**: FN FNC (bentuknya sama dengan `senapan-serbu-nusantara-91`), SIG 516 (`karabin-serbu-piston-04`), saber (`pedang-perwira`), scimitar (sama dengan `pedang-lengkung-persia`), M38 (hanya M44 yang dibuat, bedanya bayonet), AI AWM (dibuat sebagai versi awalnya L96A1/AW, karena AWM = `senapan-runduk-jauh-08`).
- **Rujukan tidak cukup**: Fateh (Iran). Panjang dan bentuknya tidak ditemukan pasti; yang diketahui hanya mirip keluarga karabin yang sudah ada.
- **Sudah ada di gelombang 1**: gladius, pilum, scutum, perisai hoplit, pedang panjang, zweihander, rapier, kilij, khopesh, katar, khukuri, kampilan, badik, celurit, kujang, halberd, morningstar, kapak Viking, naginata, busur Mongol, tulup; Brown Bess, Enfield 1853, Dreyse, Martini-Henry, Winchester 1873, Beaumont, blunderbuss, Colt SAA, pepperbox, jezail; Gewehr 98, Hembrug, Carcano, Arisaka 38, No. 5, MAS-36, Johnson, Winchester 1897, SPAS-12; FG 42, AK-74U, AN-94, AS Val, SIG 550, F2000, G11, Howa 20, SS2-V5; PSG-1, NTW-20, PTRD, Lahti, Tankgewehr.
- Semua yang bertanda "lewati" di §6.

## Kelemahan yang diketahui

- Sebagian besar ukuran dan bentuk dari ingatan. Cocokkan ke foto dulu kalau benda itu jadi fokus cerita, terutama K11, ADS, A-545, VKS, AMR-2, HK433, G95, KH-2002, dan SPR-1.
- Senjata tajam Nusantara mengikuti uraian museum untuk ciri utama; ukiran, pamor, dan hiasan disederhanakan jadi bentuk kartun. Balato tidak memakai sarung berjimat rotan, padahal itu ciri khasnya.
- Senapan modern memakai alat badan yang sama (`eu`, `ar`, `ak`), jadi detail penerima dan pelatuknya mirip. Pembedanya siluet, lengan depan, popor, warna, dan alat bidik.
- Beberapa tipe diberi perlengkapan supaya mudah dibedakan dari saudaranya (teropong samping AK-103, pelontar SCAR-L, peredam MCX, M2010, dan M110, bayonet terpasang pada lima senapan). Panjang yang dicatat sudah termasuk perlengkapan itu.
- Popor lipat yang diputar penuh menyilang di atas gambar magasin; jangan gerakkan popor dan magasin bersamaan di kamera dekat.
- Pegangan kokang karabin `karabin-serbu-senyap-15` terlihat melayang kalau ditarik penuh, karena batangnya tidak dimodelkan.
