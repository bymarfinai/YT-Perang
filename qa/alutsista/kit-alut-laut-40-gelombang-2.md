# Kit alutsista laut, gelombang 2: Perang Dingin, modern, kapal selam, wahana (kit-alut-laut-40 … -49)

201 aset. **Belum disetujui user.** Penyusun bersama ada di `tools/forma/kit-alut-laut-40.mjs` (diekspor); alat lama tidak diubah.

| Kit | Isi | Jumlah |
|---|---|---|
| 40 | kapal Perang Dingin AS | 11 |
| 41 | kapal permukaan Perang Dingin Eropa, Kanada, Jepang, Indonesia | 34 |
| 42 | kapal Perang Dingin Soviet | 16 |
| 43 | kapal induk, serbu, dermaga, dan pendarat | 22 |
| 44–45 | perusak, fregat, korvet modern | 33 |
| 46 | kapal cepat, patroli, bantu | 19 |
| 47 | kapal selam Perang Dingin | 35 |
| 48 | kapal selam modern | 13 |
| 49 | wahana: bantalan udara, perahu serbu, tanpa awak, dermaga, benteng laut | 18 |

## Diperiksa
- Kompilasi ketat lolos semua. Sumber `.forma` sama dengan keluaran generator, `.glb` lebih baru dari sumbernya.
- Depan-serong dan belakang-serong ke-201 dilihat sendiri, sebagian besar dalam ukuran kecil (420–460 piksel per gambar). Beberapa penyesuaian kecil sesudahnya (tinggi tiang, senapan sisi, sekoci, jangkar) hanya dilihat ulang dari depan.
- Gerak di ujung batasnya dilihat untuk 71 aset: seluruh kit 44–46, dua kapal selam dari kit 47, dua dari kit 48, enam dari kit 49, dan contoh dari kit 40–43. Sisanya tidak.
- Cek kepala awak: 0 menembus dari 6 benda berawak (tiga kapal bantalan udara, perahu karet, kayak, jet ski). Badan, tangan, dan kaki tidak diukur alat. Kapal lain tidak punya titik awak.
- Kunci dan nama unik terhadap semua kit `kit-*.mjs` di `tools/forma`.
- Semua ≤ 448 KB; 97 di antaranya di atas 260 KB (kapal besar).
- Panjang ≤ 5% dari acuan. Lebar lebih dari 5% pada lima kapal, dijelaskan di bawah.

## Yang perlu diketahui
- **Tinggi** = lunas sampai puncak tiang. Angkanya hampir tidak pernah diterbitkan. Untuk baris bertanda "tinggi disamakan", angka di data diganti mengikuti model sesudah jadi, jadi kecocokannya tidak membuktikan apa-apa. Baris lain juga perkiraan sendiri, kecuali Orlyonok.
- **Lebar +5…+13%**: `fregat-garis-yacht-74`, `fregat-tanpa-meriam-79`, `kapal-perusak-dua-cerobong-condong-60`, `kapal-perusak-serbaguna-cerobong-jauh-96` (tabung torpedo atau perahu di sisi menonjol keluar), dan `kapal-induk-ringan-dek-geser-53` (sponson dek; sumber sendiri berbeda 36,8–39,6 m). Lebar lambungnya mengikuti acuan.
- Letak rinci (jendela, sekoci, senjata kecil, antena) disederhanakan dan tidak dicocokkan satu-satu dengan foto atau gambar rencana. Cocokkan dulu kalau kapal itu jadi fokus cerita.
- Fregat dan perusak modern masih sekeluarga kalau dilihat kecil: lambungnya dari penyusun yang sama, yang membedakan tiang, menara radar, cerobong, dan dek heli.
- Bentuk atas perkiraan: Khabarovsk, 212CD, Losharik, Sinpo, F110, SEALION, dan drone laut Laut Merah (ukurannya juga perkiraan). Letak sirip depan 218SG dan S-80 tidak terkonfirmasi.
- Khabarovsk: sumber berbeda jauh (135 × 13,5 m atau 113 × 10 m); dipakai yang besar. Orlyonok: satu sumber menulis bentang 37,6 m; dipakai 31,5 m.
- `kayak-lipat-komando-54`: ada bintik kecil di dasar lubang duduk (dua permukaan sangat berdekatan), terlihat hanya dari dekat.

## Ukuran dan sumber
Lebar × panjang × tinggi hasil ukur model, dalam meter. "web" = panjang dan lebar (atau garis tengah) dicek di web; bentuk tetap dari ingatan. Tambahan seperti sirip, dek, dan laras ikut terukur.

| Kunci | Acuan | Terukur | Sumber |
|---|---|---|---|
| penjelajah-nuklir-dua-kisi-76 | Kelas Virginia CGN-38 (178,3 × 19,2 m, sarat 6,5 m) | 19,6 × 178,2 × 45,6 | ingatan |
| penjelajah-nuklir-lengan-tunggal-74 | Kelas California CGN-36 (181,7 × 18,6 m, sarat 6,2 m) | 19 × 181,5 × 45,6 | ingatan |
| penjelajah-dua-ujung-rudal-62 | Kelas Leahy (162,5 × 16,7 m, sarat lambung 5,7 m) | 17 × 162,5 × 41,2 | ingatan |
| penjelajah-cerobong-tiang-meriam-64 | Kelas Belknap (166,7 × 16,7 m, sarat lambung 5,9 m) | 17 × 166,7 × 43,3 | ingatan; tinggi disamakan |
| kapal-perusak-dua-cerobong-condong-60 | Kelas Charles F. Adams (133,2 × 14,3 m, sarat lambung 4,6 m) | 15,3 × 133,1 × 35,5 | ingatan |
| kapal-perusak-meriam-belakang-tingkat-55 | Kelas Forrest Sherman (127,4 × 13,8 m, sarat 4,5 m) | 14,1 × 127,4 × 33,5 | ingatan |
| fregat-tiang-silinder-69 | Kelas Knox (133,5 × 14,3 m, sarat lambung 4,6 m) | 14,6 × 133,4 × 36,8 | ingatan |
| fregat-dua-meriam-terbuka-64 | Kelas Garcia (126,3 × 13,5 m, sarat lambung 4,4 m) | 14,1 × 126,2 × 34 | ingatan; tinggi disamakan |
| fregat-rudal-lengan-tengah-66 | Kelas Brooke FFG-1 (126,3 × 13,5 m, sarat lambung 4,4 m) | 14,1 × 126,2 × 34 | ingatan; tinggi disamakan |
| kapal-meriam-patroli-cepat-66 | Kelas Asheville (50,1 × 7,3 m, sarat 2,9 m) | 7,47 × 50 × 19,3 | ingatan |
| kapal-patroli-pesisir-93 | Kelas Cyclone (54,6 × 7,9 m, sarat 2,3 m) | 8,08 × 54,5 × 16,8 | ingatan |
| penjelajah-meriam-otomatis-59 | Kelas Tiger (172,8 × 19,5 m, sarat 7 m) | 19,6 × 172,2 × 43,3 | web |
| kapal-perusak-rak-kisi-rudal-62 | Kelas County (158,7 × 16,5 m, sarat 6,3 m) | 16,8 × 158,6 × 42,2 | ingatan |
| kapal-perusak-tiga-cerobong-73 | Type 82 HMS Bristol (154,5 × 16,8 m, sarat 5,2 m) | 17,1 × 154,4 × 40,8 | ingatan |
| fregat-garis-yacht-74 | Type 21 HMS Amazon (117 × 12,7 m, sarat lambung 4,5 m) | 14,3 × 116,9 × 33,5 | ingatan |
| fregat-tanpa-meriam-79 | Type 22 Batch 1 HMS Broadsword (131,2 × 14,8 m, sarat lambung 4,3 m) | 15,7 × 131,1 × 37 | ingatan |
| fregat-antiselam-ombak-60 | Type 12M kelas Rothesay (112,8 × 12,5 m, sarat lambung 4,1 m) | 12,5 × 112,7 × 34 | web |
| fregat-kubah-raksasa-67 | Kelas Suffren D602 (157,6 × 15,5 m, sarat 6,1 m) | 15,8 × 157,5 × 37,9 | ingatan; tinggi disamakan |
| penjelajah-antiudara-tepi-meriam-72 | Colbert C611 setelah dirombak 1972 (180 × 20,2 m, sarat 7,7 m) | 20,3 × 179,9 × 44,3 | ingatan |
| fregat-tiang-cerobong-kotak-74 | Kelas Tourville F67 (152,8 × 15,8 m, sarat lambung 5,7 m) | 16,1 × 152,7 × 38,7 | ingatan; tinggi disamakan |
| fregat-hanggar-ganda-79 | Kelas Georges Leygues F70 (139 × 14 m, sarat lambung 5,5 m) | 14,3 × 138,9 × 38,9 | ingatan |
| korvet-samudra-kecil-76 | Kelas d'Estienne d'Orves A69 (80 × 10,3 m, sarat lambung 3,3 m) | 10,5 × 80 × 25,7 | ingatan |
| kapal-induk-heli-latih-64 | Jeanne d'Arc R97 (182 × 24 m, sarat 7,3 m) | 24,5 × 181,9 × 48,1 | ingatan |
| fregat-cerobong-bersisian-82 | Type 122 kelas Bremen (130,5 × 14,6 m, sarat lambung 4,4 m) | 14,9 × 130,4 × 33,3 | ingatan; tinggi disamakan |
| fregat-standar-cerobong-lebar-78 | Kelas Kortenaer (130,5 × 14,6 m, sarat lambung 4,3 m) | 14,9 × 130,4 × 34,9 | ingatan |
| kapal-perusak-dua-menara-tebal-64 | Type 101 kelas Hamburg (133,7 × 13,4 m, sarat 4,8 m) | 13,7 × 133,7 × 36,9 | ingatan |
| fregat-cerobong-serong-61 | Type 120 kelas Köln (109,9 × 11 m, sarat 4,6 m) | 11,3 × 109,8 × 31,2 | ingatan |
| fregat-kubah-putih-dua-cerobong-75 | Kelas Tromp 1975 (138,4 × 14,8 m, sarat 4,6 m) | 15,1 × 138,3 × 33,4 | ingatan; tinggi disamakan |
| penjelajah-heli-dek-tinggi-69 | Vittorio Veneto C550 (179,6 × 19,4 m, sarat 6 m) | 20,3 × 179,4 × 43,6 | ingatan |
| fregat-padat-delapan-rudal-77 | Kelas Lupo (113,2 × 11,3 m, sarat lambung 3,7 m) | 11,7 × 113,1 × 31,2 | ingatan |
| fregat-peluncur-depan-anjungan-82 | Kelas Maestrale (122,7 × 12,9 m, sarat lambung 4,2 m) | 13,2 × 122,6 × 34,3 | ingatan |
| kapal-perusak-dua-tiang-kisi-besar-93 | Kelas Durand de la Penne (147,7 × 16,1 m, sarat lambung 5 m) | 16,4 × 147,6 × 37,1 | ingatan; tinggi disamakan |
| penjelajah-lima-menara-51 | ARA General Belgrano, bekas kelas Brooklyn (185,4 × 18,8 m, sarat 7,3 m) | 18,9 × 186,9 × 42,7 | ingatan |
| fregat-cerobong-kotak-besar-92 | Kelas Halifax (134,2 × 16,4 m, sarat lambung 5 m) | 16,7 × 134,1 × 39,1 | ingatan |
| kapal-perusak-telinga-kelinci-72 | Kelas Iroquois sebelum dirombak (129,8 × 15,2 m, sarat 4,7 m) | 15,5 × 129,7 × 37 | ingatan |
| fregat-menara-radar-berpanel-96 | Kelas Anzac setelah pembaruan radar (118 × 14,8 m, sarat lambung 4,4 m) | 15,1 × 117,9 × 32,8 | ingatan; tinggi disamakan |
| fregat-fyord-cerobong-tiang-66 | Kelas Oslo (96,6 × 11,2 m, sarat lambung 4 m) | 11,7 × 96,6 × 27,8 | ingatan; tinggi disamakan |
| kapal-cepat-fyord-enam-rudal-77 | Kelas Hauk (36,5 × 6,1 m, sarat 1,5 m) | 6,26 × 36,5 × 13,2 | ingatan; tinggi disamakan |
| kapal-perusak-nordik-meriam-kubah-55 | Kelas Halland (121 × 12,6 m, sarat 4,5 m) | 12,6 × 120,9 × 32,3 | ingatan |
| korvet-pantai-delapan-tabung-90 | Kelas Göteborg (57 × 8 m, sarat 2 m) | 8,18 × 57 × 18,3 | ingatan |
| kapal-perusak-hanggar-tiga-heli-73 | Kelas Haruna DDH-141 (153 × 17,5 m, sarat 5,2 m) | 17,9 × 152,9 × 40,8 | ingatan |
| kapal-perusak-dua-tiang-cerobong-geser-80 | Kelas Shirane DDH-143 (159 × 17,5 m, sarat 5,3 m) | 17,9 × 158,9 × 40,4 | ingatan |
| kapal-perusak-panel-benteng-93 | Kelas Kongō DDG-173 (161 × 21 m, sarat lambung 6,2 m) | 21,4 × 160,8 × 45 | ingatan |
| kapal-perusak-serbaguna-cerobong-jauh-96 | Kelas Murasame DD-101 (151 × 17,4 m, sarat lambung 5,2 m) | 18,5 × 150,9 × 41,4 | ingatan |
| korvet-nusantara-meriam-besar-79 | Kelas Fatahillah, KRI Fatahillah 361 (84 × 11,1 m, sarat 3,3 m) | 11,3 × 84 × 27,5 | web |
| penjelajah-antiselam-menara-piramida-69 | Kresta II, Proyek 1134A (159 × 16,8 m, sarat lambung 6,3 m) | 17,1 × 158,9 × 40,9 | ingatan |
| penjelajah-antiselam-cerobong-besar-73 | Kara, Proyek 1134B (173,2 × 18,6 m, sarat lambung 6,7 m) | 19 × 173,1 × 43,5 | ingatan |
| penjelajah-dua-meja-tabung-62 | Kynda, Proyek 58 (141,7 × 15,8 m, sarat 5,3 m) | 16,1 × 141,6 × 39,2 | ingatan |
| kapal-perusak-ramping-56 | Kotlin, Proyek 56 (126,1 × 12,7 m, sarat 4,2 m) | 12,9 × 126 × 35,4 | ingatan |
| kapal-perusak-cerobong-bulat-49 | Skoryy, Proyek 30-bis (120,5 × 12 m, sarat 3,9 m) | 12 × 120,1 × 30,9 | web |
| fregat-cerobong-belakang-61 | Petya, Proyek 159 (82,3 × 9,2 m, sarat 2,9 m) | 9,39 × 82,2 × 27,2 | ingatan |
| korvet-antiselam-lebar-70 | Grisha, Proyek 1124 (71,1 × 10,1 m, sarat 3,5 m) | 10,3 × 71,1 × 24,5 | ingatan |
| kapal-patroli-empat-tabung-67 | Stenka, Proyek 205P (39,4 × 7,9 m, sarat 1,9 m) | 8,08 × 39,4 × 15,3 | ingatan |
| kapal-torpedo-tabung-lurus-62 | Shershen, Proyek 206 (34,1 × 6,7 m, sarat 1,5 m) | 6,86 × 34,1 × 12,9 | web |
| kapal-patroli-buritan-kotak-77 | Pauk, Proyek 1241.2 (57,5 × 10,2 m, sarat 2,5 m) | 10,4 × 57,5 × 20,7 | ingatan |
| kapal-pendarat-tank-haluan-75 | Ropucha, Proyek 775 (112,5 × 15 m, sarat 3,7 m) | 15,1 × 113,1 × 33,2 | ingatan |
| kapal-serbu-dua-landasan-78 | Ivan Rogov, Proyek 1174 (157 × 23,8 m, sarat 6,7 m) | 23,8 × 157,6 × 49,3 | ingatan |
| kapal-pendarat-tank-derek-66 | Alligator, Proyek 1171 (112,8 × 15,3 m, sarat 4,3 m) | 15,3 × 113,4 × 33,3 | ingatan |
| kapal-pendarat-sedang-63 | Polnocny, Proyek 770 (73 × 9 m, sarat 2 m) | 9,07 × 73 × 19,7 | web |
| kapal-penyapu-ranjau-gawang-70 | Natya, Proyek 266M (61 × 10,2 m, sarat 3 m) | 10,4 × 61 × 23,7 | ingatan |
| kapal-pengintai-raksasa-89 | SSV-33 Ural, Proyek 1941 (265 × 29,9 m, sarat 7,8 m) | 30,5 × 264,9 × 69,2 | ingatan |
| kapal-serbu-kotak-raksasa-76 | Kelas Tarawa LHA-1 (254 × 32,3 m, dek ±40 m termasuk lift, sarat 7,9 m) | 40,4 × 253,5 × 61,3 | ingatan |
| kapal-serbu-heli-lurus-61 | Kelas Iwo Jima LPH-2 (180 × 25,6 m, dek ±31,7 m, sarat 8,1 m) | 32,1 × 179,6 × 55,9 | ingatan |
| kapal-pendarat-dermaga-cerobong-geser-65 | Kelas Austin LPD-4 (173 × 30,5 m dek, sarat 7 m) | 30,4 × 173,6 × 46,7 | ingatan |
| kapal-induk-pulau-besar-82 | HMS Hermes R12 setelah 1981 (226,9 × 27,4 m, dek ±48,8 m, sarat 8,7 m) | 48,6 × 226,4 × 56,3 | ingatan |
| kapal-induk-ringan-dek-geser-53 | HMS Centaur R06 (224,6 × 27,4 m, dek ±37,5 m, sarat 8,5 m) | 39,7 × 222,2 × 52,3 | web |
| kapal-dermaga-serbu-65 | HMS Fearless L10 (158 × 24 m, sarat 6,2 m) | 24,1 × 158,6 × 45,3 | ingatan |
| kapal-logistik-pendarat-68 | RFA Sir Galahad (125,1 × 17,7 m, sarat 4,3 m) | 17,7 × 125,7 × 38,2 | ingatan |
| kapal-induk-serang-geladak-miring-61 | Clemenceau R98 (265 × 31,7 m, dek ±51,2 m, sarat 8,6 m) | 52,9 × 264,5 × 58 | ingatan |
| kapal-induk-ringan-pulau-panjang-85 | Giuseppe Garibaldi C551 (180,2 × 23,4 m, dek ±33,4 m, sarat 7,5 m) | 33,1 × 178,1 × 50,4 | ingatan |
| kapal-induk-ringan-pulau-belakang-88 | Príncipe de Asturias R11 (195,9 × 24,3 m, dek ±32 m, sarat 9,4 m) | 32,2 × 193 × 55,8 | ingatan |
| kapal-induk-ringan-tiang-kisi-60 | NAeL Minas Gerais A11 (211,8 × 24,4 m, dek ±37 m, sarat 7,5 m) | 37,7 × 210 × 45,6 | ingatan |
| kapal-serbu-heli-pulau-undak-07 | Dokdo LPH-6111 (199 × 31 m, sarat 7 m) | 33 × 198,6 × 51,2 | ingatan |
| kapal-induk-pulau-raksasa-13 | INS Vikramaditya R33 (283,5 × 32,7 m, dek ±59,8 m, sarat 10,2 m) | 59 × 282,9 × 59,6 | ingatan; tinggi disamakan |
| kapal-induk-ski-kiri-08 | Cavour C550 (244 × 29,1 m, dek ±39 m, sarat 8,7 m) | 40,6 × 240,6 × 54,9 | ingatan |
| kapal-induk-mini-97 | HTMS Chakri Naruebet (182,6 × 22,5 m, dek ±30,5 m, sarat 6,2 m) | 30,4 × 180,8 × 47 | ingatan |
| kapal-dermaga-serbu-sekoci-sisi-03 | HMS Albion L14 (176 × 28,9 m, sarat 7,1 m) | 28,9 × 176,6 × 47,4 | ingatan; tinggi disamakan |
| kapal-dermaga-logistik-06 | RFA Lyme Bay, kelas Bay (176,6 × 26,4 m, sarat 5,8 m) | 26,4 × 177,2 × 47,9 | ingatan |
| kapal-dermaga-geladak-separuh-98 | Zr.Ms. Rotterdam L800 (166 × 25 m, sarat 5,8 m) | 25,1 × 166,6 × 46 | ingatan |
| kapal-bantuan-menara-terpadu-15 | Zr.Ms. Karel Doorman A833 (204,7 × 30,4 m, sarat 7,8 m) | 30,4 × 205,3 × 48,7 | ingatan; tinggi disamakan |
| kapal-pendarat-dermaga-pintu-haluan-00 | RSS Endurance 207 (141 × 21 m, sarat 5 m) | 21,1 × 141,6 × 41,1 | web |
| kapal-pendarat-dua-blok-18 | Ivan Gren, Proyek 11711 (120 × 16,5 m, sarat 3,6 m) | 16,5 × 120,6 × 37,1 | ingatan |
| kapal-pangkalan-geladak-panggung-17 | USS Lewis B. Puller ESB-3 (239 × 50 m, sarat 10,5 m) | 52,3 × 239 × 47,6 | ingatan |
| kapal-perusak-panel-depan-belakang-10 | Kelas Akizuki DD-115 (150,5 × 18,3 m, sarat lambung 5,3 m) | 18,7 × 150,4 × 37,3 | ingatan; tinggi disamakan |
| kapal-perusak-cerobong-condong-kembar-03 | KDX-II kelas Chungmugong Yi Sun-sin (150 × 17,4 m, sarat lambung 5 m) | 17,8 × 149,9 × 39,2 | ingatan; tinggi disamakan |
| fregat-menara-segi-delapan-18 | Kelas Daegu FFX-II (122 × 14 m, sarat lambung 4,3 m) | 14,3 × 121,9 × 36,3 | ingatan |
| fregat-cerobong-tepi-13 | Kelas Incheon FFX-I (114 × 14 m, sarat lambung 4 m) | 14,3 × 113,9 × 34,4 | ingatan |
| fregat-siluman-menara-kubus-25 | Kelas Nilgiri, Proyek 17A (149 × 17,8 m, sarat 5,2 m) | 18,2 × 148,9 × 37,4 | web; tinggi disamakan |
| fregat-lengan-peluncur-03 | Kelas Talwar, Proyek 1135.6 (124,8 × 15,2 m, sarat 4,2 m) | 15,5 × 124,7 × 39 | ingatan |
| korvet-antiselam-badan-x-14 | Kelas Kamorta, Proyek 28 (109 × 13,7 m, sarat 3,7 m) | 14 × 108,9 × 34 | ingatan |
| fregat-blok-menara-panel-02 | Álvaro de Bazán F101 (146,7 × 18,6 m, sarat 4,8 m) | 19 × 146,6 × 39,8 | ingatan; tinggi disamakan |
| fregat-tiang-terpadu-raksasa-26 | Kelas Bonifaz F110 (145 × 18 m, sarat 5 m; ukuran bagian atas perkiraan) | 18,4 × 145 × 45,4 | web |
| fregat-siluman-lipatan-96 | Kelas La Fayette F710 (125 × 15,4 m, sarat lambung 4,1 m) | 15,7 × 124,9 × 36,7 | ingatan |
| fregat-patroli-jauh-92 | Kelas Floréal F730 (93,5 × 14 m, sarat 4,3 m) | 14,3 × 93,4 × 33,3 | ingatan |
| korvet-menara-panorama-17 | Gowind 2500, kelas El Fateh (102 × 16 m, sarat 4 m) | 16,3 × 102 × 36,5 | ingatan |
| fregat-sel-haluan-cerobong-kotak-90 | Type 23 HMS Norfolk (133 × 16,1 m, sarat lambung 5,5 m) | 16,4 × 132,9 × 37,5 | ingatan; tinggi disamakan |
| kapal-patroli-menara-terpadu-12 | Kelas Holland P840 (108,4 × 16 m, sarat 4,6 m) | 16,3 × 108,3 × 37,1 | ingatan |
| fregat-geladak-modul-tengah-12 | Kelas Iver Huitfeldt F361 (138,7 × 19,8 m, sarat 5,3 m) | 20,2 × 138,7 × 41,8 | ingatan; tinggi disamakan |
| fregat-geladak-lentur-05 | Kelas Absalon L16 (137 × 19,5 m, sarat 6,3 m) | 19,9 × 137,6 × 43,8 | ingatan |
| fregat-fyord-panel-segi-delapan-06 | Kelas Fridtjof Nansen F310 (134 × 16,8 m, sarat lambung 4,9 m) | 17,1 × 133,9 × 37,3 | ingatan; tinggi disamakan |
| fregat-cerobong-serong-papan-hitam-04 | Kelas Sachsen F124 (143 × 17,4 m, sarat lambung 5 m) | 17,8 × 142,9 × 33,2 | ingatan; tinggi disamakan |
| fregat-piramida-kembar-19 | Kelas Baden-Württemberg F125 (149,5 × 18,8 m, sarat 5 m) | 19,2 × 149,4 × 38,8 | ingatan; tinggi disamakan |
| korvet-piramida-tanpa-hanggar-08 | Kelas Braunschweig K130 (89,1 × 13,3 m, sarat 3,4 m) | 13,6 × 89 × 31,7 | ingatan |
| fregat-cerobong-v-97 | Kelas Barbaros, MEKO 200TN-II (118 × 14,8 m, sarat 4,3 m) | 15,1 × 117,9 × 36 | ingatan |
| korvet-tiang-tengah-11 | Kelas Ada F511 (99,5 × 14,4 m, sarat 3,9 m) | 14,7 × 99,4 × 32 | ingatan; tinggi disamakan |
| fregat-enam-belas-tabung-24 | Kelas Istanbul F515 (113,2 × 14,4 m, sarat 4,1 m) | 14,7 × 113,1 × 33 | web; tinggi disamakan |
| korvet-padat-senapan-haluan-94 | Sa'ar 5, INS Eilat 501 (85,6 × 11,9 m, sarat 3,2 m) | 12,1 × 85,5 × 32,5 | ingatan |
| korvet-menara-persegi-20 | Sa'ar 6, INS Magen (90 × 13,5 m, sarat 4 m) | 13,8 × 90 × 32,3 | ingatan; tinggi disamakan |
| korvet-teluk-landasan-rata-10 | IRIS Jamaran 76, kelas Moudge (94,5 × 11,1 m, sarat 3,3 m) | 11,3 × 94,5 × 29,6 | ingatan |
| fregat-piramida-runcing-07 | RSS Formidable 68 (114,8 × 16,3 m, sarat 6 m) | 16,6 × 114,8 × 39,2 | web |
| fregat-ringan-dua-tiang-langsing-99 | KD Lekiu FFG30 (105,5 × 12,8 m, sarat lambung 3,8 m) | 13,1 × 105,4 × 31,8 | web; tinggi disamakan |
| fregat-dua-cerobong-berjauhan-95 | HTMS Naresuan FFG-421 (120,5 × 13,7 m, sarat 3,8 m) | 14 × 120,4 × 34,2 | ingatan |
| fregat-ringan-tabung-tengah-11 | Gepard 3.9, kelas Đinh Tiên Hoàng (102,1 × 13,7 m, sarat 5,3 m) | 14 × 102 × 35,1 | web; tinggi disamakan |
| fregat-tiang-ramping-20 | BRP Jose Rizal FF-150 (107 × 14 m, sarat 3,9 m) | 14,3 × 106,9 × 35,5 | ingatan |
| kapal-jaga-samudra-putih-67 | Kelas Hamilton WHEC-715 (115,2 × 13,1 m, sarat lambung 4,6 m) | 13,4 × 115,1 × 35,4 | ingatan |
| kapal-jaga-nasional-putih-08 | Kelas Legend WMSL-750 (127,4 × 16,5 m, sarat 6,9 m) | 16,8 × 128 × 38,9 | ingatan; tinggi disamakan |
| kapal-cepat-rudal-kubah-98 | Kelas Kılıç P330 (62,4 × 8,3 m, sarat 2,6 m) | 8,48 × 62,4 × 20,4 | ingatan |
| kapal-patroli-pantai-lincah-88 | Super Dvora Mk I/II (21,6 × 5,5 m, sarat 1 m) | 5,61 × 21,6 × 8,48 | ingatan |
| kapal-cepat-teluk-kotak-rudal-06 | Kelas Sina, IRIS Paykan (47 × 7,1 m, sarat 2 m) | 7,27 × 47 × 16,1 | ingatan |
| kapal-rudal-mini-teluk-08 | Kelas Zolfaghar / Peykaap (17,3 × 3,8 m, sarat 0,9 m; perkiraan) | 3,82 × 17,3 × 4,46 | ingatan |
| kapal-misi-pesisir-jendela-keliling-17 | Kelas Independence LMV 15 (80 × 12 m, sarat 3 m) | 12,2 × 80,6 × 27,3 | web |
| kapal-patroli-samudra-polos-06 | Kelas Kedah F171 (91,1 × 12,9 m, sarat 3,4 m) | 13,2 × 91 × 30,1 | web |
| kapal-misi-pesisir-peti-modul-19 | Kelas Keris LMS 111 (68,8 × 9 m, sarat 2,8 m) | 9,19 × 68,8 × 23,4 | web |
| kapal-jaga-pantai-putih-12 | Kelas Sentinel WPC-1101 (46,8 × 8,1 m, sarat 2,9 m) | 8,28 × 46,8 × 17,3 | ingatan |
| kapal-patroli-samudra-hanggar-18 | Vasily Bykov, Proyek 22160 (94 × 14 m, sarat 3,4 m) | 14,3 × 94 × 30 | ingatan |
| kapal-pemecah-es-bersenjata-24 | Ivan Papanin, Proyek 23550 (114,5 × 18 m, sarat 6 m) | 18,1 × 114,5 × 36,3 | web; tinggi disamakan |
| perahu-patroli-serbu-kabin-13 | Raptor, Proyek 03160 (16,9 × 4,1 m, sarat 0,9 m) | 4,13 × 16,9 × 6,33 | ingatan |
| kapal-pangkalan-tangki-21 | IRIS Makran (228 × 42 m, sarat ±14 m; perkiraan) | 42,1 × 227,9 × 55,1 | ingatan |
| kapal-rumah-sakit-raksasa-86 | USNS Mercy T-AH-19 (272,6 × 32,3 m, sarat 10 m) | 32,8 × 272,5 × 50,1 | ingatan; tinggi disamakan |
| kapal-logistik-gawang-raksasa-94 | USNS Supply T-AOE-6 (229,9 × 32,6 m, sarat 11,9 m) | 32,5 × 229,9 × 50,8 | ingatan; tinggi disamakan |
| kapal-pemburu-ranjau-kayu-87 | USS Avenger MCM-1 (68,4 × 11,9 m, sarat 3,7 m) | 12,1 × 68,3 × 28,4 | ingatan |
| kapal-penyokong-kapal-selam-79 | USS Emory S. Land AS-39 (196 × 26 m, sarat 8,7 m) | 26,1 × 195,9 × 50,9 | ingatan; tinggi disamakan |
| kapal-tangki-armada-17 | RFA Tidespring, kelas Tide (200,9 × 28,6 m, sarat 10 m) | 28,5 × 200,8 × 44,2 | ingatan; tinggi disamakan |
| kapal-pemburu-ranjau-nusantara-23 | KRI Pulau Fani 731 / Pulau Fanildo 732 (62 × 11,1 m, sarat 3,1 m) | 11,3 × 62 × 23,2 | web |
| kapal-jaga-nusantara-putih-18 | KN Tanjung Datu 301 (110 × 15,5 m, sarat 5 m; perkiraan) | 15,8 × 109,9 × 35 | web |
| kapal-selam-tetesan-air-59 | USS Skipjack SSN-585 (76,8 × 9,6 m, sarat 8,5 m) | 9,66 × 76,4 × 18,6 | ingatan |
| kapal-selam-layar-kecil-62 | USS Permit SSN-594 (84,9 × 9,6 m, sarat 8,7 m) | 9,66 × 84,4 × 15,5 | ingatan |
| kapal-selam-sayap-layar-tinggi-67 | USS Sturgeon SSN-637 (89,1 × 9,7 m, sarat 8,8 m) | 11,6 × 88,4 × 19,4 | ingatan |
| kapal-selam-layar-bertingkat-57 | USS Seawolf SSN-575 (102,9 × 8,5 m, sarat 6,7 m) | 9,4 × 101,5 × 15,3 | ingatan; tinggi disamakan |
| kapal-selam-balistik-enam-belas-63 | USS Lafayette SSBN-616 (129,5 × 10,1 m, sarat 9,6 m) | 12 × 128,6 × 19,5 | ingatan; tinggi disamakan |
| kapal-selam-diesel-haluan-tajam-51 | USS Tang SS-563 (82 × 8,3 m, sarat 5,5 m) | 8,2 × 81 × 14,9 | ingatan |
| kapal-selam-diesel-tetesan-59 | USS Barbel SS-580 (66,9 × 8,8 m, sarat 7,6 m) | 9,4 × 66,4 × 16,4 | ingatan |
| kapal-selam-serbu-layar-rendah-73 | HMS Swiftsure S126 (82,9 × 9,8 m, sarat 8,5 m) | 10,6 × 82,3 × 16,4 | ingatan |
| kapal-selam-serbu-ubin-peredam-83 | HMS Trafalgar S107 (85,4 × 9,8 m, sarat 9,5 m) | 10,4 × 84,5 × 16,9 | ingatan |
| kapal-selam-balistik-sirip-hidung-67 | HMS Resolution S22 (129,5 × 10,1 m, sarat 9,1 m) | 12 × 128,6 × 17,9 | ingatan |
| kapal-selam-hidung-paus-63 | HMS Dreadnought S101 (81 × 9,8 m, sarat 7,9 m) | 11 × 80,6 × 17,2 | ingatan |
| kapal-selam-diesel-kubah-hidung-61 | HMS Oberon S09 (90 × 8,1 m, sarat 5,5 m) | 8,8 × 88,6 × 15,3 | ingatan |
| kapal-selam-diesel-pendek-halus-90 | HMS Upholder S40 (70,3 × 7,6 m, sarat 5,5 m) | 8,2 × 69,7 × 14,8 | ingatan |
| kapal-selam-nuklir-terkecil-83 | Rubis S601 (73,6 × 7,6 m, sarat 6,4 m) | 8,6 × 73,1 × 15 | ingatan |
| kapal-selam-balistik-prancis-71 | Le Redoutable S611 (128,7 × 10,6 m, sarat 10 m) | 13,6 × 128 × 19,8 | ingatan; tinggi disamakan |
| kapal-selam-diesel-hidung-tumpul-77 | Agosta S620 (67,6 × 6,8 m, sarat 5,4 m) | 7,6 × 67 × 13,9 | ingatan |
| kapal-selam-diesel-pemburu-telur-64 | Daphné S641 (57,8 × 6,8 m, sarat 4,6 m) | 6,8 × 57 × 12,2 | ingatan |
| kapal-selam-diesel-tiga-kubah-57 | Narval S631 (77,6 × 7,8 m, sarat 5,4 m) | 7,8 × 76,6 × 13,9 | ingatan |
| kapal-selam-nuklir-ramping-58 | November, Proyek 627A (107,4 × 8 m, sarat 6,4 m) | 9,2 × 106 × 14,8 | ingatan |
| kapal-selam-balistik-tiga-tutup-60 | Hotel, Proyek 658 (114 × 9,2 m, sarat 7,1 m) | 10,6 × 112,4 × 17,4 | ingatan |
| kapal-selam-empat-pasang-tabung-63 | Echo II, Proyek 675 (115,4 × 9,3 m, sarat 7,4 m) | 10,6 × 114 × 16,2 | ingatan |
| kapal-selam-diesel-dua-pasang-tabung-63 | Juliett, Proyek 651 (85,9 × 9,7 m, sarat 6,9 m) | 10,4 × 84,6 × 16,2 | ingatan |
| kapal-selam-balistik-punggung-rata-67 | Yankee, Proyek 667A (128 × 11,7 m, sarat 7,9 m) | 14 × 126,2 × 19,2 | ingatan |
| kapal-selam-hidung-delapan-tutup-68 | Charlie, Proyek 670 (94,3 × 9,9 m, sarat 7,5 m) | 11,4 × 93,7 × 15,8 | ingatan; tinggi disamakan |
| kapal-selam-balistik-punuk-tinggi-76 | Delta III, Proyek 667BDR (155 × 11,7 m, sarat 8,7 m) | 14,4 × 153 × 20 | ingatan |
| kapal-selam-titanium-polong-84 | Sierra, Proyek 945 (107 × 12,2 m, sarat 8,8 m) | 13 × 106,3 × 19,9 | ingatan |
| kapal-selam-tercepat-sepuluh-tutup-69 | Papa, Proyek 661 (106,9 × 11,5 m, sarat 8 m) | 12,8 × 105,4 × 17,6 | ingatan |
| kapal-selam-diesel-hidung-undak-72 | Tango, Proyek 641B (90,2 × 8,6 m, sarat 5,7 m) | 9,2 × 89 × 15,6 | ingatan |
| kapal-selam-pantai-mungil-73 | Type 206A (48,6 × 4,6 m, sarat 4,5 m) | 5,6 × 48,3 × 11,6 | ingatan |
| kapal-selam-diesel-tetes-belanda-72 | Hr.Ms. Zwaardvis S806 (66 × 8,4 m, sarat 7,1 m) | 9 × 65,5 × 16,1 | ingatan |
| kapal-selam-diesel-x-belanda-92 | Zr.Ms. Walrus S802 (67,7 × 8,4 m, sarat 6,6 m) | 9,2 × 67,2 × 16,1 | ingatan |
| kapal-selam-nordik-ekor-x-80 | HSwMS Näcken (49,5 × 5,7 m, sarat 5,6 m) | 6,4 × 49,1 × 12 | ingatan |
| kapal-selam-diesel-layar-tengah-84 | TR-1700 ARA Santa Cruz S-41 (66 × 7,3 m, sarat 6,5 m) | 8 × 65,8 × 15,6 | ingatan |
| kapal-selam-diesel-tetes-jepang-71 | Uzushio SS-566 (72 × 9,9 m, sarat 7,5 m) | 11,2 × 71,5 × 17,6 | ingatan |
| kapal-selam-diesel-sonar-samping-90 | Harushio SS-583 (77 × 10 m, sarat 7,7 m) | 10,8 × 76,3 × 17,5 | ingatan |
| kapal-selam-diesel-tetes-taiwan-87 | Kelas Hai Lung SS-793 (66,9 × 8,4 m, sarat 6,7 m) | 8,8 × 66,4 × 16,1 | ingatan |
| kapal-selam-diesel-sayap-layar-10 | Lada, Proyek 677 (66,8 × 7,1 m, sarat 6,5 m) | 8,4 × 66,3 × 15 | ingatan |
| kapal-selam-penyelam-dalam-03 | Losharik AS-31, Proyek 10831 (±70 × 7 m, ukuran perkiraan) | 7,3 × 70,1 × 12,5 | web |
| kapal-selam-torpedo-raksasa-25 | Khabarovsk, Proyek 09851 (±135 × 13,5 m; perkiraan sesudah peluncuran Nov 2025) | 15,4 × 134,9 × 23,4 | web; tinggi disamakan |
| kapal-selam-badan-berlian-29 | Type 212CD (73 × 10 m, tinggi ±13 m; sedang dibangun) | 10 × 72,5 × 15,4 | web; tinggi disamakan |
| kapal-selam-diesel-ekor-x-singa-23 | Type 218SG RSS Invincible (70 × 6,3 m, sarat 6 m; letak sirip depan dari ingatan) | 7,4 × 69,7 × 14,7 | web |
| kapal-selam-diesel-ekor-lebar-23 | S-80 Plus Isaac Peral S-81 (81 × 7,3 m, bentang sirip 11,6 m; letak sirip depan dari ingatan) | 11,6 × 80,2 × 18 | web; tinggi disamakan |
| kapal-selam-balistik-empat-tutup-16 | INS Arihant S2 (111 × 11 m, sarat 9 m) | 12,4 × 110,5 × 20,2 | ingatan |
| kapal-selam-penyusup-pantai-91 | Sang-O (35,5 × 3,8 m, sarat 3,7 m) | 4,6 × 35,1 × 8,32 | ingatan |
| kapal-selam-mini-dua-torpedo-04 | Yono / IS-120 (22 × 2,75 m, sarat 2,5 m) | 3,4 × 21,8 × 6,55 | web; tinggi disamakan |
| kapal-selam-rudal-layar-tunggal-14 | Sinpo / Gorae (±67 × 6,6 m, ukuran perkiraan) | 8 × 66,4 × 14,3 | web |
| kapal-selam-diesel-teluk-19 | Fateh (48 m; garis tengah badan ±4,4 m; ukuran perkiraan) | 6 × 47,6 × 11,5 | web |
| kapal-selam-diesel-sisi-miring-98 | Oyashio SS-590 (81,7 × 8,9 m, sarat 7,4 m) | 9,8 × 81,1 × 17,4 | ingatan; tinggi disamakan |
| kapal-bantalan-patroli-rawa-66 | PACV SK-5 / SR.N5 (11,84 × 7,24 m, tinggi ±5 m; dari ingatan) | 7,2 × 11,7 × 4,89 | ingatan; tinggi disamakan |
| kapal-bantalan-pendarat-empat-baling-70 | Aist, Proyek 1232.1 Dzheyran (47,3 × 17,8 m; tinggi perkiraan) | 17,7 × 47 × 15,5 | web; tinggi disamakan |
| kapal-bantalan-pendarat-dua-corong-74 | Lebed, Proyek 1206 Kalmar (24,6 × 10,8 m; tinggi perkiraan) | 10,7 × 24,4 × 7,41 | web; tinggi disamakan |
| kapal-bantalan-serbu-ringan-10 | Griffon 2400TD LCAC(L)(R) (12,7 × 6,8 m; tinggi perkiraan) | 6,75 × 12,6 × 4,12 | web |
| kapal-patroli-pantai-dua-kanon-15 | Mark VI Patrol Boat (25,9 × 6,2 m, sarat 1,2 m; dari ingatan) | 6,32 × 26,5 × 9,08 | ingatan |
| kapal-serbu-pasukan-khusus-95 | Mark V Special Operations Craft (25 × 5,3 m, sarat 1,5 m; dari ingatan) | 5,36 × 25,3 × 6,88 | ingatan; tinggi disamakan |
| perahu-penyusup-siluman-rendah-13 | SEALION / Combatant Craft Heavy (24,4 × 4,4 m, tinggi badan 2,9 m; bentuk atas perkiraan) | 4,47 × 24,4 × 4,62 | web; tinggi disamakan |
| perahu-karet-serbu-85 | Zodiac F470 CRRC (4,7 × 1,9 m; dari ingatan) | 1,94 × 4,73 × 1,31 | ingatan; tinggi disamakan |
| kayak-lipat-komando-54 | Klepper Aerius II (5,2 × 0,87 m; dari ingatan) | 2,29 × 5,34 × 0,5 | ingatan; tinggi disamakan |
| jet-ski-pasukan-khusus-15 | Jet ski militer tiga tempat duduk (3,4 × 1,27 m; ukuran kelas umum, dari ingatan) | 1,31 × 3,43 × 1,15 | ingatan; tinggi disamakan |
| kapal-terbang-rendah-angkut-79 | A-90 Orlyonok, Proyek 904 (58,1 × 31,5 m, tinggi 16,3 m) | 31,4 × 58,6 × 16,1 | web |
| drone-laut-katamaran-mungil-16 | Mantas T12 (3,6 × 0,91 m) | 0,9 × 3,64 × 0,96 | web; tinggi disamakan |
| perahu-tanpa-awak-berkaret-05 | Protector USV (9 × 3,5 m) | 3,38 × 8,9 × 4,35 | web |
| drone-laut-peluncur-empat-tabung-21 | ULAQ (11 × 2,7 m, sarat 0,6 m) | 2,72 × 10,8 × 3,95 | web |
| drone-laut-perahu-cepat-biru-24 | Tufan-1 Laut Merah (±5 × 1,9 m; tidak ada angka resmi, ukuran perkiraan) | 1,88 × 5,52 × 1,82 | ingatan; tinggi disamakan |
| drone-selam-tiang-kamera-23 | Toloka TLK-150 (panjang ±2,5 m; garis tengah perkiraan) | 1,13 × 2,5 × 1,5 | ingatan |
| dermaga-apung-empat-kaki-44 | Ponton dermaga Lobnitz + jalan Whale, pelabuhan Mulberry (ponton 61 × 18,3 m, kaki ±27 m; dengan sepotong jalan apung, lebar seluruhnya 36,2 m) | 36,2 × 61 × 27,3 | web |
| benteng-laut-dua-silinder-42 | Anjungan Maunsell angkatan laut, Knock John (ponton 51 × 27 m, tinggi ±33 m; dari ingatan) | 26,8 × 51,2 × 34 | ingatan |
## Tautan
- Khabarovsk: [militarnyi](https://militarnyi.com/en/news/russia-s-top-secret-khabarovsk-submarine-is-hybrid-of-existing-designs-new-details/), [hisutton](http://www.hisutton.com/Russian-Submarine-Khabarovsk-20251102.html)
- 212CD: [Wikipedia](https://en.wikipedia.org/wiki/Type_212CD_submarine), [naval-technology](https://www.naval-technology.com/projects/type-212/). 218SG: [Wikipedia](https://en.wikipedia.org/wiki/RSS_Invincible). S-80: [Wikipedia](https://en.wikipedia.org/wiki/S-80_Plus-class_submarine), [hisutton](http://www.hisutton.com/S-80-Isaac-Peral-Class-Submarine.html)
- Losharik: [globalsecurity](https://www.globalsecurity.org/military/world/russia/210.htm). Sinpo: [hisutton](http://www.hisutton.com/Analysis-20-20Sinpo-20Class-20Ballistic-20Missile-20Sub.html). Fateh: [hisutton](http://www.hisutton.com/Fateh-Class_Submarine.html). Yono: [Wikipedia](https://en.wikipedia.org/wiki/Yono-class_submarine)
- KRI Pulau Fani/Fanildo: [Wikipedia](https://en.wikipedia.org/wiki/Pulau_Fani-class_minehunter). KN Tanjung Datu: [Wikipedia](https://en.wikipedia.org/wiki/Tanjung_Datu-class_patrol_vessel). KRI Fatahillah: [Wikipedia](https://en.wikipedia.org/wiki/Fatahillah-class_corvette)
- Skoryy (RI Siliwangi): [globalsecurity](https://www.globalsecurity.org/military/world/russia/30bis-design.htm), [Wikipedia](https://en.wikipedia.org/wiki/Skory-class_destroyer). Shershen: [Wikipedia](https://en.wikipedia.org/wiki/Shershen-class_torpedo_boat), 34,7 m. Polnocny: [Wikipedia](https://en.wikipedia.org/wiki/Polnocny-class_landing_ship), lebar 9,6 m untuk varian B; model 9 m
- HMS Centaur: [Wikipedia](https://en.wikipedia.org/wiki/HMS_Centaur_(R06)). Rothesay: [Wikipedia](https://en.wikipedia.org/wiki/Rothesay-class_frigate). Tiger: [navypedia](https://www.navypedia.org/ships/uk/brit_cr_tiger.htm); panjang umum 169,3 m, 172,7 m hanya disebut di halaman pembicaraan Wikipedia; model 172,2 m
- Lekiu dan Keris: [Lekiu](https://en.wikipedia.org/wiki/Lekiu-class_frigate), [janes](https://www.janes.com/defence-intelligence-insights/defence-news/malaysia-commissions-first-keris-class-littoral-mission-ship). Kedah: [naval-technology](https://www.naval-technology.com/projects/kedah-class-patrol/)
- Formidable, Independence, Endurance: [navy.gov.sg](https://www.navy.gov.sg/our-forces/ships/), [LMV](https://www.mindef.gov.sg/news-and-events/latest-releases/2015jul03-News-Releases-00185)
- Gepard 3.9: [Wikipedia](https://en.wikipedia.org/wiki/Gepard-class_frigate); lebar berbeda antar sumber 13,1–14,4 m. Papanin: [bairdmaritime](https://www.bairdmaritime.com/security/naval/naval-ships/vessel-review-ivan-papanin-russian-navy-patrol-ship-with-icebreaking-capability); lebar dibetulkan dari 20 ke 18 m
- Istanbul: [STM](https://www.stm.com.tr/en/tcg-istanbul-f-515). Nilgiri: [naval-technology](https://www.naval-technology.com/projects/nilgiri-class-project-17a-frigates/). F110: [Wikipedia](https://en.wikipedia.org/wiki/F110-class_frigate)
- Aist: [russianships](https://russianships.info/eng/warships/project_12321.htm). Lebed: [Wikipedia](https://en.wikipedia.org/wiki/Lebed-class_LCAC). Griffon: [Wikipedia](https://en.wikipedia.org/wiki/LCAC(L)). SEALION: [americanspecialops](https://boats.americanspecialops.com/cch-sealion). Orlyonok: [Wikipedia](https://en.wikipedia.org/wiki/A-90_Orlyonok)
- Mantas: [martacsystems](https://martacsystems.com/products/t12). Protector: [Wikipedia](https://en.wikipedia.org/wiki/Protector_USV). Ulaq: [Wikipedia](https://en.wikipedia.org/wiki/ULAQ). Drone laut Laut Merah (hanya tipe Toofan lain yang punya angka): [hisutton](http://www.hisutton.com/Yemen-Houthi-USV-Guide.html). Ponton Mulberry: [Navy News](https://issuu.com/navynews/docs/201406/55)

## Dilewati
- Bertanda "lewati" di `ALUTSISTA.md` §6.
- Sudah ada di stok: Long Beach, Claud Jones, Spruance, Newport, Pegasus, Type 42, Kashin, Riga, Nanuchka, Moskva, Frosch, Hyuga, Visakhapatnam, FDI, De Zeven Provinciën 2002, Shahid Bagheri, Choe Hyon, Tuo Chiang, Spearhead, KRI Dewaruci, Bima Suci, dr. Soeharso/Wahidin, Teluk Bintuni, Clurit, Rigel, Balaputradewa, Raja Ampat (`kapal-penyapu-ranjau-83`), George Washington, Golf, Delta IV, A26, Dosan Ahn Changho, Hai Kun, Lun, Ghost Shark, Manta Ray, Saildrone, Marichka.
- Kembar: Foch (`kapal-induk-serang-geladak-miring-61`), Veinticinco de Mayo (`kapal-induk-geladak-miring-58`), Kolkata (`kapal-perusak-menara-balok-21`), Anadolu (`kapal-serbu-ski-14`), KRI Tombak (`kapal-cepat-rudal-14`), Type 31 (varian `fregat-geladak-modul-tengah-12` dan `fregat-nusantara-besar-25`), Ghadir (`kapal-selam-mini-dua-torpedo-04`).
