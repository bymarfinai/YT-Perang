# Cek stok alutsista (24 Des 2026, 22:40 UTC)

Permintaan user: "Itu ada lagi tuh asset2 nya coba cek". Yang dicek: 1.155 berkas (1.127 benda + 28 interior) dari branch `claude/gerak-mocap`, commit `eb21283`. Berkasnya belum disalin ke branch ini dan tidak ada yang diubah.

## Hasil

| Hal | Hasil |
|---|---|
| Tekstur | 0 dari 1.155. Semua masih warna polos, belum kelas A (PANDUAN-ASET §3b) |
| Bentuk kendaraan, kapal, pesawat | bagus, jenisnya langsung terbaca |
| Interior | 28 `-dalam` + 9 `ruang-kapal-*`: bagus, isinya lengkap (dilihat dari kamera pertama tiap ruang) |
| Senjata genggam dan amunisi | bentuk dasarnya benar, tapi paling kelihatan polosnya: bidang kasar bersegi, gagang kotak |
| Fregat dan kapal perusak modern, sebagian panser roda delapan | mirip satu sama lain kalau dilihat kecil |
| Berkedip (dua warna menempel di bidang yang sama) | 54 wajib dibetulkan, 141 perlu dilihat |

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

**Berkasnya belum ada di repo mana pun.** Repo ini publik sedangkan user mau menjual asetnya, jadi ditahan sampai user memutuskan; zip-nya dikirim ke user lewat chat. Kalau perlu dibuat ulang: `tanam-tekstur.py <kunci>` dari bentuk asli, sekitar 1 jam untuk semuanya (4 proses).

Yang dicek: 221 punya 3 gambar tekstur; nama bagian, ukuran, dan jumlah segitiga cocok dengan aslinya; semuanya dilihat dari 2 sudut; 8 aset dicoba di mesin video tanpa error (`motion/pustaka/uji-alut-senjata.js`). Belum dicoba di tangan tokoh.

**Cacat bentuk dari generatornya** (tekstur tidak bisa membetulkan; betulkan di kit, kompilasi, lalu tanam tekstur lagi):
- `rudal-lepas-hipersonik-17`: garis cincin putus-putus.
- `rudal-lepas-supersonik-06`: gelang hijau bergaris-garis.
- `rencong`: gelang emas di gagang pecah.
- `granat-lonjong-15`: sumbat logam menembus salah satu blok badan.
- Ringan: `rudal-lepas-jelajah-siluman-09` dan `torpedo-berat-72` (garis atau gelang bolong), `pistol-batu-api` (gelang bercelah), `granat-bola-68` dan `granat-telur-54` (tepi badan kelihatan bersegi).
- Sebab cincin putus: jumlah segi cincin beda dengan badannya, jadi sebagian tenggelam. Samakan jumlah seginya atau besarkan sedikit jari-jarinya.

## Berkedip

Alat: `node tools/forma/cek-kedip.mjs <kunci…>` (pakai sebelum tanam tekstur). Angka = persen piksel yang berubah di sudut terburuk. Cara membetulkan di generator: geser salah satu permukaan minimal 5 mm (kendaraan) atau 3–5 cm (kapal), atau potong bagian yang tertutup.

**Wajib dibetulkan (di atas 0,5%), 54 aset:**

- `tank-berat-menara-kotak-40` 9,26% (samping)
- `tank-berat-41` 7,57% (samping)
- `meriam-serbu-berat-43` 7,25% (samping)
- `mobil-taktis-indonesia-14` 2,52% (samping)
- `angkut-raksasa-86` 2,18% (samping)
- `penghancur-tank-mungil-44` 2,05% (samping)
- `drone-laut-samar-kargo-24` 1,91% (atas)
- `tank-berat-laras-besar-44` 1,86% (samping)
- `kapal-induk-nuklir-61` 1,86% (atas)
- `pengangkut-kotak-64` 1,77% (samping)
- `pengangkut-kotak-perisai-66` 1,75% (samping)
- `kapal-induk-hanggar-38` 1,73% (atas)
- `mobil-taktis-rusia-06` 1,68% (samping)
- `pengebom-delapan-mesin-61` 1,6% (samping)
- `radar-terbang-piringan-84` 1,58% (samping)
- `kapal-induk-asia-41` 1,55% (atas)
- `meriam-antiudara-setengah-rantai-43` 1,37% (atas)
- `kapal-induk-super-55` 1,27% (atas)
- `tank-tapal-kuda-37` 1,24% (samping)
- `meriam-serbu-rendah-43` 1,24% (samping)
- `tank-panjang-43` 1,15% (samping)
- `tank-berat-akhir-45` 1,04% (samping)
- `tank-kecil-cor-35` 1,03% (samping)
- `angkut-raksasa-70` 1,03% (samping)
- `tank-ringan-hutan-36` 0,95% (samping)
- `radar-terbang-piringan-77` 0,94% (samping)
- `angkut-jet-gemuk-93` 0,94% (samping)
- `serang-turbin-04` 0,87% (samping)
- `korvet-sungai-10` 0,83% (samping)
- `howitzer-gerak-inggris-92` 0,83% (samping)
- `meriam-tanpa-tolak-enam-55` 0,79% (samping)
- `kapal-induk-dua-pulau-17` 0,77% (atas)
- `tank-menara-ayun-52` 0,73% (samping)
- `kapal-perusak-antiselam-80` 0,73% (samping)
- `tank-kerdil-41` 0,72% (samping)
- `tank-hidung-tombak-53` 0,7% (samping)
- `kapal-induk-elektromagnetik-17` 0,68% (atas)
- `kapal-induk-ski-22` 0,66% (atas)
- `howitzer-gerak-amerika-79` 0,66% (samping)
- `howitzer-gerak-ringan-43` 0,65% (samping)
- `kapal-serbu-heli-05` 0,63% (atas)
- `tank-penyapu-ranjau-44` 0,62% (samping)
- `kapal-induk-ski-90` 0,62% (atas)
- `kapal-serbu-ski-14` 0,61% (atas)
- `panser-angkut-50` 0,58% (atas)
- `pengebom-siluman-23` 0,56% (samping)
- `korvet-modular-07` 0,56% (samping)
- `meriam-serbu-berat-44` 0,55% (samping)
- `rudal-taktis-pod-23` 0,53% (samping)
- `peluncur-roket-lincah-05` 0,53% (samping)
- `rudal-rel-tunggal-02` 0,52% (samping)
- `kapal-patroli-pantai-65` 0,52% (atas)
- `peluncur-roket-modular-11` 0,51% (samping)
- `peluncur-roket-lapis-baja-72` 0,51% (samping)

**Dilihat dulu (0,1–0,5%), 141 aset:** `peluncur-roket-dua-pod-98`, `kapal-dayung-tiga-tingkat-48`, `peluncur-roket-berat-6-07`, `rudal-pantai-kotak-21`, `kapal-perusak-bola-radar-09`, `tank-tiga-menara-33`, `kapal-induk-penjelajah-75`, `tank-penjelajah-cepat-44`, `rudal-antiudara-sel-tegak-truk-19`, `rudal-antiudara-mobil-menara-89`, `kapal-induk-delta-01`, `glider-serbu-43`, `rudal-antiudara-dua-rel-truk-91`, `pengacau-piring-truk-13`, `peluncur-roket-berat-16-75`, `kapal-serbu-dua-pulau-24`, `kapal-induk-super-75`, `tank-gunung-61`, `peluncur-roket-berat-12-04`, `meriam-gerak-terbuka-75`, `kapal-selam-serbu-silo-14`, `rudal-taktis-kembar-06`, `rudal-antiudara-dua-belas-tabung-19`, `peluncur-roket-nusantara-12`, `kapal-perusak-torpedo-28`, `pengangkut-rantai-timur-42`, `tank-meriam-ganda-41`, `rudal-pantai-tabung-kembar-10`, `kendaraan-tempur-gurun-88-dalam`, `howitzer-gerak-terbuka-77`, `howitzer-gerak-amfibi-71`, `rudal-antiudara-tegak-delapan-22`, `peluncur-roket-berat-8-99`, `howitzer-gerak-jepang-99`, `tanker-dua-jet-19`, `rudal-pencegat-antariksa-17`, `rudal-jelajah-kontainer-23`, `rudal-gandeng-17`, `peluncur-roket-rel-41`, `meriam-tanpa-tolak-53`, `kapal-induk-heli-15`, `jet-dua-sirip-83`, `rudal-pencegat-tinggi-08`, `rudal-hipersonik-kembar-25`, `meriam-lapangan-97`, `kapal-induk-loncat-80`, `tank-menara-peti-53`, `peluncur-roket-dua-pod-14`, `peluncur-roket-berat-kotak-04`, `howitzer-gerak-soviet-71`, `rudal-pantai-delapan-tabung-08`, `rudal-antiudara-tegak-blok-11`, `rudal-jelajah-gandeng-83`, `rudal-antiudara-tabung-truk-85`, `rudal-antiudara-tabung-loreng-99`, `rudal-antiudara-gandeng-07`, `pos-kendali-rudal-84`, `pistol-batu-api`, `perahu-cepat-roket-84`, `peluncur-roket-kotak-83`, `peluncur-roket-berat-pod-19`, `tank-sedang-laras-panjang-44`, `rudal-pencegat-dua-belas-17`, `rudal-hipersonik-19`, `jet-mesin-ganda-44`, `tank-kandang-antidrone-24`, `rudal-dua-tingkat-83`, `rudal-antiudara-empat-kotak-84`, `pemburu-timur-sebaris-43`, `mortir-gerak-lintas-udara-81`, `jet-tanpa-ekor-24`, `tank-mangkuk-61`, `tank-gurun-berpaku-40`, `tank-berat-raksasa-57`, `serang-lapis-baja-43`, `rudal-jelajah-supersonik-07`, `roket-atom-rel-53`, `kapal-serbu-heli-21`, `jet-pertama-supersonik-54`, `jet-kapal-induk-serbaguna-83`, `howitzer-gerak-jepang-75`, `radar-larik-kereta-84`, `penghancur-tank-lapis-miring-43`, `angkut-jet-ekor-t-65`, `rudal-jarak-menengah-24`, `rudal-antiudara-dua-tabung-raksasa-21`, `pengebom-sayap-ayun-83`, `peluncur-roket-dua-blok-85`, `peluncur-roket-40-63`, `kapal-induk-tertutup-38`, `jet-bangau-14`, `traktor-meriam-38`, `tank-kepala-hiu-67`, `rudal-antarbenua-loreng-10`, `kapal-tempur-raksasa-41`, `kapal-induk-pengawal-43`, `jet-bangau-85`, `howitzer-gerak-rusia-89`, `tank-ringan-menara-17`, `tank-berat-menara-panjang-44`, `serang-serbaguna-65`, `radar-leher-panjang-77`, `pemburu-pengebom-kayu-43`, `kapal-selam-serang-41`, `jet-segitiga-59`, `howitzer-gerak-kotak-42`, `tank-roda-kecil-67`, `tank-ringan-silinder-33`, `tank-ringan-51`, `tank-renang-51`, `tank-bundar-73`, `tank-anak-benua-01`, `rudal-antiudara-tegak-delapan-15`, `rudal-antiudara-mobil-ringan-12`, `rudal-antikapal-balistik-10`, `meriam-antiudara-campuran-truk-12`, `kapal-induk-katapel-24`, `jet-serang-sayap-ayun-75`, `howitzer-lintas-udara-64`, `tanker-empat-jet-57`, `tank-bundar-berbata-16`, `penghancur-tank-raksasa-44`, `pemburu-punggung-tinggi-40`, `ruang-kapal-geladak-meriam-05`, `radar-larik-lebar-truk-12`, `pemburu-punuk-17`, `panser-tempur-timur-08`, `jet-latih-supersonik-05`, `angkut-jet-gemuk-16`, `rudal-balistik-padat-04`, `rudal-antiudara-tabung-rantai-88`, `rudal-antarbenua-18-roda-23`, `penghancur-tank-miring-44`, `pengebom-tiga-mesin-37`, `pengebom-malam-kayu-41`, `pemburu-mesin-bundar-42`, `jet-tegak-85`, `rudal-lepas-jelajah-siluman-03`, `penukik-sayap-patah-40`, `panser-meriam-timur-11`, `howitzer-berat-43`

Di bawah 0,1% dianggap aman.
