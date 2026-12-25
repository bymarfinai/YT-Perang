# Kit kapal: catatan QA

180 berkas: 171 kapal dan wahana laut + 9 ruang dalam. Disetujui user sebagai stok 25 Des 2026.

Generator: `tools/forma/kit-alut-laut.mjs` (alat, tanpa aset); `-2` 15, `-3` 29, `-4` 19, `-5` 17, `-6` 53, `-7` 9, `-8` 19, `-9` 19 aset (`-7` = ruang dalam).
Berkas terberat 407 KB. Semua lolos kompilasi strict.

## Yang perlu diketahui
- Tinggi acuan = perkiraan lunas sampai puncak tiang, jadi selisih tinggi bukan ukuran ketelitian. Lebar diukur termasuk laras, jaring dek helikopter, lift tepi, sirip, dan sekoci.
- Kapal berdiri di atas lunasnya (alas 0). Untuk adegan di laut, turunkan sebesar draf.
- Haluan kapal selam lama dibuat tegak dan agak tumpul.
- Awak: `cek-awak.mjs` 0 kepala menembus dari 23 benda berawak. Titik yang dipindah karena kepala menembus: perahu-patroli-sungai-66, pinisi-bersenjata-46, kapal-patroli-pantai-65. Badan awak masih bersentuhan dengan sandaran kursi atau pegangan senapan sampai ±9 cm (diukur alat sementara, tidak termasuk cek resmi).

## Perbaikan 25 Des 2026
- **Jendela, pintu, dan kotak yang melayang** di bangunan bersudut (`K.blok` dengan `pot`/`miring` besar) dan lampu jalan yang lepas dari dinding: dibetulkan di `kit-alut-laut.mjs`. Dibangun ulang: 81 kapal yang kena ditambah 42 yang hanya lampunya. Semua lolos kompilasi ketat, tetapi yang dibandingkan gambar sebelum/sesudahnya hanya sekitar 8 kapal. Kolom KB di tabel bawah belum diperbarui untuk kapal-kapal itu.
- **kapal-perusak-persegi-14 (Type 052D)** sekarang bercerobong satu. Sumber web yang dibuka tidak menyebut jumlah cerobong secara tertulis; dasarnya tata letak pendahulunya (052C) dan ingatan.

## Ruang dalam
- Set film berdiri sendiri, bukan ukuran asli; `buka: ['bukab','bukaa']` (dinding dekat kamera, atap).
- Dinding yang dibuka: kiri + belakang, jadi potongan terbaik dilihat dari kiri-belakang. Kecuali ruang-kapal-selam-kendali-41: kiri + depan.
- Langit-langit ruang-kapal-geladak-meriam-05 dinaikkan 0,3 m supaya kepala tokoh muat.

## Daftar (meter, lebar × panjang × tinggi, sikap diam)
| kunci | acuan | nyata | acuan | selisih L/P/T | KB | catatan |
|---|---|---|---|---|---|---|
| kapal-dayung-tiga-tingkat-48 | Trireme Yunani (rekonstruksi Olympias) | 12.18 × 36.46 × 13.2 | 12 × 36.9 × 14 | +1% / -1% / -6% | 119 | tinggi acuan perkiraan; awak 0 duduk, 3 berdiri |
| jung-perang-nusantara-13 | Jong/djong Jawa armada Pati Unus (rekonstruksi) | 15.5 × 59.89 × 35 | 15.4 × 62 × 38 | +1% / -3% / -8% | 175 | tinggi acuan perkiraan |
| ghali-nusantara-20 | Lancaran/ghali Aceh & Mataram abad ke-17 (rekonstruksi) | 19.15 × 42.87 × 17.6 | 19 × 45 × 20 | +1% / -5% / -12% | 134 | tinggi acuan perkiraan; awak 0 duduk, 3 berdiri |
| pinisi-bersenjata-46 | Pinisi Sulawesi pembawa pejuang ke Jawa/Sulawesi 1946 (rekonstruksi) | 7.86 × 39.16 × 24 | 8 × 41 × 27 | -2% / -4% / -11% | 149 | tinggi acuan perkiraan; awak 0 duduk, 3 berdiri |
| kapal-kura-kura-92 | Geobukseon laksamana Yi Sun-sin (rekonstruksi) | 17.62 × 33.02 × 17.26 | 17.5 × 34 × 17 | +1% / -3% / +2% | 155 |  |
| kapal-garis-dua-dek-87 | Kapal garis 74 meriam (HMS Bellerophon/kelas Téméraire) | 26 × 73.89 × 55.7 | 26 × 78 × 58 | 0% / -5% / -4% | 294 |  |
| fregat-layar-97 | USS Constitution | 31.2 × 90.89 × 63 | 28 × 93 × 67 | +11% / -2% / -6% | 276 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-uap-roda-samping-43 | Fregat uap roda (USS Mississippi, sekelas kapal uap Merapi Hindia Belanda) | 21.84 × 84.52 × 45.32 | 21 × 86 × 48 | +4% / -2% / -6% | 230 | tinggi acuan perkiraan |
| kapal-besi-kubah-62 | USS Monitor | 12.7 × 54.6 × 7.66 | 12.6 × 54.6 × 7.4 | +1% / 0% / +4% | 97 |  |
| kapal-besi-kasemat-62 | CSS Virginia | 16.4 × 83.92 × 18.8 | 15.6 × 83.8 × 18 | +5% / 0% / +4% | 109 |  |
| kapal-tempur-uap-06 | HMS Dreadnought | 25.52 × 160.41 × 43.9 | 25 × 160.6 × 50 | +2% / 0% / -12% | 243 | tinggi acuan perkiraan |
| kapal-tempur-jelajah-13 | SMS Seydlitz | 37.9 × 200.4 × 50.06 | 28.5 × 200.6 × 50 | +33% / 0% / 0% | 255 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| penjelajah-lindung-09 | SMS Emden | 21.8 × 118.02 × 38.14 | 13.5 × 118.3 × 38 | +61% / 0% / 0% | 201 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-perusak-tiga-cerobong-16 | Admiralty M class | 8.3 × 83.2 × 22.12 | 8.1 × 83.4 × 23 | +2% / 0% / -4% | 198 |  |
| kapal-penyamar-17 | Q-ship HMS Farnborough/Dunraven | 15.29 × 81.02 × 27.92 | 11.6 × 81 × 31 | +32% / 0% / -10% | 194 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-42 | Fletcher class | 13.55 × 114.75 × 31.24 | 12.1 × 114.8 × 34 | +12% / 0% / -8% | 265 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-tempur-besar-40 | Bismarck | 36.57 × 250.74 × 45.87 | 36 × 251 × 50 | +2% / 0% / -8% | 362 | tinggi acuan perkiraan |
| kapal-tempur-belang-42 | Tirpitz (kamuflase) | 36.57 × 250.74 × 45.87 | 36 × 251 × 50 | +2% / 0% / -8% | 370 | tinggi acuan perkiraan |
| kapal-tempur-raksasa-41 | Yamato | 39.55 × 272.35 × 46.4 | 38.9 × 263 × 56 | +2% / +4% / -17% | 407 | tinggi acuan perkiraan |
| kapal-tempur-cepat-43 | Iowa | 33.52 × 278.72 × 52.8 | 33 × 270.4 × 63 | +2% / +3% / -16% | 396 | tinggi acuan perkiraan |
| kapal-tempur-jelajah-20 | HMS Hood | 32.37 × 262.11 × 49.71 | 31.8 × 262.3 × 52 | +2% / 0% / -4% | 354 |  |
| kapal-tempur-tua-37 | HMS Warspite | 33.67 × 195.81 × 46.75 | 31.7 × 196 × 48 | +6% / 0% / -3% | 319 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| penjelajah-berat-40 | Prinz Eugen | 22.17 × 212.26 × 40.52 | 21.7 × 212.5 × 42 | +2% / 0% / -4% | 337 |  |
| kapal-tempur-saku-36 | Admiral Graf Spee | 25.69 × 185.81 × 39.01 | 21.6 × 186 × 43 | +19% / 0% / -9% | 354 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| penjelajah-anjungan-besar-32 | Takao | 28 × 203.53 × 39.75 | 20.7 × 203.8 × 40 | +35% / 0% / -1% | 366 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| penjelajah-ringan-39 | HMS Belfast | 20.58 × 186.81 × 38.66 | 21 × 187 × 41 | -2% / 0% / -6% | 337 | tinggi acuan perkiraan |
| penjelajah-berat-32 | USS Indianapolis | 25.6 × 185.8 × 35.8 | 20.1 × 186 × 41 | +27% / 0% / -13% | 357 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| penjelajah-hindia-36 | HNLMS De Ruyter (1935) | 19.92 × 170.71 × 33.87 | 15.7 × 170.9 × 37 | +27% / 0% / -8% | 298 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-suku-38 | Tribal class (HMS Cossack) | 11.1 × 114.81 × 28.3 | 11.1 × 115 × 30 | 0% / 0% / -6% | 270 | tinggi acuan perkiraan |
| kapal-perusak-torpedo-28 | Fubuki / Yukikaze | 10.48 × 117.94 × 25.76 | 10.4 × 118 × 26 | +1% / 0% / -1% | 263 |  |
| korvet-konvoi-40 | Flower class | 10.18 × 62.36 × 28.06 | 10.1 × 62.5 × 25 | +1% / 0% / +12% | 211 | tinggi + antena/tiang naik |
| kapal-torpedo-kayu-43 | PT-109 / Elco 80 kaki | 6.21 × 24.54 × 8.15 | 6.3 × 24.4 × 8.2 | -1% / +1% / -1% | 136 | awak 0 duduk, 2 berdiri |
| kapal-torpedo-cepat-41 | S-Boot S-100 | 5.49 × 34.89 × 8.9 | 5.3 × 34.9 × 8.4 | +4% / 0% / +6% | 127 | tinggi + antena/tiang naik |
| kapal-induk-armada-43 | Essex class | 42.71 × 265.6 × 55.52 | 45 × 265.8 × 57 | -5% / 0% / -3% | 295 |  |
| kapal-induk-asia-41 | Akagi | 41.9 × 260.5 × 44.67 | 38 × 260.7 × 47 | +10% / 0% / -5% | 284 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-induk-hanggar-38 | Yorktown / Enterprise (CV-6) | 36.23 × 246.5 × 55.04 | 35 × 246.7 × 52 | +4% / 0% / +6% | 286 | tinggi + antena/tiang naik |
| kapal-induk-tertutup-38 | HMS Ark Royal | 34.6 × 242.58 × 50.49 | 31 × 243.8 × 53 | +12% / -1% / -5% | 269 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-induk-pengawal-43 | Casablanca class | 30.42 × 154.07 × 39.04 | 33 × 156.1 × 42 | -8% / -1% / -7% | 225 | lebar di bawah acuan; tinggi acuan perkiraan |
| kapal-pendarat-tank-43 | LST Mk 2 | 19.8 × 100.36 × 26.53 | 15.2 × 100 × 26 | +30% / 0% / +2% | 184 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-pendarat-bak-42 | LCT Mk 5 | 10.3 × 35.73 × 9.59 | 9.8 × 35.7 × 9.5 | +5% / 0% / +1% | 112 | awak 0 duduk, 1 berdiri |
| kapal-pendarat-sedang-42 | LCM(3) | 4.8 × 15.23 × 4.8 | 4.3 × 15.2 × 4.6 | +12% / 0% / +4% | 92 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); awak 0 duduk, 1 berdiri |
| kapal-kargo-konvoi-42 | Liberty ship | 17.3 × 134.54 × 30.9 | 17.3 × 134.6 × 36 | 0% / 0% / -14% | 197 | tinggi acuan perkiraan |
| kapal-rumah-sakit-41 | HMHS / AHS Centaur & sejenis | 19.58 × 149.94 × 39.48 | 19.5 × 150 × 41 | 0% / 0% / -4% | 241 |  |
| kapal-tunda-43 | ST/YTB harbor tug | 7.8 × 26.19 × 12.64 | 7.6 × 26 × 15 | +3% / +1% / -16% | 151 | tinggi acuan perkiraan |
| kapal-induk-super-55 | Forrestal class | 75.94 × 327.17 × 64.13 | 76 × 326 × 66 | 0% / 0% / -3% | 287 |  |
| kapal-induk-nuklir-61 | USS Enterprise (CVN-65) | 79.53 × 338.7 × 67.49 | 78 × 342 × 75 | +2% / -1% / -10% | 244 | tinggi acuan perkiraan |
| kapal-induk-loncat-80 | HMS Invincible / Hermes | 36.93 × 206.05 × 43.92 | 36 × 209 × 48 | +3% / -1% / -8% | 266 | tinggi acuan perkiraan |
| kapal-induk-penjelajah-75 | Kiev class | 52.11 × 272.92 × 51.5 | 53 × 273 × 62 | -2% / 0% / -17% | 331 | tinggi acuan perkiraan |
| penjelajah-meriam-51 | Sverdlov class / KRI Irian (201) | 22.42 × 209.8 × 42.9 | 22 × 210 × 45 | +2% / 0% / -5% | 374 |  |
| penjelajah-tabung-rudal-82 | Slava class (Moskva) | 21.66 × 186.34 × 43.08 | 22 × 186.4 × 44 | -2% / 0% / -2% | 325 |  |
| penjelajah-nuklir-80 | Kirov class | 28.59 × 251.88 × 55.27 | 28.5 × 252 × 56 | 0% / 0% / -1% | 366 |  |
| kapal-perusak-antikapal-80 | Sovremenny class | 17.99 × 155.92 × 37.82 | 17.3 × 156 × 39 | +4% / 0% / -3% | 343 |  |
| kapal-perusak-antiselam-80 | Udaloy class | 19.88 × 163.42 × 39.77 | 19.3 × 163.5 × 41 | +3% / 0% / -3% | 338 |  |
| fregat-kotak-rudal-70 | Krivak class | 14.18 × 123.48 × 33.88 | 14.1 × 123.5 × 34 | +1% / 0% / 0% | 282 |  |
| fregat-kotak-panjang-77 | Oliver Hazard Perry class | 15.42 × 135.96 × 36.93 | 13.7 × 136 × 34 | +13% / 0% / +9% | 255 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| fregat-klasik-63 | Leander / Van Speijk class (KRI Ahmad Yani) | 14.77 × 113.36 × 31.96 | 12.5 × 113.4 × 34 | +18% / 0% / -6% | 288 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| korvet-antiselam-81 | Parchim class (KRI Kapitan Pattimura) | 10.2 × 75.13 × 23.99 | 9.8 × 75.2 × 25 | +4% / 0% / -4% | 213 |  |
| kapal-rudal-kecil-59 | Komar class (KRI Kelaplintah) | 6.2 × 25.35 × 9.7 | 6.4 × 25.4 × 8.6 | -3% / 0% / +13% | 130 | tinggi + antena/tiang naik |
| kapal-rudal-empat-60 | Osa class | 7.59 × 38.43 × 12.42 | 7.8 × 38.6 × 12.5 | -3% / 0% / -1% | 153 |  |
| kapal-cepat-rudal-73 | La Combattante II (KRI Mandau sekelas) | 7.18 × 46.99 × 15.35 | 7.2 × 47 × 16 | 0% / 0% / -4% | 162 |  |
| perahu-cepat-roket-84 | Boghammar | 2.73 × 13.49 × 4.1 | 2.8 × 13 × 3.4 | -2% / +4% / +21% | 117 | tinggi + antena/tiang naik; awak 4 duduk, 1 berdiri |
| perahu-patroli-sungai-66 | PBR Mk II | 3.8 × 9.83 × 5.4 | 3.5 × 9.5 × 3.6 | +9% / +3% / +50% | 122 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik; awak 0 duduk, 4 berdiri |
| kapal-patroli-pantai-65 | PCF Swift Boat | 4.19 × 15.2 × 7.01 | 4.1 × 15.2 × 6.4 | +2% / 0% / +10% | 147 | tinggi + antena/tiang naik; awak 2 duduk, 3 berdiri |
| kapal-induk-super-75 | Nimitz class | 79.27 × 330.34 × 64.43 | 77 × 333 × 74 | +3% / -1% / -13% | 282 | tinggi acuan perkiraan |
| kapal-induk-elektromagnetik-17 | Gerald R. Ford class | 79.38 × 334.32 × 70.67 | 78 × 337 × 76 | +2% / -1% / -7% | 267 | tinggi acuan perkiraan |
| kapal-induk-delta-01 | Charles de Gaulle (R91) | 65 × 259.7 × 56.99 | 64.4 × 261.5 × 62 | +1% / -1% / -8% | 221 | tinggi acuan perkiraan |
| kapal-induk-dua-pulau-17 | Queen Elizabeth class | 73.4 × 273.1 × 56.17 | 73 × 284 × 56 | +1% / -4% / 0% | 226 |  |
| kapal-induk-ski-90 | Admiral Kuznetsov | 74.72 × 301.49 × 63.47 | 72 × 305 × 64 | +4% / -1% / -1% | 268 |  |
| kapal-induk-ski-19 | Shandong / Liaoning (Type 002/001) | 77.72 × 310.44 × 63.99 | 76 × 315 × 66 | +2% / -1% / -3% | 246 |  |
| kapal-induk-katapel-24 | Fujian (Type 003) | 79.28 × 313.43 × 64.45 | 76 × 316 × 66 | +4% / -1% / -2% | 253 |  |
| kapal-induk-ski-22 | INS Vikrant | 63.97 × 258.7 × 49.56 | 62 × 262 × 59 | +3% / -1% / -16% | 237 | tinggi acuan perkiraan |
| kapal-induk-heli-15 | Izumo class | 43.14 × 246.5 × 52.27 | 38 × 248 × 49 | +14% / -1% / +7% | 219 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-serbu-besar-89 | Wasp class | 54.88 × 255.65 × 52.26 | 42 × 257 × 57 | +31% / -1% / -8% | 295 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-serbu-jet-14 | America class | 55.88 × 255.49 × 52.11 | 42 × 257 × 58 | +33% / -1% / -10% | 252 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-serbu-dua-pulau-24 | Trieste (L9890) | 49.94 × 243.51 × 53.59 | 47 × 245 × 58 | +6% / -1% / -8% | 229 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-serbu-heli-05 | Mistral class | 34.4 × 197.65 × 55.05 | 32 × 199 × 58 | +7% / -1% / -5% | 227 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-serbu-heli-21 | Type 075 | 37 × 234.53 × 52.29 | 36 × 237 × 56 | +3% / -1% / -7% | 240 | tinggi acuan perkiraan |
| kapal-serbu-ski-14 | Canberra class / Juan Carlos I | 34.8 × 227.86 × 51.07 | 32 × 231 × 56 | +9% / -1% / -9% | 228 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-pendarat-dermaga-06 | San Antonio class | 34.39 × 208.64 × 47.04 | 32 × 208 × 47 | +7% / 0% / 0% | 214 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-pendarat-dermaga-07 | Makassar class (KRI Makassar 590) | 24.49 × 125.65 × 37.52 | 22 × 125 × 38 | +11% / +1% / -1% | 260 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-serang-41 | U-Boot tipe VIIC | 6.2 × 67.1 × 11.08 | 6.2 × 67.1 × 13.6 | 0% / 0% / -19% | 117 | tinggi acuan perkiraan |
| kapal-selam-listrik-44 | U-Boot tipe XXI | 7.8 × 76.7 × 14.37 | 8 × 76.7 × 15.3 | -3% / 0% / -6% | 90 | tinggi acuan perkiraan |
| kapal-selam-armada-42 | USS Gato | 8.2 × 95 × 17.03 | 8.3 × 95 × 18.6 | -1% / 0% / -8% | 140 | tinggi acuan perkiraan |
| kapal-selam-pesawat-44 | I-400 | 12 × 122 × 20.32 | 12 × 122 × 22 | 0% / 0% / -8% | 159 | tinggi acuan perkiraan |
| kapal-selam-mini-41 | Ko-hyoteki | 1.96 × 24.41 × 3.81 | 1.85 × 23.9 × 3.7 | +6% / +2% / +3% | 76 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| torpedo-berawak-44 | Kaiten tipe 1 | 1.2 × 14.86 × 2.36 | 1 × 14.75 × 2.3 | +20% / +1% / +3% | 42 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-saku-44 | Seehund | 2.04 × 12.24 × 3.41 | 1.75 × 11.9 × 3.2 | +17% / +3% / +7% | 74 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-penyusup-43 | X-craft | 2.49 × 16.01 × 3.41 | 2.4 × 15.6 × 3.6 | +4% / +3% / -5% | 68 |  |
| torpedo-tunggang-42 | Chariot Mk I / Maiale | 0.88 × 7.8 × 1.42 | 0.95 × 7.6 × 1.6 | -7% / +3% / -11% | 56 | lebar di bawah acuan; tinggi acuan perkiraan; awak 2 duduk, 0 berdiri |
| kapal-selam-minyak-10 | SM U-9 | 6 × 57.4 × 9.83 | 6 × 57.4 × 10.5 | 0% / 0% / -6% | 107 | tinggi acuan perkiraan |
| kapal-selam-pemburu-14 | SM U-35 | 6.3 × 64.7 × 11.24 | 6.3 × 64.7 × 12 | 0% / 0% / -6% | 112 | tinggi acuan perkiraan |
| kapal-selam-nuklir-pertama-54 | USS Nautilus (SSN-571) | 9.4 × 97.5 × 16.85 | 8.5 × 97.5 × 16.6 | +11% / 0% / +2% | 94 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-diesel-jelajah-57 | Foxtrot (Proyek 641) | 9.4 × 91.67 × 14.84 | 8 × 91.3 × 14.6 | +18% / 0% / +2% | 131 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-diesel-senyap-80 | Kilo (Proyek 877) | 11.4 × 72.18 × 17.09 | 9.9 × 72.6 × 14.7 | +15% / -1% / +16% | 75 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-raksasa-81 | Typhoon (Proyek 941) | 24.4 × 172 × 28.46 | 23.3 × 175 × 27 | +5% / -2% / +5% | 105 |  |
| kapal-selam-rudal-jelajah-86 | Oscar II / Antey (Proyek 949A) | 19.8 × 152 × 21.22 | 18.2 × 155 × 20.5 | +9% / -2% / +4% | 86 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-serbu-polong-84 | Akula (Proyek 971) | 14.2 × 109.6 × 21.26 | 13.6 × 110.3 × 18.8 | +4% / -1% / +13% | 78 | tinggi + antena/tiang naik |
| kapal-selam-titanium-77 | Alfa (Proyek 705) | 11.2 × 80.71 × 16.21 | 9.5 × 81.4 × 13.6 | +18% / -1% / +19% | 71 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serbu-ramping-76 | Los Angeles class | 11.2 × 110.51 × 19.65 | 10.1 × 110.3 × 17.6 | +11% / 0% / +12% | 87 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-rudal-balistik-81 | Ohio class | 14.41 × 171.06 × 23.4 | 12.8 × 170.7 × 21.5 | +13% / 0% / +9% | 100 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serang-kecil-80 | Type 209 / KRI Cakra (401) | 8.2 × 59.22 × 13.87 | 6.3 × 59.5 × 13 | +30% / 0% / +7% | 84 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serbu-panjang-77 | Victor III (Proyek 671RTM) | 13.2 × 106.45 × 18.56 | 10.6 × 107.2 × 16.4 | +25% / -1% / +13% | 79 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| batiskaf-laut-dalam-53 | Trieste (1960 ke Palung Mariana) | 3.51 × 17.6 × 8.3 | 3.8 × 18.1 × 8.6 | -8% / -3% / -3% | 95 | lebar di bawah acuan |
| kapal-selam-serbu-jet-04 | Virginia class | 12.8 × 115.25 × 19.7 | 10.4 × 114.8 × 17.3 | +23% / 0% / +14% | 95 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serbu-gemuk-97 | Seawolf class | 14.6 × 108.69 × 21.9 | 12.2 × 107.6 × 19.5 | +20% / +1% / +12% | 86 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-balistik-ekor-x-27 | Columbia class | 13.16 × 171.91 × 23.43 | 13.1 × 171 × 22 | 0% / +1% / +6% | 99 | tinggi + antena/tiang naik |
| kapal-selam-serbu-optik-10 | Astute class | 13.8 × 97.86 × 21.9 | 11.3 × 97 × 19 | +22% / +1% / +15% | 96 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-balistik-jet-93 | Vanguard class | 15.6 × 150.8 × 23 | 12.8 × 149.9 × 21 | +22% / +1% / +10% | 102 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serbu-ekor-x-20 | Barracuda / Suffren class | 9.46 × 99.92 × 18.09 | 8.8 × 99.5 × 16.5 | +7% / 0% / +10% | 76 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-balistik-sirip-layar-97 | Triomphant class | 13.58 × 138.69 × 23.55 | 12.5 × 138 × 21.5 | +9% / 0% / +10% | 99 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-serbu-silo-14 | Yasen-M (Proyek 885M) | 15.6 × 129.26 × 22.7 | 13 × 130 × 21 | +20% / -1% / +8% | 86 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-balistik-layar-miring-22 | Borei-A (Proyek 955A) | 16 × 170.91 × 23.25 | 13.5 × 170 × 23 | +19% / +1% / +1% | 99 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-terpanjang-22 | Belgorod (Proyek 09852) | 18 × 181.19 × 21.86 | 15.2 × 184 × 21 | +18% / -2% / +4% | 107 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-serbu-asia-06 | Type 093 | 11.2 × 109 × 20.56 | 11 × 110 × 18 | +2% / -1% / +14% | 84 | tinggi + antena/tiang naik |
| kapal-selam-balistik-punuk-07 | Type 094 | 13.16 × 134.24 × 22.7 | 12.5 × 135 × 21.5 | +5% / -1% / +6% | 103 | tinggi + antena/tiang naik |
| kapal-selam-diesel-layar-sudut-21 | Type 039C | 10 × 77.2 × 16.34 | 8.4 × 77.6 × 15.5 | +19% / -1% / +5% | 74 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift) |
| kapal-selam-diesel-licin-05 | Scorpène (KRI generasi baru) | 6.8 × 66.02 × 15.46 | 6.2 × 66.4 × 14 | +10% / -1% / +10% | 77 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-sel-bahan-bakar-05 | Type 212A | 7.02 × 57.05 × 16.11 | 6.8 × 57.2 × 14.5 | +3% / 0% / +11% | 84 | tinggi + antena/tiang naik |
| kapal-selam-diesel-ekspor-17 | Type 209/1400 & 214 / KRI Nagapasa (403) | 8 × 64.64 × 15.11 | 6.3 × 65 × 14 | +27% / -1% / +8% | 87 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-diesel-ekor-x-09 | Soryu class | 9.32 × 83.31 × 18.57 | 9.1 × 84 × 17 | +2% / -1% / +9% | 79 | tinggi + antena/tiang naik |
| kapal-selam-diesel-litium-22 | Taigei class | 9.32 × 83.81 × 18.61 | 9.1 × 84 × 17.2 | +2% / 0% / +8% | 91 | tinggi + antena/tiang naik |
| kapal-selam-senyap-nordik-96 | Gotland class | 7.02 × 60 × 14.57 | 6.2 × 60.4 × 13 | +13% / -1% / +12% | 73 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-diesel-ekor-silang-00 | Dolphin II class | 8.8 × 68.27 × 15.59 | 6.8 × 68.6 × 14.5 | +29% / 0% / +8% | 76 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik |
| kapal-selam-diesel-samudra-96 | Collins class | 8.17 × 76.84 × 16.75 | 7.8 × 77.4 × 15 | +5% / -1% / +12% | 86 | tinggi + antena/tiang naik |
| kendaraan-penyelam-16 | SDV Mk 11 (SWCS) | 1.86 × 6.85 × 1.75 | 1.9 × 6.8 × 1.9 | -2% / +1% / -8% | 58 | tinggi acuan perkiraan; awak 6 duduk, 0 berdiri |
| drone-laut-rendah-23 | Magura V5 | 1.55 × 5.8 × 1.49 | 1.5 × 5.5 × 1.5 | +3% / +5% / -1% | 56 |  |
| drone-laut-tinggi-23 | Sea Baby | 2.11 × 6.33 × 2.06 | 2 × 6 × 1.9 | +5% / +5% / +8% | 55 | tinggi + antena/tiang naik |
| kapal-tanpa-awak-cadik-16 | Sea Hunter | 12.1 × 38.99 × 13.08 | 12.2 × 40 × 15 | -1% / -3% / -13% | 107 | tinggi acuan perkiraan |
| drone-selam-besar-23 | Orca XLUUV | 2.55 × 26.17 × 4.12 | 2.6 × 26 × 3.4 | -2% / +1% / +21% | 56 | tinggi + antena/tiang naik |
| drone-selam-kecil-01 | REMUS 100/600 | 0.51 × 1.76 × 0.68 | 0.6 × 1.9 × 0.75 | -15% / -7% / -9% | 47 | lebar di bawah acuan; panjang meleset; tinggi acuan perkiraan |
| drone-selam-luncur-04 | Seaglider / Slocum | 1.2 × 2.8 × 0.75 | 1.2 × 2.8 × 0.9 | 0% / 0% / -17% | 45 | tinggi acuan perkiraan |
| drone-laut-samar-kargo-24 | USV peledak yang disamarkan sebagai kapal kecil bermuatan (Laut Merah) | 2.42 × 7.54 × 2.25 | 2.2 × 7 × 2.6 | +10% / +8% / -13% | 77 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); panjang meleset; tinggi acuan perkiraan |
| drone-selam-nuklir-18 | Poseidon / Status-6 | 2.5 × 24.11 × 2.7 | 2.6 × 24 × 3 | -4% / 0% / -10% | 43 | tinggi acuan perkiraan |
| ruang-kapal-selam-kendali-41 | Zentrale U-boat Type VIIC | 4.77 × 7.66 × 3.51 | 4.7 × 7.6 × 3.4 | +1% / +1% / +3% | 246 | awak 3 duduk, 4 berdiri |
| ruang-kapal-selam-torpedo-41 | Bugraum U-boat Type VIIC | 4.6 × 8.47 × 3.34 | 4.6 × 8.4 × 3.3 | 0% / +1% / +1% | 217 | awak 4 duduk, 3 berdiri |
| ruang-kapal-selam-kendali-modern-04 | Virginia class | 8.21 × 9.37 × 2.55 | 8.2 × 9.3 × 2.5 | 0% / +1% / +2% | 252 | awak 9 duduk, 3 berdiri |
| ruang-kapal-anjungan-42 | Rumah kemudi kapal perusak/penjelajah PD II | 8.21 × 5.41 × 2.65 | 8.2 × 5.4 × 2.6 | 0% / 0% / +2% | 193 | awak 1 duduk, 5 berdiri |
| ruang-kapal-anjungan-modern-15 | Anjungan terpadu fregat modern | 10.62 × 7.28 × 2.75 | 10.6 × 7.4 × 2.7 | 0% / -2% / +2% | 257 | awak 3 duduk, 3 berdiri |
| ruang-kapal-tempur-informasi-10 | Combat Information Center kapal perusak | 11.21 × 10.97 × 2.95 | 11.2 × 11 × 2.9 | 0% / 0% / +2% | 344 | awak 12 duduk, 2 berdiri |
| ruang-kapal-hanggar-43 | Hangar deck Essex class | 20.37 × 27.8 × 6.95 | 20.6 × 27.8 × 7 | -1% / 0% / -1% | 181 | awak 1 duduk, 4 berdiri |
| ruang-kapal-geladak-meriam-05 | Lower gun deck kapal garis (HMS Victory); langit dinaikkan 0,3 m supaya tokoh muat | 14.44 × 14.56 × 2.73 | 14.4 × 14.6 × 2.7 | 0% / 0% / +1% | 177 | awak 3 duduk, 4 berdiri |
| ruang-kapal-mesin-12 | Mesin uap ekspansi tiga tingkat awal abad 20 | 12.29 × 12.29 × 6.35 | 12.4 × 12.4 × 6.4 | -1% / -1% / -1% | 309 | awak 1 duduk, 4 berdiri |
| penjelajah-panel-83 | Ticonderoga class | 19.45 × 172.95 × 42.67 | 16.8 × 173 × 46 | +16% / 0% / -7% | 311 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-panel-00 | Arleigh Burke Flight IIA | 22.23 × 155.25 × 41.39 | 20.4 × 155.3 × 45 | +9% / 0% / -8% | 262 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-panel-23 | Arleigh Burke Flight III | 22.2 × 155.26 × 42.27 | 20.4 × 155.3 × 47 | +9% / 0% / -10% | 265 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-piramida-16 | Zumwalt class | 24.6 × 185.06 × 34.31 | 24.6 × 190 × 39 | 0% / -3% / -12% | 114 | tinggi acuan perkiraan |
| kapal-perusak-bola-radar-09 | Type 45 (HMS Daring) | 22.98 × 152.27 × 43.93 | 21.2 × 152.4 × 53 | +8% / 0% / -17% | 264 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-meriam-sisi-08 | Horizon class | 21.89 × 152.76 × 33.93 | 20.3 × 152.9 × 38 | +8% / 0% / -11% | 233 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-panel-08 | Sejong the Great class | 22.94 × 165.78 × 43.33 | 21.4 × 165.9 × 49 | +7% / 0% / -12% | 279 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-menara-20 | Maya class | 22.7 × 169.77 × 46.37 | 21 × 169.9 × 55 | +8% / 0% / -16% | 268 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-raksasa-20 | Type 055 (Renhai) | 22.47 × 179.85 × 38.61 | 21 × 180 × 52 | +7% / 0% / -26% | 247 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-perusak-persegi-14 | Type 052D (Luyang III) | 19.14 × 156.87 × 37.65 | 17.6 × 157 × 45 | +9% / 0% / -16% | 292 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-serbaguna-12 | FREMM (Aquitaine) | 21.42 × 144.47 × 33.78 | 19.7 × 144.6 × 44 | +9% / 0% / -23% | 228 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-bola-08 | Type 054A (Jiangkai II) | 17.72 × 133.92 × 27.94 | 16 × 134 × 39 | +11% / 0% / -28% | 257 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-ringan-17 | SIGMA 10514 (KRI Raden Eddy Martadinata 331) | 16.12 × 104.91 × 27.36 | 14.2 × 105 × 34 | +14% / 0% / -20% | 232 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-haluan-ganda-22 | PPA Thaon di Revel (KRI Brawijaya 320) | 18.43 × 142.9 × 34.59 | 16.5 × 143 × 42 | +12% / 0% / -18% | 223 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-senyap-25 | Type 26 (City class) | 22.69 × 149.78 × 37.36 | 20.8 × 149.9 × 45 | +9% / 0% / -17% | 234 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-panel-26 | Constellation class | 21.48 × 150.87 × 37.81 | 19.8 × 151 × 46 | +8% / 0% / -18% | 245 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-dua-pulau-28 | F126 (Niedersachsen) | 23.33 × 165.86 × 34.61 | 21.7 × 166 × 46 | +8% / 0% / -25% | 247 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-tanduk-22 | Mogami class | 18.13 × 132.89 × 35.91 | 16.3 × 133 × 42 | +11% / 0% / -15% | 178 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| fregat-piramida-18 | Admiral Gorshkov class | 17.79 × 134.88 × 30.33 | 16 × 135 × 44 | +11% / 0% / -31% | 239 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| korvet-bidang-siluman-09 | Visby class | 10.42 × 72.5 × 18.56 | 10.4 × 72.7 × 20 | 0% / 0% / -7% | 74 | tinggi acuan perkiraan |
| korvet-modular-07 | SIGMA 9113 (KRI Diponegoro 365) | 15.5 × 90.62 × 24.54 | 13 × 90.7 × 27 | +19% / 0% / -9% | 220 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| korvet-serbaguna-07 | Steregushchiy class (Project 20380) | 15.07 × 104.4 × 26.47 | 13 × 104.5 × 32 | +16% / 0% / -17% | 226 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| korvet-ramping-14 | Bung Tomo class (KRI Bung Tomo 357) | 15.01 × 94.92 × 25.14 | 12.7 × 95 × 28 | +18% / 0% / -10% | 242 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| korvet-sungai-10 | Buyan-M class | 11.22 × 74.22 × 18.36 | 11 × 74.1 × 22 | +2% / 0% / -17% | 164 | tinggi acuan perkiraan |
| korvet-piramida-18 | Karakurt class | 11.22 × 66.96 × 21.13 | 11 × 67 × 25 | +2% / 0% / -15% | 173 | tinggi acuan perkiraan |
| kapal-pesisir-trimaran-10 | Independence class LCS | 31 × 127.59 × 28.99 | 31.6 × 127.6 × 38 | -2% / 0% / -24% | 161 | tinggi acuan perkiraan |
| kapal-pesisir-tunggal-08 | Freedom class LCS | 19.6 × 115.35 × 31.36 | 17.6 × 115.3 × 35 | +11% / 0% / -10% | 188 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-cepat-rudal-14 | KCR-60 (KRI Sampari) | 8.34 × 59.77 × 17.61 | 8.1 × 59.8 × 20 | +3% / 0% / -12% | 157 | tinggi acuan perkiraan |
| kapal-cepat-trimaran-21 | Klewang class (KRI Golok 688) | 15.95 × 62.42 × 16.91 | 16 × 62.5 × 18.7 | 0% / 0% / -10% | 107 | tinggi acuan perkiraan |
| kapal-cepat-katamaran-10 | Skjold class | 13.52 × 47.6 × 14.29 | 13.5 × 47.5 × 15 | 0% / 0% / -5% | 77 |  |
| kapal-cepat-tabung-79 | Tarantul class | 10.4 × 56.11 × 17.05 | 10.2 × 56.1 × 19.5 | +2% / 0% / -13% | 161 | tinggi acuan perkiraan |
| kapal-patroli-lepas-pantai-18 | River class Batch 2 | 16.08 × 90.43 × 26.53 | 13.5 × 90.5 × 31 | +19% / 0% / -14% | 200 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-penyapu-ranjau-83 | Tripartite class (KRI Pulau Fani) | 9.09 × 51.48 × 17.94 | 8.9 × 51.5 × 19 | +2% / 0% / -6% | 159 | tinggi acuan perkiraan |
| kapal-tanker-logistik-86 | Henry J. Kaiser class | 31.4 × 206.48 × 43.91 | 29.7 × 206.5 × 52 | +6% / 0% / -16% | 261 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi acuan perkiraan |
| kapal-bantalan-udara-86 | LCAC | 14.24 × 25.64 × 6.6 | 14.3 × 26.8 × 7.6 | 0% / -4% / -13% | 122 | tinggi acuan perkiraan; awak 3 duduk, 2 berdiri |
| kapal-bantalan-udara-raksasa-88 | Zubr class | 25.4 × 55.4 × 19.74 | 25.6 × 57.3 × 21.9 | -1% / -3% / -10% | 127 | tinggi acuan perkiraan |
| perahu-serbu-90 | CB90 (Stridsbåt 90) | 3.76 × 15.79 × 5.5 | 3.8 × 15.9 × 5.6 | -1% / -1% / -2% | 143 | awak 10 duduk, 2 berdiri |
| perahu-karet-tempur-98 | NSW 11 m RHIB | 3.41 × 10.72 × 4.1 | 3.2 × 10.95 × 3.4 | +7% / -2% / +21% | 98 | lebar + bagian yang menjorok (laras/jaring dek/sirip/sekoci/lift); tinggi + antena/tiang naik; awak 6 duduk, 2 berdiri |
