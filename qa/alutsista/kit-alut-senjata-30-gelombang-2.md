# Senjata infanteri, gelombang 2: mesin, pistol, PM, granat, roket, rudal panggul, penyembur api (165 aset)

Status: **belum dilihat user**, belum dipasang ke episode. Properti visual untuk animasi: bentuk luar dan bagian luar yang bergerak saja.
Sisa baris `kit-alut-senjata` di `tools/forma/ALUTSISTA.md` §6 bagian Mesin, Pistol/PM, dan Granat/roket/rudal panggul.

| Generator | Jumlah | Kelompok |
|---|---|---|
| `tools/forma/kit-alut-senjata-30.mjs` | 14 | Pistol |
| `tools/forma/kit-alut-senjata-31.mjs` | 17 | Pistol |
| `tools/forma/kit-alut-senjata-32.mjs` | 15 | Pistol mitraliur |
| `tools/forma/kit-alut-senjata-33.mjs` | 15 | Pistol mitraliur |
| `tools/forma/kit-alut-senjata-34.mjs` | 11 | Senapan mesin |
| `tools/forma/kit-alut-senjata-35.mjs` | 12 | Senapan mesin |
| `tools/forma/kit-alut-senjata-36.mjs` | 8 | Senapan mesin berat & gatling |
| `tools/forma/kit-alut-senjata-37.mjs` | 24 | Granat & pelontar granat |
| `tools/forma/kit-alut-senjata-38.mjs` | 19 | Peluncur roket & rudal panggul, Penyembur api |
| `tools/forma/kit-alut-senjata-39.mjs` | 30 | Peluncur roket & rudal panggul, Penyembur api |

**Cara baca**
- "Terukur" = kotak batas GLB dari `potret.mjs` (meter, L×P×T).
- Panjang senjata genggam/panggul ditarik otomatis ke acuan. L dan T tabel ini hasil model, bukan bukti kecocokan. Senjata di kaki tiga/kereta dibuat dengan ukuran per bagian tanpa ditarik; P-nya termasuk kaki dan kotak lepas.
- Sumber "ingatan" = tidak dicocokkan ke web. W = lihat daftar sumber.

**Sudah dicek**: kompilasi ketat; potret depan dan belakang semua aset dilihat; potret gerak di ujung batas dilihat untuk semua kit 34–39 dan 24 aset kit 30–33; kunci dan nama unik terhadap stok alutsista dan stok perang; semua GLB di bawah 90 KB (terbesar 81 KB).


### Pistol (`enjata-30`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `pistol-jepang-34` | Nambu Tipe 94 | 0.04×0.19×0.13 | 0.187 | ingatan | kokang mag pelatuk |
| `pistol-ramping-40` | Mauser HSc | 0.03×0.16×0.12 | 0.16 | ingatan | kokang mag palu pelatuk |
| `pistol-saku-00` | Browning M1900 | 0.03×0.16×0.13 | 0.163 | ingatan | kokang mag pelatuk |
| `pistol-pipa-21` | Astra 400 | 0.04×0.24×0.14 | 0.235 | ingatan | aman kokang mag pelatuk |
| `pistol-polandia-35` | FB Radom Vis wz. 35 | 0.04×0.21×0.14 | 0.211 | ingatan | kokang mag palu pelatuk |
| `pistol-saku-27` | CZ 27 | 0.03×0.15×0.12 | 0.155 | ingatan | kokang mag palu pelatuk |
| `pistol-tegak-12` | Steyr M1912 | 0.04×0.22×0.16 | 0.216 | ingatan | kokang palu pelatuk |
| `pistol-italia-10` | Glisenti M1910 | 0.04×0.21×0.14 | 0.21 | ingatan | kokang mag pelatuk |
| `pistol-swiss-49` | SIG P210 | 0.04×0.21×0.14 | 0.215 | ingatan | kokang mag palu pelatuk |
| `pistol-ceko-75` | CZ 75 | 0.04×0.2×0.15 | 0.206 | ingatan | kokang mag palu pelatuk |
| `pistol-latihan-49` | Ruger Standard / Mk I | 0.04×0.22×0.15 | 0.222 | ingatan | kokang mag pelatuk |
| `pistol-otomatis-soviet-51` | Stechkin APS | 0.04×0.22×0.16 | 0.225 | ingatan | kokang mag palu pelatuk |
| `pistol-senyap-soviet-83` | PSS | 0.04×0.16×0.14 | 0.165 | ingatan | kokang mag palu pelatuk |
| `pistol-senyap-soviet-67` | PB (6P9) dengan peredam | 0.04×0.31×0.14 | 0.31 | ingatan | kokang mag palu pelatuk peredam |
| `revolver-geser-01` | Webley-Fosbery | 0.04×0.28×0.15 | 0.28 | ingatan | kokang palu pelatuk silinder |
| `revolver-kaliber-besar-55` | Smith & Wesson Model 29 (laras 6,5 inci) | 0.05×0.3×0.16 | 0.305 | ingatan | palu pelatuk silinder |
| `revolver-polisi-99` | Smith & Wesson Model 10 / Military & Police | 0.04×0.24×0.12 | 0.236 | ingatan | palu pelatuk silinder |
| `revolver-prancis-92` | Lebel M1892 | 0.04×0.24×0.13 | 0.24 | ingatan | palu pelatuk silinder |
| `revolver-pelatuk-lipat-89` | Bodeo M1889 (pelatuk lipat) | 0.04×0.23×0.13 | 0.235 | ingatan | palu pelatuk pintu silinder |
| `pistol-rusia-03` | MP-443 Grach | 0.04×0.19×0.15 | 0.198 | ingatan | kokang mag palu pelatuk |
| `pistol-rusia-96` | SR-1 Gyurza / Vektor | 0.04×0.2×0.15 | 0.2 | ingatan | aman kokang mag palu pelatuk |
| `pistol-rusia-19` | Udav | 0.04×0.2×0.15 | 0.206 | W8 | kokang mag palu pelatuk |
| `pistol-tuas-remas-79` | HK P7 | 0.04×0.17×0.13 | 0.171 | ingatan | kokang mag pelatuk remas |
| `pistol-polimer-93` | HK USP | 0.04×0.19×0.16 | 0.194 | ingatan | kokang mag palu pelatuk |
| `pistol-komando-96` | HK Mk 23 | 0.04×0.24×0.16 | 0.245 | ingatan | kokang mag palu pelatuk |
| `pistol-ergonomis-06` | HK P30 | 0.04×0.18×0.15 | 0.181 | ingatan | kokang mag palu pelatuk |
| `pistol-gelombang-97` | Walther P99 | 0.04×0.18×0.14 | 0.18 | ingatan | kokang mag pelatuk |
| `pistol-swiss-84` | SIG P226 | 0.04×0.2×0.15 | 0.196 | ingatan | kokang mag palu pelatuk |
| `pistol-membulat-04` | Beretta Px4 Storm | 0.04×0.19×0.15 | 0.193 | ingatan | kokang mag palu pelatuk |
| `pistol-israel-90` | IWI Jericho 941 | 0.04×0.2×0.15 | 0.207 | ingatan | kokang mag palu pelatuk |
| `pistol-ceko-17` | CZ P-10 C | 0.04×0.18×0.14 | 0.187 | ingatan | kancing kokang mag pelatuk |

### Pistol mitraliur (`enjata-32`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `pistol-mitraliur-austria-34` | Steyr-Solothurn MP 34 | 0.26×0.85×0.19 | 0.85 | ingatan | kokang mag pelatuk tutup |
| `pistol-mitraliur-magasin-kiri-28` | MP 28/II | 0.29×0.82×0.18 | 0.82 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-kuningan-41` | Lanchester Mk I | 0.35×0.85×0.2 | 0.85 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-italia-38` | Beretta MAB 38 | 0.07×0.95×0.29 | 0.946 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-finlandia-31` | Suomi KP/-31 | 0.16×0.87×0.22 | 0.87 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-drum-soviet-40` | PPD-40 | 0.15×0.79×0.21 | 0.788 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-karabin-41` | Reising M50 | 0.04×0.9×0.28 | 0.908 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-darurat-45` | MP 3008 | 0.06×0.8×0.28 | 0.8 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-lubang-53` | Sterling L2A3 | 0.28×0.68×0.18 | 0.686 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-australia-42` | Austen Mk I | 0.28×0.84×0.18 | 0.845 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-prancis-49` | MAT-49 | 0.07×0.72×0.28 | 0.72 | ingatan | aman kokang mag pelatuk popor tutup |
| `pistol-mitraliur-denmark-50` | Madsen M/50 | 0.04×0.8×0.31 | 0.8 | W18 (795 mm) | aman kokang mag pelatuk popor |
| `pistol-mitraliur-swedia-45` | Carl Gustaf m/45 (sama dengan Port Said Mesir) | 0.07×0.81×0.3 | 0.808 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-magasin-atas-62` | F1 Australia | 0.06×0.71×0.35 | 0.714 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-jerman-63` | Walther MPK | 0.06×0.65×0.29 | 0.653 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-mungil-86` | Micro Uzi | 0.04×0.5×0.25 | 0.486 | ingatan | aman kokang mag pelatuk popor |
| `pistol-mitraliur-pasar-84` | Intratec TEC-9 | 0.06×0.32×0.28 | 0.317 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-rusia-06` | PP-2000 (popor kawat) | 0.04×0.58×0.3 | 0.582 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-khusus-99` | SR-2 Veresk | 0.06×0.6×0.3 | 0.603 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-swiss-04` | B&T MP9 | 0.05×0.52×0.28 | 0.523 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-pendek-76` | MP5K | 0.06×0.33×0.22 | 0.325 | ingatan | kokang mag pelatuk |
| `pistol-mitraliur-senyap-74` | MP5SD3 | 0.07×0.8×0.29 | 0.805 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-kaliber-besar-99` | HK UMP45 | 0.06×0.69×0.31 | 0.69 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-empat-baris-83` | Spectre M4 | 0.06×0.58×0.27 | 0.58 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-senapan-hitam-82` | Colt 9 mm SMG (RO635) | 0.05×0.73×0.31 | 0.73 | ingatan | kokang mag pelatuk popor tutup |
| `pistol-mitraliur-rusia-08` | PP-19-01 Vityaz-SN | 0.06×0.7×0.26 | 0.705 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-polisi-rusia-94` | PP-91 Kedr | 0.06×0.53×0.22 | 0.53 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-swiss-11` | B&T APC9 | 0.06×0.6×0.32 | 0.595 | ingatan | kokang mag pelatuk popor |
| `pistol-mitraliur-hindia-06` | DRDO MSMC / JVPC | 0.07×0.55×0.3 | 0.55 | W16 (popor dilipat ±552 mm) | kokang mag pelatuk popor |
| `pistol-mitraliur-senyap-korea-03` | Daewoo K7 | 0.07×0.79×0.3 | 0.788 | W11 | kokang mag pelatuk popor |

### Senapan mesin (`enjata-34`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `senapan-mesin-piringan-peluru-09` | Hotchkiss Mk I Portative / Benét-Mercié | 0.41×1.19×0.27 | 1.19 | ingatan | kaki kokang mag pelatuk |
| `senapan-mesin-tabung-air-15` | MG 08/15 | 0.3×1.45×0.34 | 1.448 | ingatan | kaki kokang mag pelatuk tutup |
| `senapan-mesin-corong-jepang-22` | Tipe 11 | 0.32×1.1×0.35 | 1.1 | ingatan | kaki kokang mag pelatuk |
| `senapan-mesin-italia-30` | Breda Modello 30 | 0.38×1.23×0.37 | 1.23 | ingatan | kaki kokang mag pegangan pelatuk |
| `senapan-mesin-jepang-39` | Tipe 99 | 0.32×1.18×0.45 | 1.181 | ingatan | kaki kokang mag pegangan pelatuk |
| `senapan-mesin-sabuk-46` | RP-46 | 0.34×1.28×0.35 | 1.272 | ingatan | kaki kokang pegangan pelatuk tutup |
| `senapan-mesin-magasin-kiri-41` | M1941 Johnson LMG | 0.37×1.07×0.32 | 1.067 | W10 | kaki kokang mag pelatuk |
| `senapan-mesin-piring-pesawat-35` | Vickers K / VGO | 0.24×1.02×0.27 | 1.016 | ingatan | kokang mag pelatuk |
| `senapan-mesin-udara-jinjing-43` | Browning M1919A6 | 0.36×1.35×0.37 | 1.346 | ingatan | kaki kokang pegangan pelatuk tutup |
| `senapan-mesin-prancis-52` | AAT Mle 52 (laras ringan) | 0.32×1.14×0.32 | 1.145 | ingatan | kaki kokang pegangan pelatuk popor tutup |
| `senapan-mesin-ceko-59` | UK vz. 59 (laras panjang) | 0.34×1.21×0.35 | 1.215 | ingatan | kaki kokang mag pegangan pelatuk tutup |
| `senapan-mesin-regu-kaliber-kecil-74` | RPK-74 | 0.28×1.06×0.31 | 1.06 | ingatan | kaki kokang mag pelatuk |
| `senapan-mesin-regu-drum-16` | RPK-16 (laras panjang) | 0.28×1.08×0.35 | 1.076 | ingatan | kaki kokang mag pelatuk popor |
| `senapan-mesin-regu-singapura-82` | Ultimax 100 Mk 3 | 0.28×1.02×0.33 | 1.024 | W9 | kaki kokang mag pegangan pelatuk |
| `senapan-mesin-regu-inggris-86` | L86A2 LSW | 0.28×0.9×0.35 | 0.9 | ingatan | kaki kokang mag pelatuk |
| `senapan-mesin-modular-63` | Stoner 63A LMG | 0.28×1.02×0.34 | 1.022 | ingatan | kaki kokang mag pegangan pelatuk tutup |
| `senapan-mesin-regu-ringan-18` | KAC LAMG 5,56 | 0.26×0.9×0.34 | 0.9 | W17 | kaki kokang mag pelatuk popor tutup |
| `senapan-mesin-regu-jerman-05` | HK MG4 | 0.3×1.03×0.34 | 1.03 | ingatan | kaki kokang mag pegangan pelatuk popor tutup |
| `senapan-mesin-regu-korea-89` | Daewoo K3 | 0.3×1.03×0.32 | 1.03 | ingatan | kaki kokang mag pegangan pelatuk tutup |
| `senapan-mesin-selubung-01` | PKP Pecheneg | 0.31×1.16×0.32 | 1.164 | ingatan | kaki kokang mag pegangan pelatuk tutup |
| `senapan-mesin-rol-61` | HK21 | 0.32×1.02×0.35 | 1.021 | ingatan | kaki kokang mag pegangan pelatuk |
| `senapan-mesin-afrika-selatan-86` | Vektor SS77 | 0.32×1.15×0.36 | 1.155 | ingatan | kaki kokang pegangan pelatuk popor tutup |
| `senapan-mesin-serbaguna-korea-12` | S&T K12 / K16 | 0.34×1.23×0.37 | 1.234 | ingatan | kaki kokang mag pegangan pelatuk popor tutup |

### Senapan mesin berat & gatling (`enjata-36`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `senapan-mesin-berat-italia-37` | Breda Modello 37 | 0.74×1.34×0.59 | – | ingatan | kokang laras mag putar |
| `senapan-mesin-berat-jepang-14` | Tipe 3 | 0.68×1.25×0.56 | – | ingatan | kokang laras mag putar |
| `senapan-mesin-berat-soviet-71` | NSV Utyos (kaki tiga 6T7) | 0.73×1.98×0.48 | – | ingatan | kokang laras putar tutup |
| `senapan-mesin-air-17` | Browning M1917A1 | 0.83×1.29×0.58 | – | ingatan | kokang laras putar tutup |
| `senapan-mesin-tank-inggris-39` | Besa 7,92 mm (kaki tiga darat) | 0.67×1.25×0.51 | – | ingatan | laras pelatuk putar tutup |
| `senapan-engkol-dua-laras-74` | Gardner dua laras (kereta roda) | 1.2×2.27×1.38 | – | ingatan | engkol laras putar rl rr |
| `gatling-mikro-66` | XM214 Microgun | 0.66×0.9×0.56 | – | ingatan | laras putar putaran |
| `gatling-helikopter-soviet-73` | YakB-12,7 (dudukan pajang) | 0.49×1.35×0.7 | – | ingatan | laras putar putaran |

### Granat & pelontar granat (`enjata-37`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `granat-kaleng-42` | RG-42 | 0.05×0.06×0.12 | T 0.121 | ingatan | pin tuas |
| `granat-bola-petak-81` | RGO | 0.06×0.07×0.12 | T 0.114 | ingatan | pin tuas |
| `granat-telur-prancis-15` | F1 Prancis (sumbu M1916) | 0.06×0.06×0.1 | T 0.098 | ingatan | pin tuas |
| `granat-merah-italia-35` | SRCM Mod. 35 | 0.06×0.07×0.08 | T 0.08 | ingatan | pin |
| `granat-kantong-43` | No. 82 Gammon | 0.09×0.09×0.15 | T 0.15 | ingatan | tutup |
| `granat-bakelit-40` | No. 69 | 0.06×0.06×0.11 | T 0.114 | ingatan | tutup |
| `granat-lengket-40` | No. 74 "sticky bomb" | 0.12×0.12×0.23 | T 0.23 | ingatan | cangkang pin tuas |
| `granat-antitank-50` | RKG-3 | 0.08×0.07×0.36 | T 0.362 | ingatan | pin tuas |
| `granat-magnet-42` | Hafthohlladung 3 | 0.14×0.13×0.28 | T 0.275 | ingatan |  |
| `granat-segi-enam-74` | DM51 | 0.06×0.06×0.11 | T 0.107 | ingatan | pin tuas |
| `granat-limun-licin-52` | M26 | 0.06×0.06×0.1 | T 0.099 | ingatan | pin tuas |
| `granat-asap-putih-59` | M34 | 0.06×0.07×0.14 | T 0.14 | ingatan | pin tuas |
| `granat-senapan-41` | M9A1 (granat senapan M1 Garand) | 0.06×0.06×0.28 | T 0.284 | ingatan |  |
| `granat-lempar-sirip-43` | Panzerwurfmine (L) | 0.12×0.12×0.53 | T 0.533 | ingatan | sirip |
| `pelontar-granat-bawah-laras-78` | GP-25 Kostyor | 0.06×0.32×0.15 | 0.323 | ingatan | bidik pelatuk |
| `pelontar-granat-bawah-laras-02` | HK AG36 | 0.06×0.35×0.22 | 0.35 | ingatan | bidik laras pelatuk |
| `pelontar-granat-patah-popor-69` | HK69A1 | 0.07×0.68×0.24 | 0.683 | ingatan | bidik kokang laras pelatuk popor |
| `pelontar-granat-tunggal-98` | RGM-40 Kastet | 0.07×0.68×0.21 | 0.68 | ingatan | pelatuk popor |
| `pelontar-granat-duabelas-70` | Hawk MM-1 | 0.22×0.63×0.28 | 0.635 | ingatan | drum pelatuk |
| `pelontar-granat-pintar-10` | XM25 CDTE | 0.09×0.75×0.32 | 0.749 | ingatan | mag pelatuk |
| `pelontar-granat-otomatis-jerman-95` | HK GMG / GMW | 0.84×1.28×0.56 | – | ingatan | kokang laras pelatuk putar tutup |
| `pelontar-granat-otomatis-elektronik-05` | Mk 47 Striker | 0.75×1.2×0.57 | – | ingatan | kokang laras putar |
| `pelontar-granat-otomatis-ringan-95` | AGS-30 | 0.65×1×0.47 | – | ingatan | laras putar |
| `pelontar-granat-otomatis-besar-17` | AGS-40 Balkan (ukuran perkiraan) | 0.88×1.45×0.49 | – | ingatan | laras pelatuk putar |

### Peluncur roket & rudal panggul (`enjata-38`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `peluncur-roket-tabung-super-50` | M20A1 Super Bazooka 3,5 inci | 0.17×1.52×0.25 | 1.524 | ingatan | bidik pelatuk |
| `meriam-panggul-lonceng-60` | M67 90 mm | 0.24×1.35×0.34 | 1.346 | ingatan | corong kaki pelatuk |
| `peluncur-roket-prancis-73` | LRAC F1 (dengan wadah roket) | 0.18×1.6×0.35 | 1.6 | W13 (peluncur 1,17 m); panjang terpasang perkiraan | kaki pelatuk wadah |
| `peluncur-roket-jerman-60` | Panzerfaust 44 Lanze (dengan roket) | 0.1×1.16×0.22 | 1.162 | ingatan | pelatuk roket |
| `peluncur-roket-israel-80` | B-300 / Shipon (dengan wadah roket) | 0.2×1.4×0.33 | 1.4 | ingatan | gagang kaki pejera pelatuk wadah |
| `peluncur-roket-lintas-udara-70` | RPG-16 | 0.2×1.1×0.35 | 1.104 | ingatan | kaki pejera pelatuk pisir |
| `meriam-panggul-ringan-14` | Carl Gustaf M4 | 0.13×0.95×0.28 | 0.95 | W12 | corong gagang pelatuk |
| `peluncur-roket-pendek-12` | RPG-32 Barkas / Nashshab (105 mm) | 0.14×1.2×0.33 | 1.2 | W1 | pelatuk wadah |
| `peluncur-roket-teleskop-soviet-72` | RPG-18 Mukha (terentang) | 0.09×1.05×0.24 | 1.05 | ingatan | dalam pejera pelatuk pisir tutup |
| `peluncur-roket-teleskop-soviet-80` | RPG-22 Netto (terentang) | 0.1×0.85×0.26 | 0.85 | ingatan | dalam kokang pejera pelatuk pisir |
| `peluncur-roket-sekali-pakai-soviet-85` | RPG-26 Aglen | 0.1×0.77×0.24 | 0.77 | ingatan | pejera pelatuk pin pisir tutup |
| `peluncur-roket-kepala-ganda-89` | RPG-27 Tavolga | 0.14×1.13×0.29 | 1.135 | ingatan | pejera pelatuk pisir tutup |
| `peluncur-roket-raksasa-11` | RPG-28 Klyukva | 0.17×1.2×0.33 | 1.2 | W14 | gagang pejera pelatuk pisir |
| `peluncur-roket-tabung-umpan-08` | RPG-30 Kryuk | 0.17×1.13×0.3 | 1.135 | W15 | pejera pelatuk pisir |

### Penyembur api (`enjata-38`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `peluncur-api-panjang-75` | RPO Rys | 0.24×1.44×0.4 | 1.44 | W23 | kaki pejera pelatuk pisir |

### Peluncur roket & rudal panggul (`enjata-38`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `peluncur-roket-inggris-87` | LAW 80 (terentang) | 0.17×1.5×0.3 | 1.5 | ingatan | bidik dalam pelatuk |
| `peluncur-roket-serat-singapura-00` | MATADOR / RGW 90 | 0.16×1×0.28 | 1 | W24 | depan pelatuk sandar |
| `peluncur-roket-gemuk-85` | APILAS | 0.2×1.29×0.3 | 1.29 | ingatan | pelatuk sandar |
| `peluncur-roket-spanyol-98` | Alcotán-100 | 0.22×1.15×0.26 | 1.15 | W25 | pelatuk unit |
| `rudal-antitank-sayap-besar-55` | Nord SS.10 | 0.84×1.07×0.61 | – | ingatan | rudal tuas |
| `rudal-antitank-kotak-57` | ENTAC | 0.8×1.13×0.43 | – | ingatan | laras tuas |
| `rudal-antitank-tanpa-peluncur-60` | Bölkow Cobra | 0.65×1.18×0.37 | – | ingatan | rudal tuas |
| `rudal-antitank-peti-miring-63` | Vickers Vigilant | 0.71×1.6×0.55 | – | ingatan | tuas |
| `rudal-antitank-kereta-66` | Swingfire (kereta dorong; ukuran kereta perkiraan) | 0.75×1.43×0.83 | – | ingatan | laras |
| `rudal-kaki-tiga-soviet-70` | 9K111 Fagot | 0.72×1.17×0.84 | – | ingatan | laras putar |
| `rudal-kaki-tiga-besar-74` | 9M113 Konkurs (peluncur 9P135M) | 0.77×1.27×0.85 | – | ingatan | laras putar |
| `rudal-kaki-tiga-mungil-92` | 9K115-2 Metis-M | 0.53×0.98×0.45 | – | ingatan | laras putar |
| `rudal-kaki-tiga-jepang-87` | Type 87 Chu-MAT (ukuran tabung perkiraan) | 1.17×1.11×0.69 | – | W20 (rudal 1,06 m); tabung perkiraan | laras putar |
| `rudal-kaki-tiga-turki-16` | OMTAS (panjang tabung ±1,8 m) | 0.92×1.8×0.89 | – | W3 | laras putar |
| `rudal-kaki-tiga-ringan-05` | RK-3 Corsar | 0.61×1.18×0.52 | – | W6 | laras putar |
| `rudal-panggul-prancis-17` | Akeron MP (MMP) | 0.66×1.3×0.66 | – | W7 | laras putar |
| `rudal-panggul-korea-17` | AT-1K Raybolt | 0.61×1.3×0.6 | – | ingatan | laras putar |
| `rudal-antitank-berat-hindia-16` | NAG (rudal di dudukan) | 0.42×1.87×0.52 | – | ingatan | rudal |
| `rudal-jarak-jauh-kotak-82` | Spike NLOS / Tamuz (rangka peluncur perkiraan) | 0.88×2.04×0.55 | – | ingatan | laras rudal |
| `rudal-panggul-pendek-93` | Eryx | 0.3×0.92×0.38 | 0.925 | ingatan | kaki pelatuk |
| `rudal-panggul-turki-18` | Karaok | 0.26×1.17×0.32 | 1.17 | W2 | pelatuk |
| `rudal-panggul-jepang-01` | Type 01 LMAT | 0.25×0.97×0.33 | 0.97 | W19 | pelatuk |
| `rudal-panggul-israel-12` | Spike SR | 0.19×0.98×0.25 | 0.98 | ingatan | gagang pelatuk |
| `rudal-antipesawat-panggul-67` | FIM-43 Redeye | 0.1×1.4×0.31 | 1.4 | ingatan | baterai bidik pelatuk |
| `rudal-antipesawat-tudung-84` | Javelin (rudal antipesawat Inggris) | 0.22×1.39×0.24 | 1.39 | ingatan | pelatuk |
| `rudal-antipesawat-panggul-14` | 9K333 Verba | 0.13×1.7×0.27 | 1.7 | W22 (rudal 1,64 m); tabung ingatan | baterai pelatuk |
| `rudal-antipesawat-panggul-polandia-16` | Piorun (rudal 1,596 m; panjang tabung perkiraan) | 0.14×1.66×0.24 | 1.66 | W21 (rudal); tabung perkiraan | baterai pelatuk |
| `rudal-antipesawat-panggul-jepang-91` | Type 91 (panjang rudal 1,43 m) | 0.12×1.5×0.31 | 1.5 | ingatan | baterai pelatuk |
| `rudal-antipesawat-panggul-turki-22` | Sungur (rudal 1,68 m; panjang tabung perkiraan) | 0.21×1.74×0.27 | 1.74 | W4 (rudal); tabung perkiraan | baterai pelatuk |
| `rudal-antipesawat-kaki-tiga-05` | KP-SAM Chiron (tinggi tiang perkiraan) | 1.05×1.88×1.22 | – | W5 (unit luncur ±1,9 m); tiang perkiraan | laras putar |

### Penyembur api (`enjata-39`)

| Kunci | Tipe | Terukur L×P×T (m) | Acuan P (m) | Sumber | Part gerak |
|---|---|---|---|---|---|
| `penyembur-api-41` | M1 / M1A1 | 0.57×1.33×0.65 | – | ingatan | tongkat |
| `penyembur-api-tiga-tangki-53` | LPO-50 | 0.69×1.21×0.53 | – | ingatan | tongkat |
| `penyembur-api-ransel-kotak-40` | ROKS-2 | 0.69×1.29×0.59 | – | ingatan | tongkat |
| `penyembur-api-jepang-40` | Type 100 | 0.59×1.16×0.44 | – | ingatan | tongkat |

## Dilewati

Sudah ada di gelombang sebelumnya: Madsen, Chauchat, Type 96, Type 92, SG-43, RPD, MG5, M250, Nordenfelt, GAU-19; Nambu 14, PPK, Hi-Power, Liberator, Colt Python, Five-seveN, PL-15; PPS-43, Type 100 (PM), Beretta M12/PM1-A1, vz. 61, MAC-10, Bizon, Scorpion EVO; Type 97, molotov, Eihandgranate 39, M320, RG-6; Dragon, SMAW, Panzerfaust 3, C90, RPG-29, Stugna-P, Blowpipe, RBS 70, Lifebuoy.

| Butir §6 | Alasan |
|---|---|
| PP | kembar dengan pistol-saku-31 (PPK) |
| PMM | kembar dengan pistol-saku-51 (Makarov PM); MP-443 dibuat |
| Colt Official Police | kembar dengan revolver-polisi-99 (S&W M10) |
| Port Said | sama dengan pistol-mitraliur-swedia-45 (Carl Gustaf m/45) |
| MG 3 | kembar dengan senapan-mesin-selubung-42 (MG 42) |
| SM-2 Pindad | kembar dengan senapan-mesin-serbaguna-58 (FN MAG) |
| GMW | sama dengan pelontar-granat-otomatis-jerman-95 (GMG) |
| RGW 90 | sama dengan peluncur-roket-serat-singapura-00 (MATADOR) |
| M7 gas air mata | kembar dengan granat-asap-42 (M18), beda warna saja |
| Malyutka | kembar dengan rudal-koper-tiongkok-73 (HJ-73) |
| Toophan | kembar dengan rudal-kaki-tiga-70 (TOW) |
| Almas | kembar dengan rudal-kaki-tiga-optik-97 (Spike LR) |
| Dehlavieh | kembar dengan rudal-kaki-tiga-rendah-98 (Kornet) |
| Baktar | kembar dengan rudal-kaki-tiga-tiongkok-84 (HJ-8) |
| Misagh-2 | kembar dengan rudal-antipesawat-panggul-tiongkok-98 (QW-2) |
| yang ditandai "lewati" di §6 | mengikuti daftar |

## Sumber

- W1: RPG-32: 1,2 m dengan wadah 105 mm, peluncur saja ±360 mm. https://en.wikipedia.org/wiki/RPG-32 dan https://weaponsystems.net/system/1471-RPG-32+Barkas
- W2: Karaok 1,17 m (brosur pabrik). https://roketsan.com.tr/uploads/docs/kataloglar/ENG/2024/1726595901_karaok.pdf
- W3: OMTAS 1,8 m / 160 mm dengan tabung. https://roketsan.com.tr/en/products/omtas-medium-range-anti-tank-weapon-system
- W4: Sungur: rudal 1,68 m / 82 mm. https://www.roketsan.com.tr/uploads/docs/kataloglar/ENG/2024/1726595986_sungur.pdf
- W5: Chiron: rudal 1,68 m, unit 1,9 m; dipakai Indonesia. https://en.wikipedia.org/wiki/KP-SAM_Chiron dan https://deagel.com/Weapons/Chiron/a002644
- W6: Corsar: wadah 1180 mm. https://www.army-technology.com/projects/corsar-anti-tank-missile-system/
- W7: Akeron MP 1,3 m / 140 mm. https://mbdainc.com/wp-content/uploads/2022/07/Datasheet_2022-Akeron-MP.pdf
- W8: Udav 206 mm, tinggi 145 mm. https://modernfirearms.net/en/handguns/handguns-en/russia-semi-automatic-pistols/udav-2/
- W9: Ultimax 100 Mk 3 1024 mm; dipakai Kopaska dan Kopassus. https://en.wikipedia.org/wiki/Ultimax_100
- W10: Johnson LMG 42 inci; dipesan untuk Hindia Belanda. https://www.americanrifleman.org/content/the-model-of-1941-johnson-light-machine-gun
- W11: K7 788 mm. https://en.wikipedia.org/wiki/Daewoo_Telecom_K7
- W12: Carl Gustaf M4 950 mm (pabrik: kurang dari 1 m). https://www.imfdb.org/wiki/Carl_Gustaf_M4 dan https://www.saab.com/products/carl-gustaf-m4
- W13: LRAC F1: peluncur 1,17 m, wadah roket 626 mm. https://en.wikipedia.org/wiki/LRAC_F1
- W14: RPG-28 1200 mm. https://en.wikipedia.org/wiki/RPG-28
- W15: RPG-30 1135 mm. https://en.wikipedia.com/wiki/RPG-30
- W16: MSMC/JVPC 552 mm dilipat, 745 mm terentang. https://en.wikipedia.org/wiki/Joint_Venture_Protective_Carbine
- W17: LAMG ±895 mm. https://www.imfdb.org/wiki/Knight%27s_Armament_LAMG
- W18: Madsen M/50 795 mm; dipakai Indonesia. https://en.wikipedia.org/wiki/Madsen_M-50
- W19: Type 01 970 mm. https://en.wikipedia.org/wiki/Type_01_LMAT
- W20: Type 87 Chu-MAT 1063 mm. https://en.wikipedia.org/wiki/Type_87_Chu-MAT
- W21: Piorun: rudal 1,596 m. https://www.wikipedia.org/wiki/Piorun_(missile)
- W22: Verba: rudal 1,64 m. https://weaponsystems.net/system/772-9K333_Verba
- W23: RPO Rys 1440 mm terisi. https://en.wikipedia.org/wiki/RPO_Rys
- W24: MATADOR/RGW 90 1,0 m. https://www.army-technology.com/projects/rgw-90-series-weapon-system/
- W25: Alcotán-100 1,15 m. https://wikiwand.com/en/articles/Alcot%C3%A1n-100

Angka diambil dari ringkasan hasil pencarian 25 Des 2026, bukan dari membuka tiap halaman satu per satu.

## Kelemahan

- 140 dari 165 aset masih memakai ukuran dari ingatan. Cocokkan ke foto dulu kalau jadi fokus cerita.
- Ukuran perkiraan: AGS-40 (sumber menyebut kira-kira sebesar AGS-30, model ini lebih besar), kereta Swingfire, rangka Spike NLOS, tiang dan kursi Chiron, tabung Type 87, Piorun, dan Sungur. Raybolt 1,3 m tidak ketemu sumbernya.
- Spike NLOS, NAG, dan rudal generasi pertama ditampilkan di dudukan pajang/lapangan yang disederhanakan.
- Aset di kaki tiga, kereta, dan ransel kecuali penyembur api tidak punya titik tangan (`tangan` kosong), sama dengan gelombang 1. Granat tangan hanya punya titik tangan kanan. Kursi Chiron belum punya titik duduk, jadi cek kepala awak tidak dijalankan.
- Rudal yang keluar dari tabung hanya ada di SS.10, Cobra, NAG, Spike NLOS, dan Pzf 44. Peluncur lain hanya menggerakkan tutup, bidik, baterai, atau popor.
- Tabung sekali pakai Rusia (RPG-18, 22, 26, 27) dan rudal panggul hijau tetap mirip dari jauh karena bentuk aslinya memang mirip; pembedanya tutup, tabung teleskop, baterai, dan bidik.
