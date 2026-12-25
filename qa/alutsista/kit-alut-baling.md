# kit-alut-baling: pesawat baling-baling, balon, kapal udara

65 benda + 2 interior. Berkas: `tools/forma/kit-alut-baling.mjs` (pustaka bentuk + PD I), `-2` pemburu PD II, `-3` serang/torpedo/tukik, `-4` angkut, glider, ringan, serang modern, `-5` interior, `-6` pengebom PD II.

Cara membaca: ukuran = lebar × panjang × tinggi (m), diukur dari GLB dalam sikap parkir (`sikap`: pesawat beroda ekor mendongak). Selisih terhadap acuan dalam urutan yang sama. Baling-baling ikut diukur, jadi bilah yang tegak bisa menambah tinggi.

| kunci | acuan | ukuran nyata | selisih L/P/T | catatan |
|---|---|---|---|---|
| `monoplane-kawat-15` | Fokker E.III | 9.52 × 7.28 × 2.83 | 0% / +1% / +13% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-tiga-sayap-17` | Fokker Dr.I | 7.19 × 5.84 × 2.94 | 0% / +1% / 0% |  |
| `pemburu-punuk-17` | Sopwith Camel F.1 | 8.53 × 5.83 × 2.81 | 0% / +2% / +8% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-hidung-radiator-17` | SPAD S.XIII | 8.25 × 6.36 × 2.85 | 0% / +2% / +10% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-badan-ikan-17` | Albatros D.V | 9.05 × 7.42 × 3.01 | 0% / +1% / +11% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-hidung-kotak-18` | Fokker D.VII | 8.9 × 7.03 × 2.98 | 0% / +1% / +8% | ujung baling-baling tegak; badan ≤ acuan |
| `pengebom-kain-17` | Gotha G.IV | 23.7 × 12.91 × 4.21 | 0% / +6% / -2% | kelebihan panjang dari laras depan |
| `kapal-udara-raksasa-15` | Zeppelin kelas P (LZ 38 dst.) | 21.72 × 163.4 × 24.43 | +1% / 0% / +2% | bergantung di tanah (gondola di z = 0) |
| `balon-pengamat-16` | Balon tambat Caquot tipe R | 8.26 × 26.5 × 22.73 | 0% / -2% / -1% | berawak, bertambat |
| `pemburu-sayap-lonjong-42` | Supermarine Spitfire Mk IX | 11.2 × 9.6 × 3.96 | 0% / +1% / +3% |  |
| `pemburu-gemuk-43` | Republic P-47D Thunderbolt | 12.36 × 11 × 4.59 | 0% / 0% / +3% |  |
| `pemburu-punggung-tinggi-40` | Hawker Hurricane Mk IIC | 12.18 × 9.91 × 4 | 0% / +1% / 0% |  |
| `pemburu-kanopi-kotak-43` | Messerschmitt Bf 109G-6 | 9.92 × 8.56 × 3.54 | 0% / -4% / +4% |  |
| `pemburu-mesin-bundar-42` | Focke-Wulf Fw 190A-8 | 10.5 × 9.22 × 3.94 | 0% / +3% / 0% |  |
| `pemburu-gurun-41` | Macchi C.202 Folgore | 10.58 × 8.58 × 3.61 | 0% / -3% / +3% |  |
| `pemburu-dagu-besar-41` | Curtiss P-40E Warhawk | 11.38 × 9.78 × 4.05 | 0% / +1% / +8% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-pengawal-44` | North American P-51D Mustang | 11.3 × 9.76 × 4.12 | 0% / -1% / -1% |  |
| `pemburu-badan-kembar-43` | Lockheed P-38J Lightning | 15.84 × 11.78 × 3.85 | 0% / +2% / -2% |  |
| `pemburu-gembung-induk-41` | Grumman F4F-4 Wildcat | 11.58 × 9.17 × 3.63 | 0% / +4% / +1% |  |
| `pemburu-kekar-induk-43` | Grumman F6F-5 Hellcat | 13.04 × 10.17 × 4.62 | 0% / -1% / +5% |  |
| `pemburu-sayap-camar-43` | Vought F4U-1A Corsair | 12.5 × 9.95 × 4.91 | 0% / -2% / +7% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-lincah-induk-40` | Mitsubishi A6M2 Zero | 12 × 9.2 × 3.49 | 0% / +2% / +3% |  |
| `pemburu-ramping-41` | Nakajima Ki-43-II Hayabusa | 10.84 × 9.01 × 3.48 | 0% / +1% / +6% | ujung baling-baling tegak; badan ≤ acuan |
| `pemburu-hidung-runcing-43` | Kawasaki Ki-61 Hien | 12 × 8.82 × 3.61 | 0% / -1% / -2% |  |
| `pemburu-mungil-37` | Polikarpov I-16 tipe 24 | 9 × 6.34 × 3.35 | 0% / +3% / +3% |  |
| `pemburu-timur-sebaris-43` | Yakovlev Yak-9D | 9.74 × 8.68 × 3.57 | 0% / +2% / +5% |  |
| `pemburu-timur-bundar-44` | Lavochkin La-7 | 9.8 × 8.83 × 3.68 | 0% / +3% / +5% |  |
| `pemburu-pengebom-kayu-43` | de Havilland Mosquito FB Mk VI | 16.52 × 12.51 × 4.52 | 0% / 0% / -3% |  |
| `pemburu-berat-torpedo-43` | Bristol Beaufighter TF Mk X | 17.62 × 12.67 × 4.73 | 0% / 0% / -2% |  |
| `pemburu-berat-dua-ekor-40` | Messerschmitt Bf 110C | 16.25 × 12.09 × 3.92 | 0% / 0% / -4% | 266 KB |
| `penukik-sayap-patah-40` | Junkers Ju 87B-2 Stuka | 13.8 × 10.89 × 4.23 | 0% / -2% / +1% | 265 KB |
| `serang-lapis-baja-43` | Ilyushin Il-2M3 | 14.6 × 11.47 × 4.21 | 0% / -2% / +1% | 266 KB |
| `penukik-kapal-induk-42` | Douglas SBD-5 Dauntless | 12.66 × 10.13 × 3.95 | 0% / 0% / -5% |  |
| `torpedo-perut-besar-43` | Grumman TBF-1 Avenger | 16.49 × 12.25 × 4.72 | 0% / -2% / -4% | 262 KB |
| `penukik-bersepatu-41` | Aichi D3A1 | 14.32 × 9.95 × 3.8 | 0% / -2% / -1% | 271 KB |
| `torpedo-tiga-awak-41` | Nakajima B5N2 | 15.51 × 9.8 × 3.89 | 0% / -5% / 0% | 299 KB |
| `pemburu-serangan-khusus-45` | Mitsubishi A6M5 Zero dengan bom 250 kg | 12 × 9.31 × 2.47 | 0% / +3% / 0% | tanpa roda, terbang; alas .475 m |
| `serang-serbaguna-65` | Douglas A-1H Skyraider | 15.25 × 11.88 × 4.87 | 0% / 0% / -3% | 289 KB |
| `torpedo-sayap-ganda-39` | Fairey Swordfish Mk I | 13.87 × 10.82 × 3.79 | 0% / 0% / -3% | 274 KB |
| `angkut-penerjun-42` | Douglas C-47A Skytrain/Dakota | 28.94 × 19.56 × 5.1 | 0% / +1% / -2% | punya interior `-dalam`; 305 KB |
| `angkut-kulit-gelombang-36` | Junkers Ju 52/3m | 29.24 × 19.16 × 4.64 | 0% / +1% / +3% | 352 KB |
| `glider-serbu-43` | Waco CG-4A | 25.5 × 14.8 × 3.69 | 0% / +1% / -4% | hidung terangkat (`hidung` x −1,05) |
| `glider-kayu-43` | Airspeed AS.51 Horsa Mk I | 26.83 × 20.25 × 5.95 | 0% / -1% / 0% |  |
| `kapal-terbang-amfibi-42` | Consolidated PBY-5A Catalina | 31.7 × 19.1 × 6.68 | 0% / -2% / +9% | ujung baling-baling; badan 0%; 323 KB |
| `pengintai-kaki-panjang-41` | Fieseler Fi 156 C-3 Storch | 14.25 × 10.14 × 3.27 | 0% / +2% / +7% | kaki dan kabin sedikit lebih tinggi dari acuan |
| `pengamat-ringan-43` | Piper L-4H Grasshopper | 10.74 × 7.07 × 2.21 | 0% / +4% / +9% | atap kabin ditinggikan supaya kepala kartun muat |
| `pengebom-malam-kayu-41` | Polikarpov Po-2 (U-2VS) | 11.4 × 8.29 × 3.07 | 0% / +1% / -1% |  |
| `latih-cureng-47` | Yokosuka K5Y1 (Cureng, dipakai AURI 1947) | 11 × 8.19 × 3.2 | 0% / +2% / 0% |  |
| `latih-sayap-ganda-39` | de Havilland DH.82A Tiger Moth | 8.94 × 7.52 × 2.72 | 0% / +3% / +1% |  |
| `latih-lanjut-41` | North American T-6 Texan/Harvard | 12.81 × 9.4 × 3.55 | 0% / +5% / -1% |  |
| `serang-dua-ekor-68` | North American OV-10 Bronco (dipakai TNI AU sebagai OV-10F) | 12.22 × 12.65 × 4.45 | 0% / 0% / -4% |  |
| `serang-ekor-t-75` | FMA IA-58A Pucará | 14.52 × 14.82 × 5.24 | 0% / +4% / -2% |  |
| `serang-turbin-04` | Embraer A-29B Super Tucano (dipakai TNI AU) | 11.18 × 11.47 × 3.95 | 0% / +1% / -1% |  |
| `serang-bongkok-09` | Air Tractor AT-802U | 18.06 × 11.23 × 3.98 | 0% / +3% / +2% |  |
| `pengebom-benteng-43` | Boeing B-17G Flying Fortress | 31.61 × 23.26 × 5.64 | 0% / +3% / -3% | punya interior `-dalam`; laras hidung menambah panjang; 433 KB |
| `pengebom-sayap-panjang-44` | Consolidated B-24J Liberator | 33.53 × 21.58 × 5.54 | 0% / +5% / +1% | 356 KB |
| `pengebom-sedang-kembar-43` | North American B-25J Mitchell | 20.6 × 17.05 × 4.87 | 0% / +6% / -2% | kelebihan panjang dari laras; badan +3%; 347 KB |
| `pengebom-raksasa-44` | Boeing B-29A Superfortress | 43.05 × 30.89 × 8.46 | 0% / +2% / 0% | 321 KB |
| `pengebom-malam-43` | Avro Lancaster B Mk III | 31.08 × 22.27 × 6.11 | 0% / +5% / -2% | 365 KB |
| `pengebom-anyaman-40` | Vickers Wellington Mk IC | 26.26 × 20.82 × 5.22 | 0% / +6% / -2% | kelebihan panjang dari laras; badan +1%; 378 KB |
| `pengebom-hidung-kaca-40` | Heinkel He 111H-6 | 22.53 × 16.77 × 3.98 | 0% / +2% / -1% | 300 KB |
| `pengebom-cepat-serbaguna-41` | Junkers Ju 88A-4 | 20.08 × 14.58 × 4.72 | 0% / +2% / -3% | 327 KB |
| `pengebom-cerutu-41` | Mitsubishi G4M1 | 24.89 × 20.71 × 5.1 | 0% / +4% / -2% | 364 KB |
| `pengebom-tukik-kembar-42` | Petlyakov Pe-2 | 17.16 × 12.43 × 3.71 | 0% / -2% / -2% | 269 KB |
| `pengebom-tiga-mesin-37` | Savoia-Marchetti SM.79 | 21.2 × 16.87 × 4.63 | 0% / +4% / +1% | 298 KB |

## Interior

| kunci | berat | isi |
|---|---|---|
| `pengebom-benteng-43-dalam` | 209 KB | meja navigator, konsol gas dan rak kokpit, alas kubah punggung, ruang bom (titian, tali, kerek), pos radio, gantungan kubah perut, dua penembak pinggang dengan rantai peluru, oksigen, parasut |
| `angkut-penerjun-42-dalam` | 139 KB | 26 dudukan lipat (14 titik duduk), kabel statik dengan kait dan tali, lampu merah-hijau dan pegangan di pintu terjun, meja radio, meja peta, peti udara, sekat |

Dilihat dengan `--buka 1` dan dari kamera dalam. Sisi atap-kanan (x negatif) dibuka lewat `r_bukaa_*`; pintu penerjun ada di kiri pesawat (x positif).

## Pemeriksaan

- Kompilasi ketat tanpa galat; tiap benda dilihat dari depan-serong dan belakang-serong.
- Poros: 719 part diperiksa terhadap letak partnya, lalu semua part digerakkan sampai ujung batas dan dipotret (lima pesawat bersenapan tiang diubah lagi sesudahnya dan dipotret ulang di sikap diam).
- Awak: `cek-awak.mjs` 0 dari 65 benda dengan kepala menembus. Sebelum dibetulkan 19 benda.

## Yang masih kurang

- 22 pesawat melebihi batas 260 KB (terberat 433 KB), terutama pengebom berkaca banyak, kulit gelombang, dan anyaman.
- Pengebom benteng: pembidik dan navigator di hidung tidak diberi titik duduk, karena badan kartun tidak muat di sana.
- Kepala awak sudah diukur, tapi tangan dan kaki awak terhadap tongkat, senapan, dan dinding belum.
- Ukuran acuan ditulis dari pengetahuan umum tentang tiap tipe, tidak dicocokkan ulang ke sumber.
- `--padat` (penggabungan part diam) harus dijalankan lagi setiap kali aset dibangun ulang, kalau tidak berkasnya lebih besar sekitar 20%: `node tools/forma/kit-alut-baling.mjs --padat <kunci…>`.
