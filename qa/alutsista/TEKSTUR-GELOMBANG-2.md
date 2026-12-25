# Tekstur kelas A: alutsista gelombang 2 dan komponen interior (25 Des 2026)

**1.589 dari 1.589 berkas sudah bertekstur**, tidak ada yang tertahan. Bentuk dan ukurannya tetap, kecuali yang tercantum di "Bentuk yang bergeser". **Tampilan bertekstur ini belum disetujui user.**
Daftar berkas: `tools/forma/massal/belum-25des.tsv`. Gambar semua aset per kelompok: `qa/alutsista/tekstur-gelombang-2/`. Cara kerja: `tools/forma/massal/README.md`.

| Kelompok | Berkas | Ukuran dulu → sekarang (MB) |
|---|---|---|
| Senjata | 299 | 14 → 224 |
| Amunisi | 223 | 6 → 209 |
| Kapal (`laut`) | 303 | 70 → 435 |
| Tank | 113 | 23 → 119 |
| Rudal, radar, antiudara | 114 | 18 → 103 |
| Kendaraan beroda | 98 | 16 → 114 |
| Artileri | 92 | 14 → 91 |
| Pesawat baling-baling | 90 | 21 → 131 |
| Jet | 44 | 9 → 56 |
| Pesawat besar | 39 | 10 → 55 |
| Drone | 34 | 2 → 22 |
| Heli | 34 | 10 → 56 |
| Komponen interior `isi-*` | 106 | 2 → 68 |
| **Jumlah** | **1.589** | **215 → 1.683** |

Isi folder aset bertambah ±1,47 GB; data yang perlu diunduh dari git bertambah ±1,25 GB.

## Yang dicek

- Semua 1.589: tiap GLB memuat gambar tekstur; jumlah, susunan, urutan, dan nama simpulnya sama dengan sebelum ditekstur.
- `cek-sama` (bentuk), `cek-melar` (tekstur tertarik < 1%), dan `cek-kedip` (≤ 0,5%): tidak ada yang gagal di hasil akhir.
- Gambar setiap aset sudah dilihat satu per satu dari satu sudut. Close-up hanya beberapa per kelompok, tidak semuanya.
- Interior bongkar: `cek-isi` pada 136 resep (semua yang dibangun ulang dan punya resep, ditambah contoh acak): semua komponen di dalam kulit. Sisanya tidak dicek ulang.
- Adegan bongkar dengan komponen bertekstur: 6 contoh, susunannya sama, warnanya sedikit lebih terang. Paket komponennya naik dari ±0,2 MB jadi 13–18 MB per adegan; kecilkan dengan `kunci @1024` di `glb.txt`.

## Yang dibetulkan

- 47 tank, 33 artileri, dan 7 rudal: berkas polosnya lebih tua dari generatornya, atau warnanya berkedip. Dibangun ulang dulu, baru ditekstur.
- `meriam-dek-pendek-1780`: lubang dinding dilebarkan 2 cm per sisi (tertutup bingkai).
- Rudal: letak loreng `radar-rantai-panel-rebah-83` dan `pengacau-rantai-tiang-duri-10`, perisai kabin `peluncur-roket-empat-rangka-panjang-52`, dinding silo `rudal-silo-dangkal-80` dan `rudal-pencegat-silo-kerucut-95`.
- 2 kapal pangkalan modern (`kapal-pangkalan-geladak-panggung-17`, `kapal-pangkalan-tangki-21`) yang geladak bajanya terbaca sebagai papan kayu didaftarkan di `GELADAK_BAJA` (`tanam-tekstur.py`).
- `kapal-selam-si-kecil-37`: sumbernya gagal dikompilasi karena garis air tepat di sambungan lambung. Garis airnya dinaikkan 2 cm.
- Tidak ada berkas aset gelombang pertama yang berubah. Tapi beberapa generatornya dan aturan kapal di `tanam-tekstur.py` ikut dibetulkan, jadi kalau aset gelombang pertama nanti dibangun atau ditekstur ulang, hasilnya bisa sedikit beda.

## Bentuk yang bergeser

Aset yang dibangun ulang umumnya bergeser ≤ 9 mm. Yang lebih besar: lift kapal induk 6 cm, `drone-laut-perahu-cepat-biru-24` 3,8 cm, lampu belakang radar traktor 3 cm, garis air `kapal-selam-si-kecil-37` 2 cm, lapisan loreng dua kendaraan ±1,5 cm.
Sekitar 190 kapal tidak dibangun ulang: strip geladaknya beda ≤ 3,8 cm dari hasil generator sekarang, tapi tidak berkedip.

## Kedip kecil (0,1–0,5%), lolos tapi dicatat: 91 aset

Angka = persen gambar yang berkedip di sudut terburuk.

- **amunisi** (1): ranjau-arah-soviet-65 0,18
- **artileri** (9): meriam-jip-amerika-17 0,36, senapan-antitank-beroda-jerman-41 0,23, mortir-jip-spanyol-10 0,21, meriam-truk-slowakia-15 0,21, meriam-rel-putar-soviet-38 0,20, meriam-truk-belanda-93 0,14, mortir-truk-rusia-20 0,13, meriam-truk-turki-18 0,12, howitzer-ringan-afrika-00 0,12
- **besar** (15): pesawat-kepala-negara-90 0,42, pengintai-satu-turboprop-06 0,38, angkut-ringan-hidung-lancip-81 0,35, pengintai-hutan-antena-84 0,32, meriam-terbang-roda-ekor-64 0,18, radar-terbang-hidung-gembung-93 0,13, amfibi-sayap-camar-65 0,13, angkut-penumpang-dua-turboprop-59 0,12, angkut-dua-geladak-55 0,12, radar-terbang-jet-pensil-99 0,11, pengintai-dua-kipas-12 0,11, angkut-kapsul-batang-kembar-62 0,11, patroli-laut-roda-ekor-52 0,10, angkut-jet-dua-mesin-16 0,10, angkut-cerutu-turboprop-57 0,10
- **drone** (1): drone-siluman-berlian-13 0,10
- **heli** (3): heli-laut-perut-perahu-75 0,45, heli-sar-tempur-lima-bilah-05 0,41, heli-radar-perut-95 0,17
- **isi** (3): isi-sel-rudal 0,19, isi-keranjang-menara 0,15, isi-ketel-uap 0,12
- **jet** (2): jet-latih-aerobatik-biru-82 0,44, jet-latih-lumba-putih-88 0,39
- **laut** (9): tongkang-sungai-pendarat-40 0,38, drone-laut-perahu-cepat-biru-24 0,38, kapal-selam-pemasok-gemuk-41 0,19, kapal-induk-pulau-gantung-27 0,18, kapal-selam-tercepat-sepuluh-tutup-69 0,15, kapal-pendarat-dermaga-cerobong-geser-65 0,14, kapal-selam-laut-tengah-inggris-41 0,12, perahu-karet-serbu-85 0,10, kapal-selam-jelajah-dua-meriam-18 0,10
- **roda** (14): mobil-lapangan-indonesia-23 0,23, truk-polandia-roda-enam-68 0,21, truk-jerman-kabin-kotak-76 0,17, truk-ceko-roda-enam-83 0,17, jip-korea-97 0,16, truk-serbaguna-jerman-75 0,13, truk-raksasa-roda-delapan-rusia-04 0,12, truk-jepang-roda-enam-73 0,12, pikap-tempur-amerika-51 0,12, panser-angkut-mesir-86 0,12, panser-angkut-austria-94 0,12, jip-jerman-78 0,12, truk-jerman-berat-40 0,11, truk-prancis-dua-gandar-75 0,10
- **rudal** (4): gelombang-mikro-peti-kemas-piring-19 0,39, radar-truk-bidang-bundar-15 0,25, radar-panel-melintang-kereta-95 0,14, meriam-antiudara-menara-lemari-35mm-90 0,13
- **senjata** (14): senapan-antitank-semi-41 0,31, pistol-mitraliur-rusia-08 0,25, karabin-serbu-hungaria-65 0,19, senapan-serbu-seri-seratus-01 0,17, senapan-serbu-afrika-selatan-80 0,14, senapan-serbu-heliks-88 0,13, senapan-runduk-penerjun-95 0,12, senapan-gentel-magasin-97 0,11, pedang-pendamping-jepang 0,11, bayonet-jarum-segitiga 0,11, senapan-serbu-yugoslavia-70 0,10, senapan-runduk-presisi-rusia-11 0,10, revolver-geser-01 0,10, pistol-mitraliur-kuningan-41 0,10
- **tank** (16): kendaraan-pengintai-laras-tipis-74 0,36, tank-panjang-lebar-45 0,30, tank-kecil-las-bersudut-36 0,25, tank-kilat-laras-besar-97 0,23, robot-tempur-rantai-18 0,22, tank-tempurung-berbaju-88 0,19, tank-gurun-meriam-badan-39 0,17, tank-sedang-lapis-tebal-44 0,16, tank-ringan-berpaku-35 0,15, tank-sedang-imbangan-56 0,14, tank-gajah-selatan-91 0,13, tank-mungil-rumania-37 0,11, tank-kavaleri-pelat-35 0,11, pembawa-peledak-kendali-radio-42 0,11, tank-sedang-berpaku-hungaria-41 0,10, tank-ringan-muka-lereng-43 0,10

## Temuan yang belum dikerjakan (perlu keputusan user)

1. **Gigi rantai menembus spatbor** di banyak kendaraan berantai, sudah ada di bentuk polos yang disetujui. Perkiraan kasar skrip: 211 dari 245 di gelombang 1 dan 89 dari ±111 di gelombang 2. Dipastikan dari dekat pada `tank-tempurung-berbaju-88`, `tank-ringan-berpaku-35`, `tank-gajah-selatan-91`.
2. **Bongkar pesawat gelombang 1 kemungkinan salah kelompok bagian**: urutan simpulnya teracak waktu ditekstur (445 resep memakai urutan itu). Dipastikan pada `angkut-dua-baling-54` dan `amfibi-penolong-53`. Obatnya `tools/forma/massal/urut.py` dengan GLB polos dari riwayat git.
3. **Kedip gelombang 1 yang bertekstur** belum dicek menyeluruh; contoh 24 tank paling tinggi 0,23%.
4. **Kaca depan beberapa truk sebagian tertutup panel badan**, juga dari bentuk aslinya: `meriam-truk-india-21`, `-amerika-20`, `-rusia-20`, `-turki-18`, `meriam-jip-amerika-17`, `mortir-truk-rusia-20`.
