# Inventaris aset 060–077

Disusun 31 Des 2026 dari tabel adegan di `docs/NASKAH-060-062.md`, `docs/NASKAH-063-070.md`, dan `docs/NASKAH-071-077.md`.
Ini daftar saja: belum ada aset yang dibuat atau diubah. Kalau sebuah aset sudah jadi, ubah keadaannya di sini di commit yang sama.

**Arti keadaan**
- **Siap**: bentuknya cocok, bisa langsung dipakai.
- **Perlu turunan**: asetnya ada, tapi butuh versi lain (rusak, cat polos, baju lain). Dibuat dengan kunci baru lewat `dariStok()`; stok aslinya tidak diubah.
- **Mendekati**: ada yang mirip, tapi bukan bendanya. Bisa untuk bidikan jauh.
- **Belum ada**: harus dibuat.

**Cara mengecek:** benda yang ditulis siap sudah dipotret dan dilihat dari dua sudut (`qa/inventaris-060-077/`), belum dicoba di dalam adegan. Tokoh, pasukan, suara, dan gerak dicocokkan dari daftar dan pengaturannya, belum dilihat atau didengar satu-satu.

## 1. Ringkasan

154 kebutuhan: **137 siap**, **4 perlu turunan**, **7 mendekati**, **6 belum ada**. Satu baris bisa berisi beberapa benda, dan kebutuhan yang sama di dua episode dihitung dua kali.

| Episode | Siap | Turunan | Mendekati | Belum |
|---|---|---|---|---|
| 060 · Selat Sunda | 9 | 0 | 0 | 0 |
| 061 · Kapal nelayan Krait | 8 | 0 | 0 | 0 |
| 062 · Kapal selam Growler | 5 | 0 | 1 | 0 |
| 063 · Pardo's Push | 8 | 0 | 0 | 0 |
| 064 · Kapal selam Thrasher | 4 | 1 | 0 | 1 |
| 065 · Dua B-17 yang menempel | 5 | 0 | 0 | 0 |
| 066 · Lanzerath Ridge | 11 | 0 | 0 | 0 |
| 067 · USS William D. Porter | 6 | 0 | 1 | 2 |
| 068 · Saburō Sakai | 8 | 0 | 0 | 0 |
| 069 · Pengepungan Jadotville | 8 | 0 | 1 | 0 |
| 070 · Kapal Tujuh Provinsi | 6 | 1 | 4 | 1 |
| 071 · Dokter gigi Ben Salomon | 9 | 0 | 0 | 0 |
| 072 · Hudner dan Brown | 8 | 0 | 0 | 0 |
| 073 · Bat 21 dan kode golf | 12 | 0 | 0 | 0 |
| 074 · USS Samuel B. Roberts | 4 | 2 | 0 | 2 |
| 075 · Pesawat kargo di Baghdad | 6 | 0 | 0 | 0 |
| 076 · Pos Keating | 11 | 0 | 0 | 0 |
| 077 · Scott O'Grady | 9 | 0 | 0 | 0 |

**Ditulis kurang di naskah, ternyata sudah ada:** kapal Perth (060), kayak lipat (061), jip (066), lampu isyarat (067), ranjau bertanduk (074), kawat berduri (075), Apache (076), peluncur rudal rantai (077).

## 2. Yang dibuat sekali untuk beberapa episode

Diurutkan dari yang paling banyak dipakai.

| Kebutuhan | Dipakai di | Cara |
|---|---|---|
| Peta kertas | 16 episode: semua kecuali 062 (tanpa peta) dan 071 (sudah ada) | satu pola di `kit-peta-cerita`, beda garis pantai dan titik |
| Kokpit dari dalam | 5: 063, 068, 072, 075, 077 | sudah dibuat, kelimanya memakai `alat-kokpit.mjs` |
| Ruang sempit di kapal | 5: 061, 062, 064, 070, 074 | lima ruang berbeda; pipa, tangga, palka, dan pintu kedap dibuat sekali |
| Jarum bensin dan ketinggian dari dekat | 5: 063, 065, 068, 075, 077 | sudah dibuat: `jam-panel-bensin`, `jam-panel-ketinggian`; kelima kokpit juga punya jarum yang bergerak |
| Penerbang jet: helm keras, masker, tali parasut | 3: 063, 073, 077 | satu tokoh, dua zaman helm |
| Bangkai pesawat di darat | 2: 065, 072 | turunan pesawatnya masing-masing |
| Baju nelayan Asia dan caping untuk laki-laki | 2: 061, 073 | satu dasar, dua warna; dasarnya sudah dibuat di 061 (`nelayanSamaran`) |
| Botol air | 2: 069, 073 | satu benda, sudah dibuat |

## 3. Yang khusus satu episode dan jadi pusat cerita

Tanpa benda ini episodenya sulit dibuat:

- 060: Houston cat polos (sudah dibuat)
- 061: kapal Krait, luar dan dalam (sudah dibuat)
- 062: Growler haluan bengkok (sudah dibuat)
- 063: Phantom dengan kait ekor (sudah dibuat)
- 064: geladak Thrasher dan celah di bawahnya
- 065: dua B-17 yang saling menancap (sudah dibuat)
- 066: lubang perlindungan bersalju (sudah dibuat) dan penerjun Jerman
- 067: kursi roda
- 069: penjaga perdamaian 1961
- 071: isi tenda bedah (sudah dibuat)
- 072: Corsair patah (sudah dibuat)
- 073: sampan (sudah dibuat)
- 074: dinding retak dan kabel baja
- 075: pesawat kargo sayap robek (sudah dibuat)
- 076: bangunan pos, lembah, dan denah pos (sudah dibuat)
- 077: F-16 terbelah (sudah dibuat)

068 bergantung pada kokpitnya (lihat bagian 2); 070 bisa jalan dengan aset yang ada, kecuali Dornier Wal dan ruang awak kapal.

## 4. Rincian per episode

### 060 · Selat Sunda

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Kapal Perth | Siap | `penjelajah-selat-sunda-39`: ini memang Perth, naskah menulis kurang |
| Penjelajah lawan | Siap | `penjelajah-cerobong-gabung-condong-39` |
| Kapal perusak lawan | Siap | `perusak-kamikaze-41`, `perusak-mutsuki-41`. Jangan `kapal-perusak-suku-38`: itu tipe Inggris |
| Armada angkut | Siap | `kapal-kargo-konvoi-42` dan `kapal-kargo`, digandakan |
| Rakit, suar, lampu sorot | Siap | `rakit-penolong-44`, `suar-parasut-62`, `pistol-suar-30`, `lampu-sorot` |
| Kapal Houston | Siap (31 Des 2026, menunggu dinilai user) | `penjelajah-berat-menara-lumpuh-42`; versi utuhnya `penjelajah-berat-polos-42` |
| Rak peluru yang tinggal sedikit | Siap (menunggu dinilai user) | `kamar-peluru-meriam-besar-42` dengan `r_isi1`–`4` disembunyikan: tersisa enam peluru |
| Kamar peluru besar | Siap (menunggu dinilai user) | `kamar-peluru-meriam-besar-42`; peluru lepasnya `peluru-meriam-203` dan `peluru-latihan-152` |
| Peta Teluk Banten | Siap (menunggu dinilai user) | `peta-teluk-banten-42` |

Kapal miring atau tenggelam cukup diputar di adegan.

### 061 · Kapal nelayan Krait

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Pelabuhan malam | Siap | `kapal-kargo-konvoi-42`, `kapal-kargo`, bagian dermaga dari stok |
| Kayak lipat dua orang | Siap (31 Des 2026, menunggu dinilai user) | `kayak-lipat-gelap-43` |
| Kapal penjaga lawan | Siap (31 Des 2026, menunggu dinilai user) | `penyapu-ranjau-polos-41`: abu polos, badan aslinya tipe Jerman |
| Kapal nelayan kayu Krait | Siap (31 Des 2026, menunggu dinilai user) | `kapal-nelayan-kayu-34` |
| Ruang bawah geladak Krait | Siap (31 Des 2026, menunggu dinilai user) | `palka-kapal-nelayan-34` |
| Peledak tempel lambung | Siap (31 Des 2026, menunggu dinilai user) | `peledak-tempel-lambung-43`, tongkatnya `tongkat-tempel-lambung-43` |
| Baju nelayan Asia Tenggara | Siap (31 Des 2026, menunggu dinilai user) | pasukan `nelayanSamaran` di `engine/pasukan-perang.js` |
| Peta Singapura, Selat Lombok, Australia | Siap (disetujui user 31 Des 2026) | `peta-singapura-australia-43` |

Kulit awak jangan digelapkan; penyamaran cukup dari pakaian.

### 062 · Kapal selam Growler

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Kapal selam utuh | Siap | `kapal-selam-armada-42` |
| Anjungan dan palka | Siap | `anjungan-selam-armada-44` (palka dan kemudi bisa bergerak) |
| Growler haluan bengkok | Siap (31 Des 2026, menunggu dinilai user) | `kapal-selam-armada-haluan-bengkok-43` |
| Ruang kendali | Mendekati | `ruang-kapal-selam-kendali-41`: rapi, tapi tipe Jerman; cukup untuk bidikan gelap |
| Kapal pemasok lawan Hayasaki | Siap (31 Des 2026, menunggu dinilai user) | `kapal-pemasok-bersenjata-42` |
| Ruang tepat di bawah palka | Siap (31 Des 2026, menunggu dinilai user) | `ruang-bawah-palka-selam-43` |

Kapal lawan jangan digambar tenggelam.

### 063 · Pardo's Push

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Heli penolong | Siap | `heli-penyelamat-pipa-67` |
| Pesawat tanker | Siap | `tanker-empat-jet-57` |
| Parasut, map surat | Siap | kit `darurat.js:parasut`, `barang-map-dokumen-klasik` |
| Dua Phantom | Siap | `jet-dua-awak-kait-ekor-67` (Aman), `jet-dua-awak-mesin-hangus-67` (Pardo); disetujui user |
| Medali dalam kotak | Siap | `medali-kotak-beludru`, medalinya polos; disetujui user |
| Kokpit Phantom dari dalam | Siap | `kokpit-jet-dua-awak-67`; disetujui user |
| Penerbang jet | Siap (disetujui user 31 Des 2026) | `penerbangJet67`, `penerbangJet67-2` di `engine/orang-cerita.js` |
| Peta Vietnam Utara ke Laos | Siap (disetujui user 31 Des 2026) | `peta-hanoi-laos-67` |

### 064 · Kapal selam Thrasher

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Kapal selam | Siap | `kapal-selam-haluan-bengkak-40` |
| Ruang kendali | Siap | `ruang-kendali-selam-inggris-43` |
| Kapal pemasok lawan | Siap | `kapal-kargo` |
| Dua bom kecil | Perlu turunan | dari `bom-kecil-gelang-60` atau `bom-100kg-indonesia-12`: tanpa ganjal kayu, bentuk 1940-an |
| Geladak dan celah sempit di bawahnya | Belum ada | pusat cerita: potongan samping, tinggi celah sekitar 60 cm |
| Peta Kreta | Siap (disetujui user 31 Des 2026) | `peta-kreta-42` |

### 065 · Dua B-17 yang menempel

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Pesawat utuh | Siap | `pengebom-benteng-43` |
| Kokpit dan lorong | Siap | `kokpit-pengebom-42`, `lorong-pengebom-43` |
| Bagian yang saling menancap | Siap | `pengebom-tindih-atas-44`, `pengebom-tindih-bawah-44`, disusun dengan `TINDIH`; disetujui user |
| Bangkai di ladang | Siap | `bangkai-pengebom-benteng-ladang-44`; disetujui user |
| Peta Laut Utara | Siap (disetujui user 31 Des 2026) | `peta-laut-utara-44` |

### 066 · Lanzerath Ridge

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Jip | Siap | `jip-40`: naskah menulis kurang |
| Senapan mesin, peluru | Siap | `senapan-mesin-berat-33`, `sabuk-peluru-127`, `selongsong-senapan-berat-45` |
| Pasukan Amerika | Siap | `amerika44` |
| Hutan salju | Siap | `cemara-salju`, `pohon-gundul-salju` |
| Tank, tandu | Siap | `tank-sedang-miring-43`, `tandu-lapangan` |
| Kain putih | Siap (disetujui user 31 Des 2026) | `kain-putih-tongkat`: sprei robek diikat di dahan, titik nol di genggaman |
| Penerjun Jerman | Siap (disetujui user 31 Des 2026) | pasukan `penerjunJerman44` di `engine/orang-cerita.js` |
| Pagar kawat ladang | Siap (disetujui user 31 Des 2026) | `pagar-kawat-ladang`: 8 m, bisa disambung; saljunya bisa disembunyikan |
| Lubang perlindungan bersalju | Siap (disetujui user 31 Des 2026) | `lubang-perlindungan-salju-44`; atapnya bisa disembunyikan |
| Peluit | Siap (disetujui user 31 Des 2026) | `peluit-kuningan` |
| Peta Belgia | Siap (disetujui user 31 Des 2026) | `peta-belgia-44` |

### 067 · USS William D. Porter

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Kapal Porter | Siap | `kapal-perusak-biru-44` atau `kapal-perusak-42` |
| Kapal Iowa | Siap | `kapal-tempur-cepat-43` |
| Torpedo | Siap | `tabung-torpedo-lima-42`, `torpedo-perusak-amerika-38` |
| Lampu isyarat | Siap | `lampu-isyarat-42`: naskah menulis kurang |
| Geladak, anjungan, telepon | Siap | `geladak-perusak-42`, `ruang-kapal-anjungan-42`, `gagang-telepon-kapal` |
| Geladak Iowa dari dekat | Mendekati | `geladak-perusak-42`; perlu versi lebih lebar dengan pagar |
| Kursi roda | Belum ada | buat baru |
| Pemicu torpedo | Belum ada | benda kecil yang lupa dilepas |
| Peta Atlantik | Siap (disetujui user 31 Des 2026) | `peta-atlantik-43` |

Presiden cukup dari belakang.

### 068 · Saburō Sakai

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Zero | Siap | `pemburu-lincah-induk-40`; satu berkas, digandakan. Tanpa bulatan merah |
| Delapan pesawat lawan | Siap | `penukik-kapal-induk-42` |
| Landasan pulau | Siap | `landasan-karang-pasifik` |
| Dua kursi di teras | Siap | perabot stok; dua tokoh tua dari belakang (`bapak`, `profesor`) |
| Kokpit Zero kaca pecah | Siap | `kokpit-pemburu-lincah-pecah-42`; kacanya bisa utuh atau pecah; disetujui user |
| Gunung berapi | Siap | `gunung-berapi-udara-lancip`, `gunung-berapi-udara-lebar`, skala 1:100; disetujui user |
| Helm penerbang robek | Siap | `helm-terbang-kulit-robek`; disetujui user |
| Peta Guadalcanal ke Rabaul | Siap (disetujui user 31 Des 2026) | `peta-guadalcanal-rabaul-42` |

### 069 · Pengepungan Jadotville

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Senapan mesin dan mortir | Siap | `senapan-mesin-air-12`, `mortir` |
| Senapan | Siap | `senapan-tempur-panjang-53`, `senapan-mesin-magasin-atas-38`, `senapan-kokang-inggris-41` |
| Parit, radio, truk | Siap | `parit-*`, `radio-lapangan`, `truk-angkut-50` |
| Pesawat pulang | Siap | `angkut-dua-tingkat-52` |
| Penjaga perdamaian 1961 | Siap (disetujui user 31 Des 2026) | pasukan `perdamaian61` di `engine/orang-cerita.js` |
| Jet Fouga | Mendekati | `jet-latih-hidung-bulat-62`: ekornya biasa, bukan ekor V, dan catnya oranye. Cukup untuk 069: adegan 6 hanya memperlihatkan bayangannya, jadi Fouga tidak dibuat baru |
| Bangunan kota tambang | Siap (disetujui user 31 Des 2026) | `rumah-tambang-atap-seng`, `bengkel-tambang-cerobong` |
| Botol air | Siap (disetujui user 31 Des 2026) | `botol-air-lapangan`, dipakai juga di 073 |
| Peta Kongo | Siap (disetujui user 31 Des 2026) | `peta-katanga-61` (Kongo selatan, supaya jarak kedua kota terbaca) |

Pihak Katanga digambar jauh dan netral.

### 070 · Kapal Tujuh Provinsi

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Tujuh Provinsi | Siap | `kapal-lapis-baja-pantai-10`: kapalnya sendiri |
| Penjelajah Java | Siap | `penjelajah-hindia-meriam-tunggal-25` |
| Kapal selam pengejar | Siap | `kapal-selam-hindia-belanda-33` |
| Kunci morse | Siap | `barang-kunci-morse` |
| Awak Indonesia | Siap | tokoh `pelautIndonesia` |
| Anjungan kena bom | Perlu turunan | dari `kapal-lapis-baja-pantai-10` |
| Pesawat pengebom Dornier Wal | Mendekati | `perahu-terbang-hindia-37`: tiga mesin; aslinya dua mesin depan-belakang di satu tiang |
| Kapal perusak pengejar | Mendekati | perusak tua dari stok, mis. `kapal-perusak-42`; tipe Hindia Belanda tidak ditemukan |
| Tiang bendera kapal | Mendekati | `tiang-bendera`: berdiri di beton dan tanpa tali; perlu versi kapal |
| Penarik jangkar | Mendekati | `barang-winch-kapal` atau `isi-winci`; bentuk tegaknya belum ada |
| Ruang awak kapal | Belum ada | dinding dengan kertas pengumuman |
| Peta Sumatra | Siap (disetujui user 31 Des 2026) | `peta-sumatra-33` |

Tanpa bendera Belanda.

### 071 · Dokter gigi Ben Salomon

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Tenda besar | Siap | `tenda-komando`: lebih cocok daripada `tenda-prajurit` yang kecil |
| Senapan mesin | Siap | `senapan-mesin-air-17`: tipe Amerika, lebih tepat daripada `senapan-mesin-air` |
| Alat medis dan tandu | Siap | `pos-medis-perlengkapan`, `tandu-lapangan` |
| Pasukan, hutan | Siap | `amerika44`, `jepang42`, `pohon-hutan-pasifik` |
| Karung pasir | Siap | `tembok-karung-lurus`: lebih rapi daripada `barang-karung-pasir` |
| Peta Pasifik | Siap | `peta-pasifik-41`; titik Saipan perlu dicek waktu dipakai |
| Kacamata bulat lepas | Siap (disetujui user 31 Des 2026) | `kacamata-bulat` |
| Isi tenda bedah | Siap (disetujui user 31 Des 2026) | `tenda-bedah-dalam`, pasangan `tenda-komando`; delapan tandu bagian sendiri-sendiri |
| Dokter gigi | Siap (disetujui user 31 Des 2026) | `dokterLapangan44`, berhelm `dokterLapangan44-helm` |

Tanpa palang merah.

### 072 · Hudner dan Brown

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Corsair | Siap | `pemburu-sayap-camar-43` |
| Heli penolong | Siap | `heli-penyelamat-46` |
| Salju, pemadam | Siap | `cemara-salju`, `isi-pemadam` |
| Corsair patah di salju | Siap | `pemburu-sayap-camar-patah-50`; asap dibuat di adegan; disetujui user |
| Corsair mendarat perut | Siap | `pemburu-sayap-camar-perut-50`; disetujui user |
| Kapak kecil | Siap | `kapak-kecil-darurat`; disetujui user |
| Kokpit Corsair | Siap | `kokpit-pemburu-camar-50`; disetujui user |
| Peta Korea | Siap (disetujui user 31 Des 2026) | `peta-korea-50` |

### 073 · Bat 21 dan kode golf

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Pesawat pengintai dan heli | Siap | `pengebom-taktis-dua-mesin-56`, `serang-dua-ekor-68`, `heli-angkut-68`, `heli-penyelamat-raksasa-68` |
| Radio, hutan | Siap | `genggam-radio-genggam`, `pohon-hutan-pasifik`, `semak-pasifik` |
| Pasukan lawan | Siap | `vietnam` atau `gerilyaRimba`; `rimbaModern` di naskah dari zaman lain |
| Sampan | Siap (disetujui user 31 Des 2026) | `sampan-kayu-kecil` |
| Dua orang berbaju nelayan Vietnam | Siap (disetujui user 31 Des 2026) | `nelayanVietnam-1`, `nelayanVietnam-2` |
| Penerbang jet | Siap (disetujui user 31 Des 2026) | `penerbangJet67`; tanpa helm `penerbangJet67-lepas` |
| Botol air | Siap (disetujui user 31 Des 2026) | `botol-air-lapangan`, sama dengan 069 |
| Helm awak heli | Siap (disetujui user 31 Des 2026) | `helm-awak-heli-68`, garis air di titik nol |
| Gubuk desa | Siap (disetujui user 31 Des 2026) | `gubuk-desa-daun` |
| Bambu penutup orang di perahu | Siap (disetujui user 31 Des 2026) | `bambu-penutup-perahu`, tiga lapis yang ditutupkan satu-satu; titik nolnya sama dengan sampan |
| Lapangan golf bayangan | Siap (disetujui user 31 Des 2026) | `golf1`–`golf9` di `peta-garis-batas-72`; satu hole dari dekat: `garis-lapangan-golf`, skala 1:100, bentuk umum |
| Peta Vietnam garis batas | Siap (disetujui user 31 Des 2026) | `peta-garis-batas-72` |

### 074 · USS Samuel B. Roberts

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Fregat | Siap | `fregat-kotak-panjang-77` |
| Selang air | Siap | `nosel-selang-api` |
| Ranjau laut | Perlu turunan | dari `ranjau-laut-tanduk-08`: lepas kereta jangkarnya. Naskah menulis kurang |
| Fregat retak | Perlu turunan | bangunan atas retak, lambung miring |
| Dinding retak dan kabel baja | Belum ada | pusat cerita: kabel dengan pengencang |
| Ruang mesin banjir | Belum ada | dengan pintu kedap air |
| Pelaut Amerika 1988 | Siap (disetujui user 31 Des 2026) | pasukan `pelaut88` di `engine/orang-cerita.js` |
| Peta Teluk Persia | Siap (disetujui user 31 Des 2026) | `peta-teluk-persia-88` |

### 075 · Pesawat kargo di Baghdad

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Rudal panggul | Siap | `rudal-antipesawat-panggul-68` |
| Kawat berduri | Siap | `kawat-berduri-gulung`: naskah menulis kurang |
| Pesawat kargo dua mesin | Siap | `pesawat-kargo-dua-mesin`, `pesawat-kargo-sayap-robek`; disetujui user |
| Tiga awak berkemeja | Siap (disetujui user 31 Des 2026) | `awakKargo03-1` sampai `-3` |
| Kokpit tiga awak | Siap | `kokpit-kargo-tiga-awak-03`; disetujui user |
| Peta Baghdad | Siap (disetujui user 31 Des 2026) | `peta-baghdad-03` |

Badan pesawat polos.

### 076 · Pos Keating

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| Heli serang Apache | Siap | `heli-serang-pemburu-tank-84` dan `heli-serang-radar-tiang-11`: naskah menulis tidak ada |
| Pengebom | Siap | `pengebom-sayap-ayun-85` |
| Senjata | Siap | `karabin-serbu-94`, `senapan-mesin-regu-74`, `mortir` |
| Pasukan | Siap | `gurunModern`, `pejuangGunung` |
| Karung pasir | Siap | `pos-karung-pasir`, `tembok-karung-lurus` |
| Jip penuh lubang | Siap (disetujui user 31 Des 2026) | `jip-lapis-baja-berlubang` |
| Bangunan pos batu dan kayu | Siap (disetujui user 31 Des 2026) | `pos-batu-kayu-lembah` (utuh) dan `pos-batu-kayu-hangus`, bisa ditukar di tempat |
| Lembah curam | Siap (disetujui user 31 Des 2026) | `lembah-curam-pegunungan`, 560 × 640 m, untuk bidikan jauh |
| Denah pos | Siap (disetujui user 31 Des 2026) | `denah-pos-lembah`, 12 bagian menyala; susunannya karangan |
| Helm modern lepas | Siap (disetujui user 31 Des 2026) | `helm-tempur-modern`; letak delapan buah di atas karung ada di `qa/eps076/ASET-076.md` |
| Peta Afganistan | Siap (disetujui user 31 Des 2026) | `peta-nuristan-09` (Afganistan timur) |

### 077 · Scott O'Grady

| Kebutuhan | Keadaan | Aset atau catatan |
|---|---|---|
| F-16 | Siap | `jet-tempur-ringan-78` |
| Peluncur rudal | Siap | `rudal-antiudara-tiga-rantai-67`: naskah menulis kurang |
| Heli penolong | Siap | `heli-angkut-tujuh-bilah-81`: lebih cocok untuk 1995 daripada `heli-angkut-enam-bilah-66` |
| Radio, semak, parasut | Siap | `genggam-radio-genggam`, `semak-pasifik`, kit `darurat.js:parasut` |
| F-16 terbelah dua | Siap | `jet-ringan-terbelah-depan-95`, `jet-ringan-terbelah-belakang-95`; disetujui user |
| Kokpit jet modern | Siap | `kokpit-jet-gelembung-95`; disetujui user |
| Penerbang jet | Siap (disetujui user 31 Des 2026) | `penerbangJet95`; tanpa helm `penerbangJet95-lepas` |
| Spons dan kantong plastik | Siap | `spons-kecil`, `kantong-plastik-bening`; disetujui user |
| Peta Bosnia | Siap (disetujui user 31 Des 2026) | `peta-bosnia-95` |

## 5. Gerak, suasana, dan suara

**Gerak yang sudah ada:** mendayung, golf, merayap, tangga tegak, berenang, menarik orang dari air, memapah, mengangkat berdua, angkat tangan, teropong, duduk di kokpit, membacok (untuk kapak), minum dari botol, melambai dari kokpit.

**Gerak yang tidak ditemukan:**

| Gerak | Episode | Yang mendekati |
|---|---|---|
| Menembak senapan mesin berkaki tiga sambil duduk | 066, 069, 071 | klip tembak dari 047 dan 055 |
| Tergantung di parasut | 063, 077 | pose di 055 |
| Menyeret orang telentang dari bahunya | 064 | memapah |
| Mendorong kursi roda | 067 | mendorong gerobak |
| Menekan lampu isyarat | 067 | menunjuk |
| Menarik tali bendera, mengetuk morse | 070 | tidak ada |
| Enam orang menarik kabel | 074 | menggulung kabel |

**Suasana:** yang sudah disetujui cukup untuk 16 episode. Yang bermasalah hanya hujan: penutup 069 (bandara basah) dan 077 butuh hujan, sedangkan `hujan-deras` dan `gerimis-pagi` belum dinilai. Gurun memakai `padang-siang` atau `landasan`.

**Suara yang tidak ditemukan:** mesin jet, ketukan morse, pukulan bola golf, kapak ke logam, rantai jangkar, kabel baja menegang, lampu isyarat. Yang mendekati: `sakelar` untuk lampu isyarat, `kabel_seret` untuk rantai, `denting` untuk kapak, `roket_naik` untuk rudal panggul.

## 6. Usulan urutan

1. **Yang dipakai bersama:** pola peta kertas, penerbang jet, baju nelayan dan caping, botol air, jarum alat ukur.
2. **060–062:** Houston, Krait luar dan dalam, peledak tempel, Growler bengkok, ruang bawah palka.
3. **063–070:** Phantom dan kokpitnya, celah Thrasher, B-17 menempel, lubang salju, kursi roda, kokpit Zero, penjaga perdamaian, Dornier Wal.
4. **071–077:** isi tenda, Corsair patah, sampan, retakan fregat, pesawat kargo, pos Keating, F-16.
5. **Barang kecil dan suara** dikerjakan bareng episodenya.

Semua lewat `tools/forma/` tanpa kredit Tripo. Setiap aset baru tetap melewati lembar gambar dan persetujuan user.

## 7. Yang perlu diputuskan user

1. Houston memakai dasar `penjelajah-berat-32`, bukan yang ditulis naskah. Usul: ya.
2. Pesawat kargo 075 diturunkan dari `tanker-dua-jet-11`. Usul: ya, lebih hemat daripada buat baru.
3. Dornier Wal (070) dan Fouga (069): buat baru atau pakai yang mendekati. Usul: Dornier Wal dibuat baru karena pesawat itulah yang menjatuhkan bomnya; Fouga dibuat baru hanya kalau tampil dekat.
4. Hujan di 069 dan 077: nilai dulu kit cuaca, atau adegannya dibuat tanpa hujan.
5. Mulai membuat dari kelompok 1, atau langsung dari satu episode tertentu.
