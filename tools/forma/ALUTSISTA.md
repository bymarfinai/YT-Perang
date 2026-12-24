# Stok alutsista: aturan kerja dan daftar

Permintaan user (24 Des 2026, kata aslinya): "lanjutin untuk semua jenis pesawat, tank, dan seluruh alutsista lainnya … semua jenis / variannya ya sampai varian terbarunya".
Tambahan yang tetap berlaku: "Untuk kendaraan, benteng rumah dll itu yg berhubungan dengan ruang itu detail dengan interior dan akesorisnya lengkap".
Tipe nyata jumlahnya ribuan. Daftar di bawah memilih satu wakil untuk tiap bentuk yang memang berbeda, dari generasi pertama sampai yang terbaru.
Status: **belum disetujui user**. Jangan dipasang ke episode.

## 1. Berkas

| Kit | Isi |
|---|---|
| `alat-perang.mjs` | alat bersama: `badan`, `cangkang`, `sayap`, `sirip`, `baling`, `kakiRoda`, `rudal`, `tulis`, plus semua alat dari `kit-kendaraan-perang.mjs` (`Rakit`, rantai, roda, laras, perabot kabin) |
| `kit-alut-baling.mjs` | pesawat baling-baling PD I sampai sekarang, balon, kapal udara |
| `kit-alut-jet.mjs` | jet tempur dan serang semua generasi |
| `kit-alut-besar.mjs` · `kit-alut-heli.mjs` | pengebom jet, angkut, tanker, radar terbang, patroli, pengintai, drone · helikopter |
| `kit-alut-tank.mjs` | tank, penghancur tank, meriam serbu, kendaraan tempur beroda rantai |
| `kit-alut-roda.mjs` · `kit-alut-artileri.mjs` | panser dan kendaraan beroda ban · meriam tarik dan swagerak |
| `kit-alut-rudal.mjs` · `kit-alut-senjata.mjs` | roket, rudal, radar, pertahanan udara · senjata infanteri, bom, rudal lepas, ranjau |
| `kit-alut-laut.mjs` | kapal permukaan, kapal selam, wahana laut tanpa awak |
| `stok-alutsista.mjs` | gabungan semua `DATA`; dipakai potret, galeri, dan adegan |
| `potret.mjs` | lembar potret banyak benda × banyak sudut, sekaligus mengukur benda dan memeriksa nama part |

Alur: `node tools/forma/<kit>.mjs <kunci…>` → `FORMA=… node tools/forma-build.mjs <kunci>` → `node tools/forma/ringkas-glb.mjs <kunci…>` → `node tools/forma/potret.mjs keluar.jpg --kotak 380 <kunci…>`.

## 2. Aturan mutu (selain PANDUAN-ASET.md)

1. **Ciri khasnya langsung kebaca.** Orang yang paham harus bisa menebak tipe acuannya dari siluet. Tulis 3–5 ciri khas di komentar tiap aset, lalu pastikan semuanya ada: susunan roda, bentuk menara, letak mulut udara, bentuk sayap dan ekor, haluan dan bangunan atas kapal.
2. **Bukan satu cetakan yang diwarnai ulang.** Fungsi bersama boleh dan dianjurkan (lambung, menara, roda), tetapi bentuk utamanya harus ikut tipe acuannya. Varian yang cuma beda peralatan = opsi pada fungsi yang sama.
3. **Ukuran nyata.** Isi `ukuran: [lebar, panjang, tinggi]` dari data tipe acuannya (tanpa antena cambuk; panjang termasuk laras). `potret.mjs` mencetak selisihnya; di atas 5% diperbaiki atau dijelaskan di komentar.
4. **Gaya sama dengan aset yang sudah ada:** cat polos lapuk, bentuk membulat rapi, detail yang kebaca dari jarak menengah. Lihat `jet-tempur-ringan-78`, `tank-sedang-44`, `jip-40`.
5. **Kamuflase** boleh sebagai potongan warna besar pada kulit yang sama (2–3 warna), jangan mencolok. Tanpa lambang negara, nomor, tulisan, bintang, salib, bulatan.
6. **Yang bisa bergerak dipisah** jadi `r_<id>_*` (id huruf/angka kecil saja, tanpa garis bawah) dan ditulis di `gerak` dan `poros`: menara, laras, palka, baling-baling, rotor, kanopi, kemudi, pintu ruang bom, peluncur, radar, roda. Poros harus di engselnya. Bagian yang menempel di part ikut diberi awalan part itu, atau didaftarkan di `anak`.
   Arah: laras mendongak = `x` negatif. Roda: `fl fr rl rr` atau `w0l…`; roda rantai lewat `rantai()` supaya bisa berjalan di medan (`motion/kit/medan.js`).
7. **Ruang yang kelihatan harus berisi.** Semua kaca kokpit/kabin memakai `BENING` (clearglass) dengan isi di baliknya: kursi, kemudi, panel. Kendaraan terbuka berisi lengkap. Isi `titik.duduk` untuk tiap kursi yang terlihat (koordinat ENGINE: x kanan, y atas, z depan = −y Sculta).
   Tank dan kendaraan tertutup: palka berengsel. Interior lengkap (`<kunci>-dalam`) dibuat untuk wakil tiap keluarga, dikerjakan sesudah bagian luarnya selesai.
   Ukuran tokoh: tinggi 1,75 m, kepala + helm lebar 0,46 × dalam 0,56 m; butuh 1,2 m di atas jok.
8. **Menapak di z = 0**, tidak ada yang melayang, tidak ada bagian menembus keluar. Kapal: lunas di z = 0 dan isi `draf`. Pesawat berdiri di atas rodanya. Roket, bom, dan senjata genggam tergeletak atau berdiri wajar.
9. **Berat sesudah diringkas:** senjata genggam dan amunisi ≤ 90 KB, kendaraan dan pesawat ≤ 260 KB, kapal besar ≤ 450 KB. Ulangi benda kembar dengan `K.ulang` (satu bentuk, banyak titik).
10. Kompilasi ketat tanpa galat. Sisi yang berimpit persis pada `cut` ditolak: lebihkan pemotongnya sedikit (≥ 0,02 m).
11. Nama kunci: deskriptif berbahasa Indonesia + dua angka tahun, tanpa merek (`tank-tempur-kotak-79`). `nama` juga begitu. Nama tipe nyata hanya di `acuan`.
12. Kode terbaca: satu fungsi per keluarga bentuk, satu blok per aset, komentar ciri khas dan ukuran.

## 3. Daftar

Tanda ● = sudah ada di stok sebelumnya (`stok-perang.mjs`).

### Pesawat baling-baling (`kit-alut-baling`)
- PD I: Fokker E.III, Fokker Dr.I (tiga sayap), Sopwith Camel, SPAD XIII, Albatros D.V, Fokker D.VII, Gotha G.IV, zeppelin kelas P, balon pengamat berawak.
- Pemburu PD II: Spitfire, Hurricane, Bf 109G, Bf 110, Fw 190, Macchi C.202, P-40, P-51D, P-47, P-38, F4F Wildcat, F6F Hellcat, F4U Corsair, A6M Zero, Ki-43, Ki-61, I-16, Yak-9, La-7, Mosquito, Beaufighter.
- Serang, torpedo, tukik: Ju 87 Stuka, Il-2, SBD Dauntless, TBF Avenger, Swordfish, D3A Val, B5N Kate, pesawat kamikaze (cukup Zero tanpa roda), A-1 Skyraider.
- Pengebom PD II: B-17 dan B-24 (acuan ● `pesawat-pengebom-40an` boleh dilihat, jangan diubah), B-25, B-29, Lancaster, Wellington, He 111, Ju 88, G4M Betty, Pe-2, SM.79.
- Angkut dan lain: C-47, Ju 52, glider Waco CG-4A, glider Horsa, PBY Catalina, Fi 156 Storch, Piper L-4, Po-2, Cureng (Yokosuka K5Y, dipakai AURI 1947), Tiger Moth, T-6 Texan, OV-10 Bronco, IA-58 Pucará, Super Tucano, AT-802U.

### Jet tempur dan serang (`kit-alut-jet`)
- Generasi 1–2: Me 262, Me 163, He 162, Meteor, P-80, F-86, MiG-15, MiG-17, Vampire, Hunter, F9F Panther, F-100, F-104, F-105, F-106, F-8, Lightning, Mirage III, Draken, MiG-19, MiG-21, Su-7.
- Generasi 3–4: F-4, F-5E, A-4, A-6, A-7, F-111, Harrier, Viggen, MiG-23, MiG-25, MiG-27, Su-17/22, Su-24, Su-25, A-10, Jaguar, Tornado, Mirage F1, Mirage 2000, F-14, F-15C, F-16C (● contoh), F/A-18C, MiG-29, MiG-31, Su-27, Hawk 200, Alpha Jet, L-39, AMX.
- Generasi 4,5–5+: F-15EX, F/A-18F Super Hornet, EA-18G, F-16V, Typhoon, Rafale, Gripen E, Su-30MKI, Su-33, Su-34, Su-35S, MiG-35, J-10C, J-11B/J-16, JF-17, F-2, Tejas, T-50/FA-50, KF-21, F-22, F-35A, F-35B (kipas angkat terbuka), Su-57, Su-75, J-20, J-35, KAAN, J-36 (tiga mesin tanpa ekor).

### Pesawat besar dan drone (`kit-alut-besar`)
- Pengebom jet: Canberra, Il-28, B-47, B-52H, B-58, Vulcan, Victor, Tu-95, Tu-22M3, Tu-160, B-1B, B-2, B-21, Xian H-6K, F-117, XB-70.
- Angkut: C-119, C-130H, C-130J, C-141, C-5, C-17, An-12, An-22, An-124, Il-76, A400M, C-390, C-27J, C-295, CN-235, Y-20, Transall C-160.
- Khusus: KC-135, KC-46, A330 MRTT, E-3, E-2D, E-7, A-50, KJ-500, P-3C, P-8A, Tu-142, AC-130, EC-130H, U-2, SR-71, RC-135, E-6B, Boeing 737-2X9 Surveiller, WC-135.
- Drone: MQ-1, MQ-9, RQ-4, RQ-170, X-47B, MQ-25, MQ-28, TB2, TB3, Akinci, Kizilelma, Anka, Wing Loong II, CH-4, Orion, S-70, Heron, Hermes 900, Shahed-136, Lancet, Switchblade 300/600, Harop, RQ-7, RQ-11, ScanEagle, quadcopter FPV peledak, quadcopter penjatuh granat, heksakopter berat, MQ-8 Fire Scout, Black Hornet, drone kargo, gerombolan drone di rak peluncur.

### Helikopter (`kit-alut-heli`)
Fl 282, R-4, Bell 47 (tandu di sisi), H-19, H-34, ● UH-1, OH-6, OH-58D, AH-1G, AH-1Z, UH-60, MH-60 (pipa isi bahan bakar), AH-64A, AH-64E, CH-46, CH-47F, CH-53E/K, CH-54, Mi-4, Mi-2, Mi-8/17, Mi-24/35, Mi-28N, Mi-26, Ka-27, Ka-52, Alouette III, Gazelle, Puma/Cougar, Lynx, AW101, NH90, Tiger, Bo 105, H145M, Bell 412, Fennec, AW139, Z-10, Z-19, Z-20, Rooivalk, LCH Prachand, Dhruv, T129, V-22 (rotor bisa ditegakkan), MV-75 Valor, S-97/SB-1.

### Tank dan kendaraan rantai (`kit-alut-tank`)
- PD I: ● Mark IV, FT-17, A7V, Whippet, Saint-Chamond, Schneider CA1.
- Antarperang dan PD II: Vickers 6-ton/T-26, BT-7, T-28/T-35 (menara banyak), Pz I, Pz II, Pz III, Pz IV, Panther, Königstiger, Maus, StuG III, Hetzer, Jagdpanther, Jagdtiger, Marder III, KV-1, KV-2, IS-2, T-34/76, T-34/85, T-60, SU-85, SU-152, Matilda II, Crusader, Churchill, Cromwell, Comet, M3 Lee, Sherman Firefly, Sherman penyapu ranjau, M10, M18, M26, M24, Chi-Ha, Ha-Go, Char B1, Somua S35, R35, M13/40, Universal Carrier, tank peledak kendali Goliath.
- Perang Dingin: T-54/55, T-62, T-64, T-72, T-80, T-10, PT-76, M41, M48, M60, M103, M551, Centurion, Chieftain, Conqueror, AMX-13, AMX-30, Leopard 1, Strv 103, Type 59, Type 74, Merkava 1, Scorpion, Pz 61, OF-40, TAM.
- Modern: M1, M1A2 SEPv3, AbramsX, Leopard 2A4, Leopard 2A7V, Leopard 2A8, KF51, Challenger 2, Challenger 3, Leclerc XLR, Ariete, T-72B3, T-80BVM, T-90M, T-14, BMPT, Type 96, Type 99A, ZTQ-15, Type 90, Type 10, K1A2, K2, Merkava 4M, Arjun, Al-Khalid, Altay, Harimau (Pindad/FNSS), M10 Booker, T-72 berkandang antidrone ("tank kura-kura"), robot tempur rantai (Uran-9, THeMIS).
- Pengangkut dan tempur infanteri: M113, M113 dengan pelindung samping (ACAV), M2 Bradley, AAV7, AMPV, BTR-50, BMP-1, BMP-2, BMP-3, BMD-4, T-15, MT-LB, Marder 1A3, Puma, Lynx KF41, Warrior, Ajax, CV90, K21, Type 89, ZBD-04, Namer, Bv 206, VBTP rantai Jepang PD II, Dardo.
- Teknik: jembatan lipat, derek pemulihan (M88), buldoser lapis baja D9, penyapu ranjau, pelontar tali peledak.

### Beroda ban (`kit-alut-roda`)
Mobil lapis baja Rolls-Royce 1914, BA-10, BA-64, Sd.Kfz. 222, Sd.Kfz. 234/2, Sd.Kfz. 251 dan 250 (setengah rantai), ● panser roda enam, M8 Greyhound, Daimler Dingo, Ferret, Saladin, Saracen, V-150, V-300, AML-90, EBR, BRDM-2, BTR-152, BTR-40, BTR-60, BTR-80, BTR-82A, Bumerang, LAV-25, Stryker, Stryker Dragoon, Boxer, Patria AMV, Pandur II/Cobra 8×8, VBCI, Griffon, Jaguar EBRC, AMX-10RC, Centauro 2, B1, Rooikat, Ratel, Type 16, ZBL-08, ZTL-11, Fuchs, Fennek, Eitan, Anoa, Badak, Tarantula, VAB, Panhard VBL, Casspir, MRAP Cougar, MaxxPro, M-ATV, Bushmaster, Foxhound, JLTV, Humvee polos, Humvee lapis baja bermenara, Humvee rudal TOW, Komodo, Maung, Tigr, Typhoon-K, Kübelwagen, Schwimmwagen, Dodge WC, Land Rover (Pink Panther), UAZ-469, GAZ-66, Pikap bersenapan mesin berat, pikap bermeriam ZU-23, pikap roket, Motor trail militer, ATV/buggy (DPV, MRZR), sepeda lipat payung, GMC CCKW, Opel Blitz, ZIS-5/6, DUKW, Reo M35, Ural-4320, KamAZ, MAN HX, HEMTT, MTVR, truk tangki, truk bengkel, truk komando berantena, pengangkut tank (M1070), jembatan ponton beroda, kendaraan jihandak dan robotnya, pemancar jammer, sepeda motor NSU Kettenkrad, traktor meriam Sd.Kfz. 7, kereta lapis baja (lokomotif + gerbong meriam).

### Meriam (`kit-alut-artileri`)
- Tarik: Meriam 75 mm 1897, FK 96, Big Bertha 42 cm, M1 240 mm, sFH 18, leFH 18, ML-20, M-30, ZiS-3, 25-pdr, M101, M114, M1 155 "Long Tom", Pak 36, Pak 40, 6-pdr, 17-pdr, 88 mm Flak 36, Bofors 40 mm, Flakvierling 38, Oerlikon 20 mm, M2 empat laras (M45), ZU-23-2, KS-19, S-60, D-20, D-30, M-46, 2A65, M102, M119, M198, M777, FH-70, TRF1, G5, FH-2000, KH-179, LG1, meriam gunung bongkar pasang, meriam tanpa tolak balik (M40, B-10), mortir 81/120/240 mm, mortir PD I "Minenwerfer", meriam pantai kasemat, Rheinmetall GDF 35 mm.
- Swagerak: Bishop, M7 Priest, Sexton, Wespe, Hummel, Karl-Gerät, SU-76, ISU-152, M12, M40, M107/M110, M109A2, M109A7, M1299, Paladin PIM cukup satu, 2S1, 2S3, 2S5, 2S7, 2S9, 2S19, 2S35, 2S4 mortir 240, AS-90, PzH 2000, RCH 155, K9, Krab, Panzerhaubitze Swiss M109 dilewati, Type 75, Type 99 (Jepang), PLZ-05, CAESAR, Archer, ATMOS, G6, Zuzana 2, Dana, Bohdana, Mk 19/120 mm mortir swagerak (Stryker MC, NEMO), M50 Ontos.

### Roket, rudal, radar, pertahanan udara (`kit-alut-rudal`)
- Roket: Nebelwerfer 41, Katyusha BM-13, Land Mattress, Calliope, BM-21, BM-27, BM-30, Tornado-S, TOS-1A, RM-70, M270, HIMARS, ASTROS II, K239 Chunmoo, Pinaka, PHL-03/PHL-16, WM-80, WS-2, R-Han 122 (Indonesia), Teruel, LRSVM.
- Balistik dan jelajah darat: V-1 di rel, ● V-2, Honest John, Redstone, Scud-B (9P117), Tochka-U, Iskander-M, Oreshnik/RS-26, Topol-M, Yars, Satan II (silo), Minuteman III (silo), Peacekeeper, Pershing II, Lance, ATACMS/PrSM, GLCM Tomahawk, Typhon, Dark Eagle, DF-21D, DF-17, DF-41, DF-5, Hwasong-17, Hwasong-18, Agni-V, Shaheen, Fateh-110, Khorramshahr, BrahMos darat, Neptune, NSM pantai, Bastion-P, Bal.
- Pertahanan udara rudal: Nike Hercules, Hawk, Patriot (peluncur, radar, pos kendali), THAAD, NASAMS, IRIS-T SLM, SAMP/T, Iron Dome, David's Sling, Arrow 3, Rapier, Roland, Crotale, Mistral pada kendaraan, Stormer Starstreak, Avenger, M-SHORAD, S-75, S-125, S-200, 2K12 Kub, 9K33 Osa, Strela-10, Buk-M2, Tor-M2, S-300V, S-300PMU, S-400, S-350, S-500, HQ-9, HQ-17, KS-1, Akash, KM-SAM, laser antidrone (Iron Beam/DE M-SHORAD), senapan pengacau drone.
- Meriam antiudara swagerak: Wirbelwind, Ostwind, M16 half-track, M42 Duster, ZSU-57-2, Shilka, M163, Gepard, Tunguska, Pantsir-S1, Skyranger 30, Type 87, PGZ-09, C-RAM.
- Radar: Chain Home (menara), Würzburg, Freya, SCR-270, P-18, P-37, AN/TPS-43, Giraffe, AN/TPY-2, Nebo-M, radar pencari artileri (AN/TPQ-36), pengacau Krasukha-4, terminal satelit lapangan, alat dengar pesawat 1930-an ("telinga raksasa").

### Senjata infanteri dan amunisi (`kit-alut-senjata`)
- Pistol: Luger P08, M1911, Mauser C96, Webley, TT-33, P38, Makarov, Beretta 92, Glock 17, Desert Eagle, SIG P320, Pindad P-1/G2, Nagant M1895, pistol suar.
- Pistol mitraliur: MP 18, MP 40, Thompson, Sten, PPSh-41, M3 Grease Gun, Owen, Uzi, MP5, P90, MP7, Vector, Pindad PM2.
- Senapan: Lee-Enfield, Mauser K98k, Mosin-Nagant, Springfield M1903, Arisaka 99, Lebel, M1 Garand, M1 Carbine, SVT-40, Gewehr 43, StG 44, SKS, AK-47, AKM popor lipat, AK-74M, AK-12, M14, M16A1, M4A1, HK416, FN FAL, G3, G36, FAMAS, Steyr AUG, L85A2, SCAR-H, Tavor X95, Galil, INSAS, Type 95, QBZ-191, K2, XM7, Pindad SS1, Pindad SS2.
- Runduk: Mosin PU, K98 ZF42, SVD, M24, L115A3, Barrett M82, M200, CheyTac cukup satu, Pindad SPR-2, Steyr SSG.
- Gatling dan senapan mesin: Gatling 1862, Maxim beroda, MG 08, Vickers, Lewis, BAR, Bren, DP-28, MG 34, MG 42, M1919, M2 tripod, PKM, RPK, M60, FN MAG, Minimi, M134 Minigun, DShK, Kord, KPV, Negev, senapan mesin 1890-an Hotchkiss.
- Lempar dan tembak roket: granat Mk 2, stielhandgranate, Mills, F1, RGD-5, M67, granat asap, granat kejut, senapan granat M79, M203, MGL, Mk 19, AGS-17, bazooka, Panzerschreck, Panzerfaust, PIAT, RPG-2, RPG-7, LAW, AT4, Carl Gustaf, NLAW, Javelin, TOW tripod, Kornet tripod, Milan, Spike, Igla, Stinger, Strela-2, Starstreak tiga tabung, Mistral, penyembur api M2, Flammenwerfer 35, RPO-A.
- Tajam dan kuno: bayonet, pisau komando, kelewang, parang, golok, mandau, rencong, keris (● genggam-keris), pedang perwira, katana, tombak, panah dan busur, busur silang, senapan lontak, flintlock, meriam lela/rentaka, bambu runcing (● genggam), perisai, tameng huru-hara.
- Bom dan peluru: peluru kaliber kecil berbanding (deretan), peluru meriam 105/125/155 mm, bom 250 kg PD II, bom 500 lb Mk 82, bom Mk 84, bom tandan, napalm, bom kedalaman, Tallboy, Grand Slam, MOAB, FAB-1500 bersayap luncur, JDAM, Paveway, SDB, GBU-57, GBU-28, bom layar parasut, Little Boy, Fat Man, Tsar Bomba, B61, hulu ledak MIRV di bus.
- Rudal lepas: AIM-9L, AIM-9X, AIM-120, AIM-7, AIM-54, Meteor, IRIS-T, R-73, R-77, R-37, PL-15, Hellfire, Maverick, HARM, Harpoon, Exocet, Tomahawk, Storm Shadow, Taurus, JASSM, LRASM, NSM, Kh-31, Kh-101, Kh-47M2 Kinzhal, Kalibr, P-800, BrahMos, Zircon, Moskit, Martel dilewati, V-1 (di kit rudal), ● torpedo, torpedo ringan Mk 46, torpedo berat Mk 48, roket FFAR dan tabungnya, tabung meriam 20 mm.
- Ranjau dan rintangan: ranjau laut bertanduk, ranjau dasar laut, ranjau lompat S-mine, ranjau Teller, Claymore, PFM-1 "kupu-kupu", TM-62, bom pinggir jalan (jeriken), detektor ranjau, robot penjinak, kotak peledak (plunger), tali peledak dan TNT.

### Laut (`kit-alut-laut`)
- Kuno dan peralihan: trireme, jung perang, lancaran/ghali Nusantara, pinisi bersenjata, kapal penempuh garis 74 meriam, fregat layar (USS Constitution), kapal kura-kura Korea, kapal besi Monitor dan Virginia, kapal uap roda samping.
- 1900–1918: Dreadnought, kapal tempur jelajah Seydlitz, penjelajah lindung Emden, kapal perusak PD I, kapal penyamar Q-ship, U-9, U-35, HMS Furious cukup dilewati.
- PD II: Bismarck, Tirpitz (kamuflase), Yamato, Iowa, Hood, Warspite, Prinz Eugen, Admiral Graf Spee, Takao, Belfast, Indianapolis, Fletcher, Tribal, Fubuki/Yukikaze, korvet Flower, De Ruyter 1935, Essex, Akagi, Yorktown, Ark Royal, kapal induk pengawal Casablanca, PT boat, S-boat, LST, LCT, LCM, ● LCVP, Liberty, kapal rumah sakit, kapal tunda pelabuhan, U-boat VIIC, Type XXI, Gato, I-400, Ko-hyoteki, Kaiten, Seehund, X-craft, Chariot (torpedo manusia).
- Perang Dingin: Forrestal, Enterprise, Hermes/Invincible, Kiev, Kresta/Slava, Kirov, Sverdlov (KRI Irian), Sovremenny, Udaloy, Krivak, Oliver Hazard Perry, Leander/Van Speijk, Parchim, Komar, Osa, La Combattante, Boghammar, PBR, Swift, ● Whiskey, Nautilus, Foxtrot, Kilo, Typhoon, Oscar II, Akula, Alfa, Los Angeles, Ohio, Type 209 (Cakra), Victor III, Trieste (batiskaf).
- Modern: Nimitz, Gerald R. Ford, Charles de Gaulle, Queen Elizabeth, Kuznetsov, Liaoning/Shandong, Fujian, Vikrant, Izumo, Trieste LHD, America, Wasp, Mistral, Type 075, Canberra, San Antonio, Makassar (LPD Indonesia), Arleigh Burke IIA, Arleigh Burke III, Ticonderoga, Zumwalt, Type 45, Daring cukup satu, Horizon, FREMM, Sejong, Maya, Type 055, Type 052D, Type 054A, Martadinata (SIGMA 10514), PPA (Brawijaya), Type 26, Constellation, F126, Mogami, Gorshkov, Steregushchiy, Visby, Diponegoro (SIGMA 9113), Bung Tomo, Buyan-M, Karakurt, Independence LCS, Freedom LCS, KCR-60, Klewang, Skjold, kapal patroli lepas pantai, kapal rudal cepat Tarantul, penyapu ranjau Tripartite, LCAC, Zubr, CB90, RHIB, kapal tanker logistik, Virginia, Seawolf, Columbia, Astute, Vanguard, Barracuda, Triomphant, Yasen-M, Borei-A, Belgorod, Type 093, 094, 039C, Scorpène, Type 212, 214/Nagapasa, Soryu, Taigei, Gotland, Dolphin, Collins, pengangkut penyelam SDV.
- Tanpa awak: Magura V5, Sea Baby, Sea Hunter, Orca XLUUV, REMUS, Sea Glider, drone kapal peledak berbalut kargo, Poseidon.

## 4. Hasil (24 Des 2026): 1.127 aset, belum disetujui user

| Halaman | Kit | Jumlah |
|---|---|---|
| Udara | `jet` 80, `baling` 65, `besar` 52, `heli` 49, `drone` 34 | 280 |
| Darat | `tank` 136, `roda` 97, `artileri` 89 | 322 |
| Laut | `laut` 180 (171 kapal/wahana + 9 ruang kapal) | 180 |
| Senjata | `senjata` 149, `rudal` 124, `amunisi` 72 | 345 |

28 di antaranya punya berkas interior sendiri (`<kunci>-dalam.glb`). Rincian tiap kit (kunci, acuan, ukuran, yang dilewati) di `qa/alutsista/<kit>.md`.

**Alat**
- Daftar gabungan: `stok-alutsista.mjs` (`STOK`, `ASAL`). Halaman lihat-lihat: `gudang-aset.mjs --stok alutsista --kit <kit,kit> --out dist/<nama>`.
- Kepala awak menembus atap/dinding: `cek-awak.mjs <folder dist>`. Hasil terakhir 0 di semua kit. Yang diukur **hanya kepala dan helm**; badan, tangan, dan kaki baru dilihat dari contoh foto.
- Pose duduk: `tools/tripo/beku-tentara.cjs … --duduk-alutsista`, dijalankan ulang kalau ada gaya duduk baru.

**Yang belum pas**
- Ukuran dan bentuk dari pengetahuan umum, tanpa cek sumber. Jenis terbaru dan purwarupa adalah perkiraan.
- Selisih ukuran di atas 5% ada di puluhan aset (umumnya tinggi, karena antena atau senapan di atap ikut terukur); alasannya di catatan kit.
- Selain wakil yang punya interior, kendaraan lapis baja dan kapal besar pejal di dalam.
- Tangan awak belum memegang setir atau tuas. Senjata genggam belum diuji di tangan tokoh.
- Batas gerak kapal baru dipotret terinci untuk sebagian.
- Beberapa berkas sedikit di atas 260 KB.
- `sikap` (pesawat roda ekor) baru dikenal halaman lihat-lihat, belum `medan-tempur.mjs`. Satu benda hanya boleh punya satu pasang rantai yang berjalan.

**Awas:** jangan mengimpor semua `kit-*.mjs` sekaligus. Beberapa kit lama (rias episode) langsung menulis ke `episodes/` dan `assets/` saat diimpor. Impor hanya `kit-alut-*`, atau pakai `stok-alutsista.mjs`.

## 5. Tambahan: alutsista China (permintaan user 24 Des 2026)

Yang sudah ada sebelumnya tidak dibuat ulang: J-10C, J-16, J-20, J-35, J-36, JF-17, Y-20, KJ-500, H-6K, Z-10, Z-19, Z-20, Wing Loong II, CH-4B, DF-5/17/21D/41, HQ-9, HQ-17A, KS-1/HQ-12, PL-15, PGZ-09, PHL-03, PHL-16, WM-80, WS-2, Type 59-II, 96A, 99A, Type 15, ZBD-04A, ZBL-08, ZTL-11, PLZ-05, QBZ-95, QBZ-191, Liaoning/Shandong, Fujian, Type 075, 055, 052D, 054A, 093, 094, 039C.
Salinan persis tipe Soviet yang sudah ada juga dilewati: J-5, J-6, H-5, HQ-2, Type 54 (TT-33), Type 69 RPG, D-20, M-46, M-30, Osa/Type 021.

| Kit | Daftar |
|---|---|
| `kit-alut-jet-4` | J-7E/G (sayap delta ganda), J-8II, J-15T, J-15D, J-16D (pod pengacau), J-20S dua awak, J-50 (sayap lambda tanpa ekor), JH-7A, Q-5, JL-8/K-8, JL-9, JL-10/L-15 |
| `kit-alut-baling-7` | CJ-6, Y-5/An-2 |
| `kit-alut-besar-5` | Y-7, Y-8, Y-9, KJ-200, KJ-600, KJ-2000, KJ-3000, YY-20 tanker, KQ-200, Y-9 pengacau, H-6N + rudal balistik udara, AG600 |
| `kit-alut-drone-4` | GJ-11, GJ-21 (versi kapal), CH-7, CH-5, CH-3, CH-9, Wing Loong I, Wing Loong 3, WZ-7, WZ-8, WZ-9, WZ-10, TB-001, BZK-005, Jiu Tian (induk drone), FH-97A, dua drone tempur pendamping parade 2025, CH-901, ASN-301, truk peluncur kawanan drone, robot serigala |
| `kit-alut-heli-8` | Z-8, Z-18, Z-9, Z-11, Z-15/AC352, Z-20F laut, Z-20T serbu, Z-21 |
| `kit-alut-tank-7` | Type 62, Type 63A, Type 69, Type 79, Type 80/88, Type 96B, Type 98, VT-4, ZTZ-100, kendaraan pendamping Type 100, ZTD-05, ZBD-05, ZBD-03, ZBD-86, ZSD-63, ZSD-89 |
| `kit-alut-roda-6` | ZSL-92, ZSL-92 meriam 105 (PTL-02), ZFB-05, Mengshi EQ2050, CSK-181, Mengshi generasi 3, BJ212, Jiefang CA-30, EQ240/Dongfeng, SX2190, Lynx CS/VP4, VP11, CJ-750 bersespan, truk WS2400 angkut |
| `kit-alut-artileri-3` | PCL-181, PCL-171, PCL-161, PCL-09, PLZ-07, PLZ-89, PLZ-45, PLL-09, PLL-05, PLL-01, AH4, mortir PP-87, PP-89, W99, meriam 37 mm kembar Type 65 |
| `kit-alut-rudal-6` | Balistik: DF-2, DF-3A, DF-4, DF-5C, DF-11A, DF-15B, DF-16, DF-26, DF-31, DF-31AG, DF-31BJ, DF-61. Jelajah/pantai: CJ-10, CJ-100/DF-100, YJ-62, YJ-12B, YJ-18B. Antiudara: HQ-6, HQ-7B, HQ-11, HQ-16, HQ-19, HQ-20, HQ-22, HQ-29, HQ-9C, FK-2000, FB-10, LD-2000, laser LY-1, OW5, PGZ-95, Type 80, Type 625. Radar: JY-26, JY-27A, YLC-8B, SLC-7. Roket: Type 63 tarik 107 mm, PHL-81, PHZ-89, PHL-11, SY-400, penebar ranjau PHL-84 |
| `kit-alut-senjata-5` | Kuno: jian, dadao, guandao, chu-ko-nu, tombak api, meriam tangan. Senapan: Hanyang 88, Type 56 (bayonet lipat), Type 63, Type 81, QBZ-03, QBZ-95-1, QBU-88, QBU-10, QBU-191, CS/LR4, QTS-11. Mesin: ZB-26, Type 67, QJY-88, QJB-95, QJB-201, QJY-201, QJZ-89, QJZ-171. Genggam: Type 64, QSZ-92, QSW-06, Type 79, QCW-05, QCQ-171. Pelontar: Type 67 bertangkai, QLZ-87, QLZ-04, QLG-10, QLU-11, PF-89, PF-97, PF-98, DZJ-08, HJ-73, HJ-8, HJ-9, HJ-12, QW-2, FN-6 |
| `kit-alut-amunisi-3` | Udara ke udara: PL-5, PL-8, PL-10, PL-11, PL-12, PL-17. Udara ke darat/kapal: YJ-83K, YJ-91, YJ-12, YJ-15, YJ-17, YJ-19, YJ-20, YJ-21, KD-63, KD-88, CJ-20, AKD-10. Laut/nuklir: JL-1, JL-2, JL-3, JingLei-1, bom atom 1964, bom hidrogen 1967. Bom: LS-6, LT-2, GB-6. Torpedo: Yu-6, Yu-7, Yu-8, Yu-10. Ranjau: Type 69, Type 72 |
| `kit-alut-laut-10` | Kuno: kapal harta Zheng He, kapal menara louchuan, jung perang. Awal: Dingyuan, Zhiyuan, Zhongshan, Ning Hai. Kapal perang: 051, 051C, 052, 052B, 052C, 053H, 053H3, 054, 054B, 056A, 022, 037, 082II. Amfibi: 071, 072A, 073A, 076, 726, tongkang pendarat Shuiqiao. Bantu: 901, 903A, 920, 815A, penjaga pantai 12.000 ton, kapal nelayan milisi. Selam: 032, 035, 039, 039A, 091, 092, 093B, 095 dan 096 (perkiraan). Tanpa awak: JARI, JARI-A, HSU-001, AJX-002, HSU-100 |
