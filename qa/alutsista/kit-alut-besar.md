# QA kit-alut-besar: pesawat besar, drone, dan pos kendali

Disusun 24 Des 2026. 86 benda + 5 berkas interior. Seluruh daftar "Pesawat besar dan drone" di `tools/forma/ALUTSISTA.md` terisi, tidak ada yang dilewati. **Belum dilihat user.**

| Berkas | Isi |
|---|---|
| `kit-alut-besar.mjs` | alat keluarga (badan, sayap, mesin, ruang muat, kokpit) + 16 pengebom |
| `kit-alut-besar-2.mjs` | 17 pesawat angkut, ruang muat berongga, rampa/pintu belakang bisa dibuka |
| `kit-alut-besar-3.mjs` | 19 pesawat khusus (tanker, radar, patroli laut, pengintai, meriam terbang) |
| `kit-alut-besar-4.mjs` | 4 interior pesawat (`-dalam`) |
| `kit-alut-drone.mjs`, `-2`, `-3` | 18 drone besar; 14 drone kecil + rak peluncur; pos kendali + interiornya |

## Yang perlu diketahui pemakai
- Hidung di −y (engine +z), jadi **sisi kiri pilot = x positif**: lampu merah, kursi pilot, pintu awak, dan senjata AC-130 ada di sana. Kulit potong `r_bukaa` tetap di x negatif sesuai kontrak interior.
- Pintu ruang muat: `r_rampa` turun, `r_pintuatas` naik (atau `r_pintul`/`r_pintur` ke samping); C-5 dan An-124 juga punya hidung angkat.
- Titik duduk, berdiri, dan kamera interior ada di DATA benda luarnya; ditulis oleh `kit-alut-besar-4.mjs` dan `kit-alut-drone-3.mjs`, jadi ambil lewat `stok-alutsista.mjs`.
- Drone tanpa roda memakai `r_dudukan_*`, `r_rel_*`, atau `r_tabung_*`: sembunyikan saat adegan terbang. Di `drone-katapel-sayap-sapu-05` dronenya part `r_pesawat_*`, anak dari rel.

## Cek awak (tentara 1,75 m berhelm di tiap titik duduk/berdiri)
`awak.sh kit-alut-besar,kit-alut-drone`: 53 benda berawak, 0 kepala menembus. Yang dibetulkan:
- Jok diturunkan 5–22 cm: B-58 (kanopi juga naik 4 cm), Il-28 (pembidik), Victor, Tu-22M3, XB-70, U-2.
- C-17: titik penumpang dipindah tepat ke atas bangku. E-3: titik berdiri pengawas digeser menjauhi lampu konsol.
- C-5: rongga kokpit ternyata hanya terpotong sebagian (awak terbenam di badan padat); sekarang berongga penuh.

## Kelemahan yang masih ada
- Sembilan benda sedikit di atas 260 KB karena ruang muat berongga atau hidung kaca (terbesar Il-76, 283 KB).
- Interior penuh hanya di C-130H, C-17, E-3, B-52H, dan pos kendali. Pesawat angkut lain punya ruang muat polos berbangku, kokpit lain hanya kursi, panel, dan kemudi.
- B-52: geladak bawah (pembom dan navigator) tidak dibuat; badan luar di situ padat.
- E-3: kabin operator lengkap, tetapi kokpitnya memakai kokpit dasar.
- Ukuran B-21, RQ-170, dan lebar MQ-28 perkiraan. Drone rakitan (heksakopter, FPV, kargo, rak peluncur) memakai proporsi umum.
- Pencocokan bentuk memakai ukuran acuan dan ciri yang diketahui, bukan foto pembanding berdampingan.

## Ukuran per benda
Selisih = lebar / panjang / tinggi terhadap `ukuran` di DATA. Untuk benda gabungan (drone + tabung, rel, katapel, pos kendali) `ukuran` adalah ukuran rakitan yang diukur dari asetnya, jadi selisih 0% di situ bukan bukti cocok dengan tipe nyata.

### kit-alut-besar-2.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| angkut-empat-baling-74 | C-130H | 40,52 × 29,4 × 11,6 | 0% / -1% / 0% | 269 | 9 part gerak. isi: `angkut-empat-baling-74-dalam` (289 KB). |
| angkut-empat-baling-99 | C-130J-30 Super Hercules | 40,52 × 34 × 11,6 | 0% / -1% / -2% | 254 | 9 part gerak. |
| angkut-ekor-kembar-49 | C-119 Flying Boxcar | 33,32 × 26,1 × 8,1 | 0% / -1% / 0% | 228 | 8 part gerak. |
| angkut-jet-ekor-t-65 | C-141B Starlifter | 48,82 × 51,1 × 11,91 | 0% / 0% / -1% | 268 | 3 part gerak. |
| angkut-raksasa-70 | C-5M Galaxy | 68,02 × 75,3 × 19,8 | 0% / 0% / 0% | 266 | 4 part gerak. |
| angkut-jet-gemuk-93 | C-17A Globemaster III | 51,71 × 53,3 × 16,8 | 0% / +1% / 0% | 269 | 2 part gerak. isi: `angkut-jet-gemuk-93-dalam` (359 KB). |
| angkut-empat-baling-59 | An-12 | 38,12 × 33,32 × 10,5 | 0% / +1% / 0% | 268 | 6 part gerak. |
| angkut-baling-raksasa-67 | An-22 Antei | 64,52 × 57,4 × 12,5 | 0% / -1% / 0% | 260 | 10 part gerak. |
| angkut-raksasa-86 | An-124 Ruslan | 73,42 × 68,6 × 20,8 | 0% / -1% / 0% | 261 | 5 part gerak. |
| angkut-jet-hidung-kaca-74 | Il-76MD | 50,62 × 46,73 × 14,72 | 0% / 0% / 0% | 283 | 3 part gerak. |
| angkut-baling-pedang-13 | A400M Atlas | 42,52 × 45,5 × 14,7 | 0% / +1% / 0% | 257 | 6 part gerak. |
| angkut-dua-jet-19 | KC-390 Millennium | 35,16 × 35,2 × 11,82 | 0% / 0% / 0% | 250 | 2 part gerak. |
| angkut-dua-baling-67 | Transall C-160 | 40,12 × 32,4 × 11,65 | 0% / 0% / 0% | 246 | 7 part gerak. |
| angkut-dua-baling-88 | CN-235 | 25,92 × 21,4 × 8,18 | 0% / 0% / 0% | 254 | 7 part gerak. |
| angkut-dua-baling-01 | C-295M | 25,94 × 24,5 × 8,65 | +1% / 0% / 0% | 260 | 7 part gerak. |
| angkut-dua-baling-08 | C-27J Spartan | 28,82 × 22,9 × 9,64 | 0% / +1% / 0% | 228 | 7 part gerak. |
| angkut-jet-gemuk-16 | Xian Y-20 | 45,12 × 47,1 × 15 | 0% / 0% / 0% | 250 | 2 part gerak. |

### kit-alut-besar-3.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| tanker-empat-jet-57 | KC-135R Stratotanker | 40 × 41,57 × 12,7 | 0% / 0% / 0% | 218 | 1 part gerak. |
| pengintai-sinyal-72 | RC-135V/W Rivet Joint | 40 × 41,5 × 12,7 | 0% / 0% / 0% | 213 | 0 part gerak. |
| pengendus-nuklir-65 | WC-135 Constant Phoenix | 40 × 42,5 × 12,7 | 0% / 0% / 0% | 217 | 0 part gerak. |
| radar-terbang-piringan-77 | E-3 Sentry | 44,54 × 44,7 × 12,6 | 0% / -4% / 0% | 211 | 1 part gerak. isi: `radar-terbang-piringan-77-dalam` (212 KB). |
| pos-komando-terbang-89 | E-6B Mercury | 45,18 × 44,7 × 12,9 | 0% / -2% / 0% | 216 | 1 part gerak. |
| tanker-dua-jet-19 | KC-46A Pegasus | 48,22 × 49,98 × 15,9 | 0% / -1% / 0% | 219 | 1 part gerak. |
| tanker-dua-jet-11 | Airbus A330 MRTT | 60,24 × 58,17 × 17,4 | 0% / -1% / 0% | 229 | 1 part gerak. |
| radar-terbang-sirip-12 | E-7A Wedgetail | 35,78 × 32,9 × 12,57 | 0% / -2% / 0% | 203 | 0 part gerak. |
| patroli-laut-jet-13 | P-8A Poseidon | 37,72 × 38,6 × 12,83 | 0% / -2% / 0% | 222 | 2 part gerak. |
| patroli-laut-jet-83 | Boeing 737-2X9 Surveiller | 28,46 × 30,1 × 11,28 | 0% / -1% / 0% | 207 | 0 part gerak. |
| patroli-laut-baling-69 | P-3C Orion | 30,48 × 35,55 × 10,27 | 0% / 0% / 0% | 226 | 6 part gerak. |
| patroli-laut-baling-ganda-75 | Tu-142M | 50,12 × 53 × 13,49 | 0% / 0% / -1% | 270 | 10 part gerak. |
| radar-terbang-piringan-84 | Beriev A-50 | 50,62 × 48,21 × 14,72 | 0% / 0% / 0% | 238 | 1 part gerak. |
| radar-terbang-piringan-15 | Shaanxi KJ-500 | 38,12 × 35 × 11,3 | 0% / -3% / 0% | 218 | 4 part gerak. |
| radar-terbang-dek-10 | E-2D Advanced Hawkeye | 24,68 × 17,45 × 5,57 | 0% / -1% / 0% | 191 | 4 part gerak. |
| meriam-terbang-95 | AC-130U Spooky | 40,52 × 29,4 × 11,6 | 0% / -1% / -1% | 243 | 10 part gerak. |
| pengacau-terbang-83 | EC-130H Compass Call | 40,52 × 30,9 × 11,6 | 0% / +4% / -1% | 243 | 7 part gerak. |
| pengintai-tinggi-81 | U-2S Dragon Lady | 31,52 × 19,05 × 4,88 | 0% / -1% / 0% | 150 | 3 part gerak. |
| pengintai-mach-tiga-66 | SR-71A Blackbird | 17,06 × 32,72 × 5,57 | +1% / 0% / -1% | 136 | 2 part gerak. |

### kit-alut-besar.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| pengebom-sayap-lebar-49 | Canberra B.2 | 19,62 × 19,93 × 4,77 | +1% / 0% / 0% | 208 | 3 part gerak. |
| pengebom-hidung-kaca-48 | Il-28 | 21,56 × 18,2 × 6,7 | +1% / +3% / 0% | 239 | 2 part gerak. |
| pengebom-sayap-sapu-47 | B-47E | 35,52 × 33,25 × 8,5 | 0% / +2% / 0% | 233 | 2 part gerak. |
| pengebom-delapan-mesin-61 | B-52H | 56,52 × 48,5 × 12,4 | 0% / 0% / 0% | 264 | 2 part gerak. isi: `pengebom-delapan-mesin-61-dalam` (145 KB). |
| pengebom-delta-supersonik-56 | B-58 Hustler | 17,42 × 29,15 × 8,9 | +1% / -1% / 0% | 201 | 1 part gerak. |
| pengebom-delta-56 | Avro Vulcan B.2 | 33,92 × 32,05 × 8,29 | 0% / 0% / 0% | 243 | 2 part gerak. |
| pengebom-sayap-sabit-58 | Handley Page Victor | 33,62 × 35,6 × 8,44 | 0% / +2% / -2% | 214 | 2 part gerak. |
| pengebom-baling-ganda-81 | Tu-95MS | 50,12 × 50,05 × 13,25 | 0% / +2% / 0% | 260 | 10 part gerak. |
| pengebom-sayap-ayun-83 | Tu-22M3 | 34,42 × 42,55 × 11,05 | 0% / 0% / 0% | 206 | 4 part gerak. |
| pengebom-putih-sayap-ayun-87 | Tu-160 | 55,82 × 53,6 × 13,1 | 0% / -1% / 0% | 210 | 7 part gerak. |
| pengebom-sayap-ayun-85 | B-1B | 41,82 × 44,4 × 10,4 | 0% / 0% / 0% | 230 | 6 part gerak. |
| pengebom-siluman-89 | B-2A Spirit | 52,4 × 21 × 5,02 | 0% / 0% / -3% | 158 | 4 part gerak. |
| pengebom-siluman-23 | B-21 Raider (ukuran perkiraan) | 42,02 × 16,4 × 4,45 | 0% / 0% / -3% | 123 | 0 part gerak. Ukuran perkiraan: angka resmi tidak diumumkan. |
| pengebom-rudal-jelajah-09 | Xian H-6K | 33,02 × 34,8 × 10,36 | 0% / 0% / 0% | 215 | 2 part gerak. |
| jet-siluman-bersegi-83 | F-117A | 13,32 × 20,1 × 3,78 | +1% / 0% / 0% | 76 | 2 part gerak. |
| pengebom-mach-tiga-64 | XB-70 Valkyrie | 32 × 55 × 9,4 | 0% / -3% / 0% | 170 | 4 part gerak. |

### kit-alut-drone-2.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| drone-peledak-delta-21 | Shahed-136 (Geran-2) | 2,5 × 3,45 × 1,08 | 0% / -1% / -4% | 31 | 1 part gerak. |
| drone-peledak-x-20 | Lancet-3 | 1 × 1,96 × 1,12 | 0% / 0% / +2% | 28 | 1 part gerak. Ukuran termasuk rel peluncur; dronenya 1,65 × 1,0 m. |
| drone-tabung-kecil-12 | Switchblade 300 | 0,97 × 0,58 × 0,49 | 0% / 0% / 0% | 28 | 1 part gerak. Ukuran termasuk tabung; dronenya 0,5 m. |
| drone-tabung-besar-20 | Switchblade 600 | 2,42 × 1,36 × 1,28 | 0% / 0% / 0% | 39 | 1 part gerak. Ukuran termasuk tabung; dronenya 1,3 m. |
| drone-peledak-kanard-09 | IAI Harop | 3 × 2,5 × 1,21 | 0% / -2% / -3% | 59 | 4 part gerak. |
| drone-katapel-02 | RQ-7B Shadow | 6,32 × 3,6 × 1,04 | +2% / 0% / +4% | 80 | 4 part gerak. |
| drone-lempar-03 | RQ-11 Raven | 1,4 × 0,95 × 0,23 | 0% / +3% / -4% | 24 | 1 part gerak. |
| drone-katapel-sayap-sapu-05 | ScanEagle + katapel | 3,09 × 4,5 × 1,6 | -1% / -3% / -1% | 49 | 2 part gerak. Ukuran termasuk katapel; dronenya 1,55 × 3,11 m. |
| drone-fpv-peledak-22 | Quadcopter FPV 7 inci + kepala PG-7 | 0,37 × 0,49 × 0,23 | 0% / 0% / 0% | 29 | 4 part gerak. Ukuran termasuk hulu ledak. |
| drone-penjatuh-granat-22 | Quadcopter kamera sipil + granat VOG | 0,55 × 0,29 × 0,15 | 0% / 0% / 0% | 30 | 4 part gerak. Drone sipil umum. |
| drone-enam-baling-berat-22 | Heksakopter berat ("Baba Yaga") | 2,3 × 1,44 × 0,82 | 0% / 0% / 0% | 36 | 7 part gerak. Jenis rakitan, bukan satu tipe baku. |
| drone-kargo-22 | TRV-150 / Malloy T-150 | 2,58 × 1,84 × 1,22 | 0% / 0% / 0% | 32 | 9 part gerak. Proporsi umum kelas 70 kg angkut. |
| drone-heli-09 | MQ-8B Fire Scout | 8,38 × 8,74 × 2,92 | 0% / -4% / -1% | 69 | 3 part gerak. |
| drone-heli-saku-13 | Black Hornet 3 | 0,12 × 0,17 × 0,06 | -2% / -1% / -3% | 23 | 2 part gerak. 17 cm: adegan harus memakai kamera dekat. |
| rak-peluncur-drone-23 | Peluncur bertingkat Shahed-136 | 3,2 × 4,23 × 3,66 | 0% / 0% / -1% | 69 | 1 part gerak. Rancangan umum, bukan satu tipe tertentu; tiap drone part sendiri. |

### kit-alut-drone-3.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| pos-kendali-drone-08 | Ground Control Station MQ-1/MQ-9 | 3,36 × 7,6 × 4,99 | -1% / 0% / 0% | 112 | 4 part gerak. Kontainer 6,06 × 2,44 × 2,6 m; sisanya tangga, pendingin, dan tiang antena; bukaa = atap, bukab = dinding x negatif. isi: `pos-kendali-drone-08-dalam` (166 KB). |

### kit-alut-drone.mjs

| kunci | acuan | L × P × T aset (m) | selisih dari acuan | KB | catatan |
|---|---|---|---|---|---|
| drone-ekor-v-terbalik-95 | MQ-1B Predator | 14,92 × 8,35 × 2,12 | +1% / +2% / +1% | 97 | 4 part gerak. |
| drone-pemburu-07 | MQ-9A Reaper | 20,22 × 11,07 × 3,81 | +1% / +1% / 0% | 110 | 4 part gerak. |
| drone-ekor-v-13 | TAI Anka-S | 17,48 × 8,69 × 3,27 | 0% / +1% / +1% | 98 | 4 part gerak. |
| drone-ekor-v-17 | Wing Loong II | 20,5 × 11 × 4,08 | 0% / 0% / 0% | 109 | 4 part gerak. |
| drone-hidung-gembung-14 | CH-4B | 18,12 × 8,54 × 3,42 | +1% / 0% / +1% | 103 | 4 part gerak. |
| drone-ekor-v-20 | Orion (Inokhodets) | 16,42 × 8,09 × 3 | +1% / +1% / 0% | 93 | 4 part gerak. |
| drone-ekor-v-12 | Hermes 900 | 15,12 × 8,29 × 2,73 | +1% / 0% / +5% | 88 | 4 part gerak. |
| drone-dua-batang-14 | Bayraktar TB2 | 12,12 × 6,46 × 2,22 | +1% / -1% / +1% | 89 | 4 part gerak. |
| drone-dek-lipat-23 | Bayraktar TB3 | 14,12 × 8,3 × 2,63 | +1% / -1% / +1% | 94 | 6 part gerak. |
| drone-dua-batang-94 | IAI Heron | 16,72 × 8,4 × 2,3 | +1% / -1% / 0% | 89 | 4 part gerak. |
| drone-dua-baling-21 | Bayraktar Akıncı | 20,13 × 12,1 × 4,14 | +1% / -1% / +1% | 141 | 5 part gerak. |
| drone-pengintai-tinggi-98 | RQ-4B Global Hawk | 40,02 × 14,15 × 4,74 | 0% / -2% / +1% | 113 | 3 part gerak. |
| drone-siluman-sayap-07 | RQ-170 Sentinel (ukuran perkiraan) | 20 × 4,53 × 1,81 | 0% / +1% / -2% | 62 | 1 part gerak. Ukuran perkiraan dari foto. |
| drone-siluman-dek-11 | X-47B | 18,92 × 11,6 × 3,09 | 0% / 0% / 0% | 66 | 1 part gerak. |
| drone-tanker-19 | MQ-25 Stingray | 23,02 × 15,41 × 3,07 | +1% / -1% / +2% | 97 | 6 part gerak. |
| drone-pendamping-21 | MQ-28 Ghost Bat (tinggi perkiraan) | 7,42 × 11,66 × 2,86 | +2% / 0% / -1% | 80 | 3 part gerak. Panjang resmi 11,7 m; lebar perkiraan. |
| drone-jet-kanard-22 | Bayraktar Kızılelma | 10,12 × 14,65 × 3,5 | +1% / 0% / 0% | 98 | 5 part gerak. |
| drone-siluman-berat-19 | S-70 Okhotnik-B | 20 × 14 × 3,24 | 0% / 0% / +1% | 80 | 1 part gerak. |
