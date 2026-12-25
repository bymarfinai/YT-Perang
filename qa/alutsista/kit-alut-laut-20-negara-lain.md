# Kit alutsista laut, negara lain gelombang 1 (kit-alut-laut-20 … -26)

90 berkas: 88 kapal/wahana dan 2 ruang dalam. Alat bersama: `tools/forma/kit-alut-laut-alat.mjs` (tidak membuat aset). Disetujui user sebagai stok 25 Des 2026.

## Diperiksa
- Kompilasi ketat lolos semua. Setiap benda dilihat dari depan-serong dan belakang-serong; ke-90 dipotret juga dengan part di ujung geraknya, tetapi hanya 18 di antaranya dalam ukuran cukup besar (380 piksel), sisanya hanya 120 piksel.
- Cek kepala awak: 0 menembus dari 42 benda berawak di seluruh kit laut. Badan, tangan, dan kaki awak tidak diukur alat.
- Panjang ≤ 5% dari acuan, kecuali kapal-angkut-katamaran-cepat-12 (+6%, pintu lereng terbuka).
- Semua ≤ 335 KB.

## Yang perlu diketahui
- **Tinggi** acuan = lunas sampai puncak tiang/layar. Angkanya hampir tidak pernah diterbitkan, jadi hampir semuanya perkiraan sendiri dan sebagian disetel sesudah model jadi. Kecocokan tinggi tidak membuktikan apa-apa.
- **Lebar** diukur termasuk laras kasemat, jaring dek heli, sekoci, sirip, dan andang layar. Lebar lambungnya sendiri mengikuti acuan.
- Penempatan rinci (jendela, sekoci, senjata kecil, tiang) disederhanakan dan tidak dicocokkan satu-satu dengan gambar rencana.
- Mesin potret sudut "rendah" dan "atas" tidak dipakai untuk semua kapal; sisi bawah lambung tidak diperiksa khusus.

## Asal data
**Dicek di web** (hanya angka/fakta yang disebut; bentuk detail tetap dari ingatan):
- Claud Jones/Samadikun, 95,1 × 11,6 m, dua cerobong berjauhan: [Wikipedia](https://en.wikipedia.org/wiki/Claud_Jones-class_destroyer_escort), [destroyerhistory.org](https://destroyerhistory.org/coldwar/claudjonesclass)
- Riga, 91 × 10,2 m, tiga meriam 100 mm: [Wikipedia](https://en.wikipedia.org/wiki/Riga-class_frigate)
- Frosch/Teluk Gilimanuk, 98 × 11,1 m: [Wikipedia](https://en.wikipedia.org/wiki/Teluk_Gilimanuk-class_landing_ship)
- Dewaruci dan Bima Suci: [Antara](https://bali.antaranews.com/berita/97305), [Dewaruci](https://en.wikipedia.org/wiki/KRI_Dewaruci), [Bima Suci](https://en.wikipedia.org/wiki/KRI_Bima_Suci)
- Merah Putih/Balaputradewa, 140 m, turunan Arrowhead 140, diluncurkan 18 Des 2025: navalnews.com (Des 2025). Lebar 19,8 m dari ingatan.
- Teluk Bintuni 120 × 18 m dan dr. Wahidin 124 × 21,8 m: Wikipedia, janes.com, bairdmaritime.com. Clurit 44 m: seaforces.org (lebar dari ingatan).
- FDI 122 × 17,7 m: bairdmaritime.com, janes.com. Visakhapatnam 163 × 17,4 m: Wikipedia. Choe Hyon ±144,5 × 16 m dan susunan sel: navalnews.com (Apr dan Okt 2025).
- Tuo Chiang 60,4 × 14 m: [Wikipedia](https://en.wikipedia.org/wiki/Tuo_Chiang-class_corvette). Hai Kun ±70 × 8 m: janes.com, usni.org. Dosan Ahn Changho 83,5 × 9,6 m, 6 tabung: janes.com, Wikipedia.
- Shahid Bagheri 240 × 32 m, landasan 180 m: globalsecurity.org, twz.com.
- Spearhead 103 × 28,5 m, sarat 3,83 m: [Wikipedia](https://en.wikipedia.org/wiki/Spearhead-class_expeditionary_fast_transport), [Austal](https://www.austalusa.com/ships/surface-ships/expeditionary-fast-transport-epf)
- Saildrone Explorer, 7 m, sayap 5 m, sarat 2 m: [saildrone.com](https://www.saildrone.com/platform/explorer)
- Marichka, 6 × 1 m: [hisutton.com](http://www.hisutton.com/Ukraine-Marichka-AUV.html). Ghost Shark ±6 × 2 m (perkiraan Janes): janes.com, twz.com.
- Manta Ray: darpa.mil dan twz.com tidak menyebut ukuran.

**Dari ingatan, tidak dicek:** semua kapal lain di kit -20 sampai -24, juga Rigel, De Zeven Provinciën, Hyuga, A26 (web tidak memberi ukuran), letak sirip Dosan Ahn Changho, dan isi kedua ruang dalam.

## Belum dibuat
Nama lain di baris rencana ALUTSISTA.md §6 yang tidak masuk 90 ini.

### kit-alut-laut-20.mjs (16)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-dayung-jembatan-serbu-60 | Quinquereme Republik Romawi dgn corvus, Perang Punisia I (rekonstruksi, ukuran perkiraan) | 16.55 × 44.69 × 14.4 | 15.5 × 47 × 15.5 | +7% / -5% / -7% | 134 | awak 0 duduk, 3 berdiri |
| kapal-dayung-penyembur-api-00 | Dromon Bizantium dgn sifon api Yunani (rekonstruksi Pryor, 31–32 m, ukuran perkiraan) | 13.94 × 37.5 × 21.93 | 13.6 × 36 × 21.5 | +2% / +4% / +2% | 133 | awak 0 duduk, 3 berdiri |
| kapal-panjang-naga-42 | Kapal panjang Viking Skuldelev 2 / Sea Stallion (29,4 × 3,8 m) | 11.45 × 31.12 × 13.6 | 11.6 × 30.5 × 14 | -1% / +2% / -3% | 156 | awak 0 duduk, 3 berdiri |
| kapal-kogge-benteng-80 | Kogge Hansa (Kogge Bremen 1380, 23,3 × 7,6 m) | 12.4 × 23.93 × 25 | 12.6 × 24.5 × 26 | -2% / -2% / -4% | 163 | awak 0 duduk, 3 berdiri |
| kapal-karak-samudra-11 | Karak Portugis Flor de la Mar (replika Malaka 36 × 8 × 34 m) | 17 × 45.37 × 36.6 | 17 × 47 × 38 | 0% / -3% / -4% | 190 |  |
| kapal-karavel-layar-segitiga-90 | Karavel latin Portugis (rekonstruksi Boa Esperança, 23,8 × 6,6 m) | 7.71 × 25.56 × 26.35 | 7.2 × 26 × 25 | +7% / -2% / +5% | 117 | awak 0 duduk, 2 berdiri |
| kapal-galeon-perang-88 | Galeon Inggris/Spanyol zaman Armada (rancangan Matthew Baker, ukuran perkiraan) | 25.2 × 56.64 × 39.2 | 25 × 57 × 40 | +1% / -1% / -2% | 208 |  |
| kapal-galeas-meriam-71 | Galeas Venesia di Lepanto (rekonstruksi, badan ±47 × 9 m, ukuran perkiraan) | 23.73 × 53.74 × 33.86 | 23 × 55 × 34 | +3% / -2% / 0% | 132 |  |
| kapal-dagang-bersenjata-28 | Kapal VOC (retourschip) Batavia 1628 (56,6 × 10,5 m, tinggi 55 m) | 25 × 61.08 × 52.04 | 26 × 62 × 55 | -4% / -1% / -5% | 235 | awak 0 duduk, 3 berdiri |
| kapal-garis-cermin-emas-65 | De Zeven Provinciën 1665, kapal bendera De Ruyter (46,1 × 12,2 m) | 25.48 × 63.53 × 52.54 | 26 × 64 × 54 | -2% / -1% / -3% | 315 |  |
| kapal-garis-tiga-dek-05 | HMS Victory di Trafalgar (dek meriam 56,7 m, lebar 15,8 m, panjang total 69,3 m) | 31.72 × 81.3 × 66.66 | 32 × 85 × 68 | -1% / -4% / -2% | 321 |  |
| kapal-syebek-tiga-layar-60 | Xebec perompak Barbaria/Spanyol (El Gamo dsb., ukuran perkiraan) | 9.23 × 45.22 × 34.69 | 9.5 × 46 × 34 | -3% / -2% / +2% | 128 |  |
| kapal-benteng-samurai-00 | Atakebune zaman Sengoku (rekonstruksi, ukuran perkiraan) | 16.59 × 34.95 × 18.4 | 16.6 × 35 × 18.4 | 0% / 0% / 0% | 135 | awak 0 duduk, 2 berdiri |
| perahu-kora-kora-maluku-00 | Korakora Ternate/Tidore, armada hongi (rekonstruksi gambar 1601, ukuran perkiraan) | 12.54 × 26.92 × 8.6 | 12.5 × 27 × 8.6 | 0% / 0% / 0% | 114 | awak 0 duduk, 3 berdiri |
| perahu-padewakang-20 | Padewakang Bugis-Makassar, pelaut teripang (rekonstruksi Hati Marege dsb., ukuran perkiraan) | 6 × 25.42 × 17.69 | 6 × 25.5 × 17.7 | 0% / 0% / 0% | 138 | awak 0 duduk, 2 berdiri |
| perahu-lanun-bersenjata-40 | Lanong Iranun/Lanun, Laut Sulu–Selat Malaka (rekonstruksi, ±27 × 6 m, ukuran perkiraan) | 14.37 × 32.72 × 16.2 | 14.4 × 32.7 × 16.2 | 0% / 0% / 0% | 143 | awak 0 duduk, 3 berdiri |

### kit-alut-laut-21.mjs (11)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-besi-layar-uap-61 | HMS Warrior (128 × 17,8 m, sarat 8,2 m) | 28.08 × 137.07 × 59.84 | 32 × 139 × 57 | -12% / -1% / +5% | 195 | layar digulung; andang lebih pendek dari asli |
| kapal-selam-engkol-tangan-63 | H. L. Hunley (badan 12 m, lebar 1,07 m, tinggi 1,22 m; tongkat peledak ±5–7 m) | 1.84 × 18.4 × 1.71 | 1.85 × 18.2 × 1.75 | -1% / +1% / -2% | 42 |  |
| penjelajah-putih-gading-95 | USS Olympia, Teluk Manila 1898 (104,9 × 16,2 m) | 21.6 × 104.74 × 42.07 | 17.4 × 104.8 × 45 | +24% / 0% / -7% | 215 | laras meriam kasemat menjorok; lebar lambung = acuan |
| kapal-tempur-dua-kubah-asia-02 | Mikasa, kapal bendera Tsushima 1905 (131,7 × 23,2 m) | 33.07 × 131.63 × 45.08 | 23.2 × 131.7 × 46 | +43% / 0% / -2% | 215 | laras meriam kasemat menjorok; lebar lambung = acuan |
| kapal-tempur-lambung-cekung-04 | Kelas Borodino (Knyaz Suvorov) di Tsushima (121 × 23,2 m) | 31 × 120.94 × 50.38 | 24.2 × 121 × 48 | +28% / 0% / +5% | 242 | laras meriam kasemat menjorok; lebar lambung = acuan |
| penjelajah-tiga-cerobong-tipis-03 | Aurora (126,8 × 16,8 m) | 17.67 × 127.39 × 42.29 | 16.8 × 126.8 × 46 | +5% / 0% / -8% | 222 |  |
| kapal-lapis-baja-pantai-10 | Hr.Ms. De Zeven Provinciën (101,5 × 17,1 m, sarat 6,2 m), pemberontakan 1933 | 17.65 × 101.42 × 38.82 | 17.4 × 101.5 × 40 | +1% / 0% / -3% | 207 | awak 0 duduk, 3 berdiri |
| kapal-tempur-lima-kubah-14 | HMS Iron Duke, Jutland 1916 (189,8 × 27,4 m) | 36.71 × 189.61 × 49.82 | 27.4 × 189.8 × 52 | +34% / 0% / -4% | 240 | laras meriam kasemat menjorok; lebar lambung = acuan |
| kapal-monitor-meriam-raksasa-16 | HMS Erebus/Terror (123,4 × 26,9 m, sarat 3,6 m) | 26.9 × 123.23 × 39.68 | 26.9 × 123.4 × 42 | 0% / 0% / -6% | 231 |  |
| kapal-induk-geladak-polos-18 | HMS Argus (172,5 × 25,9 m, sarat 6,4 m) | 27.8 × 172.37 × 32.11 | 25.9 × 172.5 × 34 | +7% / 0% / -6% | 157 |  |
| kapal-torpedo-besar-14 | Großes Torpedoboot V25, Jutland (78,5 × 8,3 m) | 8.5 × 78.4 × 23.63 | 8.4 × 78.5 × 24 | +1% / 0% / -2% | 180 |  |

### kit-alut-laut-22.mjs (10)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-tempur-meriam-depan-27 | HMS Nelson/Rodney (216,5 × 32,3 m, sarat 9,6 m) | 33.64 × 216.39 × 51.78 | 32.3 × 216.4 × 52 | +4% / 0% / 0% | 312 |  |
| kapal-tempur-laras-empat-40 | Richelieu (247,9 × 33,1 m, sarat 9,9 m) | 33.08 × 247.76 × 47.6 | 33 × 247.9 × 50 | 0% / 0% / -5% | 325 |  |
| kapal-tempur-haluan-samudra-39 | Scharnhorst (234,9 × 30 m, sarat 9,9 m) | 30.08 × 234.84 × 51.72 | 30 × 234.9 × 50 | 0% / 0% / +3% | 332 |  |
| kapal-tempur-pagoda-36 | Nagato setelah dirombak 1936 (224,9 × 34,6 m, sarat 9,5 m) | 41.79 × 224.79 × 51.76 | 34.6 × 224.9 × 53 | +21% / 0% / -2% | 333 | laras meriam kasemat menjorok; lebar lambung = acuan |
| kapal-tempur-setengah-induk-43 | Ise/Hyuga setelah diubah 1943 (219,6 × 33,8 m, sarat 9 m) | 33.8 × 222.46 × 45.76 | 33.8 × 219.6 × 46 | 0% / +1% / -1% | 335 |  |
| kapal-tempur-dua-tiang-pos-41 | USS Arizona, Pearl Harbor (185,3 × 32,4 m, sarat 8,8 m) | 39.7 × 187.4 × 53.32 | 32.4 × 185.3 × 53 | +23% / +1% / +1% | 293 | laras meriam kasemat menjorok; lebar lambung = acuan |
| penjelajah-hindia-meriam-tunggal-25 | Hr.Ms. Java, Laut Jawa 1942 (155,3 × 16 m, sarat 5,5–6,1 m) | 20.39 × 155.2 × 41.74 | 16 × 155.3 × 44 | +27% / 0% / -5% | 276 | laras meriam sisi menjorok; lebar lambung = acuan |
| penjelajah-hindia-ringan-38 | Hr.Ms. Tromp, Selat Badung 1942 (131,95 × 12,43 m, sarat 4,3 m) | 12.48 × 131.92 × 32.83 | 12.4 × 132 × 35 | +1% / 0% / -6% | 277 |  |
| penjelajah-buritan-pesawat-38 | Tone/Chikuma (201,6 × 19,4 m, sarat 6,5 m) | 20.18 × 201.12 × 39.42 | 19.4 × 201.6 × 42 | +4% / 0% / -6% | 333 |  |
| penjelajah-tangga-meriam-42 | USS Atlanta, Guadalkanal (165 × 16,2 m, sarat 6,3 m) | 17.12 × 164.94 × 37.43 | 16.2 × 165 × 40 | +6% / 0% / -6% | 313 |  |

### kit-alut-laut-23.mjs (13)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-perusak-empat-cerobong-20 | Kelas Clemson (USS Pope, Edsall; Laut Jawa 1942) (95,8 × 9,4 m, sarat 2,8 m) | 9.6 × 95.61 × 29.13 | 9.4 × 95.8 × 28 | +2% / 0% / +4% | 216 |  |
| kapal-perusak-bulan-42 | Kelas Akizuki (134,2 × 11,6 m, sarat 4,2 m) | 11.68 × 133.83 × 29.92 | 11.6 × 134.2 × 32 | +1% / 0% / -6% | 272 |  |
| kapal-perusak-super-cepat-35 | Le Fantasque/Le Terrible (132,4 × 12,4 m, sarat 5 m) | 12.48 × 132.33 × 31.23 | 12.4 × 132.4 × 32 | +1% / 0% / -2% | 244 |  |
| kapal-pengawal-konvoi-43 | Kelas Buckley (93,3 × 11,3 m, sarat 3,4 m) | 11.38 × 93.25 × 31.9 | 11.3 × 93.3 × 30 | +1% / 0% / +6% | 230 |  |
| kapal-induk-cerobong-lengkung-41 | Shokaku/Zuikaku (257,5 × 26 m, dek 242 × 29 m, sarat 8,9 m) | 35.86 × 257.32 × 39.58 | 33 × 257.5 × 38 | +9% / 0% / +4% | 215 | galeri dan cerobong di sisi menjorok |
| kapal-induk-cerobong-raksasa-41 | USS Lexington CV-2, Laut Karang 1942 (270,7 × 32,3 m, dek 39,7 m, sarat 9,3 m) | 39 × 268 × 61.17 | 39.7 × 270.7 × 60 | -2% / -1% / +2% | 202 |  |
| kapal-induk-berlapis-baja-40 | HMS Illustrious (225,6 × 29,2 m, sarat 8,5 m) | 35.4 × 225.6 × 50.39 | 34 × 225.6 × 50 | +4% / 0% / +1% | 213 |  |
| kapal-selam-berkubah-meriam-34 | Surcouf (110 × 9 m, sarat 7,3 m) | 9.3 × 110 × 20.38 | 9 × 110 × 19 | +3% / 0% / +7% | 139 |  |
| kapal-selam-hindia-belanda-33 | Hr.Ms. K XVIII, Surabaya (73,6 × 6,5 m, sarat 3,9 m) | 6.5 × 73.8 × 13.64 | 6.5 × 73.6 × 15 | 0% / 0% / -9% | 112 | awak 0 duduk, 2 berdiri |
| kapal-selam-hanggar-depan-41 | I-19, kelas B1 (108,7 × 9,3 m, sarat 5,1 m) | 10.36 × 108.7 × 16.41 | 9.3 × 108.7 × 19 | +11% / 0% / -14% | 129 | sirip haluan menjorok |
| kapal-selam-satu-awak-44 | Biber (9,04 × 1,57 m) | 1.86 × 8.98 × 2.23 | 1.6 × 9.04 × 2.1 | +16% / -1% / +6% | 63 | dua torpedo di sisi; badan 1,86 m (asli ±1,6 m) |
| sekoci-pendarat-asia-37 | Daihatsu 14 m, pendaratan Hindia Belanda 1942 (14,57 × 3,35 m) | 3.67 × 14.29 × 3.09 | 3.4 × 14.6 × 3 | +8% / -2% / +3% | 78 | ban pelindung di sisi; awak 0 duduk, 5 berdiri |
| kapal-pendarat-roket-45 | LSM(R)-401 (62,9 × 10,5 m, sarat 2,1 m) | 10.58 × 62.88 × 19.27 | 10.5 × 62.9 × 20 | +1% / 0% / -4% | 195 |  |

### kit-alut-laut-24.mjs (16)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| fregat-diesel-dua-cerobong-59 | Kelas Claud Jones / KRI Samadikun (95,1 × 11,6 m, sarat 3,7 m) | 12.46 × 95.09 × 28.51 | 11.6 × 95.1 × 30 | +7% / 0% / -5% | 235 |  |
| fregat-penjaga-pantai-54 | Kelas Riga, Proyek 50 / RI Jos Sudarso (91 × 10,2 m, sarat 3,2 m) | 10.28 × 90.95 × 27.41 | 10.2 × 91 × 27 | +1% / 0% / +2% | 245 |  |
| kapal-pendarat-pintu-haluan-76 | Kelas Frosch, Proyek 108 / KRI Teluk Gilimanuk (98 × 11,1 m, sarat 2,8 m) | 11.8 × 97.99 × 24.99 | 11.1 × 98 × 25 | +6% / 0% / 0% | 218 |  |
| kapal-induk-geladak-miring-58 | Hr.Ms. Karel Doorman R81, Irian 1960–1962 (211,3 × 24,4 m, sarat 7,5 m; lebar dek perkiraan) | 39.81 × 211.3 × 48.77 | 39 × 211.3 × 49 | +2% / 0% / 0% | 194 |  |
| kapal-perusak-kotak-besar-75 | Kelas Spruance (171,6 × 16,8 m, sarat lambung 5,8 m) | 19.36 × 171.44 × 38.74 | 16.8 × 171.6 × 41 | +15% / 0% / -6% | 314 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| penjelajah-nuklir-menara-kubus-61 | USS Long Beach CGN-9 (219,8 × 22,3 m, sarat 9,3 m) | 23.01 × 219.6 × 50.58 | 22.3 × 219.8 × 51 | +3% / 0% / -1% | 306 |  |
| kapal-perusak-cerobong-berpasangan-62 | Kelas Kashin, Proyek 61 (144 × 15,8 m, sarat 4,6 m) | 16.12 × 143.96 × 33.08 | 15.8 × 144 × 35 | +2% / 0% / -5% | 306 |  |
| penjelajah-setengah-geladak-heli-67 | Kelas Moskva, Proyek 1123 (189 × 23 m, dek 34 m, sarat 7,7 m) | 34 × 188.9 × 50.53 | 34 × 189 × 50 | 0% / 0% / +1% | 279 |  |
| korvet-enam-tabung-rudal-69 | Kelas Nanuchka, Proyek 1234 (59,3 × 11,8 m, sarat 2,6 m) | 12.04 × 59.26 × 19.77 | 11.8 × 59.3 × 21 | +2% / 0% / -6% | 192 |  |
| kapal-hidrofoil-rudal-77 | Kelas Pegasus PHM, sayap air diturunkan (40,5 × 8,6 m, sayap belakang 14,5 m) | 14.4 × 40.26 × 18.6 | 14.5 × 40.5 × 19 | -1% / -1% / -2% | 137 |  |
| kapal-perusak-dua-bola-radar-75 | Type 42 Batch 1, HMS Sheffield (125 × 14,3 m, sarat 5,8 m) | 16.93 × 124.97 × 31.16 | 14.3 × 125 × 32 | +18% / 0% / -3% | 276 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| kapal-pendarat-bertanduk-69 | Kelas Newport LST-1179 (159,2 × 21,2 m tanpa tanduk, sarat 5,3 m) | 23.69 × 170.85 × 38.7 | 21.2 × 171 × 40 | +12% / 0% / -3% | 255 | ponton dan sekoci di sisi menjorok |
| kapal-terbang-rendah-rudal-87 | Lun, Proyek 903 (73,8 × 44 m, tinggi 19,2 m) | 43.48 × 75.67 × 18.9 | 44 × 73.8 × 19.2 | -1% / +3% / -2% | 82 |  |
| kapal-selam-enam-belas-tabung-59 | USS George Washington SSBN-598 (116,3 × 10,1 m) | 10.2 × 116.49 × 19.57 | 10.1 × 116.3 × 18.5 | +1% / 0% / +6% | 99 |  |
| kapal-selam-rudal-di-menara-58 | Kelas Golf, Proyek 629 (98,9 × 8,2 m) | 8.26 × 97.6 × 17.99 | 8.2 × 98.9 × 17.5 | +1% / -1% / +3% | 94 |  |
| kapal-selam-balistik-punggung-tinggi-84 | Kelas Delta IV, Proyek 667BDRM (167 × 11,7 m) | 12.18 × 165 × 20.45 | 11.9 × 167 × 19.5 | +2% / -1% / +5% | 106 |  |

### kit-alut-laut-25.mjs (12)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| fregat-nusantara-besar-25 | Fregat Merah Putih / KRI Balaputradewa, turunan Arrowhead 140 (140 × 19,8 m, sarat 5 m) | 21.52 × 139.89 × 39.27 | 19.8 × 140 × 40 | +9% / 0% / -2% | 254 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| kapal-pendarat-tank-14 | KRI Teluk Bintuni 520 (120 × 18 m, sarat 3 m) | 20.49 × 120.64 × 29.93 | 18 × 120 × 32 | +14% / +1% / -6% | 230 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| kapal-cepat-rudal-kecil-11 | KCR-40, KRI Clurit 641 (44 × 8 m, sarat 2 m) | 8.16 × 43.96 × 14.81 | 8 × 44 × 16 | +2% / 0% / -7% | 154 |  |
| kapal-layar-latih-tiga-tiang-53 | KRI Dewaruci (58,3 × 9,5 m, tinggi ±35 m); lebar termasuk andang layar | 17.16 × 58.1 × 35.55 | 17.5 × 58.3 × 37 | -2% / 0% / -4% | 196 |  |
| kapal-layar-latih-besar-17 | KRI Bima Suci (111,2 × 13,65 m, tinggi ±50 m); lebar termasuk andang layar | 24.44 × 110.67 × 50.22 | 24 × 111.2 × 51 | +2% / 0% / -2% | 229 |  |
| kapal-survei-laut-15 | KRI Rigel 933 (60,1 × 11,5 m, sarat 3,5 m) | 11.8 × 60.06 × 22.54 | 11.5 × 60.1 × 23.5 | +3% / 0% / -4% | 178 |  |
| kapal-rumah-sakit-dermaga-22 | KRI dr. Wahidin Sudirohusodo 991 (124 × 21,8 m, sarat 5 m); tanda palang sengaja tidak dibuat | 24.29 × 124.65 × 35.82 | 21.8 × 124 × 38 | +11% / +1% / -6% | 254 | jaring tepi dek heli menjorok; lebar lambung = acuan; tanpa tanda palang (aturan tanpa lambang) |
| fregat-panel-dan-papan-hitam-02 | De Zeven Provinciën class (144,2 × 18,8 m, sarat 5,2 m) | 20.33 × 144.09 × 37.45 | 18.8 × 144.2 × 39 | +8% / 0% / -4% | 253 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| fregat-haluan-terbalik-25 | FDI, Amiral Ronarc'h (122 × 17,7 m, sarat 5 m) | 19.41 × 121.93 × 36.14 | 17.7 × 122 × 38 | +10% / 0% / -5% | 227 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| korvet-katamaran-bersudut-14 | Tuo Chiang (60,4 × 14 m, sarat 2,3 m) | 14.07 × 58.45 × 20.79 | 14 × 60.4 × 22 | +1% / -3% / -6% | 130 |  |
| kapal-perusak-menara-balok-21 | Visakhapatnam class, Proyek 15B (163 × 17,4 m, sarat 6,5 m) | 18.73 × 162.94 × 40.97 | 17.4 × 163 × 43 | +8% / 0% / -5% | 305 | jaring tepi dek heli menjorok; lebar lambung = acuan |
| kapal-perusak-ladang-sel-25 | Choe Hyon (±144,5 × 16 m menurut analisis citra) | 17.25 × 144.4 × 34.56 | 16 × 144.5 × 35.5 | +8% / 0% / -3% | 258 | jaring tepi dek heli menjorok; lebar lambung = acuan |

### kit-alut-laut-26.mjs (12)

| kunci | acuan | nyata L × P × T | acuan L × P × T | selisih | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-angkut-katamaran-cepat-12 | Spearhead class (103 × 28,5 m, sarat 3,8 m) | 30.93 × 109.38 × 27.01 | 28.5 × 103 × 30 | +9% / +6% / -10% | 155 | panjang + pintu lereng yang terbuka; lebar + jaring dan sekoci |
| kapal-induk-drone-loncatan-25 | Shahid Bagheri, bekas kapal peti kemas (240 × 32 m lambung; lebar geladak ukuran perkiraan) | 38.77 × 238 × 44.77 | 38 × 240 × 50 | +2% / -1% / -10% | 192 | lebar geladak, letak bangunan, dan isi dek perkiraan (uraian artikel + ingatan) |
| kapal-perusak-geladak-heli-09 | Hyuga class (197 × 33 m, sarat 7 m) | 34.94 × 195.5 × 52.27 | 33 × 197 × 48 | +6% / -1% / +9% | 198 | sponson menjorok |
| kapal-selam-ekor-silang-25 | Blekinge class / A26 (±66 × 6,75 m, belum masuk dinas) | 6.8 × 66.42 × 14.69 | 6.75 × 66 × 14.5 | +1% / +1% / +1% | 82 | ukuran dari ingatan; pintu haluan dari ingatan |
| kapal-selam-punggung-ramping-24 | Hai Kun class (±70 × 8 m, ±2.500 t) | 8 × 70.44 × 16.6 | 8 × 70 × 16.6 | 0% / +1% / 0% | 87 |  |
| kapal-selam-enam-tabung-tegak-21 | Dosan Ahn Changho / KSS-III (83,5 × 9,6 m) | 9.68 × 83.87 × 18.55 | 9.6 × 83.5 × 17.5 | +1% / 0% / +6% | 100 |  |
| drone-selam-kotak-muatan-25 | Ghost Shark (ukuran perkiraan, ±6 × 2 m menurut analis) | 1.94 × 6.1 × 2.8 | 2.1 × 6 × 2.6 | -8% / +2% / +8% | 57 | angka analis, bukan resmi |
| drone-selam-pari-24 | Manta Ray, uji DARPA (ukuran perkiraan; tidak ada angka resmi) | 11 × 8.64 × 2.35 | 11 × 9 × 2.5 | 0% / -4% / -6% | 59 | tidak ada angka resmi |
| drone-laut-sayap-tegak-13 | Saildrone Explorer (panjang 7 m, sayap 5 m, sarat 2 m) | 1.47 × 7 × 7.37 | 1.5 × 7 × 7.3 | -2% / 0% / +1% | 57 |  |
| drone-selam-serang-jauh-23 | Marichka (panjang 6 m, garis tengah 1 m) | 1.72 × 6.16 × 2.18 | 1.7 × 6 × 2.2 | +1% / +3% / -1% | 96 |  |
| ruang-kapal-kajuit-nakhoda-28 | Kajuit buritan kapal dagang bersenjata Belanda abad 17 (ukuran perkiraan; langit dinaikkan supaya tokoh muat) | 6.21 × 5.61 × 2.7 | 6.4 × 5.9 × 2.75 | -3% / -5% / -2% | 145 | set film, langit dinaikkan; awak 2 duduk, 2 berdiri |
| ruang-kapal-selam-tabung-balistik-60 | Missile compartment George Washington/Lafayette class (dipotong satu tingkat, ukuran perkiraan) | 8.81 × 10.97 × 2.9 | 9 × 10.4 × 2.95 | -2% / +5% / -2% | 201 | 6 dari 16 tabung, satu tingkat saja; awak 2 duduk, 3 berdiri |
