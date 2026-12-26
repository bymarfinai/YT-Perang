# 044 — papan versi Claude (dibuat dari nol, 26 Des 2026)

> **Versi yang berlaku: revisi 3 (26 Des 2026), 21 adegan, urutannya di `rencana.md`.** Tabel di bawah adalah papan versi 1–2, disimpan sebagai riwayat.
> - **Dipotong sampai adegan 18** (permintaan user, 26 Des): videonya berakhir di "and the Germans pull back", 59,9 dtk. Adegan 19–21 (sepi, film, tutup) tidak dipakai lagi; suara asli dan kode lengkapnya ada di riwayat git, commit b8bb10e2. Nilai di bawah untuk versi 21 adegan.
> - Juri putaran 2: **9,3** (total 9,9, cerita 9,3), sudut berani 57%, lulus. Putaran 1: 9,2 tapi sudut berani baru 26%.
> - Sesudah dinilai, empat adegan dibetulkan tanpa juri ulang: 3 (prajurit tidak muncul tiba-tiba), 8 (kamera ke gagang telepon), 17 (senapan tidak lagi menembus lengan, dua tangan lewat `pegang()`), 21 (mulutnya tidak menempel di gagang senapan).
> - Muka Murphy **sekarang kelihatan dari depan** (permintaan user), kebalikan dari aturan lama di bawah.
> - Sudut khas: dari dasar kotak peluru saat pita ditarik; menyusuri laras dari moncong ke mukanya; tank melindas lensa di salju; menunggang laras tank musuh yang mundur; dari celah intip tank musuh; bot menginjak lensa.
> - `cek-tembus`: NEMBUS 0, sisa 3 MELAYANG dan 4 SELIP. `kaki` 46 cm diukur ke badan kendaraan, bukan ke papan pijakan; di gambar botnya menapak di papan.
> - Yang masih lemah menurut juri: 4 (gelap, tidak terbaca pelurunya tinggal sedikit) dan 10 (tank tidak terbaca menahan diri).
Yang habis: pita peluru di atas layar (penuh → ¾ → ½ → hampir habis → 0). Nolnya = tembakan terakhir, satu-satunya gerak lambat. Dunia: satu ladang salju, satu kendaraan terbakar (`TD`) di titik nol, lawan datang dari +z, hutan kita di −z. Hari berjalan: siang kelabu → sore → senja → siang cerah (lokasi syuting).

| # | Orang & aksi | Bidikan | Judul / angka | Bunyi yang kelihatan sumbernya |
|---|---|---|---|---|
| 1 hook | Murphy menembak dari dek yang terbakar | dari belakang, setinggi rantai | — | api, senapan mesin, api menyembur |
| 2 sendiri | anak buahnya lari ke arah kamera, dia tinggal | rendah di salju | — | langkah salju, api menjauh |
| 3 barisan | 14 lawan di depan, ±170 di belakang, 6 tank | setinggi dada, maju | 6 TANKS → ABOUT 250 MEN | rantai tank, meriam |
| 4 senapan | tangan di gagang senapan | dekat, dari belakang bahu | pita penuh | kokang, pita bergemerincing |
| 5 prancis | kendaraan kecil sendirian, barisan di ujung ladang | dari atas ranting | FRANCE · JANUARY 1945 | angin, artileri jauh |
| 6 murphy | Murphy menembak | belakang bahu | Audie Murphy · 19 YEARS OLD | senapan, api |
| 7 hutan | 4 orang mundur, 4 menunggu di tepi hutan | dari hutan | — | langkah di salju |
| 8 telepon | gagang telepon di telinga, tangan lain di senapan | belakang | — | suara di telepon, siul, ledakan |
| 9 tembak | menembak sambil artileri jatuh | belakang samping | pita ¾ | **dentuman terbesar** (30,62), artileri |
| 10 api | kendaraan ditelan api, dia tetap di atas | samping belakang rendah, api di antara dia dan musuh | pita | api menggila |
| 11 jauh | tank berbelok menjauh, jejaknya melengkung | dari atas, dekat dua tank yang berbalik di antara prajuritnya | — | rantai menjauh |
| 12 tentara | prajurit terus maju, menembak | setinggi orang | pita ½ | langkah rapat |
| 13 kaki | dia tersentak, kembali memegang senapan | belakang | — | tok di pelat |
| 14–16 jam1–3 | selongsong menumpuk, api membesar, langit makin gelap | samping, makin dekat tiap lompatan | 10 → 30 → ~60 MINUTES | satu dentum tiap lompatan |
| 17 belum | siluet di balik api | samping rendah | pita hampir habis | detik |
| 18 habis | tembakan terakhir: puluhan selongsong melayang, percikan di baja, api, mantel berkibar; senapan kosong; ledakan dekat | samping belakang, mundur sampai seluruh badannya kelihatan | pita 0 | **gerak lambat 17%**: tembakan satu-satu, jantung, klik kosong; lalu **dentuman** bersama waktu normal |
| 19 turun | berdiri di bibir belakang geladak, lompat, mendarat di salju | dari geladak, di belakang punggungnya | — | menolak dari baja, mendarat |
| 20 jalan | jalan biasa yang lelah, kepala menunduk | belakang | — | langkah |
| 21 serbu | delapan orang maju bersama dia | belakang barisan | — | langkah, sorakan |
| 22 mundur | lawan masih maju, lalu tiap orang membelok 180° dan lari menjauh; kerumunan di belakang ikut | setinggi dada, dari sisi kita | — | dua ledakan artileri, langkah lari |
| 23 sepi | Murphy dan satu anak buahnya berhenti berdampingan, yang satu menoleh bertanya | belakang bahu keduanya | — | api pelan, angin |
| 24 film | gambar yang sama dengan hook, lalu klaper masuk | sama dengan hook | — | klaper, kamera berputar |
| 25 tutup | kru film, pemain dua pihak mengobrol, sosok yang sama naik ke dek | mundur pelan | Audie Murphy · AS AUDIE MURPHY | kamera, kru; diam di akhir |

Gerak lambat: satu kali, 47,92–50,30 dtk (17%, sekitar 2,1 dtk benar-benar lambat), didahului tembakan cepat. Jam dunia `SL`/`JW`, kamera di waktu asli; `sfx.py` memakai rumus jam yang sama.
Murphy sendirian (sengaja): 1, 4, 8, 9, 10, 13–20. Itu inti ceritanya; lawan atau tepi hutan tetap kelihatan di belakangnya kalau bidikannya memungkinkan.
Murphy tidak pernah kelihatan mukanya (jaring mukanya dimatikan). Luka dan korban tidak diperlihatkan. Kendaraannya tidak meledak.
Kamera tidak boleh ke depan Murphy: kepalanya polos tanpa wajah dan langsung kelihatan (adegan 10 sempat begitu, sudut kameranya dipindah).
Alat hitung orang menandai 11 dan 18 kosong: 11 berisi prajurit kecil dilihat dari atas, 18 memang dekat ke Murphy sendirian.
Pijakan Murphy: palka mesin kendaraannya terbuka, jadi ada tiga papan kayu khusus episode (`PIJAK`) di atasnya; tanpa papan ia berdiri di udara. Asetnya tidak diubah.

Revisi 26 Des (atas masukan user): gerak lambat dibuat ulang, jejak lompat di luar badan kendaraan, jalan tidak bungkuk, lawan benar-benar berbalik, adegan "kenapa" berisi dua orang, kru film bekerja, telapak menapak. `cek-tembus`: 23 temuan → 5 ringan.

Revisi penggambaran adegan (26 Des, atas masukan user, tabel 044 di `motion/PENGGAMBARAN-ADEGAN.md`):
- Satu adegan boleh berisi beberapa bidikan (`K_[nama] = [[awal 0..1, kunci], …]`). Dipotong dua: hook, barisan, senapan, tembak, serbu, sepi, tutup.
- hook dari samping-belakang senapan dengan selongsong; barisan dari sepatu naik ke muka, lalu tank di belakang barisan; tembak dari atas laras, ledakan di antara penyerbu; tentara membidik, lari, dan menembak; jam 10/30/60 = senapan, badan, seluruh kendaraan; serbu mulai dari muka anak buahnya; "they were killing my friends" memakai muka prajurit tanpa nama; tutup mulai dari juru kamera.
- Murphy menunduk saat ledakan dekat, badannya terguncang saat menembak, laras menyapu lebih lebar. Mukanya tetap tidak pernah kelihatan.
- Tepi ungu pohon dibuang di `tanpaUngu` (piksel gelap diberi batas bawah warna kayu).
- `cek-bidikan` sebelum → sesudah: dekat 16 → 27%, muka 3 → 13%, kamera 0,13 → 0,23, 25 → 31 bidikan. `cek-tembus` 11 temuan ringan (kebanyakan kaki pelari meluncur sedikit).
- Masih kurang: kamera jauh di bawah 042 (0,48); adegan "jauh" dan "prancis" tetap banyak salju; tidak ada tentara tiarap karena klipnya belum bisa dipanggang.
