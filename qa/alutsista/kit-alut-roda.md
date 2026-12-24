# Kit alutsista: beroda ban

Generator: `tools/forma/kit-alut-roda.mjs` (panser, mobil lapis baja, antiranjau), `-2.mjs` (jip, pikap, buggy, motor), `-3.mjs` (truk angkut), `-4.mjs` (truk khusus, jihandak, traktor, kereta), `-5.mjs` (6 berkas isi `-dalam`).

Isi: 97 aset + 6 berkas isi. Semua lolos kompilasi ketat. Belum dilihat user.

Satuan meter, urutan lebar × panjang × tinggi. "Nyata" = kotak luar model tanpa antena cambuk dan kaca spion, laras ikut dihitung; kotak bagian yang dimiringkan bisa terbaca beberapa cm lebih besar. Acuan dari pengetahuan umum, bukan gambar teknik. Selisih di atas 5% dijelaskan di kolom catatan; yang dicetak tebal memang melenceng.

| Kunci | Acuan | Nyata | Acuan ukuran | KB | Catatan |
|---|---|---|---|---|---|
| `panser-angkut-80` | BTR-80 | 2,98 × 7,86 × 2,43 | 2,90 × 7,65 × 2,41 | 172 |  |
| `panser-angkut-meriam-13` | BTR-82A | 2,98 × 7,86 × 2,74 | 2,90 × 7,65 × 2,80 | 186 |  |
| `panser-angkut-meriam-83` | LAV-25 | 2,71 × 6,56 × 2,77 | 2,50 × 6,39 × 2,69 | 245 | lebar: knalpot dan injakan samping; badan 2,5 m |
| `panser-angkut-stasiun-02` | Stryker M1126 ICV | 2,90 × 7,04 × 2,55 | 2,72 × 6,95 × 2,64 | 224 | lebar: knalpot, injakan, pelat tambahan; badan sesuai |
| `panser-angkut-meriam-18` | Stryker Dragoon M1296 | 2,90 × 7,04 × 3,01 | 2,72 × 6,95 × 3,10 | 224 | lebar: seperti panser-angkut-stasiun-02 |
| `panser-modul-08` | Boxer (APC) | 3,19 × 7,99 × 2,91 | 2,99 × 7,88 × 2,90 | 200 | lebar: peti samping |
| `panser-angkut-menara-04` | Patria AMV (Rosomak) | 2,93 × 7,78 × 3,05 | 2,80 × 7,70 × 2,99 | 217 |  |
| `panser-angkut-indonesia-16` | Pandur II 8×8 (Cobra) | 2,69 × 7,12 × 2,98 | 2,67 × 7,02 × 2,90 | 220 |  |
| `panser-tempur-08` | VBCI | 3,10 × 7,68 × 3,11 | 2,98 × 7,60 × 3,00 | 196 |  |
| `panser-tempur-15` | K-17 Bumerang | 3,33 × 8,10 × 3,29 | 3,20 × 8,00 × 3,25 | 163 |  |
| `panser-angkut-kota-20` | Eitan | 3,16 × 7,99 × 3,18 | 3,00 × 7,90 × 3,10 | 193 |  |
| `panser-tempur-timur-08` | ZBL-08 | 3,11 × 8,08 × 2,87 | 3,00 × 8,00 × 2,85 | 232 |  |
| `panser-meriam-timur-11` | ZTL-11 | 3,11 × 8,58 × 3,10 | 3,00 × 8,90 × 2,90 | 243 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-meriam-jepang-16` | Type 16 MCV | 3,09 × 8,24 × 3,02 | 2,98 × 8,45 × 2,87 | 202 |  |
| `panser-meriam-italia-91` | B1 Centauro | 2,90 × 8,24 × 2,95 | 2,94 × 8,55 × 2,73 | 231 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-meriam-italia-21` | Centauro II | 3,25 × 8,84 × 3,17 | 3,12 × 8,90 × 3,20 | 203 |  |
| `panser-meriam-afrika-89` | Rooikat 76 | 2,85 × 8,58 × 2,99 | 2,90 × 8,20 × 2,80 | 214 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-indonesia-09` | Pindad Anoa 6×6 | 2,54 × 6,23 × 2,70 | 2,50 × 6,00 × 2,90 | 258 | 2,9 m acuan termasuk senapan mesin tinggi; punya kita 2,70 m |
| `panser-meriam-indonesia-14` | Pindad Badak 6×6 | 2,69 × 6,56 × 3,00 | 2,50 × 6,60 × 2,90 | 204 | lebar: injakan dan engsel pintu |
| `panser-meriam-korea-13` | Tarantula 6×6 (Black Fox) | 2,66 × 6,52 × 2,91 | 2,60 × 6,50 × 2,75 | 170 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-jerman-79` | TPz Fuchs | 3,08 × 6,87 × 2,82 | 2,98 × 6,83 × 2,50 | 228 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-prancis-76` | VAB 4×4 | 2,58 × 6,29 × 2,51 | 2,49 × 5,98 × 2,50 | 233 |  |
| `panser-angkut-prancis-19` | VBMR Griffon | 2,73 × 7,36 × 3,25 | 2,54 × 7,58 × 3,30 | 226 | lebar: peti samping dan gagang pintu |
| `panser-intai-prancis-21` | EBRC Jaguar | 2,80 × 7,36 × 3,54 | 2,99 × 7,10 × 3,53 | 231 | **6% terlalu sempit** |
| `kendaraan-intai-jerman-03` | Fennek | 2,48 × 5,85 × 3,05 | 2,49 × 5,71 × 3,00 | 238 |  |
| `kendaraan-intai-prancis-90` | Panhard VBL | 2,00 × 4,20 × 2,08 | 2,02 × 3,80 × 2,14 | 208 | panjang: ban serep dan jeriken di buritan |
| `panser-patroli-amerika-71` | Cadillac Gage V-150 | 2,28 × 5,86 × 2,58 | 2,26 × 5,69 × 2,54 | 128 |  |
| `panser-meriam-amerika-79` | Cadillac Gage V-300 / Commando | 2,53 × 6,82 × 3,03 | 2,54 × 7,00 × 2,70 | 179 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-meriam-inggris-59` | FV601 Saladin | 2,48 × 5,28 × 2,63 | 2,54 × 5,28 × 2,39 | 124 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-inggris-52` | FV603 Saracen | 2,48 × 5,01 × 2,48 | 2,54 × 4,80 × 2,46 | 106 |  |
| `panser-meriam-prancis-81` | AMX-10 RC | 2,85 × 8,62 × 2,55 | 2,95 × 9,15 × 2,60 | 160 | **laras 0,5 m kependekan** |
| `panser-tempur-afrika-76` | Ratel 20 | 2,59 × 7,36 × 2,85 | 2,52 × 7,21 × 2,92 | 197 |  |
| `panser-ringan-prancis-61` | Panhard AML-90 | 2,10 × 5,35 × 2,05 | 1,97 × 5,11 × 2,07 | 147 | lebar: peti samping |
| `panser-intai-prancis-51` | Panhard EBR | 2,42 × 6,22 × 2,27 | 2,42 × 6,15 × 2,32 | 103 |  |
| `kendaraan-intai-soviet-62` | BRDM-2 | 2,31 × 5,82 × 2,32 | 2,35 × 5,75 × 2,31 | 148 |  |
| `panser-angkut-60` | BTR-60PB | 2,86 × 7,63 × 2,36 | 2,83 × 7,56 × 2,31 | 126 |  |
| `mobil-lapis-baja-14` | Rolls-Royce Armoured Car | 1,93 × 4,82 × 2,54 | 1,93 × 4,93 × 2,54 | 104 |  |
| `mobil-lapis-baja-soviet-38` | BA-10 | 2,07 × 4,49 × 2,19 | 2,07 × 4,66 × 2,21 | 131 |  |
| `mobil-lapis-baja-soviet-42` | BA-64 | 1,77 × 3,62 × 1,91 | 1,74 × 3,66 × 1,90 | 80 |  |
| `mobil-lapis-baja-jerman-37` | Sd.Kfz. 222 | 1,98 × 4,66 × 2,00 | 1,95 × 4,80 × 2,00 | 155 |  |
| `mobil-lapis-baja-jerman-43` | Sd.Kfz. 234/2 Puma | 2,39 × 6,46 × 2,16 | 2,36 × 6,80 × 2,10 | 147 |  |
| `setengah-rantai-jerman-39` | Sd.Kfz. 251 Ausf. D | 2,09 × 5,89 × 2,26 | 2,10 × 5,80 × 1,75 | 231 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `setengah-rantai-jerman-41` | Sd.Kfz. 250 | 1,95 × 4,68 × 2,18 | 1,95 × 4,56 × 1,66 | 202 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `mobil-intai-inggris-40` | Daimler Dingo | 1,75 × 3,07 × 1,55 | 1,72 × 3,18 × 1,50 | 90 |  |
| `mobil-intai-inggris-52` | Ferret Mk 2 | 2,07 × 3,65 × 1,94 | 1,91 × 3,84 × 1,88 | 94 | lebar: ban serep samping |
| `kendaraan-antiranjau-afrika-79` | Casspir | 2,36 × 7,16 × 3,15 | 2,45 × 6,90 × 3,13 | 205 |  |
| `kendaraan-antiranjau-amerika-04` | Cougar 6×6 | 2,68 × 7,27 × 3,04 | 2,74 × 7,08 × 2,64 | 222 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `kendaraan-antiranjau-amerika-07` | MaxxPro | 2,59 × 6,69 × 3,25 | 2,59 × 6,45 × 3,05 | 195 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `kendaraan-antiranjau-ringan-09` | Oshkosh M-ATV | 2,50 × 6,50 × 2,86 | 2,49 × 6,27 × 2,70 | 198 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `kendaraan-antiranjau-australia-04` | Bushmaster | 2,43 × 7,41 × 2,96 | 2,48 × 7,18 × 2,65 | 265 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `kendaraan-antiranjau-inggris-12` | Foxhound | 2,12 × 5,43 × 2,60 | 2,10 × 5,40 × 2,35 | 174 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `mobil-taktis-lapis-baja-19` | JLTV L-ATV | 2,50 × 6,42 × 2,63 | 2,50 × 6,20 × 2,60 | 168 |  |
| `kendaraan-antiranjau-rusia-14` | Typhoon-K 6×6 (KamAZ-63968) | 2,58 × 9,24 × 3,51 | 2,55 × 8,99 × 3,30 | 202 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-50` | BTR-152 | 2,39 × 6,75 × 2,53 | 2,32 × 6,55 × 2,36 | 148 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `panser-angkut-kecil-50` | BTR-40 | 2,00 × 5,20 × 2,27 | 1,90 × 5,00 × 2,20 | 147 |  |
| `jip-jerman-40` | VW Typ 82 Kübelwagen | 1,63 × 3,61 × 1,65 | 1,60 × 3,74 × 1,65 | 139 |  |
| `jip-amfibi-jerman-42` | VW Typ 166 Schwimmwagen | 1,51 × 3,86 × 1,55 | 1,48 × 3,83 × 1,62 | 133 |  |
| `mobil-angkut-senjata-42` | Dodge WC-52 | 2,15 × 4,48 × 2,06 | 2,10 × 4,47 × 2,07 | 160 |  |
| `jip-patroli-gurun-68` | Land Rover 109 "Pink Panther" | 1,86 × 4,73 × 1,64 | 1,75 × 4,75 × 1,95 | 170 | senapan mesin pada posisi rendah; acuan 1,95 m dengan senapan tegak |
| `jip-soviet-72` | UAZ-469 | 1,77 × 4,16 × 2,01 | 1,79 × 4,03 × 2,02 | 160 |  |
| `jip-lapang-85` | HMMWV M998 | 2,22 × 4,87 × 1,88 | 2,16 × 4,57 × 1,83 | 177 | panjang: bemper dan pengait |
| `jip-lapis-baja-05` | HMMWV M1151 dengan GPK | 2,28 × 5,20 × 2,50 | 2,30 × 4,99 × 2,50 | 205 | panjang: rak barang belakang |
| `jip-rudal-85` | HMMWV M1121 TOW | 2,28 × 4,88 × 2,64 | 2,16 × 4,66 × 2,70 | 192 | panjang: bemper; lebar: gagang pintu |
| `mobil-taktis-indonesia-14` | Pindad Komodo 4×4 | 2,36 × 5,43 × 2,73 | 2,25 × 5,65 × 2,40 | 213 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `mobil-taktis-rusia-06` | GAZ-2330 Tigr | 2,40 × 5,88 × 2,55 | 2,40 × 5,70 × 2,40 | 188 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `jip-indonesia-20` | Pindad Maung | 2,00 × 4,90 × 2,34 | 2,00 × 4,95 × 1,90 | 172 | tinggi acuan = atap; selisih dari senapan mesin/perisai di atasnya |
| `pikap-senapan-mesin` | pikap 4×4 sipil + DShK 12,7 mm ("technical") | 1,82 × 5,10 × 2,15 | 1,75 × 5,00 × 2,20 | 216 |  |
| `pikap-meriam-kembar` | pikap 4×4 sipil + ZU-23-2 | 1,82 × 5,10 × 2,26 | 1,75 × 5,10 × 2,30 | 213 |  |
| `pikap-roket` | pikap 4×4 sipil + peluncur 107 mm (Type 63) | 1,82 × 5,10 × 1,74 | 1,75 × 5,00 × 1,78 | 193 |  |
| `buggy-gurun-91` | Desert Patrol Vehicle (Chenowth DPV) | 2,09 × 3,93 × 2,11 | 2,11 × 4,08 × 2,01 | 213 |  |
| `buggy-ringan-09` | Polaris MRZR 4 | 1,55 × 3,66 × 1,82 | 1,52 × 3,59 × 1,88 | 129 |  |
| `motor-trail-militer` | Kawasaki KLR250 / Suzuki TS 125 versi militer | 0,85 × 2,14 × 1,13 | 0,88 × 2,20 × 1,20 | 120 | tinggi tanpa kaca spion |
| `sepeda-lipat-payung-42` | BSA Airborne Bicycle | 0,58 × 1,69 × 0,95 | 0,60 × 1,75 × 1,00 | 53 |  |
| `motor-setengah-rantai-41` | Sd.Kfz. 2 Kettenkrad (NSU HK 101) | 1,00 × 3,09 × 1,11 | 1,00 × 3,00 × 1,20 | 165 | **7% terlalu rendah** |
| `truk-angkut-42` | GMC CCKW 353 | 2,21 × 6,74 × 2,88 | 2,24 × 6,93 × 2,79 | 188 |  |
| `truk-jerman-40` | Opel Blitz 3,6 ton | 2,27 × 5,82 × 2,82 | 2,27 × 6,02 × 2,80 | 200 |  |
| `truk-soviet-34` | ZIS-5V | 2,21 × 6,00 × 2,14 | 2,24 × 6,06 × 2,16 | 165 |  |
| `truk-amfibi-42` | GMC DUKW | 2,76 × 9,53 × 2,70 | 2,50 × 9,45 × 2,69 | 153 | lebar: dadung/bantalan samping; badan 2,46 m |
| `truk-angkut-50` | M35 (Reo) | 2,43 × 6,88 × 2,97 | 2,44 × 6,71 × 2,95 | 178 |  |
| `truk-soviet-77` | Ural-4320 | 2,51 × 7,58 × 3,00 | 2,50 × 7,37 × 2,95 | 169 |  |
| `truk-soviet-64` | GAZ-66 | 2,31 × 5,71 × 2,64 | 2,32 × 5,81 × 2,52 | 159 |  |
| `truk-rusia-95` | KamAZ-5350 | 2,53 × 7,87 × 3,27 | 2,50 × 7,85 × 3,25 | 172 |  |
| `truk-jerman-05` | MAN HX77 8×8 | 2,54 × 9,99 × 3,07 | 2,50 × 10,00 × 3,10 | 168 |  |
| `truk-berat-82` | Oshkosh HEMTT M977 | 2,53 × 10,14 × 2,58 | 2,44 × 10,17 × 2,59 | 193 |  |
| `truk-marinir-01` | Oshkosh MTVR MK23 | 2,51 × 8,01 × 3,22 | 2,50 × 8,00 × 3,20 | 184 |  |
| `truk-tangki-bbm-77` | ATZ-7 (Ural-4320) | 2,48 × 7,62 × 2,96 | 2,50 × 7,80 × 2,95 | 209 |  |
| `truk-bengkel-64` | MTO-AT / GAZ-66 berboks bengkel | 3,33 × 6,20 × 3,09 | 2,32 × 5,95 × 2,95 | 196 | lebar: sayap boks kanan terbuka (part `sayap`); tertutup 2,3 m |
| `truk-komando-95` | KamAZ-5350 berboks komando (P-260/R-149) | 2,71 × 8,02 × 4,59 | 2,50 × 8,10 × 3,60 | 209 | lebar: gulungan kabel; tinggi: piring antena tegak, atap boks ±3,6 m |
| `truk-pengacau-sinyal-14` | Krasukha-4 (KamAZ-6350) | 3,04 × 9,36 × 5,12 | 2,50 × 9,30 × 5,20 | 212 | lebar: tiga piring antena; badan 2,5 m |
| `truk-ponton-62` | PMP (KrAZ/Ural pembawa ponton) | 3,15 × 8,46 × 3,53 | 3,10 × 8,40 × 3,55 | 173 |  |
| `kendaraan-jihandak-03` | Buffalo MPCV | 2,82 × 8,65 × 4,07 | 2,69 × 8,40 × 3,96 | 238 |  |
| `robot-jihandak-05` | telerob tEODor | 0,67 × 1,26 × 1,21 | 0,68 × 1,30 × 1,24 | 116 |  |
| `pengangkut-tank-93` | M1070 HET + M1000 | 3,62 × 22,52 × 3,55 | 3,66 × 22,60 × 3,70 | 260 |  |
| `traktor-meriam-38` | Sd.Kfz. 7 (KM m 11) | 2,34 × 6,88 × 2,15 | 2,35 × 6,85 × 2,30 | 247 | tanpa kanvas atap (acuan 2,3 m dengan kanvas) |
| `lokomotif-lapis-baja-42` | BR 57 berlapis baja (BP 42) | 3,25 × 17,85 × 4,19 | 3,10 × 17,90 × 4,25 | 262 |  |
| `gerbong-meriam-lapis-baja-42` | Geschützwagen BP 42 (7,62 cm + 2 cm Flakvierling) | 3,34 × 12,69 × 3,85 | 3,10 × 11,80 × 4,10 | 146 | laras depan menjorok 0,9 m keluar badan; lebar: tangga dan tutup celah |
| `gerbong-pasukan-lapis-baja-42` | Infanteriewagen BP 42 | 3,34 × 11,78 × 4,06 | 3,10 × 11,80 × 4,25 | 125 | lebar: tangga dan tutup celah tembak |

## Berkas isi (`-dalam`)

| Kunci luar | Isi | Ruang di atas dudukan |
|---|---|---|
| `panser-angkut-indonesia-09` | ruang pasukan, kursi lipat dua sisi, radio, kursi penembak gantung | ±1,08 m; penembak berdiri di lubang kubah |
| `panser-angkut-80` | bangku tengah, kursi sopir dan komandan, dudukan menara, radio | ±1,08 m |
| `panser-angkut-stasiun-02` | ruang pasukan, kursi sopir dan komandan, layar | ±1,08 m |
| `kendaraan-antiranjau-amerika-04` | kabin, dua bangku panjang, konsol, kursi penembak gantung | ±1,09 m |
| `truk-komando-95` | meja konsol, 3 layar, radio, meja peta, papan peta, rak, lemari | > 1,2 m |
| `gerbong-pasukan-lapis-baja-42` | senapan mesin celah, rak senapan, tungku, ranjang susun, meja radio, tangga komandan | > 1,2 m |

Buka potongan: `--buka 1` (atap dan dinding kiri, part `bukaa`).

## Tidak dibuat

- M8 Greyhound: kembar dengan `panser-roda` yang sudah ada di stok.
- Panser roda enam (●): sudah ada sebelumnya. ZIS-6: hanya ZIS-5 yang dibuat.

## Awak

Diukur dengan pemeriksa awak bersama (tentara 1,75 m berhelm, 24 Des 2026): 64 benda berawak, 0 dengan kepala menembus. Jok diturunkan bersama lantai kabin, dan tiap titik duduk membawa gaya `{lantai, maju}` sesuai tinggi joknya. Tinggi luar tidak berubah kecuali terpal GAZ-66 (acuan jadi 2,52 m dengan terpal) dan kubah angin di atap truk bengkel (+0,17 m).

## Kelemahan

- Ruang di atas dudukan pas-pasan (±1,07–1,1 m) di panser, jip, dan pikap: tokoh 1,75 m berhelm muat, tetapi tidak ada sisa untuk tokoh lebih tinggi atau topi menjulang.
- BTR-40, Sd.Kfz. 251, dan 250: sopir dan komandan duduk dengan kepala keluar lewat dua palka terbuka di atap depan.
- Tiga berkas sedikit di atas 260 KB: `kendaraan-antiranjau-australia-04` (265), `lokomotif-lapis-baja-42` (262), `pengangkut-tank-93` (260,3).
- Panser lain di luar enam yang di atas berbadan pejal: pintu dan palka terbuka memperlihatkan bidang tertutup, bukan ruang.
- Kaca truk, jip, dan panser berkabin bening dan berisi jok, setir, dasbor; MRAP selain Cougar tidak punya berkas isi, jadi ruang belakangnya hanya untuk dilihat dari luar.
- Keluarga roda delapan (Stryker, Patria, Pandur, VBCI, K-17, ZBL) berbagi pembuat badan; dari jauh terlihat mirip, bedanya di menara, hidung, dan perlengkapan.
