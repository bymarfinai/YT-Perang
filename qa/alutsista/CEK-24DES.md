# Cek stok alutsista (24 Des 2026, 22:40 UTC)

Permintaan user: "Itu ada lagi tuh asset2 nya coba cek". Yang dicek: 1.155 berkas (1.127 benda + 28 interior) dari branch `claude/gerak-mocap`, commit `eb21283`. Bagian Hasil dan Uji di bawah ini adalah keadaan 24 Des. **Keadaan sekarang: semua sudah bertekstur**, lihat bagian berikutnya.

## 1.935 alutsista: semua bertekstur (25 Des 2026)

Permintaan user: "ok lanjutin sampai semuanya selesai". Contoh: `contoh-darat.jpg`, `contoh-udara.jpg`, `contoh-laut.jpg`; di mesin video: `besar-mesin.jpg`.

| Kelompok | Berkas |
|---|---|
| Tank dan kendaraan rantai | 242 |
| Kendaraan roda | 172 |
| Rudal, radar, peluncur roket | 248 |
| Artileri | 151 |
| Pesawat baling-baling | 129 |
| Pesawat besar | 112 |
| Jet | 137 |
| Helikopter | 95 |
| Drone | 95 |
| Kapal, kapal selam, ruang kapal | 318 |
| Senjata (di luar 149 yang pertama) | 141 |
| Amunisi (di luar 72 yang pertama) | 95 |

Ditambah 221 senjata dan amunisi di bawah. Hitungannya per berkas, termasuk interior.

Yang dicek:
- semua berkas: tekstur melar di bawah 1% luas permukaan (2.014 di bawah 0,5%; 142 di antara 0,5 dan 1%, dari kloter awal, hampir semuanya bilah kisi mesin), nama bagian, ukuran, dan segitiga cocok dengan bentuk aslinya, dan gambarnya dilihat minimal dari satu sudut;
- sebagian dilihat dari dekat; interior dari kamera dalam, satu arah;
- 8 jenis dicoba di mesin video tanpa error (`motion/pustaka/uji-alut-besar.js`).

Belum dicoba: di adegan sungguhan, di medan berlubang, di tangan tokoh.

**Dua kesalahan alat yang sudah dibetulkan:**
- *Tekstur melar.* Bagian yang bentuknya sama tapi ditarik ke ukuran berbeda, teksturnya ikut tertarik. 200 alutsista dan 78 aset lama (stok perang, senjata, amunisi) ditanam ulang, lalu 115 lagi yang masih 1–1,4%. Alat ceknya: `tools/forma/cek-melar.py`.
- *Baja tampil seperti papan kayu.* Geladak merah, garis landasan kuning, dan badan drone selam kuning dikira kayu. 52 kapal ditanam ulang.

Kapal di sini belum lewat `--rapatkan` (hanya mengecilkan berkas), jadi nama bagiannya masih lengkap.

## Hasil

| Hal | Hasil |
|---|---|
| Tekstur | 0 dari 1.155. Semua masih warna polos, belum kelas A (PANDUAN-ASET §3b) |
| Bentuk kendaraan, kapal, pesawat | bagus, jenisnya langsung terbaca |
| Interior | 28 `-dalam` + 9 `ruang-kapal-*`: bagus, isinya lengkap (dilihat dari kamera pertama tiap ruang) |
| Senjata genggam dan amunisi | bentuk dasarnya benar, tapi paling kelihatan polosnya: bidang kasar bersegi, gagang kotak |
| Fregat dan kapal perusak modern, sebagian panser roda delapan | mirip satu sama lain kalau dilihat kecil |
| Berkedip (dua warna menempel di bidang yang sama) | 54 wajib dibetulkan, 141 perlu dilihat. **Angka ini keliru**, lihat bagian Berkedip |

Cara melihat: semua benda di lembar kontak kecil (satu sudut), 48 benda dari dekat, semua ruang dalam satu sudut. Belum diuji di mesin video, di tangan tokoh, atau di medan berlubang.

## Uji tanam tekstur (11 contoh)

`tanam-tekstur.py` jalan di aset baru; segitiga, ukuran, dan bagian bergerak 11 contoh sama dengan aslinya; bandingannya di `cek-banding.jpg`. Kit bernama `kit-alut-*` tidak otomatis masuk mode besar, jadi pakai `BESAR=1` untuk kendaraan, kapal, dan pesawat.

| Ukuran | Waktu per aset, 3–4 proses bareng | Berat |
|---|---|---|
| Kendaraan, ukuran otomatis (s.d. 2048) | 118–146 dtk | 1,6–3,7 MB |
| Kendaraan, `PX=1024` | 33–39 dtk | 1,3–1,5 MB |
| Senjata dan amunisi | 56–73 dtk | 0,4–0,5 MB |

Yang harus dibetulkan di alat tekstur sebelum dipakai massal (`cek-masalah.jpg`):
- panel tipis yang menempel rapat di badan jadi hitam: lift `kapal-induk-super-75`, laci `rudal-antiudara-dua-rel-truk-91`;
- ban pesawat terlalu cokelat, padahal pesawat tidak lewat lumpur;
- cat abu-abu jet dan kapal agak belang seperti semen.

Catatan kapal: hanya bagian yang bergerak (`r_*`) yang punya nama, sisanya tanpa nama. Akibatnya alat tekstur memilih tampilan kapal dari bahannya saja, tidak bisa membedakan geladak, cerobong, atau lambung.

## 221 senjata dan amunisi: sudah bertekstur (25 Des 2026)

Tabel dan uji di atas adalah keadaan sebelum ini. Semua aset `kit-alut-senjata*` (149) dan `kit-alut-amunisi*` (72) sudah ditanam tekstur, dari bentuk commit `eb21283`. Total 175 MB, paling berat 1,8 MB. Contoh: `senjata-banding.jpg` (kiri polos, kanan bertekstur), `senjata-mesin.jpg` (di mesin video).

Berkasnya di `assets/forma/<kunci>.glb` (di `main` sejak 25 Des 2026), masuk repo publik atas izin user. Kalau perlu dibuat ulang: `tanam-tekstur.py <kunci>` dari bentuk asli, sekitar 1 jam untuk semuanya (4 proses).

Yang dicek: 221 punya 3 gambar tekstur; nama bagian, ukuran, dan jumlah segitiga cocok dengan aslinya; semuanya dilihat dari 2 sudut; 8 aset dicoba di mesin video tanpa error (`motion/pustaka/uji-alut-senjata.js`). Belum dicoba di tangan tokoh.

## Cacat bentuk senjata: sudah dibetulkan (25 Des 2026)

Permintaan user: "Benerin dl aja yg masih harus dibenerin". Sebelum/sesudah: `betul-bentuk.jpg`.

- Garis dan gelang putus di rudal dan torpedo: cincinnya sekarang memakai jumlah segi yang sama dengan badannya; rudal berbadan kotak memakai cincin yang mengikuti kotaknya (`pitaKotak`).
- `rencong` dan `pistol-batu-api`: gelang dibuat ulang, tidak pecah lagi.
- `granat-lonjong-15`: sumbat tidak menembus blok. `granat-bola-68` dan `granat-telur-54`: badan halus.
- Karena alatnya dipakai bersama, 36 aset ikut berubah. 33 yang bertekstur sudah ditanam tekstur ulang. Tiga rudal (`rudal-lepas-jelajah-82`, `rudal-lepas-jelajah-siluman-90`, `rudal-lepas-jelajah-turki-11`) waktu itu masih polos; sekarang sudah bertekstur juga.
- Dicek: nama bagian, ukuran, dan segitiga 33 aset cocok dengan bentuk barunya; semua dilihat dari 2 sudut.

## Berkedip: sudah dibetulkan (25 Des 2026)

Sebelum/sesudah: `betul-kedip.jpg`.

**Daftar 54 yang lama tidak dipakai lagi.** Alatnya waktu itu memotret terlalu kecil: tumpang tindih tipis terlewat, sedangkan garis batas dua warna yang wajar kadang ikut dituduh. `cek-kedip.mjs` sekarang memotret lebih besar, mengulang dengan geseran kecil, dan mengecek ulang yang dicurigai di resolusi 2×. `--siapa N` menyebut bagian mana yang bentrok.

| | Sebelum | Sesudah |
|---|---|---|
| Wajib dibetulkan (di atas 0,5%) | 88 | 0 |
| Ringan (0,1–0,5%) | 201 | 17 |

280 aset dibangun ulang. Paling banyak dari alat bersama: karet jendela kabin truk, lis spatbor, badan bawah tank, lift kapal induk, tepi geladak kapal.
Dicek terhadap versi lama: nama bagian sama dan pergeserannya sekecil yang disengaja (umumnya 5–8 mm, lift kapal induk 6 cm). Pengecualian: sepuluh aset ikut membawa perubahan generator dari sesi sebelah yang belum sempat dibangun di sana, contohnya laras `howitzer-lintas-udara-64` bergeser 10 cm.

Sisa ringan, tidak wajib: `angkut-rudal-tingkat-bawah-25`, `drone-badan-kembar-15`, `drone-laut-samar-kargo-24`, `heli-angkut-serbaguna-79-dalam`, `howitzer-berat-43`, `kapal-selam-serang-41`, `laser-kereta-panjang-18`, `meriam-antiudara-jepang-36`, `meriam-rel-jerman-40`, `panser-meriam-timur-11`, `penghancur-tank-menara-belakang-89`, `ruang-kapal-geladak-meriam-05`, `rudal-antiudara-tabung-rantai-88`, `tank-berat-menara-wajan-45`, `tank-kepala-hiu-67`, `tank-penyembur-api-44`, `tank-ringan-menara-17`.

**Wajib dibetulkan sebelumnya, sekarang aman (88):** `drone-laut-samar-kargo-24`, `howitzer-gerak-inggris-92`, `howitzer-gerak-jepang-44`, `howitzer-gerak-jepang-99`, `howitzer-gerak-kotak-42`, `howitzer-gerak-ringan-43`, `howitzer-gerak-soviet-71`, `howitzer-gerak-timur-89`, `howitzer-prancis-89`, `kapal-induk-asia-41`, `kapal-induk-berlapis-baja-40`, `kapal-induk-cerobong-lengkung-41`, `kapal-induk-delta-01`, `kapal-induk-dua-pulau-17`, `kapal-induk-elektromagnetik-17`, `kapal-induk-geladak-miring-58`, `kapal-induk-geladak-polos-18`, `kapal-induk-hanggar-38`, `kapal-induk-heli-15`, `kapal-induk-nuklir-61`, `kapal-induk-pengawal-43`, `kapal-induk-super-55`, `kapal-induk-super-75`, `kapal-induk-tertutup-38`, `kapal-patroli-pantai-65`, `kapal-perusak-geladak-heli-09`, `kapal-tempur-setengah-induk-43`, `meriam-antiudara-setengah-rantai-43`, `meriam-gerak-perisai-tiga-42`, `meriam-gerak-terbuka-75`, `meriam-serbu-berat-43`, `meriam-serbu-berat-44`, `meriam-serbu-berpaku-41`, `meriam-serbu-howitzer-43`, `meriam-serbu-roket-44`, `meriam-tanpa-tolak-53`, `meriam-tanpa-tolak-enam-55`, `mobil-taktis-indonesia-14`, `mobil-taktis-rusia-06`, `mortir-gerak-lintas-udara-81`, `mortir-gerak-raksasa-72`, `panser-angkut-50`, `peluncur-roket-berat-6-07`, `peluncur-roket-kabin-awak-82`, `peluncur-roket-lincah-05`, `peluncur-roket-modular-11`, `pengangkut-kotak-64`, `pengangkut-kotak-perisai-66`, `penghancur-tank-badak-43`, `penghancur-tank-hadap-belakang-44`, `roket-taktis-delapan-roda-64`, `rudal-antiudara-tiga-rel-radar-14`, `rudal-antiudara-truk-empat-rel-81`, `rudal-antiudara-truk-peti-renggang-05`, `rudal-mini-antidrone-truk-22`, `rudal-taktis-palung-98`, `rudal-taktis-pod-23`, `tank-berat-41`, `tank-berat-akhir-45`, `tank-berat-laras-besar-44`, `tank-berat-menara-kotak-40`, `tank-ekor-parit-29`, `tank-gunung-61`, `tank-helm-58`, `tank-hidung-tombak-53`, `tank-jongkok-74`, `tank-kavaleri-membulat-39`, `tank-kerdil-41`, `tank-kilat-73`, `tank-menara-ayun-52`, `tank-menara-jarum-60`, `tank-menara-lancip-51`, `tank-menengah-tudung-25`, `tank-miring-menara-besar-44`, `tank-mungil-terbuka-29`, `tank-panjang-43`, `tank-penjelajah-berlian-39`, `tank-renang-menara-sudut-97`, `tank-ringan-hutan-36`, `tank-ringan-mangkuk-63`, `tank-ringan-menara-geser-41`, `tank-ringan-roda-besar-39`, `tank-roda-raksasa-31`, `tank-sedang-laras-pendek-40`, `tank-tapal-kuda-37`, `tank-tiga-menara-33`, `tank-tiga-menara-jerman-34`, `truk-timur-98`.

## Cara menggabung dengan `claude/gerak-mocap`

- **Sudah dipasang di branch `claude/tekstur-gelombang-2`; langkah berikut hanya untuk branch lain.** Perubahan generator ada di `tools/forma/perbaikan-alutsista-25des.patch` (17 kit, dari commit `45dcd0f`; sudah dicoba dan cocok di `4e5030f`). Pasang di branch itu: `git apply tools/forma/perbaikan-alutsista-25des.patch`. **Belum terpasang di sana**; tanpa ini, membangun ulang aset mengembalikan cacatnya.
- Untuk `.glb` dan `.forma` yang ada di kedua branch, ambil yang dari `claude/optimistic-goodall-dkc4dl`. (Sudah digabung ke `main` 25 Des 2026 tanpa bentrok.)
- Alat bersama yang berubah juga menggeser sedikit aset lain yang tidak bermasalah. Itu tidak dibangun ulang.
- Urutan bangun: kit → `forma-build` → `ringkas-glb.mjs`. Khusus kapal tambah `node tools/forma/kit-alut-laut.mjs --rapatkan <kunci…>`. Lalu `cek-kedip.mjs`, baru tanam tekstur.
- Cara menghindari kedip: beda minimal 5 mm (kendaraan) atau 3–5 cm (kapal), atau potong bagian yang tertutup.
