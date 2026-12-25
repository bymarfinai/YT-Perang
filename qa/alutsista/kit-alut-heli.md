# Kit helikopter: catatan QA

49 helikopter baru + 5 berkas isi ruang. Disetujui user sebagai stok 25 Des 2026. UH-1 tidak dibuat lagi (sudah ada: `heli-angkut-68`).

Generator: `tools/forma/kit-alut-heli-alat.mjs` (alat, tanpa aset), `kit-alut-heli.mjs`, `kit-alut-heli-2.mjs` … `-6.mjs` (luar), `kit-alut-heli-7.mjs` (`-dalam`).

## Kesepakatan part
- Titik asal di tiang rotor utama (rotor ganda/miring: tengah badan), depan = +z engine. **Kiri pilot = +x**; akhiran part `l` = x negatif, `r` = x positif.
- `rotor` (y), `rotorb` = rotor kedua, `ekor` (x), `pintul`/`pintur` geser (pz, diam = terbuka), `ramp` (x, 0 = tertutup, negatif = turun), `pintub` = daun atas pintu belakang (x), `menara` (y) + `laras` (x), `mata` = bola pengintai (y), `stabil` (x).
- Rotor miring: `nasell`/`naselr` (x, 0 = tegak, 1,57 = rebah ke depan), rotornya anak nasel. Pendorong ekor: `pendorong` (z).

## Isi ruang (`-dalam`)
| kunci | KB | `buka` | duduk / berdiri / kamera |
|---|---|---|---|
| heli-angkut-rotor-ganda-06-dalam | 292 | bukaa | 28 / 3 / 3 |
| heli-angkut-jendela-bundar-77-dalam | 295 | bukaa | 21 / 2 / 3 |
| heli-angkut-serbaguna-79-dalam | 195 | bukaa, pintul | 12 / 0 / 2 |
| heli-serang-angkut-76-dalam | 153 | bukaa | 10 / 0 / 3 |
| heli-rotor-miring-07-dalam | 265 | bukaa | 24 / 2 / 3 |

`bukaa` = dinding sisi x negatif + roda, tangki, dan sayap di sisi itu. Atap tidak ikut dibuka karena menopang mesin dan rotor. Tipe lain hanya berisi kokpit, lantai, dan bangku di berkas luarnya.

UH-60 dan Mi-24 tanpa titik berdiri: langit-langit kabinnya ±1,7 m. Bangku UH-60 berjarak 0,48 m dan Mi-17 0,52 m, sedangkan bahu tokoh ±0,6 m: isi berselang-seling kalau tokohnya saling tembus.

## Ukuran (meter, lebar × panjang × tinggi, rotor pada posisi diam)
| kunci | acuan | nyata | acuan | selisih L/P/T | KB | catatan |
|---|---|---|---|---|---|---|
| heli-serang-loreng-03 | Eurocopter Tiger | 12.62 × 16.95 × 4.39 | 12.48 × 16.19 × 4.32 | +1% / +5% / +2% | 333 | panjang +5% karena bilah belakang menjorok pada posisi diam |
| heli-serang-berundak-14 | T129 ATAK | 11.36 × 15.06 × 3.41 | 11.32 × 14.82 × 3.45 | 0% / +2% / -1% | 294 |  |
| heli-serang-paruh-12 | CAIC Z-10 | 12.41 × 16.46 × 4.24 | 12.36 × 16.31 × 4 | 0% / +1% / +6% | 289 | tinggi +6%: bilah rotor ekor sedang tegak, acuan dihitung ke badan |
| heli-serang-kipas-ekor-12 | Harbin Z-19 | 11.28 × 13.69 × 3.92 | 11.46 × 13.68 × 4.01 | -2% / 0% / -2% | 280 |  |
| heli-serang-gurun-99 | Denel Rooivalk | 14.74 × 19.35 × 4.87 | 14.96 × 18.78 × 5 | -1% / +3% / -3% | 328 |  |
| heli-serang-gunung-22 | HAL Prachand (LCH) | 12.9 × 16.81 × 4.61 | 12.77 × 16.49 × 4.7 | +1% / +2% / -2% | 324 |  |
| heli-serang-kembar-11 | Ka-52 | 12.45 × 16.35 × 4.92 | 12.34 × 16.36 × 4.95 | +1% / 0% / -1% | 334 | dua rotor bertumpuk (rotor, rotorb) |
| heli-kincir-silang-42 | Flettner Fl 282 | 10.93 × 11.05 × 2.51 | 11.02 × 11.02 × 2.45 | -1% / 0% / +2% | 142 | dua rotor silang; poros part dibuat tegak, aslinya miring ±12° |
| heli-latih-kain-44 | Sikorsky R-4B | 9.88 × 14.51 × 3.22 | 9.85 × 13.99 × 3.3 | 0% / +4% / -2% | 220 |  |
| heli-ambulans-gelembung-51 | Bell H-13 Sioux | 3.41 × 12.17 × 2.93 | 3.5 × 12.84 × 2.95 | -3% / -5% / -1% | 166 | tandu samping, titik.rebah untuk korban |
| heli-angkut-hidung-gembung-50 | Sikorsky H-19 Chickasaw | 13.75 × 17.75 × 4.36 | 13.74 × 18.76 × 4.45 | 0% / -5% / -2% | 250 | panjang −5%: posisi bilah diam |
| heli-angkut-punggung-landai-54 | Sikorsky H-34 Choctaw | 16.42 × 19.49 × 4.84 | 16.39 × 20.1 × 4.85 | 0% / -3% / 0% | 261 |  |
| heli-angkut-hidung-mesin-53 | Mi-4 | 20.07 × 23.37 × 5.09 | 20.17 × 23.98 × 5.2 | 0% / -3% / -2% | 283 | perut biru hampir tidak terlihat dari samping |
| heli-intai-mesin-terbuka-60 | Alouette III (SA 316) | 9.36 × 12.7 × 3.03 | 9.38 × 12.72 × 3 | 0% / 0% / +1% | 256 |  |
| heli-intai-kipas-ekor-73 | SA 342 Gazelle | 8.9 × 11.79 × 3.12 | 8.94 × 11.86 × 3.19 | 0% / -1% / -2% | 259 |  |
| heli-antitank-ringan-79 | MBB Bo 105 PAH-1 | 9.48 × 11.57 × 3.03 | 9.45 × 11.67 × 3 | 0% / -1% / +1% | 266 |  |
| heli-serbaguna-ringan-19 | Airbus H145M (D3) | 10.25 × 13.45 × 3.92 | 10.27 × 13.47 × 3.98 | 0% / 0% / -2% | 278 |  |
| heli-serang-ringan-90 | AS550 Fennec | 9.08 × 12.63 × 3.21 | 9.1 × 12.8 × 3.34 | 0% / -1% / -4% | 227 |  |
| heli-pengintai-bola-tiang-85 | OH-58D Kiowa Warrior | 10.25 × 12.57 × 3.92 | 10.25 × 12.62 × 3.93 | 0% / 0% / 0% | 209 |  |
| heli-laut-bilah-dayung-88 | Westland Lynx HAS.8 / Super Lynx | 12.39 × 14.99 × 3.71 | 12.29 × 15 × 3.7 | +1% / 0% / 0% | 266 |  |
| heli-angkut-sponson-78 | AS332/AS532 Super Puma–Cougar | 14.71 × 18.2 × 4.92 | 14.96 × 18.38 × 4.92 | -2% / -1% / 0% | 344 |  |
| heli-angkut-empat-bilah-81 | Bell 412 / CH-146 | 13.51 × 16.58 × 4.4 | 13.46 × 16.83 × 4.57 | 0% / -1% / -4% | 286 |  |
| heli-penyelamat-pantai-06 | AgustaWestland AW139 | 13.1 × 16.5 × 4.78 | 13.12 × 16.61 × 4.98 | 0% / -1% / -4% | 301 |  |
| heli-angkut-segi-enam-07 | NH90 TTH | 15.81 × 19.31 × 5.18 | 15.65 × 19.23 × 5.23 | +1% / 0% / -1% | 346 | lantai kabin sempit karena penampang segi enam |
| heli-laut-tiga-mesin-00 | AgustaWestland AW101 Merlin | 17.73 × 22.7 × 6.42 | 17.68 × 22.74 × 6.62 | 0% / 0% / -3% | 330 |  |
| heli-serbaguna-gunung-02 | HAL Dhruv | 12.81 × 15.57 × 4.78 | 12.68 × 15.59 × 4.98 | +1% / 0% / -4% | 271 |  |
| heli-serbaguna-mungil-65 | Mi-2 | 12.29 × 17.08 × 3.64 | 12.34 × 17.21 × 3.75 | 0% / -1% / -3% | 285 |  |
| heli-angkut-jendela-bundar-77 | Mi-8MT / Mi-17 | 20.18 × 24.16 × 5.55 | 20.25 × 24.89 × 5.65 | 0% / -3% / -2% | 420 | interior penuh; bangku dinding berjarak 0,52 m, bahu tokoh kartun mepet |
| heli-laut-kincir-tumpuk-82 | Ka-27PL | 13.58 × 15.53 × 5.39 | 13.53 × 14.74 × 5.4 | 0% / +5% / 0% | 284 | panjang +5%: posisi bilah diam |
| heli-angkut-rotor-ganda-06 | CH-47F Chinook | 16.24 × 30.19 × 5.73 | 15.9 × 30.18 × 5.7 | +2% / 0% / +1% | 397 | interior penuh; ramp + pintub |
| heli-angkut-rotor-ganda-64 | CH-46E Sea Knight | 13.7 × 25.7 × 5.09 | 13.5 × 25.7 × 5.09 | +1% / 0% / 0% | 366 | ramp + pintub |
| heli-angkut-tujuh-bilah-81 | CH-53E Super Stallion | 23.64 × 30.04 × 8.9 | 23.8 × 30.2 × 8.97 | -1% / -1% / -1% | 369 | ramp |
| heli-angkut-tujuh-bilah-22 | CH-53K King Stallion | 23.59 × 30.04 × 8.9 | 23.8 × 30.2 × 8.97 | -1% / -1% / -1% | 368 | ramp; badan lebih lebar, mesin lebih gemuk |
| heli-derek-terbang-62 | CH-54 Tarhe | 21.95 × 25.75 × 7.64 | 21.95 × 25.67 × 7.75 | 0% / 0% / -1% | 292 | kotak muatan = part peti |
| heli-angkut-raksasa-83 | Mi-26 | 31.6 × 39.6 × 11.46 | 31.61 × 39.86 × 11.6 | 0% / -1% / -1% | 431 | tinggi termasuk rotor ekor berputar (8,15 m sampai kepala rotor) |
| heli-rotor-miring-07 | MV-22 Osprey | 25.5 × 19.19 × 6.89 | 25.78 × 19.1 × 6.73 | -1% / 0% / +2% | 353 | interior penuh; nasell/naselr 0 = tegak, 1,57 = rebah ke depan |
| heli-rotor-miring-26 | MV-75 (V-280 Valor) | 24.9 × 15.6 × 5.74 | 24.93 × 15.6 × 5.8 | 0% / 0% / -1% | 277 | purwarupa: tinggi perkiraan |
| heli-pendorong-ekor-15 | Sikorsky S-97 Raider | 10.03 × 11.53 × 3.95 | 9.99 × 11.74 × 3.9 | 0% / -2% / +1% | 268 | purwarupa: rincian perkiraan; part pendorong (sumbu z) |
| heli-pendorong-ekor-19 | Sikorsky–Boeing SB-1 Defiant | 16.4 × 18.32 × 5.41 | 16.33 × 18.76 × 5.6 | 0% / -2% / -3% | 313 | purwarupa: semua ukuran acuan perkiraan; part pendorong (sumbu z) |
| heli-angkut-serbaguna-79 | UH-60L | 15.86 × 19.59 × 5.21 | 15.71 × 19.46 × 5.13 | +1% / +1% / +2% | 330 | interior penuh; pintu geser dua sisi |
| heli-pasukan-khusus-95 | MH-60K/M | 15.86 × 19.59 × 5.21 | 15.71 × 19.46 × 5.13 | +1% / +1% / +2% | 371 | pipa isi bahan bakar, bola optik + radar hidung |
| heli-angkut-lima-bilah-18 | Harbin Z-20 | 15.42 × 19.73 × 5.21 | 15.41 × 19.65 × 5.2 | 0% / 0% / 0% | 333 | saudara 79 berotor 5 bilah |
| heli-pengintai-telur-66 | OH-6A | 7.71 × 9.18 × 2.46 | 7.71 × 9.16 × 2.48 | 0% / 0% / -1% | 174 |  |
| heli-serang-pemburu-tank-84 | AH-64A | 14.22 × 17.78 × 4.64 | 14.05 × 17.72 × 4.67 | +1% / 0% / -1% | 302 |  |
| heli-serang-radar-tiang-11 | AH-64E | 14.22 × 17.78 × 4.94 | 14.05 × 17.72 × 4.95 | +1% / 0% / 0% | 308 |  |
| heli-serang-ramping-67 | AH-1G | 3.24 × 16.21 × 3.95 | 3.24 × 16.36 × 4.12 | 0% / -1% / -4% | 222 | rotor 2 bilah searah badan, jadi lebarnya kecil |
| heli-serang-ramping-10 | AH-1Z | 14.18 × 17.18 × 4.39 | 14.09 × 17.35 × 4.37 | +1% / -1% / 0% | 283 |  |
| heli-serang-angkut-76 | Mi-24D/Mi-35 | 16.44 × 20.9 × 6.18 | 16.45 × 21.45 × 6.4 | 0% / -3% / -3% | 434 | interior penuh; pintu belah atas-bawah diam TERBUKA (bukan part) |
| heli-serang-malam-09 | Mi-28N | 16.25 × 20.9 × 5.25 | 16.36 × 20.95 × 5 | -1% / 0% / +5% | 360 | tinggi termasuk rotor ekor X |

## Cek awak (`cek-awak.mjs`, tentara 1,75 m di semua titik duduk dan berdiri)
0 dari 49 benda dengan kepala menembus. Yang dibetulkan (jok/lantai diturunkan, bentuk luar tetap): heli-angkut-punggung-landai-54, heli-angkut-hidung-gembung-50, heli-angkut-hidung-mesin-53 (lantai kokpit turun 19–24 cm), heli-intai-mesin-terbuka-60, heli-serang-ringan-90, heli-antitank-ringan-79, heli-serang-berundak-14, heli-ambulans-gelembung-51, heli-pengintai-telur-66, heli-intai-kipas-ekor-73, heli-serbaguna-mungil-65.

## Kelemahan yang masih ada
- 39 dari 49 berkas luar di atas target 260 KB (rata-rata 299, terbesar 434 KB).
- Loreng ikut tampil di dinding dalam kabin pada tipe berloreng yang tidak punya `-dalam` (mis. sponson-78, segi-enam-07).
- Alat cek awak hanya mengukur kepala. Siku, bahu, dan lutut tokoh belum diukur; bangku UH-60 dan Mi-17 rapat, bahu kemungkinan bersentuhan. Isi berkas `-dalam` ikut diukur, tapi benda berulang (InstancedMesh: kursi, bangku, tongkat) dilewati alat itu, jadi kepala terhadap sandaran kursi belum terukur.
