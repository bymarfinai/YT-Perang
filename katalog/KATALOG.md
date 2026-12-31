# Daftar pusat bahan seri Opa Jenderal

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2026-12-31), dari 89 cabang. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

**Cari dulu sebelum membuat sudut kamera, suasana, gerak, atau benda** (Indonesia atau Inggris, ikut mencari di semua cabang):
```
node katalog/katalog.cjs cari kapal selam
node katalog/katalog.cjs cari --jenis kamera torpedo
node katalog/katalog.cjs cari --jenis suasana malam laut
node katalog/katalog.cjs cek          # usul perapihan
```

Nilai resep: dari `motion/resep/asal.json` (adegan 039–053 yang memakai resep itu) dan `skor.json` juri (S = sudut, E = baru, 0–2). Penilaian user (0–2: 2 = adegan yang dipilih user atau episode contoh 039/041/042) dihitung dua kali lebih berat: gabungan = (2 × user + S) / 3.

| Jenis | Di main | Hanya di cabang |
|---|---|---|
| [Resep kamera (sudut khas)](#resep-kamera-sudut-khas) | 23 | 0 |
| [Resep suasana (cahaya, cuaca, warna, bunyi latar)](#resep-suasana-cahaya-cuaca-warna-bunyi-latar) | 30 | 0 |
| [Benda 3D (GLB)](#benda-3d-glb) | 4329 | 40 |
| [Komponen interior (isi-*)](#komponen-interior-isi) | 105 | 0 |
| [Tokoh dan karakter stok](#tokoh-dan-karakter-stok) | 63 | 0 |
| [Pasukan perang](#pasukan-perang) | 32 | 0 |
| [Tentara racikan episode](#tentara-racikan-episode) | 267 | 164 |
| [Barang di tangan](#barang-di-tangan) | 46 | 0 |
| [Gerak (PUSTAKA-GERAK.md)](#gerak-pustaka-gerak-md) | 346 | 69 |
| [Kit dunia dan efek (motion/kit)](#kit-dunia-dan-efek-motion-kit) | 92 | 34 |
| [Efek suara (suara.py)](#efek-suara-suara-py) | 203 | 29 |
| [Tekstur hasil hitungan sendiri](#tekstur-hasil-hitungan-sendiri) | 8 | 0 |
| [Alat](#alat) | 87 | 1 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | Bangkai pesawat untuk 041: aset stok dipotong jadi beberapa keping, tiap keping… | `tools/forma/bangkai-pesawat.py` | `tools/forma/bangkai-pesawat.py` | claude/perang-041-048 |
| gerak | Melepas parasut lalu lari | `tripo:lepas_parasut` | `motion/PUSTAKA-GERAK.md` | claude/gerak-inventaris-060-077 |
| gerak | Melompat dari pintu pesawat | `tripo:lompat_pintu` | `motion/PUSTAKA-GERAK.md` | claude/eloquent-mccarthy-bukbzu, claude/gerak-inventaris-060-077 |
| gerak | Terangkat dari lantai lalu jatuh berlutut | `tripo:terangkat_berlutut` | `motion/PUSTAKA-GERAK.md` | claude/eloquent-mccarthy-bukbzu |
| gerak | Tergantung di parasut | `tripo:gantung_parasut` | `motion/PUSTAKA-GERAK.md` | claude/gerak-inventaris-060-077 |
| gerak | Tergantung di tali derek helikopter | `tripo:gantung_derek` | `motion/PUSTAKA-GERAK.md` | claude/gerak-inventaris-060-077 |
| gerak | Terhempas ke dinding di belakang | `tripo:terhempas_belakang` | `motion/PUSTAKA-GERAK.md` | claude/eloquent-mccarthy-bukbzu |
| gerak | Terhempas ke dinding di samping | `tripo:terhempas_samping` | `motion/PUSTAKA-GERAK.md` | claude/eloquent-mccarthy-bukbzu |
| gerak | Angkat (racikan tripo:terangkat_berlutut, belum dinamai) | `065:angkat` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| gerak | Baca (racikan berdiri, belum dinamai) | `070:baca` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | BalutA (racikan tripo:balut_a, belum dinamai) | `066:balutA` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | BalutB (racikan tripo:balut_b, belum dinamai) | `066:balutB` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | Belakang (racikan tripo:terhempas_belakang, belum dinamai) | `065:belakang` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| gerak | Berdiri memegang gagang setinggi pinggang | `055:pegang` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| gerak | Berdiri menembakkan senapan mesin samping | `055:tembak` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| gerak | Berdiri menggosok atau mengelap | `055:gosok` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| gerak | Berdiri menyemprotkan pemadam api | `055:semprot` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith, claude/eps-055-uji-30dtk |
| gerak | CelahA (racikan tripo:tarik_celah_a, belum dinamai) | `064:celahA` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | CelahB (racikan tripo:tarik_celah_b, belum dinamai) | `064:celahB` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | DBangku (racikan duduk, belum dinamai) | `061:dBangku` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | Diam (racikan berdiri, belum dinamai) | `064:diam` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | DJala (racikan duduk, belum dinamai) | `061:dJala` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | DKano (racikan duduk, belum dinamai) | `061:dKano` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | Duduk (racikan duduk, belum dinamai) | `067:duduk` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Duduk (racikan duduk, belum dinamai) | `055:duduk` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-uji-30dtk |
| gerak | Gagang (racikan berdiri, belum dinamai) | `064:gagang` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | Gagang (racikan berdiri, belum dinamai) | `067:gagang` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Gagang (racikan berdiri, belum dinamai) | `066:gagang` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | Gelas (racikan berdiri, belum dinamai) | `070:gelas` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | Helm (racikan berdiri, belum dinamai) | `067:helm` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Jongkok (racikan tripo:berlutut, belum dinamai) | `064:jongkok` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | Jongkok2 (racikan tripo:berlutut, belum dinamai) | `064:jongkok2` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `070:kemudi` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `067:kemudi` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `061:kemudi` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `062:kemudi` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| gerak | Kemudi (racikan duduk, tangan setir, belum dinamai) | `064:kemudi` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| gerak | Lompat (racikan tripo:jump_down, belum dinamai) | `069:lompat` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | Lompat (racikan tripo:lompat_pintu, belum dinamai) | `065:lompat` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| gerak | Lumpuh (racikan duduk, belum dinamai) | `068:lumpuh` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| gerak | Mesin (racikan berdiri, belum dinamai) | `069:mesin` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | Mg (racikan duduk, belum dinamai) | `068:mg` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| gerak | Morse (racikan duduk, tangan ketik, belum dinamai) | `070:morse` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | NaikTangan (racikan tripo:angkat_tangan, belum dinamai) | `066:naikTangan` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | OperA (racikan tripo:oper_botol_a, belum dinamai) | `069:operA` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | OperA (racikan tripo:oper_peluru_a, belum dinamai) | `060:operA` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| gerak | OperB (racikan tripo:oper_botol_b, belum dinamai) | `069:operB` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | OperB (racikan tripo:oper_peluru_b, belum dinamai) | `060:operB` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| gerak | Orang kursi belakang jet berpegangan | `063:jagaB` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| gerak | Peluit (racikan tripo:minum, belum dinamai) | `066:peluit` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | Pilot jet duduk memegang tongkat kemudi | `063:setir` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| gerak | Pilot jet kaget sambil memegang tongkat | `063:takut` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| gerak | Pilot jet mendorong tuas gas | `063:setir2` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| gerak | Pilot jet mengangkat tangan kiri melindungi muka | `063:lindung` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| gerak | Radio (racikan duduk, tangan putar, belum dinamai) | `067:radio` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Samping (racikan tripo:terhempas_samping, belum dinamai) | `065:samping` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| gerak | Setir (racikan duduk, belum dinamai) | `065:setir` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| gerak | Setir (racikan duduk, belum dinamai) | `068:setir` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| gerak | Setir (racikan duduk, tangan putar, belum dinamai) | `067:setir` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Silau (racikan berdiri, belum dinamai) | `060:silau` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| gerak | Tali (racikan berdiri, belum dinamai) | `070:tali` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | Teropong (racikan berdiri, belum dinamai) | `060:teropong` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| gerak | Teropong (racikan berdiri, belum dinamai) | `070:teropong` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| gerak | Teropong (racikan berdiri, belum dinamai) | `067:teropong` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| gerak | Teropong (racikan berdiri, belum dinamai) | `061:teropong` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | Teropong (racikan berdiri, belum dinamai) | `066:teropong` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| gerak | Tiarap (racikan tripo:tarik_celah_a, belum dinamai) | `061:tiarap` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| gerak | Topi (racikan berdiri, belum dinamai) | `069:topi` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | Topi2 (racikan tripo:standing_relax, belum dinamai) | `069:topi2` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| gerak | Turun (racikan tripo:jump_down, belum dinamai) | `069:turun` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| kit | // tiap frame; jarakTempuh (m) menentukan fase langkah, jadi telapak tidak seli… | `barisan.js:atur` | `motion/kit/barisan.js` | claude/perang-041-048 |
| kit | → {grup, pasang(besar)}: lingkaran bidik dan garis silang di depan lensa, sekel… | `isyarat.js:lingkaranBidik` | `motion/kit/isyarat.js` | claude/ecstatic-pascal-dsco6y |
| kit | → {mesh, atur(titik, terang 0..1, ukuran)}: cahaya lampu isyarat yang menyilauk… | `isyarat.js:kilauLampu` | `motion/kit/isyarat.js` | claude/ecstatic-pascal-dsco6y |
| kit | → {papan, pensil, tulis(jumlah huruf), ujung(goresan 0..1, w), pasangPensil(uju… | `isyarat.js:papanTulis` | `motion/kit/isyarat.js` | claude/ecstatic-pascal-dsco6y |
| kit | → 0..1: lampu berkedip menurut deret '1110100…', laju ketukan per detik | `isyarat.js:kedipSandi` | `motion/kit/isyarat.js` | claude/ecstatic-pascal-dsco6y |
| kit | gumpal api dan asap menyembur dari satu titik; u = detik sejak mulai. Di antara… | `kabin.js:sembur` | `motion/kit/kabin.js` | claude/eps-055-uji-30dtk |
| kit | turunkan atau naikkan orang sampai telapak terendahnya pas di lantai setinggi A… | `kabin.js:tapak` | `motion/kit/kabin.js` | claude/eps-055-uji-30dtk |
| kit | BARISAN JAUH: ratusan tentara stok yang berjalan, murah digambar | `barisan.js` | `motion/kit/barisan.js` | claude/perang-041-048 |
| kit | Benda dan efek pandangan orang pertama yang dipanen dari 068 Saburo Sakai (31 D… | `pandangan.js` | `motion/kit/pandangan.js` | claude/intelligent-bell-2m8qoc |
| kit | ISYARAT DAN CATATAN (seri Opa Jenderal; 067 USS William D. Porter) | `isyarat.js` | `motion/kit/isyarat.js` | claude/ecstatic-pascal-dsco6y |
| kit | KABIN: kebakaran dan orang di dalam badan pesawat, panenan 055 potongan 34 deti… | `kabin.js` | `motion/kit/kabin.js` | claude/eps-055-uji-30dtk |
| kit | Kain digenggam lalu jatuh, dan kertas diremas. Dipanen dari 070 Tujuh Provinsi … | `kain.js` | `motion/kit/kain.js` | claude/charming-darwin-1hrz96 |
| kit | Kapal malam: armada siluet dan lampu sorot, dipanen dari 060 Selat Sunda (31 De… | `kapal-malam.js` | `motion/kit/kapal-malam.js` | claude/060-tahap1-50dtk |
| kit | PENGEPUNG: lautan orang kecil untuk dilihat dari jauh atau dari atas (asal: 069… | `pengepung.js` | `motion/kit/pengepung.js` | claude/exciting-goldberg-mvaomm |
| kit | SAMUDRA — laut lepas, tiang air, api & asap tebal, tali, jangkauan tangan (041,… | `samudra.js` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | TAPAK: kaki tidak meluncur, dan uap napas di udara dingin (seri Opa Jenderal) | `tapak.js` | `motion/kit/tapak.js` | claude/magical-mendel-6n2sf0 |
| kit | TERBANG DI ATAS HUTAN (seri Opa Jenderal; 063 dorongan jet) | `udara.js` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | Tinta di peta meja, dipanen dari 070 Tujuh Provinsi (31 Des 2026, belum dinilai… | `tinta-peta.js` | `motion/kit/tinta-peta.js` | claude/charming-darwin-1hrz96 |
| kit | tiap frame; null = orang itu tidak digambar; s = perbesaran (1,2-1,7 kalau kame… | `pengepung.js:susun` | `motion/kit/pengepung.js` | claude/exciting-goldberg-mvaomm |
| kit | dipanggil sesudah pijak(): telapak rata di lantai, jari ke arah itu (061: orang… | `raih.js:tapakRata` | `motion/kit/raih.js` | claude/eps-061-krait-50dtk |
| kit | gagang telepon radio di telapak, corong ke muka; kembalian = tempat kabel | `raih.js:gagang` | `motion/kit/raih.js` | claude/exciting-goldberg-mvaomm |
| kit | sama dengan tekuk(), senapannya ikut tangan; WAJIB untuk orang yang memegang se… | `raih.js:tekukSenapan` | `motion/kit/raih.js` | claude/magical-mendel-6n2sf0 |
| kit | // lingkaran buih bekas bom | `samudra.js:jatuh` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | // opsional, maks 24 titik: jejak baling-baling yang MELENGKUNG; setengahLebar … | `samudra.js:atur` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | // tangan tentara stok ke titik tertentu (IK dua ruas) | `samudra.js:jangkau` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | LT.kapalMati(i) // buih di garis air + jejak di belakang; ukuran = SETENGAH pan… | `samudra.js:kapal` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | dihitung SEKALI di siapkan(), tidak boleh di dalam frame. | `tapak.js:jalanTapak` | `motion/kit/tapak.js` | claude/magical-mendel-6n2sf0 |
| kit | uap napas dari mulut, di antara PUF.awal() dan PUF.akhir(), sesudah A.pose(). | `tapak.js:uap` | `motion/kit/tapak.js` | claude/magical-mendel-6n2sf0 |
| kit | {awan(w, n, m), serabut(w, n, k)}: awan di bawah dan di samping pesawat, lewat … | `udara.js:awanLaju` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | {grup, atur(w, laju), sungaiX}: hutan berbukit 26 x 30 km dengan sungai berkelo… | `udara.js:rimba` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | fungsi (i, kuat, w): nyala mesin jet per nosel | `udara.js:nyalaNosel` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | fungsi (jari, k, alfa): lingkaran jangkauan bensin di atas peta, k 0..1 = jingg… | `udara.js:jangkauan` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | jejak di belakang satu titik pesawat: bensin, asap, atau api | `udara.js:jejak` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| kit | ledakan antipesawat: kilat kecil lalu gumpalan hitam yang tertinggal di belakang | `udara.js:letusan` | `motion/kit/udara.js` | claude/zealous-ritchie-g0mdx5 |
| suara | celah sempit di bawah geladak, laut teredam dan lambung mengerang (asal 064) | `bawah_geladak` | `motion/kit/suasana.py` | claude/blissful-clarke-3121gb |
| suara | 070 | `remas_kertas` | `motion/kit/racikan.py` | claude/charming-darwin-1hrz96 |
| suara | 070 | `gelas_beradu` | `motion/kit/racikan.py` | claude/charming-darwin-1hrz96 |
| suara | air kecil menepuk lambung kayu, malam tenang (asal 061) | `riak_lambung` | `motion/kit/racikan.py` | claude/eps-061-krait-50dtk |
| suara | beberapa orang mendorong batang kapstan, gerigi berdetak, rantai jangkar terser… | `kapstan` | `motion/kit/racikan.py` | claude/charming-darwin-1hrz96 |
| suara | benda besi berat menghantam geladak baja, geladaknya berdengung (asal 064) | `besi_jatuh` | `motion/kit/racikan.py` | claude/blissful-clarke-3121gb |
| suara | di dalam kokpit jet: gemuruh teredam, udara masker, panel bergetar (asal 063) | `kokpit_jet` | `motion/kit/racikan.py` | claude/zealous-ritchie-g0mdx5 |
| suara | dua pesawat bertabrakan: suara lain disunyikan sesaat, hantaman berlapis, pelat… | `tabrakan_pesawat` | `motion/kit/racikan.py` | claude/eloquent-mccarthy-bukbzu |
| suara | kaca kokpit pecah kena peluru waktu gerak lambat, serpihannya berdenting melaya… | `kaca_melayang` | `motion/kit/racikan.py` | claude/intelligent-bell-2m8qoc |
| suara | kapal besar diam di dekat, mesinnya menggeram pelan (asal 061) | `mesin_lawan` | `motion/kit/racikan.py` | claude/eps-061-krait-50dtk |
| suara | melompat masuk parit berlantai papan (asal 069) | `terjun_parit` | `motion/kit/racikan.py` | claude/exciting-goldberg-mvaomm |
| suara | mesin jet dimatikan: gemuruhnya hilang dulu, lengkingnya turun pelan sampai dia… | `turbin_mati` | `motion/kit/racikan.py` | claude/zealous-ritchie-g0mdx5 |
| suara | mesin jet: gemuruh semburan + lengking turbin; rpm(u) pengali nada dan tenaga (… | `jet` | `motion/kit/racikan.py` | claude/zealous-ritchie-g0mdx5 |
| suara | pegas di dalam bom berdenting sesudah senyap (asal 064) | `bom_berdenting` | `motion/kit/racikan.py` | claude/blissful-clarke-3121gb |
| suara | peluru meriam berat berpindah tangan (asal 060) | `oper_peluru` | `motion/kit/racikan.py` | claude/060-tahap1-50dtk |
| suara | pemadam api menyembur dari detik a sampai z lalu habis (asal 055) | `pemadam_api` | `motion/kit/racikan.py` | claude/eps-055-uji-30dtk |
| suara | pesawat berbaling-baling lewat tepat di atas kepala, rendah di atas laut, airny… | `lewat_atas_air` | `motion/kit/racikan.py` | claude/intelligent-bell-2m8qoc |
| suara | pistol suar meletus lalu suarnya mendesing naik d detik (asal 060) | `pistol_suar` | `motion/kit/racikan.py` | claude/060-tahap1-50dtk |
| suara | satu orang melangkah di salju, remukan pendek tiap tapak (asal 066) | `langkah_salju` | `motion/kit/racikan.py` | claude/magical-mendel-6n2sf0 |
| suara | satu peluru kena besi kapal, pelatnya berdenting (asal 062) | `besi` | `motion/kit/racikan.py` | claude/sharp-sagan-vlnynf |
| suara | satu peluru mendesing lewat dekat telinga (asal 062) | `desing` | `motion/kit/racikan.py` | claude/sharp-sagan-vlnynf |
| suara | satu peluru menghantam salju (asal 066) | `peluru_salju` | `motion/kit/racikan.py` | claude/magical-mendel-6n2sf0 |
| suara | senapan mesin berat dari sebelah penembaknya, dentum rendah dan selongsong jatu… | `senapan_berat` | `motion/kit/racikan.py` | claude/magical-mendel-6n2sf0 |
| suara | siulan pendek, ledakan, lalu tanah berjatuhan (asal 069) | `mortir_jatuh` | `motion/kit/racikan.py` | claude/exciting-goldberg-mvaomm |
| suara | tangan mengaduk peluru di peti; n=1 satu butir jatuh (asal 069) | `peluru_beradu` | `motion/kit/racikan.py` | claude/exciting-goldberg-mvaomm |
| suara | tiga laras penjelajah berat menembak bersamaan, dada bergetar (asal 060) | `salvo_penjelajah` | `motion/kit/racikan.py` | claude/060-tahap1-50dtk |
| suara | topi jatuh ke geladak kayu lalu meluncur sebentar (asal 062) | `topi_jatuh` | `motion/kit/racikan.py` | claude/sharp-sagan-vlnynf |
| suara | truk berhenti dengan mesin menyala (asal 069) | `truk_langsam` | `motion/kit/racikan.py` | claude/exciting-goldberg-mvaomm |
| suara | ujung besi berat mendarat di kaca depan: ketukan tumpul, kaca retak, besi berge… | `besi_ke_kaca` | `motion/kit/racikan.py` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | anak w4 (041-tanker-ohio) | `041:w4` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | bapak w6 (041-tanker-ohio) | `041:w6` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | buruh w2 (041-tanker-ohio) | `041:w2` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | laksamana c1 (041-tanker-ohio) | `041:c1` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | nelayan w1 (041-tanker-ohio) | `041:w1` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | nenek w5 (041-tanker-ohio) | `041:w5` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | nona w3 (041-tanker-ohio) | `041:w3` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing p1 (041-tanker-ohio) | `041:p1` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-2 p2 (041-tanker-ohio) | `041:p2` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-3 p3 (041-tanker-ohio) | `041:p3` | `motion/episodes/041-tanker-ohio/tentara.json` | claude/perang-041-048 |
| tentara episode | penerbang b (042-old-666) | `042:b` | `motion/episodes/042-old-666/tentara.json` | claude/perang-041-048 |
| tentara episode | penerbang g (042-old-666) | `042:g` | `motion/episodes/042-old-666/tentara.json` | claude/perang-041-048 |
| tentara episode | penerbang k (042-old-666) | `042:k` | `motion/episodes/042-old-666/tentara.json` | claude/perang-041-048 |
| tentara episode | penerbang p (042-old-666) | `042:p` | `motion/episodes/042-old-666/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing p1 (043-uss-johnston) | `043:p1` | `motion/episodes/043-uss-johnston/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-2 p2 (043-uss-johnston) | `043:p2` | `motion/episodes/043-uss-johnston/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-4 p3 (043-uss-johnston) | `043:p3` | `motion/episodes/043-uss-johnston/tentara.json` | claude/perang-041-048 |
| tentara episode | perwira k1 (043-uss-johnston) | `043:k1` | `motion/episodes/043-uss-johnston/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-10 a4 (044-audie-murphy) | `044:a4` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-12 a5 (044-audie-murphy) | `044:a5` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-2 mu (044-audie-murphy) | `044:mu` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-4 a1 (044-audie-murphy) | `044:a1` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-6 a2 (044-audie-murphy) | `044:a2` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-8 a3 (044-audie-murphy) | `044:a3` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | fotografer s1 (044-audie-murphy) | `044:s1` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-2 j1 (044-audie-murphy) | `044:j1` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-3 j2 (044-audie-murphy) | `044:j2` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-5 j3 (044-audie-murphy) | `044:j3` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-7 j4 (044-audie-murphy) | `044:j4` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | teknisi s2 (044-audie-murphy) | `044:s2` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | wartawan s3 (044-audie-murphy) | `044:s3` | `motion/episodes/044-audie-murphy/tentara.json` | claude/perang-041-048 |
| tentara episode | inggris16-2 k1 (045-st-nazaire) | `045:k1` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | inggris16-3 k2 (045-st-nazaire) | `045:k2` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | inggris16-5 k3 (045-st-nazaire) | `045:k3` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | inggris16-7 k4 (045-st-nazaire) | `045:k4` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-1 o4 (045-st-nazaire) | `045:o4` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-5 o3 (045-st-nazaire) | `045:o3` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing s1 (045-st-nazaire) | `045:s1` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-2 s2 (045-st-nazaire) | `045:s2` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-3 s3 (045-st-nazaire) | `045:s3` | `motion/episodes/045-st-nazaire/tentara.json` | claude/perang-041-048 |
| tentara episode | laksamana c1 (046-venturer-u864) | `046:c1` | `motion/episodes/046-venturer-u864/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing g2 (046-venturer-u864) | `046:g2` | `motion/episodes/046-venturer-u864/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-2 a1 (046-venturer-u864) | `046:a1` | `motion/episodes/046-venturer-u864/tentara.json` | claude/perang-041-048 |
| tentara episode | pelautAsing-4 g1 (046-venturer-u864) | `046:g1` | `motion/episodes/046-venturer-u864/tentara.json` | claude/perang-041-048 |
| tentara episode | awakTank aw (047-kv-raseiniai) | `047:aw` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-1 pj (047-kv-raseiniai) | `047:pj` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-2 j1 (047-kv-raseiniai) | `047:j1` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-3 j2 (047-kv-raseiniai) | `047:j2` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-5 j3 (047-kv-raseiniai) | `047:j3` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | jerman44-7 j4 (047-kv-raseiniai) | `047:j4` | `motion/episodes/047-kv-raseiniai/tentara.json` | claude/perang-041-048 |
| tentara episode | amerika44-8 t3 (055-snuffy-smith) | `055:t3` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | amerika44-8 up (055-snuffy-smith) | `055:up` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | buruh jm (055-snuffy-smith) | `055:jm` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | buruh kd2 (055-snuffy-smith) | `055:kd2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | mekanik kd (055-snuffy-smith) | `055:kd` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang a1 (055-snuffy-smith) | `055:a1` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | penerbang a2 (055-snuffy-smith) | `055:a2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | penerbang a3 (055-snuffy-smith) | `055:a3` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang j2 (055-snuffy-smith) | `055:j2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang j3 (055-snuffy-smith) | `055:j3` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang s5 (055-snuffy-smith) | `055:s5` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang s6 (055-snuffy-smith) | `055:s6` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang sm2 (055-snuffy-smith) | `055:sm2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang sm3 (055-snuffy-smith) | `055:sm3` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang smd (055-snuffy-smith) | `055:smd` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang wd (055-snuffy-smith) | `055:wd` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-uji-30dtk |
| tentara episode | teknisi dp (055-snuffy-smith) | `055:dp` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | teknisi t1 (055-snuffy-smith) | `055:t1` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | teknisi t2 (055-snuffy-smith) | `055:t2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | amerika44-1 pi (060-selat-sunda) | `060:pi` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-2 r1 (060-selat-sunda) | `060:r1` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-3 d2 (060-selat-sunda) | `060:d2` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-3 r2 (060-selat-sunda) | `060:r2` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-4 r3 (060-selat-sunda) | `060:r3` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-5 p2 (060-selat-sunda) | `060:p2` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-6 r4 (060-selat-sunda) | `060:r4` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-7 p1 (060-selat-sunda) | `060:p1` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-8 d1 (060-selat-sunda) | `060:d1` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | amerika44-9 kp (060-selat-sunda) | `060:kp` | `motion/episodes/060-selat-sunda/tentara.json` | claude/060-tahap1-50dtk |
| tentara episode | jepang42-3 m1 (061-kapal-krait) | `061:m1` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | jepang42-6 m2 (061-kapal-krait) | `061:m2` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-1 j (061-kapal-krait) | `061:j` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-10 h2 (061-kapal-krait) | `061:h2` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-11 h3 (061-kapal-krait) | `061:h3` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-2 b (061-kapal-krait) | `061:b` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-3 c (061-kapal-krait) | `061:c` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-4 k (061-kapal-krait) | `061:k` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-5 d (061-kapal-krait) | `061:d` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-6 e (061-kapal-krait) | `061:e` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-7 f (061-kapal-krait) | `061:f` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-8 g (061-kapal-krait) | `061:g` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayanSamaran-9 h1 (061-kapal-krait) | `061:h1` | `motion/episodes/061-kapal-krait/tentara.json` | claude/eps-061-krait-50dtk |
| tentara episode | nelayan a1 (062-growler) | `062:a1` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan a2 (062-growler) | `062:a2` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan a3 (062-growler) | `062:a3` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan b1 (062-growler) | `062:b1` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan b2 (062-growler) | `062:b2` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan kp (062-growler) | `062:kp` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | nelayan xo (062-growler) | `062:xo` | `motion/episodes/062-growler/tentara.json` | claude/sharp-sagan-vlnynf |
| tentara episode | penerbangJet67 pd (063-pardos-push) | `063:pd` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | penerbangJet67 wb (063-pardos-push) | `063:wb` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | penerbangJet67-2 am (063-pardos-push) | `063:am` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | penerbangJet67-2 wa (063-pardos-push) | `063:wa` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | vietnam v1 (063-pardos-push) | `063:v1` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | vietnam-2 v2 (063-pardos-push) | `063:v2` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | vietnam-3 v3 (063-pardos-push) | `063:v3` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | vietnam-4 v4 (063-pardos-push) | `063:v4` | `motion/episodes/063-pardos-push/tentara.json` | claude/zealous-ritchie-g0mdx5 |
| tentara episode | nelayan c1 (064-thrasher) | `064:c1` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | nelayan c2 (064-thrasher) | `064:c2` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | nelayan c3 (064-thrasher) | `064:c3` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | nelayan gd (064-thrasher) | `064:gd` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | nelayan kp (064-thrasher) | `064:kp` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | nelayan rb (064-thrasher) | `064:rb` | `motion/episodes/064-thrasher/tentara.json` | claude/blissful-clarke-3121gb |
| tentara episode | penerbang a1 (065-dua-b17) | `065:a1` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| tentara episode | penerbang a2 (065-dua-b17) | `065:a2` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| tentara episode | penerbang a3 (065-dua-b17) | `065:a3` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| tentara episode | penerbang kp (065-dua-b17) | `065:kp` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| tentara episode | penerbang rj (065-dua-b17) | `065:rj` | `motion/episodes/065-dua-b17/tentara.json` | claude/eloquent-mccarthy-bukbzu |
| tentara episode | amerika44-1 bk (066-lanzerath-ridge) | `066:bk` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | amerika44-2 a1 (066-lanzerath-ridge) | `066:a1` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | amerika44-4 a2 (066-lanzerath-ridge) | `066:a2` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | amerika44-7 a3 (066-lanzerath-ridge) | `066:a3` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | amerika44-9 a4 (066-lanzerath-ridge) | `066:a4` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | penerjunJerman44-1 g1 (066-lanzerath-ridge) | `066:g1` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | penerjunJerman44-2 g2 (066-lanzerath-ridge) | `066:g2` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | penerjunJerman44-4 g3 (066-lanzerath-ridge) | `066:g3` | `motion/episodes/066-lanzerath-ridge/tentara.json` | claude/magical-mendel-6n2sf0 |
| tentara episode | amerika44-1 t1 (067-uss-porter) | `067:t1` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-10 jm (067-uss-porter) | `067:jm` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-2 km (067-uss-porter) | `067:km` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-3 kl (067-uss-porter) | `067:kl` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-3 t3 (067-uss-porter) | `067:t3` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-4 t2 (067-uss-porter) | `067:t2` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-5 op (067-uss-porter) | `067:op` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-6 js (067-uss-porter) | `067:js` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-6 pd (067-uss-porter) | `067:pd` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-7 t4 (067-uss-porter) | `067:t4` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-8 ji (067-uss-porter) | `067:ji` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-9 kp (067-uss-porter) | `067:kp` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | amerika44-9 pw (067-uss-porter) | `067:pw` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | pejabat pr (067-uss-porter) | `067:pr` | `motion/episodes/067-uss-porter/tentara.json` | claude/ecstatic-pascal-dsco6y |
| tentara episode | penerbang ga (068-saburo-sakai) | `068:ga` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| tentara episode | penerbang gb (068-saburo-sakai) | `068:gb` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| tentara episode | penerbang sk (068-saburo-sakai) | `068:sk` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| tentara episode | penerbang wm (068-saburo-sakai) | `068:wm` | `motion/episodes/068-saburo-sakai/tentara.json` | claude/intelligent-bell-2m8qoc |
| tentara episode | perdamaian61-1 k1 (069-jadotville) | `069:k1` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-2 a1 (069-jadotville) | `069:a1` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-2 m1 (069-jadotville) | `069:m1` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-3 a2 (069-jadotville) | `069:a2` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-4 a7 (069-jadotville) | `069:a7` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-5 a3 (069-jadotville) | `069:a3` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-5 m2 (069-jadotville) | `069:m2` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-6 a4 (069-jadotville) | `069:a4` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-7 a5 (069-jadotville) | `069:a5` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-7 m3 (069-jadotville) | `069:m3` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-8 a6 (069-jadotville) | `069:a6` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | perdamaian61-8 m4 (069-jadotville) | `069:m4` | `motion/episodes/069-jadotville/tentara.json` | claude/exciting-goldberg-mvaomm |
| tentara episode | laksamana p1 (070-tujuh-provinsi) | `070:p1` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia b4 (070-tujuh-provinsi) | `070:b4` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia sm (070-tujuh-provinsi) | `070:sm` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia-2 b1 (070-tujuh-provinsi) | `070:b1` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia-2 tr (070-tujuh-provinsi) | `070:tr` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia-3 b2 (070-tujuh-provinsi) | `070:b2` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | pelautIndonesia-4 b3 (070-tujuh-provinsi) | `070:b3` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |
| tentara episode | perwira p2 (070-tujuh-provinsi) | `070:p2` | `motion/episodes/070-tujuh-provinsi/tentara.json` | claude/charming-darwin-1hrz96 |

Benda 3D yang hanya ada di cabang: 40 (claude/perang-041-048, claude/cool-newton-efx07v, claude/cozyclay-gerak); lihat `katalog.json`.

## Resep kamera (sudut khas)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Benda melayang lewat dekat lensa | `bendaKeLensa` | dipakai 3 adegan (046, 051, 052), juri S 1,7 E 2,0, user 1,3, gabungan 1,4 · Kamera diam di samping lintasan; roda, bom, topi, atau selongsong terbang mendekat dan lewat persis di depan lensa · RK.bendaKeLensa({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Dari atas ekor ke pengejar | `atasEkor` | dipakai 1 adegan (052), juri S 2,0 E 2,0, user 2,0, gabungan 2,0 · Kamera di atas badan belakang menghadap ke belakang; ekor dan sirip di depan lensa, pengejar membesar di belakangnya · RK.atasEkor({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Dari belakang kepala ke cakrawala | `punggungCakrawala` | dipakai 1 adegan (056), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di belakang kepala orang yang mencari sesuatu, naik pelan sampai yang dicari muncul di cakrawala (belum dinilai user) · RK.punggungCakrawala({…}) | `motion/kit/resep-kamera.js` | main +29 cabang · disetujui user (27 Des) |
| Dari dalam tabung atau laras | `dalamTabung` | dipakai 4 adegan (043, 046, 047, 050), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera di dalam tabung torpedo atau laras beralur, mulutnya bulat terang, lalu dunia di luar atau benda keluar lewat lensa · RK.dalamTabung({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Dari hidung kaca pengebom | `hidungKaca` | dipakai 5 adegan (042), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di dalam hidung kaca, rangka kaca membingkai layar, laut atau sasaran di bawah dan di depan · RK.hidungKaca({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Dari mata pelakunya | `mataPelaku` | dipakai 11 adegan (039, 043, 046, 049, 051, 053), juri S 1,9 E 1,8, user 1,3, gabungan 1,5 · Kamera di mata orang yang berbuat, tangannya sendiri masuk layar (menulis, turun tangga, memutar katup) · RK.mataPelaku({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Dari mata pilot | `mataPilot` | dipakai 7 adegan (042, 051, 052), juri S 1,8 E 1,3, user 1,7, gabungan 1,8 · Kamera di mata pilot menghadap kaca depan, panel dan bingkai kanopi di layar, cakrawala ikut miring saat pesawat berbelok · RK.mataPilot({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Di bawah perut yang menyapu lewat | `bawahPerut` | dipakai 10 adegan (041, 046, 048, 051, 052, 053), juri S 1,4 E 1,8, user 1,1, gabungan 1,2 · Kamera rendah di bawah jalur pesawat atau kapal; perut, roda, ruang bom menutup layar saat lewat di atas · RK.bawahPerut({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Di depan benda sambil menoleh ke belakang | `depanMenoleh` | dipakai 2 adegan (048, 056), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera terbang di depan peluru atau pesawat, melihat ke belakang: benda itu dan penembaknya di belakang · RK.depanMenoleh({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Lawan di cermin kokpit | `cerminKokpit` | dipakai 1 adegan (052), juri S 2,0 E 1,0, user 2,0, gabungan 2,0 · Kamera dekat sekali ke cermin di bingkai kanopi; yang terlihat di cermin adalah pengejar di belakang. Cermin pantul dipasang di episode · RK.cerminKokpit({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Lensa di tanah, benda lewat di atasnya | `lensaTanah` | dipakai 11 adegan (044, 045, 047, 053, 056), juri S 1,6 E 1,9, user 1,0, gabungan 1,2 · Kamera ditanam di tanah, salju, air, atau landasan, menengadah: rantai tank, kolong truk, sepatu bot, atau roda pesawat lewat di atas lensa · RK.lensaTanah({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Lewat celah atau lubang | `lewatCelah` | dipakai 16 adegan (041, 044, 045, 046, 047, 048, 049, 050, 051, 056), juri S 1,8 E 1,8, user 1,1, gabungan 1,3 · Kamera tepat di balik celah intip, jari-jari roda, lubang pintu, palka, atau laci: bingkai gelap di tepi, yang dilihat di tengah · RK.lewatCelah({… | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Lewat lingkaran bidikan lawan | `lewatBidikan` | dipakai 2 adegan (052), juri S 2,0 E 1,5, user 2,0, gabungan 2,0 · Kamera di mata penembak lawan, sasaran bergoyang di dalam lingkaran bidik lalu masuk ke tengah. Cincin bidik dipasang di episode · RK.lewatBidikan({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Menempel di belakang benda yang melaju | `ikutBelakang` | dipakai 10 adegan (039, 041, 042, 046, 047, 048, 051, 052, 056), juri S 1,4 E 1,4, user 1,4, gabungan 1,4 · Kamera menempel tepat di belakang torpedo, peluru, bom, atau burung; dunia lewat, benda itu tetap di tengah sampai kena · RK.ikutBelakang({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Menunggang laras, melihat balik ke awak | `tungganLaras` | dipakai 5 adegan (043, 044, 046, 048, 056), juri S 2,0 E 1,8, user 1,0, gabungan 1,3 · Kamera di atas ujung laras atau ujung benda, menghadap ke belakang: laras memanjang ke awaknya yang membidik · RK.tungganLaras({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Menyusur dinding sampai ke orang yang bekerja | `susurDinding` | dipakai 1 adegan (056), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera rapat di lambung atau dinding panjang, maju pelan sejajar pekerjanya; dinding jadi garis yang menarik mata ke jauh (belum dinilai user) · RK.susurDinding({…}) | `motion/kit/resep-kamera.js` | main +29 cabang · disetujui user (27 Des) |
| Menyusuri laras dari moncong ke muka penembak | `susurLaras` | dipakai 3 adegan (044, 047, 056), juri S 1,0 E 1,5, user 1,0, gabungan 1,0 · Kamera mulai di depan moncong, bergeser menyusuri laras sampai muka penembak di ujungnya · RK.susurLaras({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Muka di balik kaca jarum | `balikKaca` | dipakai 3 adegan (043, 046, 053), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera di balik kaca alat ukur: jarum dan angka besar di depan, muka orang yang membacanya di belakang · RK.balikKaca({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Mundur dari detail sampai semuanya terlihat | `mundurUngkap` | dipakai 9 adegan (041, 044, 045, 052, 053, 056), juri S 1,3 E 1,5, user 1,1, gabungan 1,1 · Mulai dari detail kecil memenuhi layar (kabel bom, muka di jendela), mundur terus sampai keadaan besarnya terungkap · RK.mundurUngkap({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Naik lurus dari bawah | `naikLurus` | dipakai 4 adegan (039, 044, 056), juri S 1,5 E 2,0, user 1,3, gabungan 1,3 · Kamera naik tegak dari satu titik (lubang, menara), terus menatap titik itu sampai keadaan di sekelilingnya terlihat · RK.naikLurus({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Potongan: dalam dan luar sekaligus | `potongan` | dipakai 4 adegan (041, 045, 047, 050), juri S 1,7 E 1,7, user 1,3, gabungan 1,4 · Kamera tegak lurus ke bidang potong (dinding tank, tangki kapal): luar kena tembak, dalam orangnya selamat · RK.potongan({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Tegak lurus dari atas | `tegakLurus` | dipakai 10 adegan (043, 045, 046, 048, 049, 050, 053, 056), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Kamera tepat di atas, menghadap lurus ke bawah: bentuk dan bayangan benda masuk pas ke tempatnya (dok, geladak, lingkaran jejak) · RK.tegakLurus({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |
| Turun menembus geladak | `turunMenembus` | dipakai 2 adegan (041, 056), belum dinilai juri, user 1,5, gabungan 1,5 · Kamera turun lurus menembus geladak atau atap ke ruang di bawahnya (tangki, palka, ruang mesin), lalu mendatar · RK.turunMenembus({…}) | `motion/kit/resep-kamera.js` | main +34 cabang · disetujui user (27 Des) |

## Resep suasana (cahaya, cuaca, warna, bunyi latar)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Badai di laut | `badai-laut` | belum dipakai adegan mana pun · Ombak setinggi rumah, buih tertiup angin, langit gelap, hujan mendatar. Konvoi dihantam badai, kapal tenggelam · RS.pakai('badai-laut') | `motion/kit/resep-suasana.js` | main +22 cabang · belum dinilai user |
| Badai pasir gurun | `badai-pasir` | belum dipakai adegan mana pun · Udara cokelat jingga, pasir melesat mendatar, matahari nyaris hilang, pandangan puluhan meter. Tersesat, konvoi gurun · RS.pakai('badai-pasir') | `motion/kit/resep-suasana.js` | main +22 cabang · belum dinilai user |
| Di bawah laut | `bawah-laut` | dipakai 10 adegan (046, 050), juri S 1,6 E 1,8, user 1,0, gabungan 1,2 · Biru hijau pekat, sinar dari permukaan, salju laut melayang. Kapal selam berburu, torpedo di air · RS.pakai('bawah-laut') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Di dalam badan pesawat | `kabin-pesawat` | dipakai 8 adegan (042, 053), juri S 1,6 E 1,6, user 1,4, gabungan 1,4 · Ruang rusuk logam, sinar matahari masuk dari jendela samping. Penembak, juru foto, penumpang · RS.pakai('kabin-pesawat') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Fajar di laut | `fajar-laut` | dipakai 4 adegan (045, 056), juri S 2,0 E 1,0, user 1,0, gabungan 1,3 · Langit biru pucat ke jingga di cakrawala, cahaya rendah dari depan. Pagi sesudah malam yang panjang · RS.pakai('fajar-laut') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Fajar di padang | `padang-fajar` | dipakai 1 adegan (047), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Cakrawala jingga, kabut pagi tebal, matahari rendah di belakang benda. Sebelum serangan · RS.pakai('padang-fajar') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Geladak terbakar | `geladak-terbakar` | dipakai 8 adegan (043, 056), juri S 1,6 E 1,7, user 1,0, gabungan 1,2 · Siang kelabu tembaga, asap hitam mengepul, api di geladak. Kapal kena tembak · RS.pakai('geladak-terbakar') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Gerimis pagi di hutan | `gerimis-pagi` | belum dipakai adegan mana pun · Hujan tipis, cahaya lembut kelabu hijau, tanah basah, genangan bercincin. Patroli, menunggu, mundur diam-diam · RS.pakai('gerimis-pagi') | `motion/kit/resep-suasana.js` | main +22 cabang · belum dinilai user |
| Hujan deras di hutan | `hujan-deras` | belum dipakai adegan mana pun · Kelabu pekat, hujan miring, lumpur mengilap, pandangan pendek. Serbuan di lumpur, tank terjebak · RS.pakai('hujan-deras') | `motion/kit/resep-suasana.js` | main +22 cabang · belum dinilai user |
| Kabut hutan tempur | `kabut-hutan` | dipakai 6 adegan (039), belum dinilai juri, user 2,0, gabungan 2,0 · Kelabu cokelat, kabut tebal rendah di antara pohon, matahari pucat. Hutan Argonne, terkepung · RS.pakai('kabut-hutan') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Kokpit di udara | `kokpit` | dipakai 7 adegan (052), juri S 1,7 E 1,0, user 2,0, gabungan 1,9 · Langit tinggi, cahaya dari depan atas masuk kaca, isi lembut di panel. Mata pilot, cermin, bidikan · RS.pakai('kokpit') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Lampu darurat merah | `darurat-merah` | dipakai 2 adegan (050), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Hampir hitam, satu lampu merah redup, kabut tebal. Kapal selam karam, ruang gelap tanpa listrik · RS.pakai('darurat-merah') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Landasan siang | `landasan` | dipakai 3 adegan (042, 048), juri S 1,0 E 2,0, user 1,3, gabungan 1,2 · Biru muda, cahaya keras, kabut tipis di landasan. Pesawat lepas landas, pangkalan pulau · RS.pakai('landasan') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Langit tinggi | `langit-tinggi` | dipakai 21 adegan (042, 051, 052), juri S 1,7 E 1,8, user 1,7, gabungan 1,7 · Biru dalam di atas awan, cahaya keras, kabut nyaris tidak ada. Pesawat di ketinggian 7.000 m · RS.pakai('langit-tinggi') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Laut kelabu, langit mendung | `kelabu-laut` | dipakai 18 adegan (043, 053), juri S 1,6 E 1,8, user 1,0, gabungan 1,2 · Awan rendah, cahaya datar dingin, laut gelap. Pertempuran laut yang berat, hujan badai · RS.pakai('kelabu-laut') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Lorong batu terang | `ruang-batu` | dipakai 7 adegan (051), juri S 1,4 E 1,9, user 1,0, gabungan 1,1 · Dinding kelabu pucat, cahaya dari atas, kabut nyaris tidak ada. Penjara, lorong benteng · RS.pakai('ruang-batu') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Malam badai petir | `badai-petir` | belum dipakai adegan mana pun · Hampir gelap, hujan deras, petir menerangi semuanya sekejap dengan bayangan tajam. Menyusup, penyergapan malam · RS.pakai('badai-petir') | `motion/kit/resep-suasana.js` | main +22 cabang · belum dinilai user |
| Malam di laut | `malam-laut` | dipakai 25 adegan (045, 049, 050, 056), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Hampir hitam biru, bulan dingin dari samping, laut memantul samar. Menyusup malam, kapal selam di permukaan · RS.pakai('malam-laut') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Malam di padang | `malam-padang` | dipakai 2 adegan (047), juri S 1,5 E 2,0, user 1,0, gabungan 1,2 · Biru gelap, bulan pucat dari samping rendah. Zeni menyelinap, ledakan malam terlihat terang · RS.pakai('malam-padang') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Padang siang terang | `padang-siang` | dipakai 19 adegan (047), juri S 1,5 E 1,7, user 1,0, gabungan 1,2 · Langit biru, ladang hijau, kabut tipis di kejauhan. Tank di jalan, pertempuran terbuka · RS.pakai('padang-siang') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Pantai tropis siang | `pantai-tropis` | dipakai 11 adegan (048, 056), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Biru tajam, cakrawala putih, matahari tinggi. Pulau, pantai pendaratan · RS.pakai('pantai-tropis') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Ruang kantor lampu kuning | `kantor-lampu` | dipakai 2 adegan (049), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Cokelat gelap, lampu meja hangat, kabut tipis. Membaca dokumen, ruang komandan · RS.pakai('kantor-lampu') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Ruang kapal kemasukan air | `ruang-banjir` | dipakai 12 adegan (041, 049), juri S 1,7 E 1,5, user 1,1, gabungan 1,3 · Gelap hijau kehitaman, senter dan cahaya dari palka, air naik. Mengambil buku sandi sebelum tenggelam · RS.pakai('ruang-banjir') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Ruang kendali kapal selam | `ruang-kapal-selam` | dipakai 11 adegan (046, 050), juri S 1,5 E 1,5, user 1,0, gabungan 1,2 · Gelap kelabu dingin, cahaya putih dari lampu atas, kabut rapat. Periskop, jarum, juru torpedo · RS.pakai('ruang-kapal-selam') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Salju siang kelabu | `salju-siang` | dipakai 13 adegan (044), juri S 1,5 E 1,8, user 1,0, gabungan 1,2 · Langit putih kelabu, salju turun, cahaya datar. Ladang salju, hutan cemara musim dingin · RS.pakai('salju-siang') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Salju terang tinggi | `salju-terang` | dipakai 8 adegan (051), juri S 1,4 E 1,8, user 1,0, gabungan 1,1 · Biru jernih, salju berkilau, matahari rendah keemasan. Terbang rendah di atas desa salju · RS.pakai('salju-terang') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Senja di salju | `salju-senja` | dipakai 5 adegan (044), juri S 1,4 E 1,6, user 1,0, gabungan 1,1 · Biru tua ke jingga merah di cakrawala, matahari hampir tenggelam. Pertahanan terakhir sebelum gelap · RS.pakai('salju-senja') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Siang cerah di laut | `siang-laut` | dipakai 25 adegan (041, 048, 052, 056), juri S 1,6 E 1,8, user 1,5, gabungan 1,5 · Langit biru tua, cakrawala terang, laut bergelombang. Konvoi, kapal berlayar, serangan udara siang · RS.pakai('siang-laut') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Sore keemasan | `sore-emas` | dipakai 5 adegan (041, 043, 053, 056), juri S 1,3 E 1,7, user 1,2, gabungan 1,2 · Matahari rendah jingga dari samping, bayangan panjang. Pulang, selamat, penutup yang lega · RS.pakai('sore-emas') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |
| Tabir asap keemasan | `tabir-asap` | dipakai 1 adegan (043), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kabut kuning kecokelatan menelan kapal, matahari tembus samar. Kapal bersembunyi di asap · RS.pakai('tabir-asap') | `motion/kit/resep-suasana.js` | main +34 cabang · disetujui user (27 Des) |

## Benda 3D (GLB)

4369 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Kapal | 264 | `kapal-penabrak-dok-42-remuk`, `kapal-penabrak-dok-42`, `kapal-selam-inggris-43`, `kapal-bantalan-patroli-rawa-66` |
| Senapan | 241 | `senapan-alur-inggris-00`, `senapan-antimateriel-20mm-98`, `senapan-antimateriel-azerbaijan-08`, `senapan-antimateriel-prancis-93` |
| Tank | 228 | `tank-pendamping-13`, `tank`, `tank-amfibi-pelampung-42`, `tank-anak-benua-01` |
| Rudal | 184 | `rudal-lepas-antikapal-77`, `rudal-lepas-antikapal-79`, `rudal-antikapal-empat-corong-77`, `rudal-antikapal-heli-inggris-82` |
| Meriam | 142 | `meriam-jip-amerika-17`, `meriam-truk-belanda-93`, `meriam-truk-korea-18`, `meriam-truk-india-21` |
| Drone | 141 | `drone-dua-baling-21`, `drone-dua-turboprop-19`, `drone-kanard-08`, `drone-raksasa-eropa-27` |
| Barang kecil | 108 | `barang-amplop-surat-klasik`, `barang-amunisi`, `barang-bak-mandi-enamel`, `barang-bangku` |
| Helikopter | 104 | `heli-autogiro-34`, `heli-layang-kapal-selam-42`, `heli`, `heli-ambulans-gelembung-51` |
| Pistol | 102 | `pistol-batu-api`, `pistol-rusia-96`, `pistol-gelombang-97`, `pistol-dinas-11` |
| Rudal balistik | 91 | `rudal-balistik-gerbong-datar-99`, `rudal-gerbong-kembar-21`, `rudal-antarbenua-gerbong-86`, `rudal-gerbong-delapan-gandar-87` |
| Bom | 83 | `bom-100kg-indonesia-12`, `bom-250kg-39`, `bom-landasan-77`, `bom-atom-gemuk-45` |
| Howitzer | 81 | `howitzer-singapura-93`, `howitzer-lapangan-42`, `howitzer-berat-79`, `howitzer-berat-inggris-41` |
| Rudal antiudara di kendaraan | 80 | `rudal-antiudara-amfibi-80`, `rudal-antiudara-delapan-roda-21`, `rudal-antiudara-enam-roda-baja-05`, `laser-antidrone-22` |
| Panser | 75 | `panser-angkut-kecil-50`, `panser-tempur-india-14`, `panser-angkut-meriam-83`, `panser-amfibi-marinir-20` |
| Kendaraan | 72 | `kendaraan-gerbong-datar-klasik`, `kendaraan-antiranjau-timur-14`, `kendaraan-antiranjau-afrika-96`, `kendaraan-antiranjau-rusia-19` |
| Senjata tajam & kuno | 65 | `badik`, `bayonet-jarum-segitiga`, `bayonet-pisau-98`, `belati-jarum-italia` |
| Peluncur roket | 63 | `peluncur-roket-gerobak-empatpuluh-80`, `gerobak-panah-api-1451`, `roket-mysore-gerobak-bambu-1792`, `peluncur-roket-rantai-600mm-19` |
| Mobil | 60 | `mobil-angkut-senjata-42`, `mobil-intai-inggris-52`, `mobil-intai-inggris-73`, `mobil-intai-inggris-40` |
| Pesawat tempur Perang Dunia II | 57 | `pemburu-badai-44`, `pemburu-mundur-45`, `pemburu-berat-tawon-43`, `pemburu-naga-dua-kursi-42` |
| Truk | 49 | `truk-raksasa-roda-delapan-rusia-04`, `truk`, `truk-30`, `truk-ambulans-inggris-40` |
| Kapal selam Perang Dingin | 48 | `batiskaf-laut-dalam-53`, `kapal-selam-balistik-enam-belas-63`, `kapal-selam-balistik-punggung-rata-67`, `kapal-selam-balistik-punuk-tinggi-76` |
| Barang genggam | 45 | `genggam-bambu-runcing`, `genggam-bendera-polos`, `genggam-bola`, `genggam-boneka` |
| Torpedo | 43 | `torpedo-perut-besar-43`, `torpedo-sayap-ganda-39`, `torpedo-tiga-awak-41`, `torpedo` |
| Radar dan pengacau | 42 | `alat-dengar-pesawat-35`, `pengacau-drone-buggy-19`, `radar-gedung-dua-muka-21`, `pengacau-rantai-tiang-duri-10` |
| Peluncur | 38 | `peluncur-roket-sekali-pakai-43`, `peluncur-motor-pemburu-selam-41`, `peluncur-motor-serbu-42`, `peluncur-api-88` |
| Rudal serang darat & antikapal | 37 | `bom-luncur-kotak-98`, `rudal-antikapal-alri-60`, `rudal-jelajah-bomber-62`, `rudal-antikapal-raksasa-83` |
| Mortir | 36 | `mortir-raksasa-14`, `mortir-berat-soviet-49`, `mortir-batalion-soviet-37`, `mortir-berat-prancis-73` |
| Perabot | 34 | `perabot-arsip`, `perabot-dudukan-kapal-museum`, `perabot-gantungan`, `perabot-jam-dinding` |
| Pesawat pengebom | 34 | `pengebom-cerutu-41`, `pengebom-baling-ganda-81`, `pengebom-benteng-43`, `pengebom-benteng-patah-43` |
| Penjelajah | 33 | `penjelajah-haluan-lepas-44`, `penjelajah-berat-belang-tajam-43`, `penjelajah-ketapel-haluan-31`, `penjelajah-panel-83` |
| Pesawat pemburu | 33 | `pemburu-badan-kembar-43`, `pemburu-berat-dua-ekor-40`, `pemburu-berat-torpedo-43`, `pemburu-dagu-besar-41` |
| Rudal jelajah dan pantai | 33 | `bom-terbang-rel-44`, `rudal-pantai-nirawak-22`, `rudal-pantai-gudang-kembar-78`, `rudal-pantai-rantai-empat-tabung-17` |
| Fasad | 32 | `fasad-adobe`, `fasad-adobe2`, `fasad-amerika50`, `fasad-amerika50b` |
| Jet perintis 1942–1955 | 32 | `jet-ekor-ganda-45`, `jet-batang-ekor-tangki-54`, `jet-punggung-45`, `jet-hidung-bolong-53` |
| Ruang | 32 | `ruang-kapal-anjungan-42`, `ruang-kapal-anjungan-modern-15`, `ruang-kapal-geladak-meriam-05`, `ruang-kapal-hanggar-43` |
| Jet tempur modern | 31 | `jet-delta-kapal-induk-04`, `jet-delta-dagu-03`, `jet-delta-mungil-15`, `jet-delta-ringan-19` |
| Penjelajah dan perusak Perang Dingin | 30 | `fregat-tiang-cerobong-kotak-74`, `fregat-hanggar-ganda-79`, `fregat-kubah-putih-dua-cerobong-75`, `fregat-kubah-raksasa-67` |
| Jet supersonik 1955–1965 | 29 | `jet-harimau-aerobatik-57`, `jet-delta-61`, `jet-delta-ganda-60`, `jet-delta-serang-67` |
| Jet serang | 28 | `jet-tegak-85`, `jet-tegak-laut-76`, `jet-penyerang-sirip-raksasa-79`, `jet-serang-pipa-sayap-ayun-80` |
| Meriam antiudara swagerak | 27 | `meriam-antiudara-loreng-09`, `meriam-antiudara-empat-laras-64`, `meriam-antiudara-campuran-86`, `meriam-antiudara-delapan-roda-24` |
| Peluru | 27 | `peluru-kaliber-kecil`, `peluru-mortir`, `klip-peluru-40`, `peluru-meriam-57` |
| Pengebom Perang Dunia II | 27 | `patroli-momok-atlantik-40`, `patroli-sirip-tinggi-44`, `pengebom-nasel-penembak-41`, `pengebom-mesin-gandeng-42` |
| Pesawat angkut | 27 | `angkut-cerutu-turboprop-57`, `angkut-paus-roda-ekor-44`, `angkut-mesin-atas-sayap-76`, `angkut-telinga-gajah-77` |
| Ranjau | 27 | `ranjau-antitank-amerika-53`, `ranjau-antitank-ring-jepang-33`, `ranjau-antitank-soviet-46`, `ranjau-tongkat-miring-60` |
| Kapal selam lama | 26 | `kapal-selam-armada-42`, `kapal-selam-armada-dua-meriam-45`, `kapal-selam-belang-hijau-40`, `kapal-selam-minyak-10` |
| Pelontar | 26 | `pelontar-tabung-tanam-inggris-17`, `pelontar-pemberat-raksasa`, `pelontar-batu-romawi`, `pelontar-granat-bawah-laras-78` |
| Rudal antiudara | 26 | `rudal-antiudara-kereta-kabin-98`, `rudal-pencegat-dua-belas-17`, `rudal-pencegat-antariksa-17`, `rudal-antiudara-empat-kotak-84` |
| Fregat | 25 | `fregat-kotak-panjang-77`, `fregat-kotak-panjang-77-retak`, `fregat-bola-08`, `fregat-haluan-ganda-22` |
| Granat & pelontar granat | 25 | `botol-bakar-39`, `granat-antitank-50`, `granat-asap-42`, `granat-asap-putih-59` |
| Pengangkut | 25 | `pengangkut-amfibi-72`, `pengangkut-berat-menara-anjing-90`, `pengangkut-kotak-perisai-66`, `pengangkut-menara-geser-66` |
| Pengintai ringan dan latih | 25 | `intai-apung-sayap-ganda-41`, `pengamat-tarik-dorong-67`, `pengamat-anjing-burung-50`, `intai-apung-ketapel-40` |
| Peta | 25 | `peta-nuristan-09`, `peta-baghdad-03`, `peta-belgia-44`, `peta-bosnia-95` |
| Angkut | 24 | `angkut-baling-pedang-13`, `angkut-baling-raksasa-67`, `angkut-dua-baling-67`, `angkut-dua-baling-88` |
| Penghancur | 24 | `penghancur-tank-terjun-05`, `penghancur-tank-baji-65`, `penghancur-tank-terbuka-43`, `penghancur-tank-terbuka-gurun-42` |
| Jip | 22 | `jip-amerika-60`, `jip-timur-65`, `jip-prancis-81`, `jip-kabin-maju-swedia-63` |
| Fregat modern | 21 | `fregat-blok-menara-panel-02`, `fregat-cerobong-v-97`, `fregat-cerobong-serong-papan-hitam-04`, `fregat-cerobong-tepi-13` |
| Jet latih bersenjata | 20 | `jet-latih-aerobatik-biru-82`, `jet-latih-berdampingan-55`, `jet-latih-tandem-48`, `jet-latih-ekor-merah-23` |
| Fregat dan korvet Perang Dingin | 19 | `fregat-dua-meriam-terbuka-64`, `fregat-antiselam-ombak-60`, `fregat-garis-yacht-74`, `fregat-cerobong-belakang-61` |
| Karabin | 19 | `karabin-bayonet-lipat-45`, `karabin-bayonet-samping-44`, `karabin-selubung-88`, `karabin-hutan-44` |
| Gedung | 18 | `gedung-bengkel-kereta-klasik`, `gedung-deco`, `gedung-slab`, `gedung-bletchley-park` |
| Mr | 18 | `mr-037-0`, `mr-036-0`, `mr-029-0`, `mr-031-0` |
| Pesawat Perang Dunia I | 18 | `pemburu-ikan-perak-17`, `pemburu-dua-awak-17`, `pemburu-hidung-persegi-17`, `pemburu-pendorong-16` |
| Ranjau & penjinak | 18 | `bom-pinggir-jalan`, `kotak-peledak`, `ranjau-antitank-62`, `ranjau-serang-atas-21` |
| Kapal pendarat dan pembantu | 17 | `kapal-dermaga-serbu-65`, `kapal-kargo-konvoi-42`, `kapal-logistik-pendarat-68`, `kapal-pendarat-bak-42` |
| Roket | 17 | `roket-komando`, `roket-laut-kapal-selam-65`, `roket-pandu-70mm-12`, `roket-pesawat-122mm-83` |
| Jet tempur 1970–1990 | 16 | `jet-delta-dua-awak-88`, `jet-delta-cita-93`, `jet-delta-84`, `jet-kucing-laut-74` |
| 042 Old 666 | 15 | `foto-udara-pantai`, `pantai-bougainville-udara`, `hidung-pengebom-42-pecah`, `hidung-pengebom-42` |
| Jet siluman | 15 | `jet-siluman-pipih-20`, `jet-siluman-naga-17`, `jet-siluman-naga-tandem-21`, `jet-siluman-laut-25` |
| Kamp | 15 | `api-unggun-kamp`, `dapur-lapangan`, `jaring-kamuflase`, `jemuran-seragam` |
| Kapal patroli dan pembantu modern | 15 | `kapal-jaga-nasional-putih-08`, `kapal-jaga-nusantara-putih-18`, `kapal-jaga-pantai-putih-12`, `kapal-jaga-samudra-putih-67` |
| Pesawat patroli laut | 15 | `amfibi-penolong-53`, `pemburu-selam-jet-74`, `pemburu-selam-kapal-induk-62`, `perahu-terbang-penolong-07` |
| Pesawat serang dan torpedo | 14 | `serang-pembuka-kaleng-43`, `serang-kunang-laut-44`, `pemburu-selam-gannet-58`, `torpedo-apung-hindia-36` |
| Helikopter serang | 13 | `heli-serang-pemburu-tank-84`, `heli-serang-berundak-14`, `heli-serang-gurun-99`, `heli-serang-paruh-12` |
| Meriam & senjata | 13 | `bola-meriam-tumpuk`, `howitzer-berat`, `meriam-antitank`, `meriam-benteng-kuno` |
| Parit & rintangan | 13 | `bunker-beton-kecil`, `gigi-naga`, `kawah-ledakan`, `kawat-berduri-gulung` |
| Perahu | 13 | `perahu-cepat-roket-84`, `perahu-karet-serbu-85`, `perahu-karet-tempur-98`, `perahu-kora-kora-maluku-00` |
| Perusak | 13 | `perusak-penarik-39`, `perusak-pengapit-40`, `perusak-satu-cerobong-armada-39`, `perusak-kubah-haluan-berat-42` |
| Kapal selam modern | 12 | `kapal-selam-badan-berlian-29`, `kapal-selam-balistik-empat-tutup-16`, `kapal-selam-diesel-ekor-lebar-23`, `kapal-selam-diesel-ekor-x-singa-23` |
| Kapal tempur dan penjelajah | 12 | `kapal-tempur-belang-42`, `kapal-tempur-besar-40`, `kapal-tempur-cepat-43`, `kapal-tempur-jelajah-20` |
| Jet | 11 | `jet-dua-awak-mesin-hangus-67`, `jet-dua-awak-kait-ekor-67`, `jet-hitam`, `jet-intai` |
| Pengebom jet | 11 | `pengebom-roda-sepeda-55`, `pengebom-berat-sirip-lonjong-45`, `pengebom-perut-hitam-56`, `pengebom-enam-baling-dorong-53` |
| Jet Perang Dingin 1960–1970 | 10 | `jet-kanard-71`, `jet-singa-muda-76`, `jet-pencegat-jarum-71`, `jet-pencegat-terbesar-65` |
| Korvet | 10 | `korvet-antiselam-81`, `korvet-enam-tabung-rudal-69`, `korvet-katamaran-bersudut-14`, `korvet-modular-07` |
| Revolver | 10 | `revolver-dinas-95`, `revolver-prancis-92`, `revolver-geser-01`, `revolver-kaliber-besar-55` |
| Kapal serbu dan pendarat modern | 9 | `kapal-angkut-katamaran-cepat-12`, `kapal-bantuan-menara-terpadu-15`, `kapal-dermaga-geladak-separuh-98`, `kapal-dermaga-logistik-06` |
| Kokpit | 9 | `kokpit-jet-gelembung-95`, `kokpit-jet-dua-awak-67`, `kokpit-kargo-tiga-awak-03`, `kokpit-pemburu-gemuk-43` |
| Menara | 9 | `menara-jam-pesisir-klasik`, `menara-kontrol`, `menara-lampu-stadion-klasik`, `menara-raksasa-utuh-41` |
| Motor | 9 | `motor-sespan-timur-57`, `motor-sespan-jerman-41`, `motor-kurir-amerika-42`, `motor-kurir-inggris-42` |
| Radar | 9 | `radar-terbang-balok-06`, `radar-terbang-piringan-84`, `radar-terbang-piringan-15`, `radar-terbang-gemuk-24` |
| Reruntuhan & alam | 9 | `jembatan-kayu-darurat`, `jembatan-hancur`, `pagar-kayu-rusak`, `pohon-hangus` |
| 043 Johnston | 8 | `geladak-perusak-42`, `haluan-penjelajah-lepas`, `meriam-5inci-dek-42`, `penjelajah-haluan-putus-44` |
| Kapal cepat dan patroli Perang Dingin | 8 | `kapal-cepat-fyord-enam-rudal-77`, `kapal-meriam-patroli-cepat-66`, `kapal-patroli-buritan-kotak-77`, `kapal-patroli-empat-tabung-67` |
| Kendaraan tempur | 8 | `tank-bangkai`, `panser-roda`, `setengah-rantai`, `tank-berat-43` |
| Korvet dan kapal pesisir modern | 8 | `kapal-misi-pesisir-jendela-keliling-17`, `korvet-antiselam-badan-x-14`, `korvet-menara-panorama-17`, `korvet-menara-persegi-20` |
| Kuno & Nusantara | 8 | `benteng-batu-kolonial`, `gardu-ronda`, `gerbang-benteng-kayu`, `gerobak-perbekalan` |
| Pesawat radar terbang | 8 | `radar-darat-perut-kano-96`, `radar-terbang-balok-kecil-97`, `radar-terbang-hidung-gembung-93`, `radar-terbang-jet-pensil-99` |
| Traktor | 8 | `traktor-artileri-rantai-42`, `traktor-meriam-berat-inggris-37`, `traktor-meriam-inggris-39`, `traktor-meriam-38` |
| Angkut, glider, dan amfibi | 7 | `angkut-raksasa-enam-mesin-42`, `kapal-terbang-landak-40`, `kapal-terbang-emily-42`, `perahu-terbang-penolong-36` |
| Angkutan | 7 | `ambulans-lapangan`, `truk-bangkai`, `heli-angkut-68`, `jip-40` |
| Penyembur | 7 | `penyembur-api-35`, `penyembur-api-41`, `penyembur-api-43`, `penyembur-api-jepang-40` |
| Pesawat | 7 | `pesawat`, `pesawat-kargo-dua-mesin`, `pesawat-kargo-sayap-robek`, `pesawat-layang-colditz-pajangan` |
| Pesawat khusus | 7 | `angkut-pasukan-khusus-11`, `pesawat-kepala-negara-90`, `meriam-terbang-roda-ekor-64`, `meriam-terbang-ekor-kembar-69` |
| Robot | 7 | `robot-gendong-rantai-19`, `robot-jihandak-05`, `robot-serigala-25`, `robot-tempur-rantai-16` |
| 076 Pos Keating | 6 | `pos-batu-kayu-hangus`, `pos-batu-kayu-lembah`, `denah-pos-lembah`, `helm-tempur-modern` |
| Kapal cepat modern | 6 | `kapal-cepat-rudal-kubah-98`, `kapal-cepat-teluk-kotak-rudal-06`, `kapal-patroli-pantai-dua-kanon-15`, `kapal-patroli-pantai-lincah-88` |
| Kapal induk | 6 | `kapal-induk-hanggar-38`, `kapal-induk-armada-43`, `kapal-induk-tertutup-38`, `kapal-induk-asia-41` |
| Kapal induk Perang Dingin | 6 | `kapal-induk-pulau-besar-82`, `kapal-induk-ringan-dek-geser-53`, `kapal-induk-ringan-pulau-belakang-88`, `kapal-induk-ringan-pulau-panjang-85` |
| Pesawat pengintai | 6 | `pengintai-sayap-raksasa-64`, `pengintai-dua-kipas-12`, `pengintai-empat-baling-kano-69`, `pengintai-hutan-antena-84` |
| Pikap | 6 | `pikap`, `pikap-meriam-kembar`, `pikap-senapan-mesin`, `pikap-rudal-gurun-87` |
| Serang | 6 | `serang-serbaguna-65`, `serang-ekor-t-75`, `serang-lapis-baja-43`, `serang-dua-ekor-68` |
| Tanker | 6 | `tanker-ohio-42`, `tanker-dua-jet-11`, `tanker-dua-jet-19`, `tanker-empat-jet-57` |
| 048 Pulau Wake | 5 | `perusak-kamikaze-41-buritan`, `perusak-kamikaze-41-haluan`, `perusak-kamikaze-41`, `perusak-mutsuki-41` |
| 073 Bat 21 | 5 | `bambu-penutup-perahu`, `garis-lapangan-golf`, `gubuk-desa-daun`, `helm-awak-heli-68` |
| Gatling | 5 | `gatling-roda-62`, `gatling-helikopter-soviet-73`, `gatling-listrik-63`, `gatling-mikro-66` |
| Gudang | 5 | `gudang-dermaga-42`, `gudang-ikan-inggris`, `gudang-ikan-islandia`, `gudang-pelabuhan` |
| Kapal induk modern | 5 | `kapal-induk-drone-loncatan-25`, `kapal-induk-mini-97`, `kapal-induk-pulau-raksasa-13`, `kapal-induk-ski-kiri-08` |
| Kapal perusak dan pengawal | 5 | `kapal-perusak-torpedo-28`, `kapal-perusak-42`, `kapal-perusak-suku-38`, `kapal-perusak-tua-22` |
| Patroli | 5 | `patroli-laut-baling-69`, `patroli-laut-baling-ganda-75`, `patroli-laut-baling-15`, `patroli-laut-jet-83` |
| Perisai | 5 | `perisai-bundar-yunani`, `perisai-kulit-zulu`, `perisai-lengkung-romawi`, `perisai-salawaku` |
| Pos | 5 | `pos-komando-rantai-63`, `pos-dengar-selam-43`, `pos-pendengar-selam-43`, `pos-komando-terbang-89` |
| Rumah | 5 | `rumah-ladang`, `rumah-limasan-jawa`, `rumah-merpati`, `rumah-pompa-dok` |
| Torpedo, roket & tabung meriam | 5 | `pelontar-bom-laut-42`, `pelontar-tiga-laras-43`, `pelontar-dua-laras-swedia-55`, `pelontar-tapal-kuda-61` |
| 066 Lanzerath Ridge | 4 | `kain-putih-tongkat`, `lubang-perlindungan-salju-44`, `pagar-kawat-ladang`, `peluit-kuningan` |
| Bom raksasa & nuklir | 4 | `bom-atom-tiongkok-64`, `bom-raksasa-9-ton-54`, `bom-tong-tongkat-70`, `peluru-meriam-atom-53` |
| Busur | 4 | `busur-silang`, `busur-silang-berengkol`, `busur-silang-berulang`, `busur-tinggi-jepang` |
| Gerbang | 4 | `gerbang-dok-raksasa`, `gerbang-dok-raksasa-42`, `gerbang-dok-raksasa-hancur`, `gerbang-kamp-45` |
| Helm | 4 | `helm-baja-41`, `helm-baja-45`, `helm-terbang-kulit-robek`, `helm-tertutup-yunani` |
| Jam | 4 | `jam-panel-bensin`, `jam-dinding-selam-43`, `jam-panel-ketinggian`, `jam-tangan-45` |
| Lampu | 4 | `lampu-isyarat-42`, `lampu-jalan-kolonial`, `lampu-set-film-55`, `lampu-sorot` |
| Latih | 4 | `latih-roda-hidung-60`, `latih-lanjut-41`, `latih-cureng-47`, `latih-sayap-ganda-39` |
| Merpati | 4 | `merpati`, `merpati-pos`, `merpati-pos-terbang`, `merpati-terbang` |
| Pengintai | 4 | `pengintai-kaki-panjang-41`, `pengintai-mach-tiga-66`, `pengintai-sinyal-72`, `pengintai-tinggi-81` |
| Penyapu | 4 | `penyapu-ranjau-kayu-kecil-40`, `penyapu-ranjau-polos-41`, `penyapu-ranjau-menyamar-pulau-42`, `penyapu-ranjau-rantai-pukul-97` |
| Pesawat tanker | 4 | `tanker-dua-gelembung-53`, `tanker-baling-jet-57`, `tanker-baling-selang-61`, `tanker-tiga-jet-81` |
| Tabung | 4 | `tabung-bom-kelelawar`, `tabung-meriam-20mm`, `tabung-bangalore-12`, `tabung-roket-19` |
| Alat | 3 | `alat-napas-44`, `alat-pemotong-jaring`, `alat-sadap` |
| Ayam | 3 | `ayam`, `ayam-beku`, `ayam-putih` |
| Bangkai | 3 | `bangkai-pengebom-benteng-ladang-44`, `bangkai-pengebom-41`, `bangkai-penukik-40` |
| Buggy | 3 | `buggy-ringan-09`, `buggy-gurun-91`, `buggy-serbu-ringan-amerika-13` |
| Derek | 3 | `derek-dermaga-42`, `derek-gantri`, `derek-pelabuhan` |
| Geladak | 3 | `geladak-induk-75`, `geladak-selam-bercelah-41`, `geladak-tempur-pagar-43` |
| Helikopter angkut pasukan | 3 | `heli-angkut-lima-bilah-18`, `heli-angkut-serbaguna-79`, `heli-pasukan-khusus-95` |
| Jung | 3 | `jung-perang-badan-merah-00`, `jung-perang-bilah-61`, `jung-perang-nusantara-13` |
| Kota | 3 | `kota-benteng-malta`, `kota-lampu`, `kota-taksi` |
| Meja | 3 | `meja-pemecah-sandi-42`, `meja-paranormal`, `meja-teh-dermaga-40` |
| Peledak | 3 | `peledak-zeni-41`, `peledak-tempel-lambung-43`, `peledak-kendali-kabel-42` |
| Penukik | 3 | `penukik-sayap-patah-40`, `penukik-kapal-induk-42`, `penukik-bersepatu-41` |
| Tangan | 3 | `tangan-pegang`, `tangan-tahan`, `tangan-tulis` |
| Telepon | 3 | `telepon-kapal`, `telepon-lapangan-43`, `telepon-lapangan-44` |
| Tokoh dan senapan pahatan | 3 | `opa-badan`, `senapan-tripo`, `infantri-tripo` |
| Tongkang | 3 | `tongkang-dermaga-delapan-kaki-25`, `tongkang-jembatan-pantai-25`, `tongkang-sungai-pendarat-40` |
| Tribun | 3 | `tribun`, `tribun-stadion-1969`, `tribun-stadion-atap-1969` |
| Truk khusus | 3 | `jip-ambulans-amerika-85`, `truk-sendi-dua-badan-69`, `truk-gurun-prancis-67` |
| 060 Selat Sunda | 2 | `penjelajah-berat-polos-42`, `penjelajah-berat-menara-lumpuh-42` |
| 069 Jadotville | 2 | `bengkel-tambang-cerobong`, `rumah-tambang-atap-seng` |
| Balok | 2 | `balok-es`, `balok-paikrit` |
| Balon dan kapal udara | 2 | `balon-pengamat-16`, `kapal-udara-raksasa-15` |
| Barak | 2 | `barak-bambu-45`, `barak-hancur-41` |
| Bioskop | 2 | `bioskop-rialto`, `bioskop-layar-55` |
| Buldoser | 2 | `buldoser-lapis-baja-00`, `buldoser-tempur-mangkuk-86` |
| Cemara | 2 | `cemara-lituania`, `cemara-salju` |
| Dermaga | 2 | `dermaga-apung-empat-kaki-44`, `dermaga-kayu` |
| Gagang | 2 | `gagang-telepon-kapal`, `gagang-telepon-43` |
| Gerbong | 2 | `gerbong-meriam-lapis-baja-42`, `gerbong-pasukan-lapis-baja-42` |
| Glider | 2 | `glider-kayu-43`, `glider-serbu-43` |
| Gunung | 2 | `gunung-berapi-udara-lebar`, `gunung-berapi-udara-lancip` |
| Helikopter pengintai dan latih | 2 | `heli-pengintai-telur-66`, `heli-serbaguna-mungil-65` |
| Kamera | 2 | `kamera-film-55`, `kamera-peta-udara-40` |
| Kantong | 2 | `kantong-mesiu-5inci-41`, `kantong-plastik-bening` |
| Kapal bantalan udara dan perahu serbu | 2 | `kapal-serbu-pasukan-khusus-95`, `perahu-penyusup-siluman-rendah-13` |
| Kapal cepat dan patroli | 2 | `kapal-torpedo-cepat-41`, `kapal-torpedo-kayu-43` |
| Kapal perusak modern | 2 | `kapal-perusak-cerobong-condong-kembar-03`, `kapal-perusak-panel-depan-belakang-10` |
| Kayak | 2 | `kayak-lipat-gelap-43`, `kayak-lipat-komando-54` |
| Kelelawar | 2 | `kelelawar`, `kelelawar-tidur` |
| Kursi | 2 | `kursi-roda-kayu-41`, `kursi-van` |
| Lokomotif | 2 | `lokomotif-lapis-baja-42`, `lokomotif-uap` |
| Lorong | 2 | `lorong-pengebom-43`, `lorong-penjara-44` |
| Lubang | 2 | `lubang-keluar-selam-44`, `lubang-tembus-88` |
| Map | 2 | `map-rahasia`, `map-terbuka` |
| Panel | 2 | `panel-baterai-selam-43`, `panel-tekanan-mesin` |
| Panjandrum | 2 | `panjandrum-3`, `panjandrum` |
| Papan | 2 | `papan-film-55`, `papan-permainan` |
| Parit | 2 | `parit-belok-dalam-isi`, `parit-belok-isi` |
| Pendarat | 2 | `pendarat-meriam-sirip-44`, `pendarat-rantai-sirip-44` |
| Pengacau | 2 | `pengacau-terbang-83`, `pengacau-terbang-23` |
| Pengamat | 2 | `pengamat-ringan-43`, `pengamat-sipil-75` |
| Penjara | 2 | `penjara-amiens-44`, `penjara-amiens-44-jebol` |
| Peti | 2 | `peti-dek-kayu-42`, `peti-peluru` |
| Rak | 2 | `rak-peluncur-drone-23`, `rak-peluru-5inci-41` |
| Sekoci | 2 | `sekoci-kapal-perusak-42`, `sekoci-pendarat-asia-37` |
| Sepeda | 2 | `sepeda-infanteri-jepang-41`, `sepeda-lipat-payung-42` |
| Serang ringan baling-baling | 2 | `serang-latih-troya-61`, `serang-turbin-turki-17` |
| Setengah | 2 | `setengah-rantai-jerman-39`, `setengah-rantai-jerman-41` |
| Tangga | 2 | `tangga-naik-kapal-42`, `tangga-pesawat` |
| Tembok | 2 | `tembok-atlantik`, `tembok-penjara-jebol-44` |
| Terowongan | 2 | `terowongan`, `terowongan-industri-lengkung` |
| Tiang | 2 | `tiang-bendera`, `tiang-bendera-kapal-33` |
| 043 USS Johnston | 1 | `rakit-penolong-44` |
| 069 dan 073 | 1 | `botol-air-lapangan` |
| 070 Tujuh Provinsi | 1 | `perahu-terbang-tandem-26` |
| 071 Ben Salomon | 1 | `kacamata-bulat` |
| Amfibi | 1 | `amfibi-penyelamat-17` |
| Amunisi | 1 | `amunisi-cerdas-drone-15` |
| Anjing | 1 | `anjing-jaga` |
| Anjungan | 1 | `anjungan-selam-armada-44` |
| Atol | 1 | `atol-wake-udara` |
| Benteng | 1 | `benteng-laut-dua-silinder-42` |
| Bilik | 1 | `bilik-pendorong-torpedo-42` |
| Birch | 1 | `birch-lituania` |
| Blok | 1 | `blok-peledak-plastik-60` |
| Bolder | 1 | `bolder-tarik-kapal` |
| Bombard | 1 | `bombard-raksasa-abad-15` |
| Buku | 1 | `buku-sandi-42` |
| Bundel | 1 | `bundel-buku-sandi-42` |
| Capit | 1 | `capit` |
| Dahan | 1 | `dahan-potong-42` |
| Dalam | 1 | `dalam-menara-kv-41` |
| Dapur | 1 | `dapur-barak-43` |
| Deretan | 1 | `deretan-magasin-senapan` |
| Detektor | 1 | `detektor-ranjau` |
| Dinding | 1 | `dinding-retak-kabel-88` |
| Dok | 1 | `dok-kering-raksasa` |
| Drone multirotor dan heli | 1 | `drone-heli-kapal-25` |
| Ekranoplan | 1 | `ekranoplan` |
| Emu | 1 | `emu` |
| Gandeng | 1 | `gandeng-88` |
| Gergaji | 1 | `gergaji` |
| Gerobak | 1 | `gerobak-motor-amerika-57` |
| Ghali | 1 | `ghali-nusantara-20` |
| Gores | 1 | `gores-pantul-50` |
| Granat | 1 | `granat-tongkat-tiongkok-67` |
| Gundukan | 1 | `gundukan-makam-41` |
| Hangar | 1 | `hangar` |
| Helikopter laut | 1 | `heli-laut-bilah-dayung-88` |
| Hidung | 1 | `hidung-merpati` |
| Hulu | 1 | `hulu-ledak-banyak-86` |
| Ikan | 1 | `ikan-kod` |
| Ikat | 1 | `ikat-peledak-41` |
| Isian | 1 | `isian-pendorong-torpedo-42` |
| Jala | 1 | `jala-panjat-62` |
| Jalan | 1 | `jalan-hutan-lituania` |
| Jaring | 1 | `jaring-panjat-kapal-42` |
| Jebakan | 1 | `jebakan-bambu-runcing-65` |
| Kabin | 1 | `kabin-kapal-pesiar-40` |
| Kaleng | 1 | `kaleng-cat-42` |
| Kamar | 1 | `kamar-peluru-meriam-besar-42` |
| Kano | 1 | `kano-perang-ukir-pasifik-69` |
| Kapak | 1 | `kapak-kecil-darurat` |
| Kapstan | 1 | `kapstan-jangkar-10` |
| Kasemat | 1 | `kasemat-meriam-pantai-42` |
| Kaset | 1 | `kaset` |
| Kawah | 1 | `kawah-salju-45` |
| Kendaraan antiranjau | 1 | `truk-lapis-baja-rusia-14` |
| Keranjang | 1 | `keranjang-merpati` |
| Kerbau | 1 | `kerbau-lumpur` |
| Kereta | 1 | `kereta-tali-pembuka-jalan-88` |
| Kincir | 1 | `kincir-angin` |
| Kompas | 1 | `kompas` |
| Kotak | 1 | `kotak-peluru-terbakar-43` |
| Ladang | 1 | `ladang-salju-tepi-hutan` |
| Makam | 1 | `makam-tanpa-nama-41` |
| Medali | 1 | `medali-kotak-beludru` |
| Monoplane | 1 | `monoplane-kawat-15` |
| Mortir dan meriam ringan | 1 | `meriam-mortir-soviet-86` |
| Muatan | 1 | `muatan-beton-42` |
| Mulut | 1 | `mulut-tangki-minyak` |
| Nosel | 1 | `nosel-selang-api` |
| Pagar | 1 | `pagar-perbatasan` |
| Palka | 1 | `palka-kapal-nelayan-34` |
| Pantai | 1 | `pantai-wake` |
| Patung | 1 | `patung-sandi` |
| Pedati | 1 | `pedati-kerbau-45` |
| Pelampung | 1 | `pelampung-tali-44` |
| Pelantang | 1 | `pelantang-telinga-43` |
| Pembawa | 1 | `pembawa-peledak-kendali-radio-42` |
| Pemimpin | 1 | `pemimpin-perusak-biru-langit-39` |
| Pemutar | 1 | `pemutar-pita` |
| Penarik | 1 | `penarik-berat-soviet-60` |
| Penembus | 1 | `penembus-ranjau-10` |
| Pengendus | 1 | `pengendus-nuklir-65` |
| Pengeras | 1 | `pengeras-suara` |
| Periskop | 1 | `periskop` |
| Pinisi | 1 | `pinisi-bersenjata-46` |
| Pita | 1 | `pita-peluru-127-45` |
| Pohon | 1 | `pohon-gundul-salju` |
| Pondok | 1 | `pondok-pantai` |
| Pos kendali | 1 | `pos-kendali-drone-08` |
| Prototipe | 1 | `prototipe-es` |
| Proyektor | 1 | `proyektor-film-55` |
| Rumpun | 1 | `rumpun-katup-dek` |
| Sabuk | 1 | `sabuk-peluru-127` |
| Sedan | 1 | `sedan-30` |
| Sel | 1 | `sel-penjara-44` |
| Selongsong | 1 | `selongsong-senapan-berat-45` |
| Semak | 1 | `semak-lituania` |
| Senter | 1 | `senter-42` |
| Silo | 1 | `silo-roket` |
| Sloop | 1 | `sloop-pemburu-tiga-kubah-39` |
| Spons | 1 | `spons-kecil` |
| Suar | 1 | `suar-parasut-62` |
| Sumpit | 1 | `sumpit-dayak` |
| Surat | 1 | `surat-minta-tolong-75` |
| Tameng | 1 | `tameng-huru-hara` |
| Tanaman | 1 | `tanaman-jagung-dewasa` |
| Tangki | 1 | `tangki-bbm` |
| Tas | 1 | `tas-peledak-44` |
| Tempat | 1 | `tempat-cukur-45` |
| Tempur | 1 | `tempur-dua-cerobong-44` |
| Tender | 1 | `tender-uap` |
| Tepi | 1 | `tepi-sungai-loire` |
| Titian | 1 | `titian-pipa-dek` |
| Tongkat | 1 | `tongkat-tempel-lambung-43` |
| Truk angkut modern | 1 | `truk-soviet-roda-enam-66` |
| Tugu | 1 | `tugu-pal-putih` |
| Ukiran | 1 | `ukiran-elang` |
| Van | 1 | `van` |
| Wahana | 1 | `wahana-modul-bulan` |
| Zeni & jihandak | 1 | `robot-angkut-roda-delapan-18` |

## Komponen interior (isi-*)

105 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Komponen interior | 105 | `isi-aki`, `isi-antena-piring`, `isi-baling-lipat`, `isi-bangku-dayung` |

## Tokoh dan karakter stok

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 20 tokoh siap pakai (YTOrangTripo) | Bapak kampung | `bapak` | YTOrangTripo tokoh 'bapak' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Baret | `baret` | YTOrangTripo tokoh 'baret' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Buruh pabrik | `buruh` | YTOrangTripo tokoh 'buruh' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Infantri | `infantri` | YTOrangTripo tokoh 'infantri' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Inggris | `inggris` | YTOrangTripo tokoh 'inggris' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Insinyur | `insinyur` | YTOrangTripo tokoh 'insinyur' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Laksamana | `laksamana` | YTOrangTripo tokoh 'laksamana' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Mekanik perempuan | `mekanik` | YTOrangTripo tokoh 'mekanik' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nelayan | `nelayan` | YTOrangTripo tokoh 'nelayan' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nona kota | `nona` | YTOrangTripo tokoh 'nona' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejabat berjas | `pejabat` | YTOrangTripo tokoh 'pejabat' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang | `pejuang` | YTOrangTripo tokoh 'pejuang' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang perempuan | `pejuangwati` | YTOrangTripo tokoh 'pejuangwati' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penerbang | `penerbang` | YTOrangTripo tokoh 'penerbang' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penyandi | `penyandi` | YTOrangTripo tokoh 'penyandi' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira | `perwira` | YTOrangTripo tokoh 'perwira' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira Blok Timur | `soviet` | YTOrangTripo tokoh 'soviet' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani ladang | `petani` | YTOrangTripo tokoh 'petani' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani padi | `capingan` | YTOrangTripo tokoh 'capingan' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Profesor | `profesor` | YTOrangTripo tokoh 'profesor' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Seniman | `seniman` | YTOrangTripo tokoh 'seniman' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Sultan | `sultan` | YTOrangTripo tokoh 'sultan' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Turis | `turis` | YTOrangTripo tokoh 'turis' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Wartawan | `wartawan` | YTOrangTripo tokoh 'wartawan' | `engine/orang-tripo.js` | main +55 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Anak kecil | `anak` | YTOrangTambahan.TOKOH['anak'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Astronot | `astronot` | YTOrangTambahan.TOKOH['astronot'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Awak tank | `awakTank` | YTOrangTambahan.TOKOH['awakTank'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Dokter gigi | `dokterGigi` | YTOrangTambahan.TOKOH['dokterGigi'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Fotografer | `fotografer` | YTOrangTambahan.TOKOH['fotografer'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nakhoda kapal | `nakhoda` | YTOrangTambahan.TOKOH['nakhoda'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nenek | `nenek` | YTOrangTambahan.TOKOH['nenek'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pasukan khusus | `pasukanKhusus` | YTOrangTambahan.TOKOH['pasukanKhusus'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pedagang Inggris abad ke-17 | `saudagar` | YTOrangTambahan.TOKOH['saudagar'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pejuang Amerika 1775 | `milisi` | YTOrangTambahan.TOKOH['milisi'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut asing | `pelautAsing` | YTOrangTambahan.TOKOH['pelautAsing'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Belanda abad ke-17 | `pelautVoc` | YTOrangTambahan.TOKOH['pelautVoc'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Indonesia | `pelautIndonesia` | YTOrangTambahan.TOKOH['pelautIndonesia'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Penjaga penjara Jerman | `penjaga` | YTOrangTambahan.TOKOH['penjaga'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Raja Swedia | `raja` | YTOrangTambahan.TOKOH['raja'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Teknisi radio | `teknisi` | YTOrangTambahan.TOKOH['teknisi'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Australia | `australia` | YTOrangTambahan.TOKOH['australia'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Belanda 1949 | `belanda49` | YTOrangTambahan.TOKOH['belanda49'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Vietnam 1960-an | `vietnam` | YTOrangTambahan.TOKOH['vietnam'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Warga Banda | `wargaBanda` | YTOrangTambahan.TOKOH['wargaBanda'] | `engine/orang-tambahan.js` | main +54 cabang · stok karakter, disetujui user |
| peran di pasukan perang | Peran pasukan: juru radio | `peran-radio` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pemimpin regu | `peran-pemimpin` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengangkut | `peran-pengangkut` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengintai | `peran-pengintai` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: penjaga malam | `peran-lentera` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: petugas medis | `peran-medis` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: terluka | `peran-terluka` |  | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Dokter lapangan 1944 | `dokterLapangan44` | YTOrangCerita.TOKOH['dokterLapangan44'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Dokter lapangan 1944, berhelm | `dokterLapangan44-helm` | YTOrangCerita.TOKOH['dokterLapangan44-helm'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Juru mesin kargo 2003 | `awakKargo03-3` | YTOrangCerita.TOKOH['awakKargo03-3'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Kapten kargo 2003 | `awakKargo03-1` | YTOrangCerita.TOKOH['awakKargo03-1'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Kopilot kargo 2003 | `awakKargo03-2` | YTOrangCerita.TOKOH['awakKargo03-2'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penerbang jet 1967 | `penerbangJet67` | YTOrangCerita.TOKOH['penerbangJet67'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penerbang jet 1967 (2) | `penerbangJet67-2` | YTOrangCerita.TOKOH['penerbangJet67-2'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penerbang jet 1972, tanpa helm | `penerbangJet67-lepas` | YTOrangCerita.TOKOH['penerbangJet67-lepas'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penerbang jet 1995 | `penerbangJet95` | YTOrangCerita.TOKOH['penerbangJet95'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penerbang jet 1995, tanpa helm | `penerbangJet95-lepas` | YTOrangCerita.TOKOH['penerbangJet95-lepas'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penyamar nelayan Vietnam (1) | `nelayanVietnam-1` | YTOrangCerita.TOKOH['nelayanVietnam-1'] | `engine/orang-cerita.js` | main +16 cabang |
| tokoh cerita 061–077 (YTOrangCerita), disetujui user | Penyamar nelayan Vietnam (2) | `nelayanVietnam-2` | YTOrangCerita.TOKOH['nelayanVietnam-2'] | `engine/orang-cerita.js` | main +16 cabang |

## Pasukan perang

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Gerilyawan rimba (1960-an) | `gerilyaRimba` | pasukanPerang('gerilyaRimba') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri abu 1918 (1918) | `jerman18` | pasukanPerang('jerman18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri Amerika (1944) | `amerika44` | pasukanPerang('amerika44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri Amerika 1918 (1918) | `amerika18` | pasukanPerang('amerika18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri Amerika Vietnam (1968) | `amerika68` | pasukanPerang('amerika68') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri helm berduri (1914) | `jerman14` | pasukanPerang('jerman14') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri helm piring (1916 / 1940) | `inggris16` | pasukanPerang('inggris16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri jas hijau (1812) | `grenadierHijau` | pasukanPerang('grenadierHijau') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri Jepang (1942) | `jepang42` | pasukanPerang('jepang42') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri Jerman (1944) | `jerman44` | pasukanPerang('jerman44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri mantel biru (1916) | `prancis16` | pasukanPerang('prancis16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Infanteri topi tabung (1812) | `grenadier` | pasukanPerang('grenadier') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Komando samaran nelayan (1943) | `nelayanSamaran` | pasukanPerang('nelayanSamaran') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +17 cabang · belum disetujui user |
|  | Laskar Nusantara (abad ke-19) | `laskarNusantara` | pasukanPerang('laskarNusantara') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Laskar rakyat (1945–1949) | `laskar45` | pasukanPerang('laskar45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Pasukan musim dingin (1942) | `sovietDingin` | pasukanPerang('sovietDingin') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Pejuang bawah tanah Eropa (1943) | `partisan` | pasukanPerang('partisan') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Pejuang pegunungan (1980-an) | `pejuangGunung` | pasukanPerang('pejuangGunung') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Pengawal istana Zanzibar (1896) | `pengawalIstana` | pasukanPerang('pengawalIstana') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Prajurit topi lebar (1915–1945) | `anzac` | pasukanPerang('anzac') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Serdadu Hindia Belanda (1900-an) | `kolonial` | pasukanPerang('kolonial') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Serdadu jas merah (1775) | `jasMerah` | pasukanPerang('jasMerah') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Serdadu kompeni (abad ke-17) | `kompeni` | pasukanPerang('kompeni') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara Belanda (1947–1949) | `belandaKnil` | pasukanPerang('belandaKnil') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara gurun modern (2000-an) | `gurunModern` | pasukanPerang('gurunModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara hutan modern (1980–sekarang) | `rimbaModern` | pasukanPerang('rimbaModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara jas biru (1776) | `kontinental` | pasukanPerang('kontinental') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara Merah (1943) | `soviet43` | pasukanPerang('soviet43') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
|  | Tentara republik (1947–1949) | `tentara45` | pasukanPerang('tentara45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +54 cabang · belum disetujui user |
| pasukan cerita 061–077, disetujui user | Pelaut Amerika (1988) | `pelaut88` | YTPasukanPerang.rekrut('pelaut88', n) merekrut orang berbeda sebanyak yang dibutuhkan | `engine/orang-cerita.js` | main +16 cabang |
| pasukan cerita 061–077, disetujui user | Penerjun Jerman (1944) | `penerjunJerman44` | YTPasukanPerang.rekrut('penerjunJerman44', n) merekrut orang berbeda sebanyak yang dibutuhkan | `engine/orang-cerita.js` | main +16 cabang |
| pasukan cerita 061–077, disetujui user | Penjaga perdamaian (1961) | `perdamaian61` | YTPasukanPerang.rekrut('perdamaian61', n) merekrut orang berbeda sebanyak yang dibutuhkan | `engine/orang-cerita.js` | main +16 cabang |

## Tentara racikan episode

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 039-lost-battalion | amerika18-10 a9 (039-lost-battalion) | `039:a9` | resep amerika18-10 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-11 u1 (039-lost-battalion) | `039:u1` | resep amerika18-11, diubah: topi ransel · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-2 a1 (039-lost-battalion) | `039:a1` | resep amerika18-2 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-3 a2 (039-lost-battalion) | `039:a2` | resep amerika18-3 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-4 a3 (039-lost-battalion) | `039:a3` | resep amerika18-4 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-5 a4 (039-lost-battalion) | `039:a4` | resep amerika18-5 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-6 a6 (039-lost-battalion) | `039:a6` | resep amerika18-6 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-7 a5 (039-lost-battalion) | `039:a5` | resep amerika18-7 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-8 a7 (039-lost-battalion) | `039:a7` | resep amerika18-8 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | amerika18-9 a8 (039-lost-battalion) | `039:a8` | resep amerika18-9 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | jerman18-1 j1 (039-lost-battalion) | `039:j1` | resep jerman18-1 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | jerman18-2 j2 (039-lost-battalion) | `039:j2` | resep jerman18-2 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 039-lost-battalion | jerman18-3 j3 (039-lost-battalion) | `039:j3` | resep jerman18-3 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +54 cabang |
| 041-tanker-ohio | anak m4 (041-tanker-ohio) | `041:m4` | resep anak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | anak w4 (041-tanker-ohio) | `041:w4` | resep anak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | bapak w6 (041-tanker-ohio) | `041:w6` | resep bapak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | buruh m1 (041-tanker-ohio) | `041:m1` | resep buruh · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +54 cabang |
| 041-tanker-ohio | buruh w2 (041-tanker-ohio) | `041:w2` | resep buruh · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | inggris b1 (041-tanker-ohio) | `041:b1` | resep inggris · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | inggris-2 b2 (041-tanker-ohio) | `041:b2` | resep inggris-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | inggris-3 b3 (041-tanker-ohio) | `041:b3` | resep inggris-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | laksamana c1 (041-tanker-ohio) | `041:c1` | resep laksamana · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nelayan m3 (041-tanker-ohio) | `041:m3` | resep nelayan · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | nelayan w1 (041-tanker-ohio) | `041:w1` | resep nelayan · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nenek m5 (041-tanker-ohio) | `041:m5` | resep nenek · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | nenek w5 (041-tanker-ohio) | `041:w5` | resep nenek · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nona m2 (041-tanker-ohio) | `041:m2` | resep nona · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | nona w3 (041-tanker-ohio) | `041:w3` | resep nona · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing a1 (041-tanker-ohio) | `041:a1` | resep pelautAsing · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | pelautAsing p1 (041-tanker-ohio) | `041:p1` | resep pelautAsing · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-2 a2 (041-tanker-ohio) | `041:a2` | resep pelautAsing-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | pelautAsing-2 p2 (041-tanker-ohio) | `041:p2` | resep pelautAsing-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-3 a3 (041-tanker-ohio) | `041:a3` | resep pelautAsing-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | pelautAsing-3 p3 (041-tanker-ohio) | `041:p3` | resep pelautAsing-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-4 a4 (041-tanker-ohio) | `041:a4` | resep pelautAsing-4 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 041-tanker-ohio | pelautIndonesia-4 n1 (041-tanker-ohio) | `041:n1` | resep pelautIndonesia-4, diubah: kulit · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +53 cabang |
| 042-old-666 | amerika44-1 m1 (042-old-666) | `042:m1` | resep amerika44-1 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | amerika44-2 m2 (042-old-666) | `042:m2` | resep amerika44-2 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | amerika44-3 m3 (042-old-666) | `042:m3` | resep amerika44-3 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | amerika44-4 m4 (042-old-666) | `042:m4` | resep amerika44-4 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | amerika44-8 t3 (042-old-666) | `042:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | jepang42-1 j1 (042-old-666) | `042:j1` | resep jepang42-1 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | jepang42-2 j2 (042-old-666) | `042:j2` | resep jepang42-2 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang b (042-old-666) | `042:b` | resep penerbang, diubah: warnaTopi baju · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang bm (042-old-666) | `042:bm` | resep penerbang, diubah: kulit baju celana warnaTopi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang ft (042-old-666) | `042:ft` | resep penerbang, diubah: kulit rambut baju celana warnaTopi · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang g (042-old-666) | `042:g` | resep penerbang, diubah: warnaTopi baju kulit · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang ga (042-old-666) | `042:ga` | resep penerbang, diubah: kulit rambut baju warnaTopi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang gb (042-old-666) | `042:gb` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang j5 (042-old-666) | `042:j5` | resep penerbang, diubah: kulit rambut baju celana warnaTopi wajah · salin dari motion/episodes/042-old-666/te… | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang k (042-old-666) | `042:k` | resep penerbang, diubah: warnaTopi baju rambut · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang kp (042-old-666) | `042:kp` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang p (042-old-666) | `042:p` | resep penerbang · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang pl (042-old-666) | `042:pl` | resep penerbang, diubah: kumis · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | penerbang rd (042-old-666) | `042:rd` | resep penerbang, diubah: kulit rambut baju topi headset gaya · salin dari motion/episodes/042-old-666/tentara… | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 042-old-666 | teknisi t1 (042-old-666) | `042:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| 043-uss-johnston | amerika44-1 a1 (043-uss-johnston) | `043:a1` | resep amerika44-1, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-2 a2 (043-uss-johnston) | `043:a2` | resep amerika44-2, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-3 a3 (043-uss-johnston) | `043:a3` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-4 a4 (043-uss-johnston) | `043:a4` | resep amerika44-4, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-5 a5 (043-uss-johnston) | `043:a5` | resep amerika44-5, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-6 a6 (043-uss-johnston) | `043:a6` | resep amerika44-6, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-7 a7 (043-uss-johnston) | `043:a7` | resep amerika44-7, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-8 a8 (043-uss-johnston) | `043:a8` | resep amerika44-8, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | amerika44-9 kp (043-uss-johnston) | `043:kp` | resep amerika44-9, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | jepang42-1 l2 (043-uss-johnston) | `043:l2` | resep jepang42-1, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | jepang42-3 lw (043-uss-johnston) | `043:lw` | resep jepang42-3, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | jepang42-5 l3 (043-uss-johnston) | `043:l3` | resep jepang42-5, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| 043-uss-johnston | pelautAsing p1 (043-uss-johnston) | `043:p1` | resep pelautAsing, diubah: baju kaos celana kerah simpul lengan · salin dari motion/episodes/043-uss-johnston… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | pelautAsing-2 p2 (043-uss-johnston) | `043:p2` | resep pelautAsing-2, diubah: baju kaos celana kerah simpul lengan · salin dari motion/episodes/043-uss-johnst… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | pelautAsing-4 p3 (043-uss-johnston) | `043:p3` | resep pelautAsing-4, diubah: baju kaos celana warnaPola pola lengan · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | perwira k1 (043-uss-johnston) | `043:k1` | resep perwira, diubah: warnaTopi pitaTopi baju celana kaos dasi · salin dari motion/episodes/043-uss-johnston… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-10 a4 (044-audie-murphy) | `044:a4` | resep amerika44-10 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-12 a5 (044-audie-murphy) | `044:a5` | resep amerika44-12, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-12 u3 (044-audie-murphy) | `044:u3` | resep amerika44-12, diubah: atasan lengan baju celana tangan topi · salin dari motion/episodes/044-audie-murp… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | amerika44-2 mp (044-audie-murphy) | `044:mp` | resep amerika44-2, diubah: atasan baju celana warnaHelm tangan ransel · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | amerika44-2 mu (044-audie-murphy) | `044:mu` | resep amerika44-2, diubah: topi ransel lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-3 u4 (044-audie-murphy) | `044:u4` | resep amerika44-3, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | amerika44-4 a1 (044-audie-murphy) | `044:a1` | resep amerika44-4, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-4 u1 (044-audie-murphy) | `044:u1` | resep amerika44-4, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | amerika44-6 a2 (044-audie-murphy) | `044:a2` | resep amerika44-6 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-6 u2 (044-audie-murphy) | `044:u2` | resep amerika44-6, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | amerika44-8 a3 (044-audie-murphy) | `044:a3` | resep amerika44-8, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | fotografer k1 (044-audie-murphy) | `044:k1` | resep fotografer · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | fotografer s1 (044-audie-murphy) | `044:s1` | resep fotografer · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-13 d4 (044-audie-murphy) | `044:d4` | resep jerman44-13, diubah: pola topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/044-audie-mu… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | jerman44-2 d1 (044-audie-murphy) | `044:d1` | resep jerman44-2, diubah: baju celana tangan warnaTopi ransel rok · salin dari motion/episodes/044-audie-murp… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | jerman44-2 j1 (044-audie-murphy) | `044:j1` | resep jerman44-2 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-3 j2 (044-audie-murphy) | `044:j2` | resep jerman44-3 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-5 d2 (044-audie-murphy) | `044:d2` | resep jerman44-5, diubah: pola topi baju celana tangan warnaTopi · salin dari motion/episodes/044-audie-murph… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | jerman44-5 j3 (044-audie-murphy) | `044:j3` | resep jerman44-5 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-7 j4 (044-audie-murphy) | `044:j4` | resep jerman44-7 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-8 d3 (044-audie-murphy) | `044:d3` | resep jerman44-8, diubah: pola topi baju celana tangan warnaTopi · salin dari motion/episodes/044-audie-murph… | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | nona k4 (044-audie-murphy) | `044:k4` | resep nona · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | teknisi k3 (044-audie-murphy) | `044:k3` | resep teknisi · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | teknisi s2 (044-audie-murphy) | `044:s2` | resep teknisi · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | wartawan k2 (044-audie-murphy) | `044:k2` | resep wartawan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +41 cabang |
| 044-audie-murphy | wartawan s3 (044-audie-murphy) | `044:s3` | resep wartawan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-2 c1 (045-st-nazaire) | `045:c1` | resep inggris16-2, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-2 k1 (045-st-nazaire) | `045:k1` | resep inggris16-2, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-3 c2 (045-st-nazaire) | `045:c2` | resep inggris16-3, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-3 k2 (045-st-nazaire) | `045:k2` | resep inggris16-3, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-4 p1 (045-st-nazaire) | `045:p1` | resep inggris16-4, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-5 c3 (045-st-nazaire) | `045:c3` | resep inggris16-5, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-5 k3 (045-st-nazaire) | `045:k3` | resep inggris16-5, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-6 p2 (045-st-nazaire) | `045:p2` | resep inggris16-6, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-7 c4 (045-st-nazaire) | `045:c4` | resep inggris16-7, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-7 k4 (045-st-nazaire) | `045:k4` | resep inggris16-7, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-8 p3 (045-st-nazaire) | `045:p3` | resep inggris16-8, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | inggris16-9 c5 (045-st-nazaire) | `045:c5` | resep inggris16-9, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | jerman44-1 j1 (045-st-nazaire) | `045:j1` | resep jerman44-1, diubah: ransel kulit · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | jerman44-1 o4 (045-st-nazaire) | `045:o4` | resep jerman44-1, diubah: rambut baju · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | jerman44-12 o1 (045-st-nazaire) | `045:o1` | resep jerman44-12, diubah: baju celana kaos ransel pola kantong · salin dari motion/episodes/045-st-nazaire/t… | `motion/episodes/045-st-nazaire/tentara.json` | main +41 cabang |
| 045-st-nazaire | jerman44-14 o2 (045-st-nazaire) | `045:o2` | resep jerman44-14, diubah: baju celana ransel pola kantong topi · salin dari motion/episodes/045-st-nazaire/t… | `motion/episodes/045-st-nazaire/tentara.json` | main +41 cabang |
| 045-st-nazaire | jerman44-5 j2 (045-st-nazaire) | `045:j2` | resep jerman44-5, diubah: ransel pola · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | jerman44-5 o3 (045-st-nazaire) | `045:o3` | resep jerman44-5 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | jerman44-9 j3 (045-st-nazaire) | `045:j3` | resep jerman44-9, diubah: ransel pola topi warnaTopi pitaTopi rambut · salin dari motion/episodes/045-st-naza… | `motion/episodes/045-st-nazaire/tentara.json` | main +40 cabang |
| 045-st-nazaire | pelautAsing s1 (045-st-nazaire) | `045:s1` | resep pelautAsing · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | pelautAsing-2 s2 (045-st-nazaire) | `045:s2` | resep pelautAsing-2 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | pelautAsing-3 s3 (045-st-nazaire) | `045:s3` | resep pelautAsing-3 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | laksamana c1 (046-venturer-u864) | `046:c1` | resep laksamana · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | laksamana kp (046-venturer-u864) | `046:kp` | resep laksamana, diubah: rambut janggut kumis warnaTopi pitaTopi baju · salin dari motion/episodes/046-ventur… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan dg (046-venturer-u864) | `046:dg` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan jm (046-venturer-u864) | `046:jm` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan k1 (046-venturer-u864) | `046:k1` | resep nelayan, diubah: nama kulit rambut topi warnaTopi pitaTopi · salin dari motion/episodes/046-venturer-u8… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan k2 (046-venturer-u864) | `046:k2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan nv (046-venturer-u864) | `046:nv` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan t1 (046-venturer-u864) | `046:t1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +47 cabang |
| 046-venturer-u864 | nelayan t2 (046-venturer-u864) | `046:t2` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +47 cabang |
| 046-venturer-u864 | nelayan ua (046-venturer-u864) | `046:ua` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan ub (046-venturer-u864) | `046:ub` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan uc (046-venturer-u864) | `046:uc` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | nelayan vl (046-venturer-u864) | `046:vl` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| 046-venturer-u864 | pelautAsing g2 (046-venturer-u864) | `046:g2` | resep pelautAsing, diubah: topi rambut baju kaos celana kerah · salin dari motion/episodes/046-venturer-u864/… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | pelautAsing-2 a1 (046-venturer-u864) | `046:a1` | resep pelautAsing-2, diubah: topi headset baju kaos kerah simpul · salin dari motion/episodes/046-venturer-u8… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | pelautAsing-4 g1 (046-venturer-u864) | `046:g1` | resep pelautAsing-4, diubah: topi headset baju kaos celana warnaPola · salin dari motion/episodes/046-venture… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | awakTank aw (047-kv-raseiniai) | `047:aw` | resep awakTank · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | awakTank s1 (047-kv-raseiniai) | `047:s1` | resep awakTank, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | awakTank-2 s2 (047-kv-raseiniai) | `047:s2` | resep awakTank-2, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-rasei… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | awakTank-3 s3 (047-kv-raseiniai) | `047:s3` | resep awakTank-3, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-rasei… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-1 k1 (047-kv-raseiniai) | `047:k1` | resep jerman44-1, diubah: kulit · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-1 pj (047-kv-raseiniai) | `047:pj` | resep jerman44-1 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-10 p1 (047-kv-raseiniai) | `047:p1` | resep jerman44-10, diubah: ransel pola baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-13 p2 (047-kv-raseiniai) | `047:p2` | resep jerman44-13, diubah: pola baju celana topi warnaTopi rambut · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-14 p3 (047-kv-raseiniai) | `047:p3` | resep jerman44-14, diubah: baju celana rambut pola topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-17 p4 (047-kv-raseiniai) | `047:p4` | resep jerman44-17, diubah: baju celana rambut pola topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-2 g1 (047-kv-raseiniai) | `047:g1` | resep jerman44-2, diubah: ransel baju celana topi warnaTopi pola · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-2 j1 (047-kv-raseiniai) | `047:j1` | resep jerman44-2 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-3 g2 (047-kv-raseiniai) | `047:g2` | resep jerman44-3, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-3 h1 (047-kv-raseiniai) | `047:h1` | resep jerman44-3, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-3 j2 (047-kv-raseiniai) | `047:j2` | resep jerman44-3 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-5 g3 (047-kv-raseiniai) | `047:g3` | resep jerman44-5, diubah: baju celana topi warnaTopi pola rambut · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-5 j3 (047-kv-raseiniai) | `047:j3` | resep jerman44-5 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-7 g4 (047-kv-raseiniai) | `047:g4` | resep jerman44-7, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-7 h2 (047-kv-raseiniai) | `047:h2` | resep jerman44-7, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| 047-kv-raseiniai | jerman44-7 j4 (047-kv-raseiniai) | `047:j4` | resep jerman44-7 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 048-pulau-wake | amerika44-10 g5 (048-pulau-wake) | `048:g5` | resep amerika44-10, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | amerika44-12 g6 (048-pulau-wake) | `048:g6` | resep amerika44-12, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | amerika44-14 g7 (048-pulau-wake) | `048:g7` | resep amerika44-14, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | amerika44-16 g8 (048-pulau-wake) | `048:g8` | resep amerika44-16, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | amerika44-18 h1 (048-pulau-wake) | `048:h1` | resep amerika44-18, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | amerika44-2 g1 (048-pulau-wake) | `048:g1` | resep amerika44-2, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | amerika44-20 h2 (048-pulau-wake) | `048:h2` | resep amerika44-20, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | amerika44-22 m2 (048-pulau-wake) | `048:m2` | resep amerika44-22, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | amerika44-4 g2 (048-pulau-wake) | `048:g2` | resep amerika44-4, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | amerika44-6 g3 (048-pulau-wake) | `048:g3` | resep amerika44-6, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | amerika44-8 g4 (048-pulau-wake) | `048:g4` | resep amerika44-8, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +45 cabang |
| 048-pulau-wake | buruh m1 (048-pulau-wake) | `048:m1` | resep buruh, diubah: celana gaya rambut · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | jepang42-2 k1 (048-pulau-wake) | `048:k1` | resep jepang42-2, diubah:  · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | pelautAsing j1 (048-pulau-wake) | `048:j1` | resep pelautAsing, diubah: baju celana kaos kulit rambut topi · salin dari motion/episodes/048-pulau-wake/ten… | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | pelautAsing s1 (048-pulau-wake) | `048:s1` | resep pelautAsing · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | pelautAsing-2 s2 (048-pulau-wake) | `048:s2` | resep pelautAsing-2 · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 048-pulau-wake | penerbang p1 (048-pulau-wake) | `048:p1` | resep penerbang, diubah: kumis · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| 049-u559 | laksamana s5 (049-u559) | `049:s5` | resep laksamana, diubah: rambut janggut kumis warnaTopi pitaTopi baju · salin dari motion/episodes/049-u559/t… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan br (049-u559) | `049:br` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan fs (049-u559) | `049:fs` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan gz (049-u559) | `049:gz` | resep nelayan, diubah: janggut kumis pola atasan topi warnaTopi · salin dari motion/episodes/049-u559/tentara… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan j1 (049-u559) | `049:j1` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan j2 (049-u559) | `049:j2` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan s1 (049-u559) | `049:s1` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan s2 (049-u559) | `049:s2` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan s3 (049-u559) | `049:s3` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | nelayan s4 (049-u559) | `049:s4` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | penyandi pk (049-u559) | `049:pk` | resep penyandi · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 049-u559 | profesor pf (049-u559) | `049:pf` | resep profesor · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| 050-uss-tang | nelayan a1 (050-uss-tang) | `050:a1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan a2 (050-uss-tang) | `050:a2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan b1 (050-uss-tang) | `050:b1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan b2 (050-uss-tang) | `050:b2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan b3 (050-uss-tang) | `050:b3` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan b4 (050-uss-tang) | `050:b4` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan b5 (050-uss-tang) | `050:b5` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan kp (050-uss-tang) | `050:kp` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan s1 (050-uss-tang) | `050:s1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 050-uss-tang | nelayan s2 (050-uss-tang) | `050:s2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +43 cabang |
| 051-penjara-amiens | buruh a1 (051-penjara-amiens) | `051:a1` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | buruh a2 (051-penjara-amiens) | `051:a2` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | buruh a3 (051-penjara-amiens) | `051:a3` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | buruh a4 (051-penjara-amiens) | `051:a4` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | buruh a5 (051-penjara-amiens) | `051:a5` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | jerman44-8 g3 (051-penjara-amiens) | `051:g3` | resep jerman44-8, diubah: pola topi baju celana tangan ransel · salin dari motion/episodes/051-penjara-amiens… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | nenek w3 (051-penjara-amiens) | `051:w3` | resep nenek, diubah: nama kulit pola baju kaos celana · salin dari motion/episodes/051-penjara-amiens/tentara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | penerbang nv (051-penjara-amiens) | `051:nv` | resep penerbang, diubah: nama kulit rambut baju warnaTopi celana · salin dari motion/episodes/051-penjara-ami… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | penerbang pl (051-penjara-amiens) | `051:pl` | resep penerbang, diubah: kumis · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | penjaga g1 (051-penjara-amiens) | `051:g1` | resep penjaga, diubah:  · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | penjaga g2 (051-penjara-amiens) | `051:g2` | resep penjaga, diubah: nama kulit rambut topi warnaTopi pitaTopi · salin dari motion/episodes/051-penjara-ami… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | penyandi w1 (051-penjara-amiens) | `051:w1` | resep penyandi, diubah: nama kacamata rambut baju kaos celana · salin dari motion/episodes/051-penjara-amiens… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | profesor a6 (051-penjara-amiens) | `051:a6` | resep profesor, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penj… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 051-penjara-amiens | profesor w2 (051-penjara-amiens) | `051:w2` | resep profesor, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penj… | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| 052-robert-johnson | amerika44-8 t3 (052-robert-johnson) | `052:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | penerbang ga (052-robert-johnson) | `052:ga` | resep penerbang, diubah: kulit rambut baju warnaTopi · salin dari motion/episodes/052-robert-johnson/tentara.… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | penerbang gb (052-robert-johnson) | `052:gb` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-johnson/t… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | penerbang mp (052-robert-johnson) | `052:mp` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-joh… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | penerbang rj (052-robert-johnson) | `052:rj` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-joh… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | penerbang t4 (052-robert-johnson) | `052:t4` | resep penerbang, diubah: kulit baju celana topi rambut · salin dari motion/episodes/052-robert-johnson/tentar… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | teknisi t1 (052-robert-johnson) | `052:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 052-robert-johnson | teknisi t2 (052-robert-johnson) | `052:t2` | resep teknisi, diubah: headset kulit rambut baju kacamata gaya · salin dari motion/episodes/052-robert-johnso… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| 053-buang-ly | anak k1 (053-buang-ly) | `053:k1` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | anak k2 (053-buang-ly) | `053:k2` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | anak k3 (053-buang-ly) | `053:k3` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | anak k4 (053-buang-ly) | `053:k4` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | anak k5 (053-buang-ly) | `053:k5` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | nona ib (053-buang-ly) | `053:ib` | resep nona, diubah: kulit rambut gaya baju kaos celana · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang ay (053-buang-ly) | `053:ay` | resep penerbang, diubah: kulit rambut topi gaya headset baju · salin dari motion/episodes/053-buang-ly/tentar… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c1 (053-buang-ly) | `053:c1` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c2 (053-buang-ly) | `053:c2` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c3 (053-buang-ly) | `053:c3` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c4 (053-buang-ly) | `053:c4` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c5 (053-buang-ly) | `053:c5` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | penerbang c6 (053-buang-ly) | `053:c6` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | perwira kp (053-buang-ly) | `053:kp` | resep perwira, diubah: kulit rambut kumis baju celana warnaTopi · salin dari motion/episodes/053-buang-ly/ten… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 053-buang-ly | teknisi rd (053-buang-ly) | `053:rd` | resep teknisi, diubah: baju kaos dasi celana headset kacamata · salin dari motion/episodes/053-buang-ly/tenta… | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| 054-lightoller-dunkirk | buruh bh (054-lightoller-dunkirk) | `054:bh` | resep buruh, diubah: nama · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-2 t1 (054-lightoller-dunkirk) | `054:t1` | resep inggris16-2, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-3 t2 (054-lightoller-dunkirk) | `054:t2` | resep inggris16-3, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-4 t3 (054-lightoller-dunkirk) | `054:t3` | resep inggris16-4, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-5 t4 (054-lightoller-dunkirk) | `054:t4` | resep inggris16-5, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-6 t5 (054-lightoller-dunkirk) | `054:t5` | resep inggris16-6, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-7 t6 (054-lightoller-dunkirk) | `054:t6` | resep inggris16-7, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-8 t7 (054-lightoller-dunkirk) | `054:t7` | resep inggris16-8, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | inggris16-9 t8 (054-lightoller-dunkirk) | `054:t8` | resep inggris16-9, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | laksamana nv (054-lightoller-dunkirk) | `054:nv` | resep laksamana, diubah: nama rambut janggut kumis warnaTopi pitaTopi · salin dari motion/episodes/054-lighto… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | nelayan lt (054-lightoller-dunkirk) | `054:lt` | resep nelayan, diubah: nama janggut kumis pola atasan topi · salin dari motion/episodes/054-lightoller-dunkir… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | nelayan rg (054-lightoller-dunkirk) | `054:rg` | resep nelayan, diubah: nama janggut kumis pola atasan topi · salin dari motion/episodes/054-lightoller-dunkir… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | nelayan sc (054-lightoller-dunkirk) | `054:sc` | resep nelayan, diubah: nama janggut kumis pola atasan lengan · salin dari motion/episodes/054-lightoller-dunk… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | nenek ib (054-lightoller-dunkirk) | `054:ib` | resep nenek, diubah: nama · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 054-lightoller-dunkirk | penerbang yp (054-lightoller-dunkirk) | `054:yp` | resep penerbang, diubah: nama kulit rambut topi headset gaya · salin dari motion/episodes/054-lightoller-dunk… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| 055-snuffy-smith | amerika44-8 t3 (055-snuffy-smith) | `055:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | amerika44-8 up (055-snuffy-smith) | `055:up` | resep amerika44-8, diubah:  · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | buruh jm (055-snuffy-smith) | `055:jm` | resep buruh, diubah: baju celana topi atasan warnaTopi · salin dari motion/episodes/055-snuffy-smith/tentara.… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | buruh kd2 (055-snuffy-smith) | `055:kd2` | resep buruh, diubah: baju celana · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | infantri br (055-snuffy-smith) | `055:br` | resep infantri, diubah: topi kulit warnaTopi baju celana tangan · salin dari motion/episodes/055-snuffy-smith… | `motion/episodes/055-snuffy-smith/tentara.json` | main +29 cabang |
| 055-snuffy-smith | mekanik kd (055-snuffy-smith) | `055:kd` | resep mekanik, diubah: kulit rambut gaya topi warnaTopi baju · salin dari motion/episodes/055-snuffy-smith/te… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang a1 (055-snuffy-smith) | `055:a1` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi · salin dari motion/episodes/055-snuffy-smith/tent… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | penerbang a2 (055-snuffy-smith) | `055:a2` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smith/ten… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | penerbang a3 (055-snuffy-smith) | `055:a3` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang j2 (055-snuffy-smith) | `055:j2` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang j3 (055-snuffy-smith) | `055:j3` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang lk (055-snuffy-smith) | `055:lk` | resep penerbang, diubah: kulit rambut baju celana warnaTopi kumis · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | main +32 cabang |
| 055-snuffy-smith | penerbang mk (055-snuffy-smith) | `055:mk` | resep penerbang, diubah: topi rambut kulit baju celana kumis · salin dari motion/episodes/055-snuffy-smith/te… | `motion/episodes/055-snuffy-smith/tentara.json` | main +29 cabang |
| 055-snuffy-smith | penerbang pj (055-snuffy-smith) | `055:pj` | resep penerbang, diubah: baju celana kumis · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | main +30 cabang |
| 055-snuffy-smith | penerbang s5 (055-snuffy-smith) | `055:s5` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smith/ten… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang s6 (055-snuffy-smith) | `055:s6` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smith/ten… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang sj (055-snuffy-smith) | `055:sj` | resep penerbang, diubah: baju celana warnaTopi kumis wajah kulit · salin dari motion/episodes/055-snuffy-smit… | `motion/episodes/055-snuffy-smith/tentara.json` | main +29 cabang |
| 055-snuffy-smith | penerbang sk (055-snuffy-smith) | `055:sk` | resep penerbang, diubah: baju celana kumis wajah topi kaos · salin dari motion/episodes/055-snuffy-smith/tent… | `motion/episodes/055-snuffy-smith/tentara.json` | main +29 cabang |
| 055-snuffy-smith | penerbang sm (055-snuffy-smith) | `055:sm` | resep penerbang, diubah: baju celana warnaTopi kumis wajah · salin dari motion/episodes/055-snuffy-smith/tent… | `motion/episodes/055-snuffy-smith/tentara.json` | main +33 cabang |
| 055-snuffy-smith | penerbang sm2 (055-snuffy-smith) | `055:sm2` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang sm3 (055-snuffy-smith) | `055:sm3` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang smd (055-snuffy-smith) | `055:smd` | resep penerbang, diubah: kumis kulit rambut baju celana wajah · salin dari motion/episodes/055-snuffy-smith/t… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang wd (055-snuffy-smith) | `055:wd` | resep penerbang, diubah: kumis topi gaya kulit rambut baju · salin dari motion/episodes/055-snuffy-smith/tent… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-uji-30dtk |
| 055-snuffy-smith | perwira pw (055-snuffy-smith) | `055:pw` | resep perwira · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | main +30 cabang |
| 055-snuffy-smith | teknisi dp (055-snuffy-smith) | `055:dp` | resep teknisi, diubah: headset kacamata kulit rambut baju celana · salin dari motion/episodes/055-snuffy-smit… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | teknisi t1 (055-snuffy-smith) | `055:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | teknisi t2 (055-snuffy-smith) | `055:t2` | resep teknisi, diubah: headset kulit rambut baju kacamata gaya · salin dari motion/episodes/055-snuffy-smith/… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 056-kapal-pulau | amerika44-10 p8 (056-kapal-pulau) | `056:p8` | resep amerika44-10, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | amerika44-16 p7 (056-kapal-pulau) | `056:p7` | resep amerika44-16, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | amerika44-2 p1 (056-kapal-pulau) | `056:p1` | resep amerika44-2, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal-… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | amerika44-20 p9 (056-kapal-pulau) | `056:p9` | resep amerika44-20, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | amerika44-4 p3 (056-kapal-pulau) | `056:p3` | resep amerika44-4, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal-… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | amerika44-8 p5 (056-kapal-pulau) | `056:p5` | resep amerika44-8, diubah: ransel kantong kaos kanvas kulitnya sepatu · salin dari motion/episodes/056-kapal-… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | pelautAsing p2 (056-kapal-pulau) | `056:p2` | resep pelautAsing, diubah: baju celana kaos kulit warnaKerahKain · salin dari motion/episodes/056-kapal-pulau… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | pelautAsing-2 p4 (056-kapal-pulau) | `056:p4` | resep pelautAsing-2, diubah: baju celana kaos topi rambut kulit · salin dari motion/episodes/056-kapal-pulau/… | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 056-kapal-pulau | pelautAsing-3 p6 (056-kapal-pulau) | `056:p6` | resep pelautAsing-3, diubah: baju celana kaos kulit · salin dari motion/episodes/056-kapal-pulau/tentara.json | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| 057-devyatayev | buruh md (057-devyatayev) | `057:md` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t1 (057-devyatayev) | `057:t1` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t2 (057-devyatayev) | `057:t2` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t3 (057-devyatayev) | `057:t3` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t4 (057-devyatayev) | `057:t4` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t5 (057-devyatayev) | `057:t5` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | buruh t6 (057-devyatayev) | `057:t6` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/057-devyata… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | penjaga g1 (057-devyatayev) | `057:g1` | resep penjaga, diubah:  · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | penjaga g2 (057-devyatayev) | `057:g2` | resep penjaga, diubah: nama kulit rambut topi gaya kumis · salin dari motion/episodes/057-devyatayev/tentara.… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | penjaga g3 (057-devyatayev) | `057:g3` | resep penjaga, diubah: nama kulit rambut topi gaya · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 057-devyatayev | penjaga t5s (057-devyatayev) | `057:t5s` | resep penjaga, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/057-devyatayev/tentar… | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| 058-laut-aru | pelautIndonesia gb (058-laut-aru) | `058:gb` | resep pelautIndonesia, diubah: kaos baju celana kumis topi warnaHelm · salin dari motion/episodes/058-laut-ar… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | pelautIndonesia-2 gd (058-laut-aru) | `058:gd` | resep pelautIndonesia-2, diubah: kaos baju celana topi warnaHelm kulit · salin dari motion/episodes/058-laut-… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | pelautIndonesia-2 pg (058-laut-aru) | `058:pg` | resep pelautIndonesia-2, diubah: kaos baju celana kulit warnaTopi · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | pelautIndonesia-3 km (058-laut-aru) | `058:km` | resep pelautIndonesia-3, diubah: rambut kumis baju celana kaos warnaTopi · salin dari motion/episodes/058-lau… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | pelautIndonesia-3 ys (058-laut-aru) | `058:ys` | resep pelautIndonesia-3, diubah: rambut kumis baju celana kaos warnaTopi · salin dari motion/episodes/058-lau… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | pelautIndonesia-4 sm (058-laut-aru) | `058:sm` | resep pelautIndonesia-4, diubah: baju kaos celana kulit pola kerah · salin dari motion/episodes/058-laut-aru/… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45 p1 (058-laut-aru) | `058:p1` | resep tentara45, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/ten… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45-2 p2 (058-laut-aru) | `058:p2` | resep tentara45-2, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45-3 p3 (058-laut-aru) | `058:p3` | resep tentara45-3, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45-4 p4 (058-laut-aru) | `058:p4` | resep tentara45-4, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45-5 p5 (058-laut-aru) | `058:p5` | resep tentara45-5, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 058-laut-aru | tentara45-6 p6 (058-laut-aru) | `058:p6` | resep tentara45-6, diubah: ransel kantong baju celana kaos kanvas · salin dari motion/episodes/058-laut-aru/t… | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| 059-cabanatuan | amerika44-10 r4 (059-cabanatuan) | `059:r4` | resep amerika44-10, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-caban… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-12 k1 (059-cabanatuan) | `059:k1` | resep amerika44-12, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-caban… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-13 t5 (059-cabanatuan) | `059:t5` | resep amerika44-13, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-15 t6 (059-cabanatuan) | `059:t6` | resep amerika44-15, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-16 r5 (059-cabanatuan) | `059:r5` | resep amerika44-16, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-caban… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-2 r1 (059-cabanatuan) | `059:r1` | resep amerika44-2, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-cabana… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-20 r6 (059-cabanatuan) | `059:r6` | resep amerika44-20, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-caban… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-3 t1 (059-cabanatuan) | `059:t1` | resep amerika44-3, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/t… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-4 r2 (059-cabanatuan) | `059:r2` | resep amerika44-4, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-cabana… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-5 t2 (059-cabanatuan) | `059:t2` | resep amerika44-5, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/t… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-7 t3 (059-cabanatuan) | `059:t3` | resep amerika44-7, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/t… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-8 r3 (059-cabanatuan) | `059:r3` | resep amerika44-8, diubah: ransel topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/059-cabana… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | amerika44-9 t4 (059-cabanatuan) | `059:t4` | resep amerika44-9, diubah: ransel kantong topi baju celana kaos · salin dari motion/episodes/059-cabanatuan/t… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | jepang42-1 j1 (059-cabanatuan) | `059:j1` | resep jepang42-1, diubah: ransel topi warnaTopi pitaTopi · salin dari motion/episodes/059-cabanatuan/tentara.… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | jepang42-2 j2 (059-cabanatuan) | `059:j2` | resep jepang42-2, diubah: ransel topi warnaTopi pitaTopi · salin dari motion/episodes/059-cabanatuan/tentara.… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | jepang42-3 j3 (059-cabanatuan) | `059:j3` | resep jepang42-3, diubah: ransel topi warnaTopi pitaTopi · salin dari motion/episodes/059-cabanatuan/tentara.… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 059-cabanatuan | penerbang p1 (059-cabanatuan) | `059:p1` | resep penerbang, diubah:  · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| 060-selat-sunda | amerika44-1 pi (060-selat-sunda) | `060:pi` | resep amerika44-1, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-2 r1 (060-selat-sunda) | `060:r1` | resep amerika44-2, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-3 d2 (060-selat-sunda) | `060:d2` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-3 r2 (060-selat-sunda) | `060:r2` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-4 r3 (060-selat-sunda) | `060:r3` | resep amerika44-4, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-5 p2 (060-selat-sunda) | `060:p2` | resep amerika44-5, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-6 r4 (060-selat-sunda) | `060:r4` | resep amerika44-6, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-7 p1 (060-selat-sunda) | `060:p1` | resep amerika44-7, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-8 d1 (060-selat-sunda) | `060:d1` | resep amerika44-8, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 060-selat-sunda | amerika44-9 kp (060-selat-sunda) | `060:kp` | resep amerika44-9, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/060-selat-su… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| 061-kapal-krait | jepang42-3 m1 (061-kapal-krait) | `061:m1` | resep jepang42-3, diubah: baju celana kaos topi warnaTopi pitaTopi · salin dari motion/episodes/061-kapal-kra… | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | jepang42-6 m2 (061-kapal-krait) | `061:m2` | resep jepang42-6, diubah: baju celana kaos topi warnaTopi pitaTopi · salin dari motion/episodes/061-kapal-kra… | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-1 j (061-kapal-krait) | `061:j` | resep nelayanSamaran-1, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-10 h2 (061-kapal-krait) | `061:h2` | resep nelayanSamaran-10, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-11 h3 (061-kapal-krait) | `061:h3` | resep nelayanSamaran-11, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-2 b (061-kapal-krait) | `061:b` | resep nelayanSamaran-2, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-3 c (061-kapal-krait) | `061:c` | resep nelayanSamaran-3, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-4 k (061-kapal-krait) | `061:k` | resep nelayanSamaran-4, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-5 d (061-kapal-krait) | `061:d` | resep nelayanSamaran-5, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-6 e (061-kapal-krait) | `061:e` | resep nelayanSamaran-6, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-7 f (061-kapal-krait) | `061:f` | resep nelayanSamaran-7, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-8 g (061-kapal-krait) | `061:g` | resep nelayanSamaran-8, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 061-kapal-krait | nelayanSamaran-9 h1 (061-kapal-krait) | `061:h1` | resep nelayanSamaran-9, diubah:  · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| 062-growler | nelayan a1 (062-growler) | `062:a1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan a2 (062-growler) | `062:a2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan a3 (062-growler) | `062:a3` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan b1 (062-growler) | `062:b1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan b2 (062-growler) | `062:b2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan kp (062-growler) | `062:kp` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 062-growler | nelayan xo (062-growler) | `062:xo` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/062-growler/tentara.j… | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| 063-pardos-push | penerbangJet67 pd (063-pardos-push) | `063:pd` | resep penerbangJet67 · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | penerbangJet67 wb (063-pardos-push) | `063:wb` | resep penerbangJet67, diubah: visor · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | penerbangJet67-2 am (063-pardos-push) | `063:am` | resep penerbangJet67-2 · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | penerbangJet67-2 wa (063-pardos-push) | `063:wa` | resep penerbangJet67-2, diubah: visor · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | vietnam v1 (063-pardos-push) | `063:v1` | resep vietnam · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | vietnam-2 v2 (063-pardos-push) | `063:v2` | resep vietnam-2 · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | vietnam-3 v3 (063-pardos-push) | `063:v3` | resep vietnam-3 · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 063-pardos-push | vietnam-4 v4 (063-pardos-push) | `063:v4` | resep vietnam-4 · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| 064-thrasher | nelayan c1 (064-thrasher) | `064:c1` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 064-thrasher | nelayan c2 (064-thrasher) | `064:c2` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 064-thrasher | nelayan c3 (064-thrasher) | `064:c3` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 064-thrasher | nelayan gd (064-thrasher) | `064:gd` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 064-thrasher | nelayan kp (064-thrasher) | `064:kp` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 064-thrasher | nelayan rb (064-thrasher) | `064:rb` | resep nelayan, diubah: janggut kumis pola atasan sepatu sabuk · salin dari motion/episodes/064-thrasher/tenta… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| 065-dua-b17 | penerbang a1 (065-dua-b17) | `065:a1` | resep penerbang, diubah: kumis kulit rambut baju celana warnaTopi · salin dari motion/episodes/065-dua-b17/te… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| 065-dua-b17 | penerbang a2 (065-dua-b17) | `065:a2` | resep penerbang, diubah: kulit rambut baju celana warnaTopi · salin dari motion/episodes/065-dua-b17/tentara.… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| 065-dua-b17 | penerbang a3 (065-dua-b17) | `065:a3` | resep penerbang, diubah: kumis kulit rambut baju celana warnaTopi · salin dari motion/episodes/065-dua-b17/te… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| 065-dua-b17 | penerbang kp (065-dua-b17) | `065:kp` | resep penerbang, diubah: kumis kulit rambut baju celana warnaTopi · salin dari motion/episodes/065-dua-b17/te… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| 065-dua-b17 | penerbang rj (065-dua-b17) | `065:rj` | resep penerbang, diubah: kumis baju celana warnaTopi wajah · salin dari motion/episodes/065-dua-b17/tentara.j… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| 066-lanzerath-ridge | amerika44-1 bk (066-lanzerath-ridge) | `066:bk` | resep amerika44-1, diubah: ransel rambut kulit gaya · salin dari motion/episodes/066-lanzerath-ridge/tentara.… | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | amerika44-2 a1 (066-lanzerath-ridge) | `066:a1` | resep amerika44-2, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | amerika44-4 a2 (066-lanzerath-ridge) | `066:a2` | resep amerika44-4, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | amerika44-7 a3 (066-lanzerath-ridge) | `066:a3` | resep amerika44-7, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | amerika44-9 a4 (066-lanzerath-ridge) | `066:a4` | resep amerika44-9, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | penerjunJerman44-1 g1 (066-lanzerath-ridge) | `066:g1` | resep penerjunJerman44-1, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | penerjunJerman44-2 g2 (066-lanzerath-ridge) | `066:g2` | resep penerjunJerman44-2, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 066-lanzerath-ridge | penerjunJerman44-4 g3 (066-lanzerath-ridge) | `066:g3` | resep penerjunJerman44-4, diubah: ransel · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| 067-uss-porter | amerika44-1 t1 (067-uss-porter) | `067:t1` | resep amerika44-1, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-10 jm (067-uss-porter) | `067:jm` | resep amerika44-10, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-por… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-2 km (067-uss-porter) | `067:km` | resep amerika44-2, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-3 kl (067-uss-porter) | `067:kl` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-3 t3 (067-uss-porter) | `067:t3` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-4 t2 (067-uss-porter) | `067:t2` | resep amerika44-4, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-5 op (067-uss-porter) | `067:op` | resep amerika44-5, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-6 js (067-uss-porter) | `067:js` | resep amerika44-6, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-6 pd (067-uss-porter) | `067:pd` | resep amerika44-6, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-7 t4 (067-uss-porter) | `067:t4` | resep amerika44-7, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-8 ji (067-uss-porter) | `067:ji` | resep amerika44-8, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-9 kp (067-uss-porter) | `067:kp` | resep amerika44-9, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | amerika44-9 pw (067-uss-porter) | `067:pw` | resep amerika44-9, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/067-uss-port… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 067-uss-porter | pejabat pr (067-uss-porter) | `067:pr` | resep pejabat, diubah: topi warnaTopi pitaTopi baju celana rambut · salin dari motion/episodes/067-uss-porter… | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| 068-saburo-sakai | penerbang ga (068-saburo-sakai) | `068:ga` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/068-saburo-sak… | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| 068-saburo-sakai | penerbang gb (068-saburo-sakai) | `068:gb` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/068-saburo-sak… | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| 068-saburo-sakai | penerbang sk (068-saburo-sakai) | `068:sk` | resep penerbang, diubah: kumis kacamata kulit rambut baju warnaTopi · salin dari motion/episodes/068-saburo-s… | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| 068-saburo-sakai | penerbang wm (068-saburo-sakai) | `068:wm` | resep penerbang, diubah: kumis kacamata kulit rambut baju warnaTopi · salin dari motion/episodes/068-saburo-s… | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| 069-jadotville | perdamaian61-1 k1 (069-jadotville) | `069:k1` | resep perdamaian61-1, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-2 a1 (069-jadotville) | `069:a1` | resep perdamaian61-2, diubah: topi warnaHelm ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-2 m1 (069-jadotville) | `069:m1` | resep perdamaian61-2, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-3 a2 (069-jadotville) | `069:a2` | resep perdamaian61-3, diubah: topi warnaHelm ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-4 a7 (069-jadotville) | `069:a7` | resep perdamaian61-4, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-5 a3 (069-jadotville) | `069:a3` | resep perdamaian61-5, diubah: topi warnaHelm ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-5 m2 (069-jadotville) | `069:m2` | resep perdamaian61-5, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-6 a4 (069-jadotville) | `069:a4` | resep perdamaian61-6, diubah: topi warnaHelm ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-7 a5 (069-jadotville) | `069:a5` | resep perdamaian61-7, diubah: topi warnaHelm ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-7 m3 (069-jadotville) | `069:m3` | resep perdamaian61-7, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-8 a6 (069-jadotville) | `069:a6` | resep perdamaian61-8, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 069-jadotville | perdamaian61-8 m4 (069-jadotville) | `069:m4` | resep perdamaian61-8, diubah: topi ransel · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| 070-tujuh-provinsi | laksamana p1 (070-tujuh-provinsi) | `070:p1` | resep laksamana, diubah: baju celana kaos dasi rambut kumis · salin dari motion/episodes/070-tujuh-provinsi/t… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia b4 (070-tujuh-provinsi) | `070:b4` | resep pelautIndonesia, diubah: kulit baju kaos kerah simpul · salin dari motion/episodes/070-tujuh-provinsi/t… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia sm (070-tujuh-provinsi) | `070:sm` | resep pelautIndonesia, diubah: topi kulit rambut wajah · salin dari motion/episodes/070-tujuh-provinsi/tentar… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia-2 b1 (070-tujuh-provinsi) | `070:b1` | resep pelautIndonesia-2, diubah: kulit · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia-2 tr (070-tujuh-provinsi) | `070:tr` | resep pelautIndonesia-2, diubah: kulit · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia-3 b2 (070-tujuh-provinsi) | `070:b2` | resep pelautIndonesia-3, diubah: kulit kumis bentukKumis · salin dari motion/episodes/070-tujuh-provinsi/tent… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | pelautIndonesia-4 b3 (070-tujuh-provinsi) | `070:b3` | resep pelautIndonesia-4, diubah: kulit topi baju gaya rambut gemuk · salin dari motion/episodes/070-tujuh-pro… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| 070-tujuh-provinsi | perwira p2 (070-tujuh-provinsi) | `070:p2` | resep perwira, diubah: baju celana kaos dasi warnaTopi pitaTopi · salin dari motion/episodes/070-tujuh-provin… | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| uji-cuaca | amerika18-4 a3 (uji-cuaca) | `uji:a3` | resep amerika18-4 · salin dari motion/episodes/uji-cuaca/tentara.json | `motion/episodes/uji-cuaca/tentara.json` | main +53 cabang |
| uji-muka | amerika18-4 e1 (uji-muka) | `uji:e1` | resep amerika18-4 · salin dari motion/episodes/uji-muka/tentara.json | `motion/episodes/uji-muka/tentara.json` | main +23 cabang |
| uji-muka | amerika18-4 e2 (uji-muka) | `uji:e2` | resep amerika18-4 · salin dari motion/episodes/uji-muka/tentara.json | `motion/episodes/uji-muka/tentara.json` | main +23 cabang |
| uji-muka | amerika18-7 f1 (uji-muka) | `uji:f1` | resep amerika18-7 · salin dari motion/episodes/uji-muka/tentara.json | `motion/episodes/uji-muka/tentara.json` | main +23 cabang |
| uji-muka | amerika18-7 f2 (uji-muka) | `uji:f2` | resep amerika18-7 · salin dari motion/episodes/uji-muka/tentara.json | `motion/episodes/uji-muka/tentara.json` | main +23 cabang |
| uji-sendi | amerika18-2 a1 (uji-sendi) | `uji:a1` | resep amerika18-2 · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +53 cabang |
| uji-sendi | amerika18-2 a2 (uji-sendi) | `uji:a2` | resep amerika18-2 · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +53 cabang |
| uji-sendi | jerman18-1 b1 (uji-sendi) | `uji:b1` | resep jerman18-1 · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |
| uji-sendi | jerman18-1 b2 (uji-sendi) | `uji:b2` | resep jerman18-1 · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |
| uji-sendi | penerbang c1 (uji-sendi) | `uji:c1` | resep penerbang · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |
| uji-sendi | penerbang c2 (uji-sendi) | `uji:c2` | resep penerbang · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |
| uji-sendi | perwira d1 (uji-sendi) | `uji:d1` | resep perwira · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |
| uji-sendi | perwira d2 (uji-sendi) | `uji:d2` | resep perwira · salin dari motion/episodes/uji-sendi/tentara.json | `motion/episodes/uji-sendi/tentara.json` | main +23 cabang |

## Barang di tangan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Bambu runcing | `bambu-runcing` | barang: [['bambu-runcing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Bendera polos | `bendera-polos` | barang: [['bendera-polos']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Bola | `bola` | barang: [['bola']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Boneka beruang | `boneka` | barang: [['boneka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Bor gigi | `bor-gigi` | barang: [['bor-gigi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Buku | `buku-tutup` | barang: [['buku-tutup']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Buku catatan | `buku-terbuka` | barang: [['buku-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Cangkir | `cangkir` | barang: [['cangkir']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Cangkul | `cangkul` | barang: [['cangkul']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Ember | `ember` | barang: [['ember']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Gulungan peta | `peta-gulung` | barang: [['peta-gulung']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Gulungan tambang | `tambang` | barang: [['tambang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Jeriken | `jeriken` | barang: [['jeriken']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Kaca mulut | `kaca-mulut` | barang: [['kaca-mulut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Kamera | `kamera` | barang: [['kamera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Kantong koin | `kantong-koin` | barang: [['kantong-koin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Keranjang pala | `keranjang-pala` | barang: [['keranjang-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Keris | `keris` | barang: [['keris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Kuas | `kuas-lukis` | barang: [['kuas-lukis']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Kunci inggris | `kunci-inggris` | barang: [['kunci-inggris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Layang-layang | `layangan` | barang: [['layangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Lentera | `lentera` | barang: [['lentera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Palet cat | `palet` | barang: [['palet']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Palu | `palu` | barang: [['palu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Pancing | `pancing` | barang: [['pancing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Papan jepit | `papan-jepit` | barang: [['papan-jepit']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Pedang pelaut | `pedang-pelaut` | barang: [['pedang-pelaut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Pena bulu | `pena-bulu` | barang: [['pena-bulu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Permen lolipop | `lolipop` | barang: [['lolipop']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Peta terbuka | `peta-terbuka` | barang: [['peta-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Radio genggam | `radio-genggam` | barang: [['radio-genggam']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Seikat padi | `ikat-padi` | barang: [['ikat-padi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tampah pala | `tampah-pala` | barang: [['tampah-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tas belanja | `tas-belanja` | barang: [['tas-belanja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tas kerja | `tas-kerja` | barang: [['tas-kerja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tas tangan | `tas-tangan` | barang: [['tas-tangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Teropong | `teropong-dua` | barang: [['teropong-dua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Teropong panjang | `teropong-panjang` | barang: [['teropong-panjang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tombak | `tombak` | barang: [['tombak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tongkat jalan | `tongkat-jalan` | barang: [['tongkat-jalan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tongkat kayu | `tongkat-tua` | barang: [['tongkat-tua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tongkat kerajaan | `tongkat-raja` | barang: [['tongkat-raja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
|  | Tongkat komando | `tongkat-komando` | barang: [['tongkat-komando']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
| laras | Senapan | `senapan` | barang: [['senapan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
| laras | Senapan lontak | `senapan-lontak` | barang: [['senapan-lontak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |
| laras | Senapan pendek | `karabin` | barang: [['karabin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +54 cabang · disetujui user |

## Gerak (PUSTAKA-GERAK.md)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Gerak bersenjata | Baris-berbaris bersenjata | `⚔baris-sandang` | klip "⚔baris-sandang" · ruang 0,8 / 0,4 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berbalik, laras ke bawah | `⚔tripo-balik-siaga` | klip "⚔tripo-balik-siaga" · ruang 1,0 / 1,3 / 1,1 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri diam, laras ke bawah | `⚔tripo-diam-siaga` | klip "⚔tripo-diam-siaga" · dipakai 1 · ruang 1,1 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri jaga, laras ke bawah | `⚔berdiri-siaga` | klip "⚔berdiri-siaga" · dipakai 5 · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri membidik | `⚔berdiri-bidik` | klip "⚔berdiri-bidik" · dipakai 6 · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri menembak satu-satu | `⚔berdiri-tembak` | klip "⚔berdiri-tembak" · dipakai 3 · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri, senapan menyilang di dada | `⚔berdiri-sandang` | klip "⚔berdiri-sandang" · ruang 1,0 / 0,3 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Celingak-celinguk, laras ke bawah | `⚔tripo-celingukan-siaga` | klip "⚔tripo-celingukan-siaga" · dipakai 1 · ruang 1,1 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Dari diam langsung lari, senapan diangkat ke dada | `⚔mulai-lari-sandang` | klip "⚔mulai-lari-sandang" · ruang 3,8 / 0,2 / 0,7 / 1,8 · berpindah 3,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Dari siaga: angkat, bidik, tembak, turun lagi | `⚔angkat-bidik-tembak` | klip "⚔angkat-bidik-tembak" · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan patroli, laras ke bawah | `⚔patroli` | klip "⚔patroli" · dipakai 1 · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan tegap, senapan di dada | `⚔jalan-sandang` | klip "⚔jalan-sandang" · dipakai 1 · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan, laras ke bawah | `⚔tripo-patroli` | klip "⚔tripo-patroli" · dipakai 7 · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan, senapan di dada | `⚔tripo-jalan-sandang` | klip "⚔tripo-jalan-sandang" · dipakai 5 · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kaget, merunduk, membawa senapan | `⚔tripo-kaget-merunduk` | klip "⚔tripo-kaget-merunduk" · dipakai 4 · ruang 1,2 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kaget, mundur selangkah, membawa senapan | `⚔tripo-kaget-mundur` | klip "⚔tripo-kaget-mundur" · dipakai 3 · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Ketakutan, senapan didekap | `⚔tripo-takut-sandang` | klip "⚔tripo-takut-sandang" · ruang 0,8 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kuda-kuda tempur, membidik | `⚔kuda-kuda-bidik` | klip "⚔kuda-kuda-bidik" · dipakai 2 · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kuda-kuda tempur, menembak | `⚔kuda-kuda-tembak` | klip "⚔kuda-kuda-tembak" · dipakai 2 · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kecil, laras ke bawah | `⚔lari-siaga` | klip "⚔lari-siaga" · dipakai 6 · ruang 1,1 / 0,4 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kecil, senapan di dada | `⚔lari-sandang` | klip "⚔lari-sandang" · ruang 0,8 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kencang membawa senapan | `⚔sprint-sandang` | klip "⚔sprint-sandang" · dipakai 1 · ruang 0,9 / 0,6 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari, berhenti, langsung membidik | `⚔lari-berhenti-bidik` | klip "⚔lari-berhenti-bidik" · ruang 4,0 / 0,4 / 2,8 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari, senapan di dada | `⚔tripo-lari-sandang` | klip "⚔tripo-lari-sandang" · dipakai 1 · ruang 0,9 / 0,6 / 0,9 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju cepat menembak dari pinggul | `⚔serbu-tembak-pinggul` | klip "⚔serbu-tembak-pinggul" · ruang 1,2 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju pelan sambil membidik | `⚔patroli-bidik` | klip "⚔patroli-bidik" · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju ragu-ragu, senapan dipeluk | `⚔takut-siaga` | klip "⚔takut-siaga" · ruang 1,1 / 0,3 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju sambil menembak | `⚔maju-tembak` | klip "⚔maju-tembak" · dipakai 2 · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Melangkah ke samping sambil membidik | `⚔geser-bidik` | klip "⚔geser-bidik" · ruang 1,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Melompati rintangan sambil membawa senapan | `⚔lompat-rintangan-sandang` | klip "⚔lompat-rintangan-sandang" · ruang 5,0 / 0,6 / 0,8 / 2,1 · berpindah 4,4 m (depan/belakang/samping/ting… | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menembak dari pinggul | `⚔tembak-pinggul` | klip "⚔tembak-pinggul" · dipakai 2 · ruang 1,3 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mengendap merunduk, senapan siap | `⚔mengendap-siaga` | klip "⚔mengendap-siaga" · ruang 1,2 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mengendap sambil membidik | `⚔mengendap-bidik` | klip "⚔mengendap-bidik" · dipakai 1 · ruang 1,5 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menjatuhkan diri tiarap lalu membidik | `⚔tiarap-bidik` | klip "⚔tiarap-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menoleh waspada sambil siaga | `⚔awas-sekeliling` | klip "⚔awas-sekeliling" · ruang 1,2 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menunggu, senapan di dada | `⚔tripo-menunggu-sandang` | klip "⚔tripo-menunggu-sandang" · dipakai 2 · ruang 0,8 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Merunduk berlindung, senapan siap | `⚔merunduk-siaga` | klip "⚔merunduk-siaga" · dipakai 8 · ruang 1,4 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Merunduk lalu membidik | `⚔merunduk-bidik` | klip "⚔merunduk-bidik" · dipakai 8 · ruang 1,6 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mundur sambil menembak (tembakan perlindungan) | `⚔mundur-tembak` | klip "⚔mundur-tembak" · ruang 1,4 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Prajurit terluka tetap membawa senapan | `⚔pincang-siaga` | klip "⚔pincang-siaga" · dipakai 2 · ruang 1,3 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Tembakan beruntun cepat | `⚔tembak-cepat` | klip "⚔tembak-cepat" · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Tiarap lalu menembak | `⚔tiarap-tembak` | klip "⚔tiarap-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Turun jongkok lalu membidik | `⚔jongkok-bidik` | klip "⚔jongkok-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Turun jongkok lalu menembak | `⚔jongkok-tembak` | klip "⚔jongkok-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Angkat beban berat | `tripo:lift_heavy` | klip "tripo:lift_heavy" · dipakai 12 · ruang 3,5 / 0,4 / 0,9 / 1,8 · berpindah 3,2 m (depan/belakang/samping/… | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Balik badan 180° | `tripo:balik_badan` | klip "tripo:balik_badan" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bangun dari berbaring | `tripo:bangun_berbaring` | klip "tripo:bangun_berbaring" · ruang 0,9 / 1,0 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Belok kanan 90° | `tripo:belok_kanan` | klip "tripo:belok_kanan" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Belok kiri 90° | `tripo:belok_kiri` | klip "tripo:belok_kiri" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbalik | `tripo:turn` | klip "tripo:turn" · dipakai 1 · ruang 0,6 / 0,9 / 0,7 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbaring dari berdiri | `tripo:berbaring` | klip "tripo:berbaring" · ruang 0,5 / 1,4 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbaring di perahu | `tripo:tutup_bambu_b` | klip "tripo:tutup_bambu_b" · ruang 0,4 / 0,3 / 1,0 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbisik | `tripo:berbisik` | klip "tripo:berbisik" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bercukur | `tripo:bercukur` | klip "tripo:bercukur" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdebat | `tripo:berdebat` | klip "tripo:berdebat" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri diam | `tripo:idle` | klip "tripo:idle" · dipakai 51 · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri mengangkat tangan | `tripo:angkat_tangan` | klip "tripo:angkat_tangan" · dipakai 1 · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri santai | `tripo:standing_relax` | klip "tripo:standing_relax" · dipakai 5 · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berenang | `tripo:swim` | klip "tripo:swim" · dipakai 3 · ruang 1,0 / 0,8 / 0,7 / 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berhenti jalan | `tripo:berhenti_jalan` | klip "tripo:berhenti_jalan" · ruang 2,4 / 0,2 / 0,4 / 1,8 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berhenti menembak, kepala turun ke lengan | `tripo:tembak_tiarap_turun` | klip "tripo:tembak_tiarap_turun" · ruang 1,0 / 0,9 / 0,3 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berjabat tangan sambil duduk | `tripo:jabat_duduk_a` | klip "tripo:jabat_duduk_a" · ruang 0,6 / 0,2 / 0,4 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berjabat tangan sambil duduk (pasangan) | `tripo:jabat_duduk_b` | klip "tripo:jabat_duduk_b" · ruang 0,2 / 0,6 / 0,4 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berkuda (jalan) | `tripo:berkuda` | klip "tripo:berkuda" · ruang 0,4 / 0,2 / 0,4 / 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berlutut satu kaki lalu berdiri | `tripo:berlutut` | klip "tripo:berlutut" · dipakai 2 · ruang 0,3 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berpelukan | `tripo:hug` | klip "tripo:hug" · ruang 0,5 / 0,5 / 1,2 / 1,8 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berpikir | `tripo:berpikir` | klip "tripo:berpikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersalaman (pasangan) | `tripo:salaman_b` | klip "tripo:salaman_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersalaman (tokoh utama) | `tripo:salaman_a` | klip "tripo:salaman_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berselancar | `tripo:surf` | klip "tripo:surf" · ruang 0,8 / 0,5 / 0,7 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersorak | `tripo:cheer` | klip "tripo:cheer" · dipakai 7 · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bertahan di rakit (di air) | `tripo:bertahan_rakit_b` | klip "tripo:bertahan_rakit_b" · ruang 0,4 / 0,8 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bertahan di rakit (di atas) | `tripo:bertahan_rakit_a` | klip "tripo:bertahan_rakit_a" · ruang 0,5 / 0,2 / 0,5 / 2,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bicara sambil berisyarat | `tripo:bicara_tangan` | klip "tripo:bicara_tangan" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Celingak-celinguk | `tripo:look_around` | klip "tripo:look_around" · dipakai 23 · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dadah 1 (duduk) | `tripo:wave_goodbye_01` | klip "tripo:wave_goodbye_01" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dadah 2 | `tripo:wave_goodbye_02` | klip "tripo:wave_goodbye_02" · ruang 1,9 / 0,3 / 0,8 / 1,8 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Diangkat ke perahu | `tripo:angkat_perahu_c` | klip "tripo:angkat_perahu_c" · ruang 0,8 / 0,3 / 1,0 / 1,4 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dibalut (pasangan) | `tripo:balut_b` | klip "tripo:balut_b" · dipakai 1 · ruang 0,2 / 0,6 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dibopong (pasangan) | `tripo:bopong_b` | klip "tripo:bopong_b" · dipakai 1 · ruang 0,2 / 0,7 / 0,9 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Digendong (pasangan) | `tripo:gendong_b` | klip "tripo:gendong_b" · ruang 0,7 / 0,2 / 0,4 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik dari air (pasangan) | `tripo:tarik_air_b` | klip "tripo:tarik_air_b" · ruang 0,3 / 0,5 / 0,4 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik di celah sempit sambil memeluk bom | `tripo:tarik_celah_b` | klip "tripo:tarik_celah_b" · ruang 0,8 / 1,0 / 0,3 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik ke rakit | `tripo:tarik_rakit_b` | klip "tripo:tarik_rakit_b" · ruang 0,5 / 0,7 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik masuk palka | `tripo:tarik_palka_b` | klip "tripo:tarik_palka_b" · ruang 0,2 / 0,9 / 0,6 / 2,9 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Diusung di tandu | `tripo:usung_tandu_c` | klip "tripo:usung_tandu_c" · ruang 0,7 / 1,0 / 0,3 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk | `tripo:sit` | klip "tripo:sit" · dipakai 63 · ruang 0,8 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk bersila lalu berdiri | `tripo:bersila` | klip "tripo:bersila" · ruang 0,6 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk di kursi lalu berdiri | `tripo:duduk_kursi` | klip "tripo:duduk_kursi" · dipakai 2 · ruang 0,4 / 0,3 / 0,4 / 1,8 · berpindah 0,3 m (depan/belakang/samping/… | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Frustrasi 1 | `tripo:frustrated_01` | klip "tripo:frustrated_01" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Frustrasi 2 | `tripo:frustrated_02` | klip "tripo:frustrated_02" · ruang 0,5 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Gemetar aneh | `tripo:freaky` | klip "tripo:freaky" · ruang 0,7 / 0,2 / 0,4 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Giring silang basket | `tripo:crossover_dribble` | klip "tripo:crossover_dribble" · ruang 0,8 / 0,3 / 0,8 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Golf | `tripo:golf` | klip "tripo:golf" · ruang 0,5 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kanan) | `tripo:kemudi_b` | klip "tripo:kemudi_b" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kiri) | `tripo:kemudi_c` | klip "tripo:kemudi_c" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan | `tripo:walk` | klip "tripo:walk" · dipakai 19 · ruang 0,5 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan lesu | `tripo:depressed` | klip "tripo:depressed" · dipakai 11 · ruang 0,9 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan mundur | `tripo:jalan_mundur` | klip "tripo:jalan_mundur" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan petantang-petenteng | `tripo:swagger` | klip "tripo:swagger" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan terseok (kaki kanan sakit) | `tripo:jalan_terseok` | klip "tripo:jalan_terseok" · dipakai 1 · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jatuh roboh | `tripo:fall` | klip "tripo:fall" · dipakai 3 · ruang 0,8 / 0,5 / 2,2 / 2,1 · berpindah 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 1 | `tripo:dance_01` | klip "tripo:dance_01" · ruang 1,2 / 0,9 / 1,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 2 | `tripo:dance_02` | klip "tripo:dance_02" · ruang 0,5 / 0,8 / 0,8 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 3 | `tripo:dance_03` | klip "tripo:dance_03" · ruang 0,8 / 0,6 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 4 | `tripo:dance_04` | klip "tripo:dance_04" · ruang 0,6 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 5 | `tripo:dance_05` | klip "tripo:dance_05" · ruang 0,6 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 6 | `tripo:dance_06` | klip "tripo:dance_06" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kabur 1 | `tripo:flee_01` | klip "tripo:flee_01" · dipakai 2 · ruang 1,6 / 1,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kabur 2 | `tripo:flee_02` | klip "tripo:flee_02" · ruang 10,8 / 0,6 / 0,9 / 2,9 · berpindah 10,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kaget ketakutan | `tripo:frightened` | klip "tripo:frightened" · dipakai 11 · ruang 0,6 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kalah 1 | `tripo:defeat_02` | klip "tripo:defeat_02" · ruang 0,5 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kalah 2 (ambruk) | `tripo:defeat_03` | klip "tripo:defeat_03" · ruang 1,2 / 1,1 / 1,8 / 2,0 · berpindah 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul badan 1 | `tripo:hit_to_body_01` | klip "tripo:hit_to_body_01" · dipakai 1 · ruang 0,9 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul badan 2 | `tripo:hit_to_body_02` | klip "tripo:hit_to_body_02" · ruang 0,9 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul kepala | `tripo:hit_to_head` | klip "tripo:hit_to_head" · ruang 0,9 / 0,7 / 1,0 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul perut | `tripo:hit_to_stomach` | klip "tripo:hit_to_stomach" · ruang 0,8 / 0,2 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul samping | `tripo:hit_to_side` | klip "tripo:hit_to_side" · ruang 1,1 / 0,3 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kesakitan (duduk di tanah) | `tripo:hurt` | klip "tripo:hurt" · dipakai 4 · ruang 0,7 / 0,4 / 0,6 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kiper menangkap bola | `tripo:football_catch` | klip "tripo:football_catch" · dipakai 1 · ruang 0,8 / 0,2 / 0,8 / 2,1 · berpindah 0,6 m (depan/belakang/sampi… | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kiper menyelamatkan bola | `tripo:football_save` | klip "tripo:football_save" · ruang 3,4 / 0,2 / 0,9 / 1,8 · berpindah 3,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lari | `tripo:run` | klip "tripo:run" · dipakai 16 · ruang 0,8 / 0,6 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lari naik tangga | `tripo:run_upstairs` | klip "tripo:run_upstairs" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lempar bisbol | `tripo:pitch_baseball` | klip "tripo:pitch_baseball" · ruang 1,1 / 0,6 / 0,6 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lipat tangan | `tripo:fold_arms` | klip "tripo:fold_arms" · dipakai 5 · ruang 0,4 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat | `tripo:jump` | klip "tripo:jump" · dipakai 1 · ruang 0,4 / 0,3 / 0,4 / 2,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat parit | `tripo:lompat_parit` | klip "tripo:lompat_parit" · ruang 3,9 / 0,2 / 0,5 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat tali 1 | `tripo:jump_rope_01` | klip "tripo:jump_rope_01" · ruang 0,5 / 0,5 / 1,0 / 1,9 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat tali 2 | `tripo:jump_rope_02` | klip "tripo:jump_rope_02" · ruang 0,5 / 0,7 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat turun | `tripo:jump_down` | klip "tripo:jump_down" · dipakai 2 · ruang 2,3 / 0,5 / 0,5 / 2,6 · berpindah 1,6 m (depan/belakang/samping/ti… | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Main gim (duduk) | `tripo:play_video_game` | klip "tripo:play_video_game" · ruang 0,7 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Main HP (duduk) | `tripo:play_mobile_game` | klip "tripo:play_mobile_game" · dipakai 2 · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Maju lalu menembak jongkok | `tripo:shoot` | klip "tripo:shoot" · dipakai 8 · ruang 5,0 / 0,5 / 1,0 / 1,6 · berpindah 3,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Makan dari mangkuk | `tripo:makan` | klip "tripo:makan" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 1 | `tripo:angry_01` | klip "tripo:angry_01" · ruang 0,7 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 2 (sambil jalan) | `tripo:angry_02` | klip "tripo:angry_02" · ruang 0,7 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 3 | `tripo:angry_03` | klip "tripo:angry_03" · ruang 0,9 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkah ke samping kanan | `tripo:geser_kanan` | klip "tripo:geser_kanan" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkah ke samping kiri | `tripo:geser_kiri` | klip "tripo:geser_kiri" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkahi ambang pintu lalu ditarik balik (tokoh utama) | `tripo:ambang_a` | klip "tripo:ambang_a" · ruang 1,0 / 0,2 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melepas parasut lalu lari | `tripo:lepas_parasut` | klip "tripo:lepas_parasut" · ruang 2,3 / 0,2 / 0,5 / 1,7 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/gerak-inventaris-060-077 |
| Gerak tanpa senjata | Melompat dari pintu pesawat | `tripo:lompat_pintu` | klip "tripo:lompat_pintu" · ruang 2,2 / 0,2 / 0,5 / 1,5 · berpindah 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/eloquent-mccarthy-bukbzu, claude/gerak-inventaris-060-077 |
| Gerak tanpa senjata | Memalu paku | `tripo:memalu` | klip "tripo:memalu" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memancing | `tripo:memancing` | klip "tripo:memancing" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memanjat naik | `tripo:climb` | klip "tripo:climb" · dipakai 6 · ruang 3,0 / 0,5 / 0,9 / 3,2 · berpindah 2,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memapah (tokoh utama) | `tripo:memapah_a` | klip "tripo:memapah_a" · dipakai 2 · ruang 0,4 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memapah (yang dipapah) | `tripo:memapah_b` | klip "tripo:memapah_b" · dipakai 2 · ruang 0,4 / 0,3 / 0,7 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membaca surat | `tripo:baca_surat` | klip "tripo:baca_surat" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membacok / menebang | `tripo:chop` | klip "tripo:chop" · dipakai 4 · ruang 0,9 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membalut luka (tokoh utama) | `tripo:balut_a` | klip "tripo:balut_a" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membopong teman luka (tokoh utama) | `tripo:bopong_a` | klip "tripo:bopong_a" · dipakai 1 · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membungkuk hormat | `tripo:bow` | klip "tripo:bow" · ruang 0,9 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menahan dahan | `tripo:menahan_dahan` | klip "tripo:menahan_dahan" · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menangis | `tripo:cry` | klip "tripo:cry" · ruang 0,4 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik balik (pasangan) | `tripo:ambang_b` | klip "tripo:ambang_b" · ruang 0,7 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik gerobak | `tripo:tarik_gerobak` | klip "tripo:tarik_gerobak" · ruang 0,4 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik kemudi bersama (pilot) | `tripo:kemudi_a` | klip "tripo:kemudi_a" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik orang dari air (tokoh utama) | `tripo:tarik_air_a` | klip "tripo:tarik_air_a" · ruang 0,8 / 0,2 / 0,4 / 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik orang dari kokpit (gagal) | `tripo:tarik_kokpit_a` | klip "tripo:tarik_kokpit_a" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik orang di celah sempit (tiarap) | `tripo:tarik_celah_a` | klip "tripo:tarik_celah_a" · ruang 1,1 / 0,9 / 0,6 / 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik orang ke rakit | `tripo:tarik_rakit_a` | klip "tripo:tarik_rakit_a" · ruang 0,6 / 0,2 / 0,5 / 2,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik pintu | `tripo:tarik_pintu` | klip "tripo:tarik_pintu" · ruang 0,6 / 0,7 / 0,6 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik teman masuk palka | `tripo:tarik_palka_a` | klip "tripo:tarik_palka_a" · ruang 0,4 / 0,2 / 0,5 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menaruh benda di meja | `tripo:taruh_meja` | klip "tripo:taruh_meja" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendaki lereng | `tripo:naik_lereng` | klip "tripo:naik_lereng" · ruang 3,0 / 0,2 / 0,4 / 2,2 · berpindah 2,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendayung sampan | `tripo:mendayung` | klip "tripo:mendayung" · ruang 0,8 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendorong gerobak | `tripo:dorong_gerobak` | klip "tripo:dorong_gerobak" · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendorong pintu | `tripo:dorong_pintu` | klip "tripo:dorong_pintu" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menebas | `tripo:slash` | klip "tripo:slash" · ruang 0,9 / 0,2 / 1,1 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menelepon 1 (duduk) | `tripo:make_a_call_01` | klip "tripo:make_a_call_01" · dipakai 2 · ruang 0,5 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menelepon 2 | `tripo:make_a_call_02` | klip "tripo:make_a_call_02" · dipakai 2 · ruang 0,5 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengambil benda dari lantai | `tripo:ambil_lantai` | klip "tripo:ambil_lantai" · dipakai 1 · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangguk | `tripo:mengangguk` | klip "tripo:mengangguk" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangguk setuju | `tripo:agree` | klip "tripo:agree" · dipakai 1 · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat orang ke perahu (bahu) | `tripo:angkat_perahu_a` | klip "tripo:angkat_perahu_a" · ruang 0,9 / 0,2 / 0,4 / 1,7 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat orang ke perahu (lutut) | `tripo:angkat_perahu_b` | klip "tripo:angkat_perahu_b" · ruang 0,9 / 0,2 / 0,5 / 1,7 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat peti berdua (pasangan) | `tripo:angkat_peti_b` | klip "tripo:angkat_peti_b" · ruang 0,2 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat peti berdua (tokoh utama) | `tripo:angkat_peti_a` | klip "tripo:angkat_peti_a" · dipakai 1 · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengecat | `tripo:mengecat` | klip "tripo:mengecat" · dipakai 2 · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengeluh 1 | `tripo:complain_01` | klip "tripo:complain_01" · dipakai 1 · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengeluh 2 | `tripo:complain_02` | klip "tripo:complain_02" · ruang 0,7 / 0,5 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengetuk pintu | `tripo:ketuk_pintu` | klip "tripo:ketuk_pintu" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggali | `tripo:dig` | klip "tripo:dig" · ruang 0,9 / 0,3 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggeleng | `tripo:menggeleng` | klip "tripo:menggeleng" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggendong di punggung (tokoh utama) | `tripo:gendong_a` | klip "tripo:gendong_a" · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggergaji | `tripo:menggergaji` | klip "tripo:menggergaji" · ruang 0,6 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggiring bola basket | `tripo:dribble` | klip "tripo:dribble" · ruang 1,8 / 0,9 / 1,7 / 1,7 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengoper botol (berantai) | `tripo:oper_botol_a` | klip "tripo:oper_botol_a" · ruang 0,4 / 0,2 / 0,7 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengoper botol (selang-seling) | `tripo:oper_botol_b` | klip "tripo:oper_botol_b" · ruang 0,4 / 0,2 / 0,7 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengoper peluru meriam (berantai) | `tripo:oper_peluru_a` | klip "tripo:oper_peluru_a" · ruang 0,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengoper peluru meriam (selang-seling) | `tripo:oper_peluru_b` | klip "tripo:oper_peluru_b" · ruang 0,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengusung tandu (belakang) | `tripo:usung_tandu_b` | klip "tripo:usung_tandu_b" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengusung tandu (depan) | `tripo:usung_tandu_a` | klip "tripo:usung_tandu_a" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menimba air | `tripo:menimba` | klip "tripo:menimba" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunggu | `tripo:wait` | klip "tripo:wait" · dipakai 3 · ruang 0,3 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunjuk arah | `tripo:menunjuk_arah` | klip "tripo:menunjuk_arah" · dipakai 1 · ruang 0,4 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunjuk peta di meja | `tripo:tunjuk_peta` | klip "tripo:tunjuk_peta" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuntun (pasangan) | `tripo:menuntun_b` | klip "tripo:menuntun_b" · dipakai 1 · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuntun (tokoh utama) | `tripo:menuntun_a` | klip "tripo:menuntun_a" · dipakai 1 · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuruni lereng | `tripo:turun_lereng` | klip "tripo:turun_lereng" · ruang 3,1 / 0,2 / 0,4 / 2,7 · berpindah 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menutup orang dengan bambu | `tripo:tutup_bambu_a` | klip "tripo:tutup_bambu_a" · ruang 0,6 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 1 | `tripo:sing_01` | klip "tripo:sing_01" · ruang 0,6 / 0,6 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 2 | `tripo:sing_02` | klip "tripo:sing_02" · ruang 1,1 / 0,6 / 1,0 / 1,8 · berpindah 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 3 | `tripo:sing_03` | klip "tripo:sing_03" · ruang 1,6 / 0,6 / 1,0 / 1,8 · berpindah 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 4 | `tripo:sing_04` | klip "tripo:sing_04" · ruang 0,7 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 1 (sambil jalan) | `tripo:greet_01` | klip "tripo:greet_01" · dipakai 12 · ruang 0,6 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 2 | `tripo:greet_02` | klip "tripo:greet_02" · dipakai 5 · ruang 0,6 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 3 | `tripo:greet_03` | klip "tripo:greet_03" · ruang 0,7 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 4 (sambil jalan) | `tripo:greet_04` | klip "tripo:greet_04" · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyekop | `tripo:shovel` | klip "tripo:shovel" · dipakai 1 · ruang 1,2 / 0,3 / 0,7 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tingg… | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyetir jip | `tripo:menyetir` | klip "tripo:menyetir" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merangkak (tangan dan lutut) | `tripo:merangkak` | klip "tripo:merangkak" · dipakai 1 · ruang 0,9 / 0,8 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merapal mantra | `tripo:cast_a_spell` | klip "tripo:cast_a_spell" · ruang 0,9 / 0,6 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merayap di celah 60 cm | `tripo:merayap_celah` | klip "tripo:merayap_celah" · ruang 1,0 / 0,9 / 0,4 / 0,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merayap tiarap (tanpa senjata) | `tripo:merayap` | klip "tripo:merayap" · dipakai 1 · ruang 0,9 / 0,7 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Minum dari botol | `tripo:minum` | klip "tripo:minum" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mulai jalan | `tripo:mulai_jalan` | klip "tripo:mulai_jalan" · ruang 2,9 / 0,2 / 0,4 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik jip (sisi sopir) | `tripo:naik_jip` | klip "tripo:naik_jip" · ruang 0,7 / 0,2 / 1,2 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik tangga (jalan) | `tripo:naik_tangga` | klip "tripo:naik_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik tangga tegak | `tripo:naik_tangga_tegak` | klip "tripo:naik_tangga_tegak" · dipakai 2 · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik unta (jalan) | `tripo:berunta` | klip "tripo:berunta" · ruang 0,4 / 0,2 / 0,5 / 3,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ngeri 1 | `tripo:scared_01` | klip "tripo:scared_01" · dipakai 8 · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ngeri 2 | `tripo:scared_02` | klip "tripo:scared_02" · dipakai 2 · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Pemanasan | `tripo:warm_up` | klip "tripo:warm_up" · ruang 0,9 / 0,6 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Peregangan | `tripo:scratch` | klip "tripo:scratch" · ruang 0,9 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Pose hati | `tripo:heart_pose` | klip "tripo:heart_pose" · ruang 0,5 / 0,2 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Push-up | `tripo:press-up` | klip "tripo:press-up" · dipakai 1 · ruang 1,0 / 0,8 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Radio dari dada ke mulut | `tripo:sembunyi_angkat` | klip "tripo:sembunyi_angkat" · ruang 0,9 / 0,9 / 0,4 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Radio dari mulut ke dada | `tripo:sembunyi_turun` | klip "tripo:sembunyi_turun" · ruang 0,9 / 0,9 / 0,4 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Rayakan menang | `tripo:victory_celebration` | klip "tripo:victory_celebration" · dipakai 3 · ruang 0,4 / 0,4 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Salto | `tripo:flip` | klip "tripo:flip" · ruang 2,8 / 0,2 / 0,7 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Serah-terima (pasangan) | `tripo:serah_terima_b` | klip "tripo:serah_terima_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Serah-terima (tokoh utama) | `tripo:serah_terima_a` | klip "tripo:serah_terima_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Sit-up silang | `tripo:cross_body_crunch` | klip "tripo:cross_body_crunch" · ruang 0,9 / 0,7 / 0,5 / 1,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Takut | `tripo:afraid` | klip "tripo:afraid" · dipakai 14 · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tembak (diam) | `tripo:fire` | klip "tripo:fire" · ruang 1,3 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tembakan basket | `tripo:basketball_shot` | klip "tripo:basketball_shot" · ruang 2,6 / 0,2 / 0,5 / 1,9 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tendang depan 1 | `tripo:front_kick_01` | klip "tripo:front_kick_01" · ruang 0,5 / 0,6 / 1,6 / 1,9 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tendang depan 2 | `tripo:front_kick_02` | klip "tripo:front_kick_02" · ruang 0,9 / 0,9 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tepuk tangan | `tripo:clap` | klip "tripo:clap" · dipakai 5 · ruang 0,5 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terangkat dari lantai lalu jatuh berlutut | `tripo:terangkat_berlutut` | klip "tripo:terangkat_berlutut" · ruang 0,8 / 0,4 / 0,6 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/eloquent-mccarthy-bukbzu |
| Gerak tanpa senjata | Terbaring luka | `tripo:terbaring_luka` | klip "tripo:terbaring_luka" · ruang 0,8 / 1,0 / 0,4 / 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tergantung di parasut | `tripo:gantung_parasut` | klip "tripo:gantung_parasut" · ruang 0,4 / 0,2 / 0,6 / 2,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/gerak-inventaris-060-077 |
| Gerak tanpa senjata | Tergantung di tali derek helikopter | `tripo:gantung_derek` | klip "tripo:gantung_derek" · ruang 0,5 / 0,2 / 0,3 / 2,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/gerak-inventaris-060-077 |
| Gerak tanpa senjata | Terhempas ke dinding di belakang | `tripo:terhempas_belakang` | klip "tripo:terhempas_belakang" · ruang 0,4 / 0,8 / 0,7 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tingg… | `motion/PUSTAKA-GERAK.md` | cabang claude/eloquent-mccarthy-bukbzu |
| Gerak tanpa senjata | Terhempas ke dinding di samping | `tripo:terhempas_samping` | klip "tripo:terhempas_samping" · ruang 0,6 / 0,2 / 0,7 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/eloquent-mccarthy-bukbzu |
| Gerak tanpa senjata | Terjepit di kokpit | `tripo:tarik_kokpit_b` | klip "tripo:tarik_kokpit_b" · ruang 0,5 / 0,5 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +12 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terjun berguling | `tripo:dive` | klip "tripo:dive" · dipakai 2 · ruang 4,8 / 0,3 / 1,1 / 1,5 · berpindah 4,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terluka, bertahan di rel | `tripo:bertahan_rel` | klip "tripo:bertahan_rel" · ruang 0,9 / 0,5 / 0,4 / 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tersedu | `tripo:sob` | klip "tripo:sob" · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tertawa 1 | `tripo:laugh_01` | klip "tripo:laugh_01" · ruang 0,9 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tertawa 2 | `tripo:laugh_02` | klip "tripo:laugh_02" · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tiarap berbisik ke radio | `tripo:sembunyi_bisik` | klip "tripo:sembunyi_bisik" · ruang 1,0 / 0,9 / 0,3 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tiarap bersembunyi, menoleh | `tripo:sembunyi_menoleh` | klip "tripo:sembunyi_menoleh" · ruang 0,9 / 0,9 / 0,3 / 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tiarap bersembunyi, radio di dada | `tripo:sembunyi_diam` | klip "tripo:sembunyi_diam" · ruang 0,9 / 0,9 / 0,3 / 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tiarap menembak senapan mesin ringan | `tripo:tembak_tiarap` | klip "tripo:tembak_tiarap" · ruang 0,9 / 0,9 / 0,3 / 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +4 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tidur miring | `tripo:tidur` | klip "tripo:tidur" · dipakai 1 · ruang 0,5 / 0,2 / 1,0 / 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 1 | `tripo:box_01` | klip "tripo:box_01" · ruang 1,0 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 2 | `tripo:box_02` | klip "tripo:box_02" · ruang 1,0 / 0,6 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 3 | `tripo:box_03` | klip "tripo:box_03" · ruang 0,8 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun dari jip (sisi sopir) | `tripo:turun_jip` | klip "tripo:turun_jip" · ruang 0,7 / 0,2 / 1,4 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun tangga (jalan) | `tripo:turun_tangga` | klip "tripo:turun_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun tangga tegak | `tripo:turun_tangga_tegak` | klip "tripo:turun_tangga_tegak" · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +31 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Umpan bola | `tripo:football_pass` | klip "tripo:football_pass" · ruang 0,9 / 0,2 / 1,9 / 1,8 · berpindah 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Voli | `tripo:volleyball` | klip "tripo:volleyball" · ruang 1,9 / 1,0 / 0,6 / 2,0 · berpindah 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +36 cabang · pustaka gerak tentara stok |
| racikan episode | Anak duduk di pangkuan, ketakutan | `053:ka` | ["tripo:sit", 2, 6.8, "takut", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Anak duduk di pangkuan, senang | `053:kb` | ["tripo:sit", 2, 6.8, "happy", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Angkat (racikan tripo:terangkat_berlutut, belum dinamai) | `065:angkat` | ["tripo:terangkat_berlutut", 0, 2.8, "takut", 20, {tahan: …}] · salin dari motion/episodes/065-dua-b17/tentar… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan episode | Baca (racikan berdiri, belum dinamai) | `070:baca` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | BalutA (racikan tripo:balut_a, belum dinamai) | `066:balutA` | ["tripo:balut_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/066-lanzerath-ridge/tentara… | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | BalutB (racikan tripo:balut_b, belum dinamai) | `066:balutB` | ["tripo:balut_b", 0, 0, "sakit", 12, {pasangan: …}] · salin dari motion/episodes/066-lanzerath-ridge/tentara.… | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | Belakang (racikan tripo:terhempas_belakang, belum dinamai) | `065:belakang` | ["tripo:terhempas_belakang", 0, 2.4, "shock", 20, {tahan: …}] · salin dari motion/episodes/065-dua-b17/tentar… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan episode | Berdiri melambai, tangan di atas | `052:dadah` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri melambai, tangan ke samping | `052:dadah2` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri memegang gagang setinggi pinggang | `055:pegang` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| racikan episode | Berdiri memegang roda kemudi kapal | `043:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Berdiri memegang roda kemudi kapal | `054:kemudi` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| racikan episode | Berdiri memegang senapan di depan badan | `052:jaga` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri memegang senapan sambil menoleh | `052:jaga2` | ["tripo:look_around", 0, 7, "stern", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara… | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri memutar gagang | `043:gagang` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Berdiri memutar katup | `046:katup` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Berdiri menahan silau dengan tangan di dahi | `052:silau` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri menembakkan senapan mesin samping | `055:tembak` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| racikan episode | Berdiri meneropong | `043:teropong` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Berdiri menggosok atau mengelap | `055:gosok` | ["tripo:idle", 0, 5, "neutral", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| racikan episode | Berdiri menggulung tali | `054:gulung` | ["tripo:idle", 0, 5, "neutral", 8, {pegang: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.j… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| racikan episode | Berdiri mengintip dengan teropong | `056:intip` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/056-kapal-pulau/tentara.json | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| racikan episode | Berdiri mengintip lewat alat bidik | `048:intip` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| racikan episode | Berdiri menunjuk | `046:tunjuk` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Berdiri menunjuk ke depan, kaget | `043:tunjukL` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Berdiri menyemprotkan pemadam api | `055:semprot` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith, claude/eps-055-uji-30dtk |
| racikan episode | Berdiri meraba badan pesawat, cemas | `052:periksa2` | ["tripo:idle", 0, 5, "worried", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Berdiri meraba lubang peluru, kaget | `052:periksa` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | CelahA (racikan tripo:tarik_celah_a, belum dinamai) | `064:celahA` | ["tripo:tarik_celah_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/064-thrasher/tentara.… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | CelahB (racikan tripo:tarik_celah_b, belum dinamai) | `064:celahB` | ["tripo:tarik_celah_b", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/064-thrasher/tentara.… | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | DAtas (racikan duduk, belum dinamai) | `058:dAtas` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/058-laut-aru/tentara.json | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| racikan episode | DBangku (racikan duduk, belum dinamai) | `061:dBangku` | ["tripo:sit", 1.9, 6.9, "tegang", 8, {duduk: …}] · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | DGeladak (racikan duduk, belum dinamai) | `058:dGeladak` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/058-laut-aru/tentara.json | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| racikan episode | Diam (racikan berdiri, belum dinamai) | `064:diam` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/064-thrasher/tentara.json | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | DJala (racikan duduk, belum dinamai) | `061:dJala` | ["tripo:sit", 1.9, 6.9, "tegang", 8, {duduk: …}] · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | DKano (racikan duduk, belum dinamai) | `061:dKano` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | Dorong (racikan berdiri, belum dinamai) | `057:dorong` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| racikan episode | Duduk (racikan duduk, belum dinamai) | `067:duduk` | ["tripo:sit", 0, 1.9, "neutral", 10, {duduk: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Duduk (racikan duduk, belum dinamai) | `055:duduk` | ["tripo:sit", 0, 1.9, "sakit", 10, {duduk: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-uji-30dtk |
| racikan episode | Duduk bekerja di meja alat | `049:juru` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| racikan episode | Duduk berpegangan tali di kiri kanan | `043:dTali` | ["tripo:sit", 1.9, 6.9, "worried", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk cemas | `054:duduk` | ["tripo:sit", 0, 1.9, "worried", 10, {duduk: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| racikan episode | Duduk cemas, tangan di pangkuan | `053:duduk` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Duduk di kokpit, tangan kiri di gas rendah | `052:kemudi` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk di kokpit, tongkat ke samping, gas rendah | `052:kemudi2` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk di kokpit: tangan kanan tongkat kemudi, kiri tuas gas | `052:setir` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk di kokpit: tongkat didorong ke samping, gas penuh | `052:setir2` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk ketakutan di kokpit | `052:takut` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk ketakutan di kokpit, tongkat ke samping | `052:takut2` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk ketakutan, tangan didekap | `053:dudukt` | ["tripo:sit", 2, 6.8, "takut", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Duduk lesu | `054:dudukl` | ["tripo:sit", 0, 1.9, "sad", 10, {duduk: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| racikan episode | Duduk lesu di bale | `059:duduk` | ["tripo:sit", 0, 1.9, "sad", 10, {duduk: …}] · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Duduk lesu di rakit | `043:duduk` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk lesu, tangan di pangkuan | `051:duduk` | ["tripo:sit", 2, 6.8, "sad", 8, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| racikan episode | Duduk melambai, tangan di atas | `052:lambaiA` | ["tripo:sit", 0, 1.9, "neutral", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk melambai, tangan di depan | `052:lambaiB` | ["tripo:sit", 0, 1.9, "neutral", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk membidik lewat alat bidik bom | `042:bidikan` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| racikan episode | Duduk memegang kemudi pesawat | `042:setir` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| racikan episode | Duduk memegang kemudi pesawat | `051:setir` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| racikan episode | Duduk memegang kemudi, tersenyum | `053:setir2` | ["tripo:sit", 2, 6.8, "happy", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Duduk memegang kepala | `043:dKepala` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk memegang roda kemudi kapal selam | `046:kemudi` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Duduk memegang setir | `043:setir` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk memegang tongkat kemudi pesawat kecil, tegang | `053:setir` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Duduk memegang tuas kemudi tank | `047:kemudi` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| racikan episode | Duduk memeluk lutut | `043:dPeluk` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk memeluk lutut di geladak, takut | `056:dGeladak` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/056-kapal-pulau/tentara.json | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| racikan episode | Duduk memeluk lutut sambil mendongak | `056:dAtas` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/056-kapal-pulau/tentara.json | `motion/episodes/056-kapal-pulau/tentara.json` | main +29 cabang |
| racikan episode | Duduk memutar engkol meriam, tangan kanan | `048:arah` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| racikan episode | Duduk memutar engkol meriam, tangan kiri | `048:bidik` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| racikan episode | Duduk memutar roda meriam | `043:setir2` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | Duduk memutar tombol radio | `053:radio` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Duduk menarik gagang atap kokpit, tangan di depan | `052:tarik` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk menarik gagang atap kokpit, tangan ditarik ke badan | `052:tarik2` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk mendayung | `049:dayung` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| racikan episode | Duduk mendengarkan hidrofon sambil memutar roda | `046:dengar` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Duduk mendorong atap kokpit, tangan kanan di atas | `052:dorong2` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk mendorong atap kokpit, tangan kiri di atas | `052:dorong` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +47 cabang |
| racikan episode | Duduk menekan penyuara telinga | `046:telinga` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Duduk menembakkan senapan mesin | `047:tembakmg` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +40 cabang |
| racikan episode | Duduk menggerakkan kemudi pesawat | `051:setirp` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +41 cabang |
| racikan episode | Duduk mengoperasikan radio | `042:radio` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +50 cabang |
| racikan episode | Duduk menulis di meja | `046:tulis` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +46 cabang |
| racikan episode | Duduk menulis di meja | `049:tulis` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +42 cabang |
| racikan episode | Duduk sambil menunjuk | `043:dTunjuk` | ["tripo:sit", 1.9, 6.9, "worried", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +45 cabang |
| racikan episode | DudukMakan (racikan duduk, tangan tulis, belum dinamai) | `057:dudukMakan` | ["tripo:sit", 2, 6.8, "neutral", 10, {duduk: …}] · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| racikan episode | Gagang (racikan berdiri, belum dinamai) | `058:gagang` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/058-laut-aru/tentara.json | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| racikan episode | Gagang (racikan berdiri, belum dinamai) | `064:gagang` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/064-thrasher/tentara.json | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | Gagang (racikan berdiri, belum dinamai) | `067:gagang` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Gagang (racikan berdiri, belum dinamai) | `066:gagang` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | Gelas (racikan berdiri, belum dinamai) | `070:gelas` | ["tripo:idle", 0, 5, "happy", 10, {pegang: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | Helm (racikan berdiri, belum dinamai) | `057:helm` | ["tripo:idle", 0, 5, "takut", 10, {pegang: …}] · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| racikan episode | Helm (racikan berdiri, belum dinamai) | `067:helm` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Jongkok (racikan tripo:berlutut, belum dinamai) | `064:jongkok` | ["tripo:berlutut", 2.6, 4.3, "tegang", 10, {tahan: …}] · salin dari motion/episodes/064-thrasher/tentara.json | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | Jongkok2 (racikan tripo:berlutut, belum dinamai) | `064:jongkok2` | ["tripo:berlutut", 2.4, 4.1, "tegang", 10, {tahan: …}] · salin dari motion/episodes/064-thrasher/tentara.json | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `058:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/058-laut-aru/tentara.json | `motion/episodes/058-laut-aru/tentara.json` | main +27 cabang |
| racikan episode | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `070:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `067:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `061:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | Kemudi (racikan berdiri, tangan setir, belum dinamai) | `062:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/062-growler/tentara.json | `motion/episodes/062-growler/tentara.json` | cabang claude/sharp-sagan-vlnynf |
| racikan episode | Kemudi (racikan duduk, tangan setir, belum dinamai) | `064:kemudi` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/064-thrasher/tentara.json | `motion/episodes/064-thrasher/tentara.json` | cabang claude/blissful-clarke-3121gb |
| racikan episode | Lompat (racikan tripo:jump_down, belum dinamai) | `069:lompat` | ["tripo:jump_down", 0, 2.7, "takut", 15, {tahan: …}] · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | Lompat (racikan tripo:lompat_pintu, belum dinamai) | `065:lompat` | ["tripo:lompat_pintu", 0, 3.2, "tegang", 16, {tahan: …}] · salin dari motion/episodes/065-dua-b17/tentara.json | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan episode | Lumpuh (racikan duduk, belum dinamai) | `068:lumpuh` | ["tripo:sit", 0, 1.9, "sakit", 10, {duduk: …}] · salin dari motion/episodes/068-saburo-sakai/tentara.json | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| racikan episode | Lutut (racikan tripo:berlutut, belum dinamai) | `055:lutut` | ["tripo:berlutut", 0, 0, "stern", 12, {tahan: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | main +29 cabang |
| racikan episode | Melompat menerkam lalu diam | `053:terkam` | ["tripo:dive", 0, 0, "tegang", 30, {tahan: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +39 cabang |
| racikan episode | Melompat tiarap lalu diam | `048:terjun` | ["tripo:dive", 0.2, 1.7, "shock", 16, {tahan: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| racikan episode | Melompat turun lalu diam | `054:turun` | ["tripo:jump_down", 0, 0, "tegang", 30, {tahan: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tenta… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | main +26 cabang |
| racikan episode | Memapah teman berjalan, yang ditolong | `059:papahB` | ["tripo:memapah_b", 0, 0, "worried", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.j… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Memapah teman berjalan, yang menolong | `059:papahA` | ["tripo:memapah_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.js… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Membopong orang sambil berjalan, yang dibopong | `059:bopongB` | ["tripo:bopong_b", 0, 0, "worried", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.js… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Membopong orang sambil berjalan, yang membopong | `059:bopongA` | ["tripo:bopong_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Mencoba bangun dari duduk lalu jatuh duduk lagi | `059:bangun` | ["tripo:duduk_kursi", 0, 7.2, "sad", 12, {tahan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Menuntun orang berjalan, yang dituntun | `059:tuntunB` | ["tripo:menuntun_b", 0, 0, "worried", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Menuntun orang berjalan, yang menuntun | `059:tuntunA` | ["tripo:menuntun_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/059-cabanatuan/tentara.j… | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Meringkuk di lantai, tangan menutup kepala | `048:meringkuk` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +44 cabang |
| racikan episode | Mesin (racikan berdiri, belum dinamai) | `069:mesin` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | Mg (racikan duduk, belum dinamai) | `068:mg` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/068-saburo-sakai/tentara.json | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| racikan episode | Morse (racikan duduk, tangan ketik, belum dinamai) | `070:morse` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | NaikTangan (racikan tripo:angkat_tangan, belum dinamai) | `066:naikTangan` | ["tripo:angkat_tangan", 0, 2.2, "takut", 12, {tahan: …}] · salin dari motion/episodes/066-lanzerath-ridge/ten… | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | OperA (racikan tripo:oper_botol_a, belum dinamai) | `069:operA` | ["tripo:oper_botol_a", 0, 0, "worried", 12, {pasangan: …}] · salin dari motion/episodes/069-jadotville/tentar… | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | OperA (racikan tripo:oper_peluru_a, belum dinamai) | `060:operA` | ["tripo:oper_peluru_a", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/060-selat-sunda/tenta… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| racikan episode | OperB (racikan tripo:oper_botol_b, belum dinamai) | `069:operB` | ["tripo:oper_botol_b", 0, 0, "worried", 12, {pasangan: …}] · salin dari motion/episodes/069-jadotville/tentar… | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | OperB (racikan tripo:oper_peluru_b, belum dinamai) | `060:operB` | ["tripo:oper_peluru_b", 0, 0, "tegang", 12, {pasangan: …}] · salin dari motion/episodes/060-selat-sunda/tenta… | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| racikan episode | Orang kursi belakang jet berpegangan | `063:jagaB` | ["tripo:sit", 0, 1.9, "worried", 10, {duduk: …}] · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan episode | Peluit (racikan tripo:minum, belum dinamai) | `066:peluit` | ["tripo:minum", 0, 0, "tegang", 12, {tahan: …}] · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | Penjaga menara bersandar di pagar | `059:jagaPagar` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Pilot duduk memegang setir pesawat | `059:setir` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/059-cabanatuan/tentara.json | `motion/episodes/059-cabanatuan/tentara.json` | main +26 cabang |
| racikan episode | Pilot jet duduk memegang tongkat kemudi | `063:setir` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan episode | Pilot jet kaget sambil memegang tongkat | `063:takut` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan episode | Pilot jet mendorong tuas gas | `063:setir2` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan episode | Pilot jet mengangkat tangan kiri melindungi muka | `063:lindung` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/063-pardos-push/tentara.json | `motion/episodes/063-pardos-push/tentara.json` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan episode | Radio (racikan duduk, tangan putar, belum dinamai) | `067:radio` | ["tripo:sit", 0, 1.9, "worried", 10, {duduk: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Samping (racikan tripo:terhempas_samping, belum dinamai) | `065:samping` | ["tripo:terhempas_samping", 0, 2.4, "shock", 20, {tahan: …}] · salin dari motion/episodes/065-dua-b17/tentara… | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan episode | Sandar (racikan berdiri, belum dinamai) | `057:sandar` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| racikan episode | Setir (racikan duduk, belum dinamai) | `057:setir` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/057-devyatayev/tentara.json | `motion/episodes/057-devyatayev/tentara.json` | main +28 cabang |
| racikan episode | Setir (racikan duduk, belum dinamai) | `065:setir` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/065-dua-b17/tentara.json | `motion/episodes/065-dua-b17/tentara.json` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan episode | Setir (racikan duduk, belum dinamai) | `068:setir` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/068-saburo-sakai/tentara.json | `motion/episodes/068-saburo-sakai/tentara.json` | cabang claude/intelligent-bell-2m8qoc |
| racikan episode | Setir (racikan duduk, tangan putar, belum dinamai) | `067:setir` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Silau (racikan berdiri, belum dinamai) | `060:silau` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/060-selat-sunda/tentara.json | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| racikan episode | Tali (racikan berdiri, belum dinamai) | `070:tali` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | Teropong (racikan berdiri, belum dinamai) | `060:teropong` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/060-selat-sunda/tentara.json | `motion/episodes/060-selat-sunda/tentara.json` | cabang claude/060-tahap1-50dtk |
| racikan episode | Teropong (racikan berdiri, belum dinamai) | `070:teropong` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/070-tujuh-provinsi/tentara.json | `motion/episodes/070-tujuh-provinsi/tentara.json` | cabang claude/charming-darwin-1hrz96 |
| racikan episode | Teropong (racikan berdiri, belum dinamai) | `067:teropong` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/067-uss-porter/tentara.json | `motion/episodes/067-uss-porter/tentara.json` | cabang claude/ecstatic-pascal-dsco6y |
| racikan episode | Teropong (racikan berdiri, belum dinamai) | `061:teropong` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/061-kapal-krait/tentara.json | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | Teropong (racikan berdiri, belum dinamai) | `066:teropong` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/066-lanzerath-ridge/tentara.json | `motion/episodes/066-lanzerath-ridge/tentara.json` | cabang claude/magical-mendel-6n2sf0 |
| racikan episode | Tiarap (racikan tripo:tarik_celah_a, belum dinamai) | `061:tiarap` | ["tripo:tarik_celah_a", 0, 1.2, "tegang", 8, {pegang: …}] · salin dari motion/episodes/061-kapal-krait/tentar… | `motion/episodes/061-kapal-krait/tentara.json` | cabang claude/eps-061-krait-50dtk |
| racikan episode | Topi (racikan berdiri, belum dinamai) | `069:topi` | ["tripo:idle", 0, 5, "sad", 8, {pegang: …}] · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | Topi2 (racikan tripo:standing_relax, belum dinamai) | `069:topi2` | ["tripo:standing_relax", 0, 5, "sad", 8, {pegang: …}] · salin dari motion/episodes/069-jadotville/tentara.json | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |
| racikan episode | Turun (racikan tripo:jump_down, belum dinamai) | `069:turun` | ["tripo:jump_down", 0, 2.7, "neutral", 15, {tahan: …}] · salin dari motion/episodes/069-jadotville/tentara.js… | `motion/episodes/069-jadotville/tentara.json` | cabang claude/exciting-goldberg-mvaomm |

## Kit dunia dan efek (motion/kit)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam.js | alur roda/rantai yang muncul tepat waktu dilewati · AL.pijak(aktor, .07) sesudah L.pose(t… | `alam.js:jejakKendaraan` | jejakKendaraan(L, {mulai: detik, dalam: .07, lapis: 0/1}) | `motion/kit/alam.js` | main +53 cabang · disetujui user (26 Des) |
| alam.js | kawah bom yang baru ada sesudah detik itu (pasangan kit efek) · AL.siap() sekali, sesudah… | `alam.js:kawah` | kawah(x, z, jari, detik) | `motion/kit/alam.js` | main +53 cabang · disetujui user (26 Des) |
| alam.js | tinggi tanah termasuk perbukitan di luar peta | `alam.js:tinggi` | tinggi(x, z) | `motion/kit/alam.js` | main +53 cabang · disetujui user (26 Des) |
| barisan.js | // tiap frame; jarakTempuh (m) menentukan fase langkah, jadi telapak tidak selip; [] = se… | `barisan.js:atur` | atur([[x, y, z, ry, jarakTempuh, benih], …]) | `motion/kit/barisan.js` | cabang claude/perang-041-048 |
| bawahlaut.js | jejak gelembung di belakang benda yang lewat (torpedo, baling-baling) | `bawahlaut.js:jejak` | jejak(w, tb => V3 / null, {laju, umur, benih}) | `motion/kit/bawahlaut.js` | main +34 cabang |
| bawahlaut.js | semburan gelembung sekali, u = detik sejak mulai (torpedo lepas, ledakan) | `bawahlaut.js:gelembungAwal` | gelembungAwal(x, y, z, u, n, benih, s) | `motion/kit/bawahlaut.js` | main +34 cabang |
| bongkar.js | bagian yang disentuh → {id, nama, info}; BK.sorot(id) menyalakannya, BK.sorot(null) memad… | `bongkar.js:kena` | kena(raycaster) | `motion/kit/bongkar.js` | main +54 cabang |
| bongkar.js | kotak batas saat itu, untuk mengatur kamera | `bongkar.js:kotak` | kotak(t, k) | `motion/kit/bongkar.js` | main +54 cabang |
| bongkar.js | sembunyikan separuh kiri yang sudah bergeser (potongan bersih dari samping) | `bongkar.js:kiri` | kiri(false) | `motion/kit/bongkar.js` | main +54 cabang |
| cuaca.js | 0..1 terang petir saat ini (untuk muka kaget, layar radar, dsb.) | `cuaca.js:kilat` | kilat(t) | `motion/kit/cuaca.js` | main +22 cabang |
| cuaca.js | kaca jendela atau kokpit yang kena hujan (tetes menempel, mengalir). KC.visible seperti b… | `cuaca.js:kaca` | kaca({w, h, induk, pos, rot}) | `motion/kit/cuaca.js` | main +22 cabang |
| cuaca.js | ombak pecah di haluan, u = detik sejak pecah, s = lebar (m) CUACA.tetes(t, [[x, y, z, jat… | `cuaca.js:hempas` | hempas(u, [x, y, z], [dx, dz], s) | `motion/kit/cuaca.js` | main +22 cabang |
| cuaca.js | sekali, sesudah alam(): tanah ikut basah, genangan bercincin kena tetes hujan. JANGAN ber… | `cuaca.js:alam` | alam(AL) | `motion/kit/cuaca.js` | main +22 cabang |
| darurat.js | dua kepalan rapat di bawah dagu tanpa lengan menyilang (klip ketakutan `scared_02` asliny… | `darurat.js:kepal` | kepal(A, k, depan, turun) | `motion/kit/darurat.js` | main +30 cabang |
| darurat.js | kubah parasut bertali, jari-jari 3,7 m, orangnya di y −5,4; DARURAT.buka(g, u) = mengemba… | `darurat.js:parasut` | parasut({warna, sinar}) | `motion/kit/darurat.js` | main +30 cabang |
| darurat.js | perban melilit lengan lapis demi lapis; .lilit(siku, pergelangan, k) tiap frame, k 0..1 | `darurat.js:perban` | perban({n, warna}) | `motion/kit/darurat.js` | main +30 cabang |
| darurat.js | semburan serbuk pemadam putih; k 0..1 kuatnya (0 = habis); didorong ke PUF | `darurat.js:semprot` | semprot(t, asal, arah, k, benih) | `motion/kit/darurat.js` | main +30 cabang |
| drama.js | angka besar di atas layar (jam, jarak, peluru); <small> untuk satuannya. hitung(t, [[t, n… | `drama.js:tampil` | tampil(html, alfa, skala) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| drama.js | jam dunia: melambat mulus mulai detik a, normal lagi tepat di detik b. Semua benda memaka… | `drama.js:jamLambat` | jamLambat({a, b, v: .17}) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| drama.js | ledakan benda yang kena tembak: kilat, percikan, lidah api tertiup ke arah e; untuk dentu… | `drama.js:kenaMesin` | kenaMesin(d, [x,y,z], [ex,ey,ez], {s}) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| drama.js | letakkan pesawat di p, hidung ke q (letaknya sesaat lagi); garisnya harus terus maju | `drama.js:terbang` | terbang(g, p, q, miring, {rpm, w, naik}) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| drama.js | rel kamera mulus (Catmull-Rom) → fungsi t untuk BIDIKAN. guncangan: pulsa(t - detik, kuat) | `drama.js:rel` | rel([[t, [p], [s], fov], …]) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| drama.js | satu garis cahaya; warna 0 = jingga, 1 = hijau | `drama.js:push` | push(p, arah, panjang, tebal, warna) | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| efek.js | → [dx, dy, dz, miring] untuk kamera; makin jauh makin kecil, datang sedikit terlambat (ge… | `efek.js:guncang` | guncang(t, [[detik, x, z, s], …], cam) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | cangkang udara mampat saja (sudah termasuk di bom/air) | `efek.js:kejut` | kejut(u, x, y, z, s) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | meledak di AIR: kilat teredam, kejut di muka air, kolom air (kolomAir), cincin buih | `efek.js:air` | air(u, x, y, z, s, {benih}) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | peluru/bom meledak di TANAH. u = detik sejak meledak (boleh minus), s = besar (1 = granat… | `efek.js:bom` | bom(u, x, y, z, s, {benih, tanah: 0..1}) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | roda/kaki menghantam genangan (tirai air; butirnya AL.percik) | `efek.js:ciprat` | ciprat(t, tb => [x, y, z, yaw, kuat], benih, s) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | satu peluru pelacak · EFEK.hujam(u, x, y, z, s, benih) peluru menghunjam tanah: semburan … | `efek.js:pelacak` | pelacak(u, dari, ke, laju) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| efek.js | tembakan meriam/senapan: lidah api, asap ke depan, debu terangkat dari tanah di bawah lar… | `efek.js:moncong` | moncong(u, [x,y,z], [arah], s, {tanah}) | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| isyarat.js | → {grup, pasang(besar)}: lingkaran bidik dan garis silang di depan lensa, sekelilingnya h… | `isyarat.js:lingkaranBidik` | lingkaranBidik(induk, tebal) | `motion/kit/isyarat.js` | cabang claude/ecstatic-pascal-dsco6y |
| isyarat.js | → {mesh, atur(titik, terang 0..1, ukuran)}: cahaya lampu isyarat yang menyilaukan lensa, … | `isyarat.js:kilauLampu` | kilauLampu(induk) | `motion/kit/isyarat.js` | cabang claude/ecstatic-pascal-dsco6y |
| isyarat.js | → {papan, pensil, tulis(jumlah huruf), ujung(goresan 0..1, w), pasangPensil(ujung, gengga… | `isyarat.js:papanTulis` | papanTulis(induk, baris) | `motion/kit/isyarat.js` | cabang claude/ecstatic-pascal-dsco6y |
| isyarat.js | → 0..1: lampu berkedip menurut deret '1110100…', laju ketukan per detik | `isyarat.js:kedipSandi` | kedipSandi(u, sandi, laju) | `motion/kit/isyarat.js` | cabang claude/ecstatic-pascal-dsco6y |
| kabin.js | gumpal api dan asap menyembur dari satu titik; u = detik sejak mulai. Di antara PUF.awal(… | `kabin.js:sembur` | sembur(u, [x,y,z], [vx,vy,vz], s, n, benih, lama) | `motion/kit/kabin.js` | cabang claude/eps-055-uji-30dtk |
| kabin.js | turunkan atau naikkan orang sampai telapak terendahnya pas di lantai setinggi ALT + y; se… | `kabin.js:tapak` | tapak(A, ALT, y) | `motion/kit/kabin.js` | cabang claude/eps-055-uji-30dtk |
| kerja-salju.js | dua tangan mengayun sekop di bidang hadapnya (+x): sudut 0 = tegak, minus = di belakang b… | `kerja-salju.js:ayunSekop` | ayunSekop(S, A, sudut, maju, tinggi, skala) | `motion/kit/kerja-salju.js` | main +28 cabang |
| kerja-salju.js | sekop dipikul di bahu kanan, untuk klip jalan | `kerja-salju.js:pikulSekop` | pikulSekop(S, A, ry) | `motion/kit/kerja-salju.js` | main +28 cabang |
| kerja-salju.js | sekop lapangan 1,3 m: ujung daun di (0, 0, 0), gagang ke +y | `kerja-salju.js:buatSekop` | buatSekop() | `motion/kit/kerja-salju.js` | main +28 cabang |
| kerja-salju.js | sekop S mengikuti dua tangan A sesudah A.pose('sekop', …); jarinya menggenggam. Klip trip… | `kerja-salju.js:pegangSekop` | pegangSekop(S, A, {bawah, L, lepas}) | `motion/kit/kerja-salju.js` | main +28 cabang |
| kerja-salju.js | sendok: pangkal gagang di (0, 0, 0), cekungnya di +y | `kerja-salju.js:buatSendok` | buatSendok() | `motion/kit/kerja-salju.js` | main +28 cabang |
| laut.js | ledakan di darat/geladak: kilat, bola api, asap, pecahan | `laut.js:ledakan` | ledakan(u, x, y, z, s, o) | `motion/kit/laut.js` | main +53 cabang · dipakai 041 yang disetujui |
| laut.js | semburan ledakan di air, u = detik sejak meledak | `laut.js:kolomAir` | kolomAir(u, x, y, z, tinggi, jari, o) | `motion/kit/laut.js` | main +53 cabang · dipakai 041 yang disetujui |
| laut.js | tinggi air (sama dengan shader) | `laut.js:ombakH` | ombakH(x, z, t) | `motion/kit/laut.js` | main +53 cabang · dipakai 041 yang disetujui |
| medan.js | benda diam: ditaruh & dimiringkan mengikuti tanah (condong 0 = tetap tegak) | `medan.js:taruh` | taruh(aktor, x, z, ry, {condong: 1, benam: .02, alas: [lebar, panj) | `motion/kit/medan.js` | main +54 cabang |
| medan.js | tinggi tanah (persis permukaan segitiganya); MD.normal(x, z) | `medan.js:tinggi` | tinggi(x, z) | `motion/kit/medan.js` | main +54 cabang |
| motion/kit | ============ [10b] KARAKTER SERI (engine chars3d + aturan motion-shorts-3d) | `tokoh.js` | /*@KIT tokoh*/ | `motion/kit/tokoh.js` | main +75 cabang |
| motion/kit | ============ [8] MEJA PERANG (studio seri, dari 007) | `meja.js` | /*@KIT meja*/ | `motion/kit/meja.js` | main +75 cabang |
| motion/kit | ALAM (seri Opa Jenderal) | `alam.js` | /*@KIT alam*/ | `motion/kit/alam.js` | main +53 cabang · disetujui user (26 Des) |
| motion/kit | ALAT MEJA PERANG: gunting, pion bunker, peta kertas berlubang | `alat-meja.js` | /*@KIT alat-meja*/ | `motion/kit/alat-meja.js` | main +74 cabang |
| motion/kit | Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 158 bunyi "… | `bahan.py` | /*@KIT bahan*/ | `motion/kit/bahan.py` | main +33 cabang |
| motion/kit | BARISAN JAUH: ratusan tentara stok yang berjalan, murah digambar | `barisan.js` | /*@KIT barisan*/ | `motion/kit/barisan.js` | cabang claude/perang-041-048 |
| motion/kit | BAWAH LAUT (dipanen dari 046 Venturer vs U-864, disetujui user 26 Des 2026) | `bawahlaut.js` | /*@KIT bawahlaut*/ | `motion/kit/bawahlaut.js` | main +34 cabang |
| motion/kit | Benda dan efek kecil yang dipanen dari 059 Cabanatuan (29 Des 2026, belum dinilai user). … | `kecil.js` | /*@KIT kecil*/ | `motion/kit/kecil.js` | main +26 cabang |
| motion/kit | Benda dan efek pandangan orang pertama yang dipanen dari 068 Saburo Sakai (31 Des 2026, b… | `pandangan.js` | /*@KIT pandangan*/ | `motion/kit/pandangan.js` | cabang claude/intelligent-bell-2m8qoc |
| motion/kit | BONGKAR (seri Opa Jenderal) | `bongkar.js` | /*@KIT bongkar*/ | `motion/kit/bongkar.js` | main +54 cabang |
| motion/kit | BULDOSER RANTAI 1940-an (generik, baja dicat zaitun, tanpa lambang/nomor) | `buldoser.js` | /*@KIT buldoser*/ | `motion/kit/buldoser.js` | main +74 cabang |
| motion/kit | Bunyi cuaca, pasangan motion/kit/cuaca.js (30 Des 2026). Belum dinilai user. | `cuaca.py` | /*@KIT cuaca*/ | `motion/kit/cuaca.py` | main +22 cabang |
| motion/kit | Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang d… | `suasana.py` | /*@KIT suasana*/ | `motion/kit/suasana.py` | main +34 cabang |
| motion/kit | CUACA (seri Opa Jenderal): hujan, petir, badai laut, debu dan badai pasir, permukaan basa… | `cuaca.js` | /*@KIT cuaca*/ | `motion/kit/cuaca.js` | main +22 cabang |
| motion/kit | DARURAT: benda dan gerak keadaan bahaya, dipanen dari 055 Snuffy Smith | `darurat.js` | /*@KIT darurat*/ | `motion/kit/darurat.js` | main +30 cabang |
| motion/kit | DEKOI KARET TIUP (seri Opa Jenderal; 002 Ghost Army) | `karet.js` | /*@KIT karet*/ | `motion/kit/karet.js` | main +74 cabang |
| motion/kit | DRAMA (rumus 042 Old 666 yang disetujui user, 26 Des 2026) | `drama.js` | /*@KIT drama*/ | `motion/kit/drama.js` | main +50 cabang · rumus 042, disetujui user |
| motion/kit | EFEK LEDAKAN & TEMBAKAN (seri Opa Jenderal) | `efek.js` | /*@KIT efek*/ | `motion/kit/efek.js` | main +53 cabang · disetujui user (26 Des) |
| motion/kit | FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | /*@KIT forma*/ | `motion/kit/forma.js` | main +74 cabang |
| motion/kit | GENANG: air yang naik di dalam ruangan tertutup, senter, dan cahaya darurat (seri Opa Jen… | `genang.js` | /*@KIT genang*/ | `motion/kit/genang.js` | main +49 cabang |
| motion/kit | ISYARAT DAN CATATAN (seri Opa Jenderal; 067 USS William D. Porter) | `isyarat.js` | /*@KIT isyarat*/ | `motion/kit/isyarat.js` | cabang claude/ecstatic-pascal-dsco6y |
| motion/kit | KABIN: kebakaran dan orang di dalam badan pesawat, panenan 055 potongan 34 detik (27 Des … | `kabin.js` | /*@KIT kabin*/ | `motion/kit/kabin.js` | cabang claude/eps-055-uji-30dtk |
| motion/kit | Kain digenggam lalu jatuh, dan kertas diremas. Dipanen dari 070 Tujuh Provinsi (31 Des 20… | `kain.js` | /*@KIT kain*/ | `motion/kit/kain.js` | cabang claude/charming-darwin-1hrz96 |
| motion/kit | Kapal malam: armada siluet dan lampu sorot, dipanen dari 060 Selat Sunda (31 Des 2026, be… | `kapal-malam.js` | /*@KIT kapal-malam*/ | `motion/kit/kapal-malam.js` | cabang claude/060-tahap1-50dtk |
| motion/kit | KENDARAAN HALUS (seri Opa Jenderal) | `kendaraan.js` | /*@KIT kendaraan*/ | `motion/kit/kendaraan.js` | main +75 cabang |
| motion/kit | KERJA SALJU: sekop yang mengikuti dua tangan, sekop dipikul, sendok makan di kepalan, dan… | `kerja-salju.js` | /*@KIT kerja-salju*/ | `motion/kit/kerja-salju.js` | main +28 cabang |
| motion/kit | Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh nump… | `suara.py` | /*@KIT suara*/ | `motion/kit/suara.py` | main +53 cabang |
| motion/kit | LANGIT BERAWAN (seri Opa Jenderal) | `langit.js` | /*@KIT langit*/ | `motion/kit/langit.js` | main +53 cabang · dipakai 041 yang disetujui |
| motion/kit | LAUT, AIR, API, ASAP (seri Opa Jenderal) | `laut.js` | /*@KIT laut*/ | `motion/kit/laut.js` | main +53 cabang · dipakai 041 yang disetujui |
| motion/kit | LINGKUNGAN P7 (seri Opa Jenderal) | `lingkungan.js` | /*@KIT lingkungan*/ | `motion/kit/lingkungan.js` | main +74 cabang |
| motion/kit | MEDAN TEMPUR (seri Opa Jenderal) | `medan.js` | /*@KIT medan*/ | `motion/kit/medan.js` | main +54 cabang |
| motion/kit | PENGEPUNG: lautan orang kecil untuk dilihat dari jauh atau dari atas (asal: 069 lautan, j… | `pengepung.js` | /*@KIT pengepung*/ | `motion/kit/pengepung.js` | cabang claude/exciting-goldberg-mvaomm |
| motion/kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu terting… | `racikan.py` | /*@KIT racikan*/ | `motion/kit/racikan.py` | main +34 cabang |
| motion/kit | RAIH: tangan dan badan tentara stok mengikuti benda (seri Opa Jenderal) | `raih.js` | /*@KIT raih*/ | `motion/kit/raih.js` | main +49 cabang |
| motion/kit | SALJU (dipanen dari 044 Audie Murphy, disetujui user 26 Des 2026) | `salju.js` | /*@KIT salju*/ | `motion/kit/salju.js` | main +34 cabang |
| motion/kit | SAMARAN HIDUP (seri Opa Jenderal; 056 kapal pulau) | `samar.js` | /*@KIT samar*/ | `motion/kit/samar.js` | main +29 cabang |
| motion/kit | SAMUDRA — laut lepas, tiang air, api & asap tebal, tali, jangkauan tangan (041, dipakai j… | `samudra.js` | /*@KIT samudra*/ | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| motion/kit | SERI — mesin episode Opa Jenderal (dari pola 003) | `seri.js` | /*@KIT seri*/ | `motion/kit/seri.js` | main +73 cabang |
| motion/kit | STUDIO UJI ASET (alur "aset dulu", motion/arsip/SERAH-TERIMA.md §5 tahap A) | `studio-uji.js` | /*@KIT studio-uji*/ | `motion/kit/studio-uji.js` | main +74 cabang |
| motion/kit | TAPAK: kaki tidak meluncur, dan uap napas di udara dingin (seri Opa Jenderal) | `tapak.js` | /*@KIT tapak*/ | `motion/kit/tapak.js` | cabang claude/magical-mendel-6n2sf0 |
| motion/kit | Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tri… | `tentara.js` | /*@KIT tentara*/ | `motion/kit/tentara.js` | main +54 cabang |
| motion/kit | TERBANG DI ATAS HUTAN (seri Opa Jenderal; 063 dorongan jet) | `udara.js` | /*@KIT udara*/ | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| motion/kit | Tinta di peta meja, dipanen dari 070 Tujuh Provinsi (31 Des 2026, belum dinilai user): wa… | `tinta-peta.js` | /*@KIT tinta-peta*/ | `motion/kit/tinta-peta.js` | cabang claude/charming-darwin-1hrz96 |
| motion/kit | VEGETASI HALUS (seri Opa Jenderal) | `vegetasi.js` | /*@KIT vegetasi*/ | `motion/kit/vegetasi.js` | main +75 cabang |
| pengepung.js | tiap frame; null = orang itu tidak digambar; s = perbesaran (1,2-1,7 kalau kamera sangat … | `pengepung.js:susun` | susun(w, i => [x, y, z, hadap, miring] / null, {s, n}) | `motion/kit/pengepung.js` | cabang claude/exciting-goldberg-mvaomm |
| raih.js | badan atas membungkuk (radian), dibagi ke tiga ruas punggung | `raih.js:tekuk` | tekuk(A, maju, miring, putar) | `motion/kit/raih.js` | main +49 cabang |
| raih.js | badan turun h meter, telapak tetap menapak, lutut menekuk. Dipanggil tepat sesudah A.pose… | `raih.js:turun` | turun(A, h) | `motion/kit/raih.js` | main +32 cabang |
| raih.js | dipanggil sesudah pijak(): telapak rata di lantai, jari ke arah itu (061: orang duduk di … | `raih.js:tapakRata` | tapakRata(A, 'Right' / 'Left', arah) | `motion/kit/raih.js` | cabang claude/eps-061-krait-50dtk |
| raih.js | gagang telepon radio di telapak, corong ke muka; kembalian = tempat kabel | `raih.js:gagang` | gagang(wadah, g, A, 'Right' / 'Left', {maju, dekat, naik}) | `motion/kit/raih.js` | cabang claude/exciting-goldberg-mvaomm |
| raih.js | kepala | `raih.js:nunduk` | nunduk(A, angguk, geleng) | `motion/kit/raih.js` | main +49 cabang |
| raih.js | MENGGENGGAM gagang: titik = tengah gagang, sumbu = arah gagang ke sisi IBU JARI, tebal = … | `raih.js:pegang` | pegang(A, 'Right' / 'Left', titik, sumbu, {tebal, jari, siku, k, ge) | `motion/kit/raih.js` | main +49 cabang |
| raih.js | merangkak dengan telapak dan lutut di tanah; klip = klip badan rebah (mis. 'tripo:swim' d… | `raih.js:rangkak` | rangkak(A, klip, {x, z, ry, d, fase, tanah}) | `motion/kit/raih.js` | main +41 cabang |
| raih.js | sama dengan tekuk(), senapannya ikut tangan; WAJIB untuk orang yang memegang senapan | `raih.js:tekukSenapan` | tekukSenapan(A, maju, miring, putar) | `motion/kit/raih.js` | cabang claude/magical-mendel-6n2sf0 |
| raih.js | telapak kaki di titik (anak tangga, bibir perahu) | `raih.js:pijak` | pijak(A, 'Right' / 'Left', titik, {k, lutut}) | `motion/kit/raih.js` | main +49 cabang |
| raih.js | telapak tangan sampai di titik; k 0..1 campuran; siku = arah siku; jari = arah jari; tela… | `raih.js:raih` | raih(A, 'Right' / 'Left', titik, {k, siku, jari, telapak, genggam) | `motion/kit/raih.js` | main +49 cabang |
| resep-kamera.js | → nama resep; RK.R[nama].nama / .ket / .asal keterangan. Lembar pratinjau: motion/resep/l… | `resep-kamera.js:daftar` | daftar() | `motion/kit/resep-kamera.js` | main +34 cabang |
| resep-suasana.js | → {pal, laut, kit, bunyi, …}: pal = baris PALET; laut = {tampak, amp}; kit = kit yang har… | `resep-suasana.js:pakai` | pakai(nama) | `motion/kit/resep-suasana.js` | main +34 cabang |
| resep-suasana.js | semua resep masuk PALET dengan kuncinya sendiri ('malam-laut', 'kokpit', …), lalu EP.pal … | `resep-suasana.js:pasang` | pasang() | `motion/kit/resep-suasana.js` | main +34 cabang |
| resep-suasana.js | tiap frame (opsional): LAUT.visible dan LAUTU.uAmp.value menurut resep; UK.uAir kalau kit… | `resep-suasana.js:dunia` | dunia(nama, t) | `motion/kit/resep-suasana.js` | main +34 cabang |
| salju.js | jejak satu orang berjalan lurus, sudah ada di belakang, bertambah di depan | `salju.js:jejakOrang` | jejakOrang(A, klip, x, z, ry, w0, w1, blk) | `motion/kit/salju.js` | main +34 cabang |
| salju.js | satu lubang kaki di salju (pakai AL dan TENTARA_LAJU dari episode) | `salju.js:lubangKaki` | lubangKaki(x, z, ry, w, kiri) | `motion/kit/salju.js` | main +34 cabang |
| samar.js | .atur(w, [detik], [x, y, z]): serpihan kayu dari tebasan parang atau kapak | `samar.js:serpihanKayu` | serpihanKayu(induk) | `motion/kit/samar.js` | main +29 cabang |
| samar.js | .atur(w, jumlah, pusat, luas, laju, ukuran): daun beterbangan ditiup angin di dalam kotak | `samar.js:daunBeterbangan` | daunBeterbangan(induk, maks) | `motion/kit/samar.js` | main +29 cabang |
| samar.js | → f(k): daun segar mengering jadi cokelat, k 0..1 | `samar.js:daunKering` | daunKering([bagian]) | `motion/kit/samar.js` | main +29 cabang |
| samar.js | → f(luas): cat merambat di lambung kapal atau dinding dari titik kuas | `samar.js:catMerambat` | catMerambat(bagian, [z1, z2, z3], warnaDasar) | `motion/kit/samar.js` | main +29 cabang |
| samar.js | salinan bahan forma dengan tambahan shader sendiri | `samar.js:bahanTurunan` | bahanTurunan(m, kunci, ubah) | `motion/kit/samar.js` | main +29 cabang |
| samar.js | teropong dua tangan di mata lalu diturunkan ke dada, tangan ikut bendanya | `samar.js:teropongDua` | teropongDua(A, T, ry, k, w) | `motion/kit/samar.js` | main +29 cabang |
| samudra.js | // lingkaran buih bekas bom | `samudra.js:jatuh` | jatuh([{t, x, z, s}], t) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | // opsional, maks 24 titik: jejak baling-baling yang MELENGKUNG; setengahLebar 0 = putus … | `samudra.js:atur` | atur(t, {jejak: [[x, z, setengahLebar, kuat], …]}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | // tangan tentara stok ke titik tertentu (IK dua ruas) | `samudra.js:jangkau` | jangkau(A, 'Left', titikDunia, {kutub}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | LT.kapalMati(i) // buih di garis air + jejak di belakang; ukuran = SETENGAH panjang & leb… | `samudra.js:kapal` | kapal(i, {x, z, ry, pj, lb, laju}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| tapak.js | dihitung SEKALI di siapkan(), tidak boleh di dalam frame. | `tapak.js:jalanTapak` | jalanTapak(A, pasang, lama, {klip}) | `motion/kit/tapak.js` | cabang claude/magical-mendel-6n2sf0 |
| tapak.js | uap napas dari mulut, di antara PUF.awal() dan PUF.akhir(), sesudah A.pose(). | `tapak.js:uap` | uap(A, w, benih, kuat) | `motion/kit/tapak.js` | cabang claude/magical-mendel-6n2sf0 |
| tentara.js | → berjalan lurus dari (x, z), telapak tidak selip; A.maju('jalan', detik) → jarak tempuh … | `tentara.js:jalan` | jalan('jalan', detik, {x, z, ry, mulai: detikAwal}) | `motion/kit/tentara.js` | main +54 cabang |
| udara.js | {awan(w, n, m), serabut(w, n, k)}: awan di bawah dan di samping pesawat, lewat secepat la… | `udara.js:awanLaju` | awanLaju({laju, alt}) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| udara.js | {grup, atur(w, laju), sungaiX}: hutan berbukit 26 x 30 km dengan sungai berkelok, berulan… | `udara.js:rimba` | rimba({ptk}) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| udara.js | fungsi (i, kuat, w): nyala mesin jet per nosel | `udara.js:nyalaNosel` | nyalaNosel([[induk, x, y, z], ...]) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| udara.js | fungsi (jari, k, alfa): lingkaran jangkauan bensin di atas peta, k 0..1 = jingga ke merah | `udara.js:jangkauan` | jangkauan(induk, [x, y, z]) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| udara.js | jejak di belakang satu titik pesawat: bensin, asap, atau api | `udara.js:jejak` | jejak(G, p, w, {n, panjang, laju, sebar, w0, w1, alfa, k, putih, p) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |
| udara.js | ledakan antipesawat: kilat kecil lalu gumpalan hitam yang tertinggal di belakang | `udara.js:letusan` | letusan(u, p, s, benih, geser) | `motion/kit/udara.js` | cabang claude/zealous-ritchie-g0mdx5 |

## Efek suara (suara.py)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| bahan bunyi generasi kedua (motion/kit/bahan.py) | baja besar mengerang dan berderit: lambung, menara, pelat yang ditekuk (pengganti erang) | `derit_baja` | derit_baja(d, b=1, f=34., berat=1.) | `motion/kit/bahan.py` | main +33 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak orang bersorak menang (pengganti sorak) | `sorai` | sorai(d=3., b=1, n=26) | `motion/kit/bahan.py` | main +33 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak sepatu bot berjalan bersama, tidak persis serempak; tanah: kerikil, keras | `langkah_regu` | langkah_regu(n=10, laju=.5, b=1, orang=6, tanah='kerikil') | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | beberapa tentara berteriak bersahutan, katanya tidak jelas | `teriakan` | teriakan(d=2., b=1, n=4) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | benda berat diseret; bahan: logam, kayu, tanah | `seret` | seret(d, b=1, bahan='logam', kasar=.5) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | engsel, roda katup, atau katrol kering yang mencicit | `derit_engsel` | derit_engsel(d, b=1, f=170.) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kayu berderit: papan geladak, roda gerobak, kursi | `derit_kayu` | derit_kayu(d, b=1, f=42.) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kerumunan bergumam, tidak ada kata yang jelas | `gumam_orang` | gumam_orang(d=3., b=1, n=12) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | orang berbisik: bentuk mulut dari ucapan asli, pita suaranya diganti hembusan napas | `bisikan` | bisikan(d=2., b=1) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | peluru menembus kulit pesawat: letup tajam, pelat tipis bergetar, serpih kecil jatuh | `tembus_pelat` | tembus_pelat(b=1, n=6, laju=.075) | `motion/kit/bahan.py` | main +33 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | satu tarikan lalu hembusan napas lewat mulut; berat = terengah | `tarik_napas` | tarik_napas(b=1, berat=.5) | `motion/kit/bahan.py` | main +33 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | suara orang di ujung telepon atau radio, kata tidak jelas (pengganti corong) | `telepon` | telepon(d=2., b=1) | `motion/kit/bahan.py` | main +33 cabang · disetujui user (27 Des) |
| bunyi cuaca (motion/kit/cuaca.py) | air menetes dari atap atau helm sesudah hujan | `tetes_air` | tetes_air(C, a, z, v=.5, p=0., b=1, jeda=.6) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | angin badai: gemuruh yang datang bergelombang, melolong di puncaknya | `angin_badai` | angin_badai(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | badai pasir: deru berat, pasir menggosok semuanya, butir menghantam kain dan logam | `badai_pasir` | badai_pasir(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | bunyi latar yang membesar dari sunyi di detik a sampai penuh di detik z | `naik` | naik(C, fungsi, a, z, v=1., b=1, pangkat=1.6) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | debu tipis tertiup di gurun: desis pasir merayap dan angin kering | `angin_pasir` | angin_pasir(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | gerimis: butir jatuh satu-satu di daun dan genangan | `gerimis` | gerimis(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | hujan deras di tanah terbuka: desau tebal, butir besar, dan gemuruh rendah | `hujan_deras` | hujan_deras(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | hujan di atap seng, helm, atau badan kendaraan: pletak logam rapat | `hujan_seng` | hujan_seng(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | hujan menampar kaca kokpit atau kabin, teredam dari dalam | `hujan_kaca` | hujan_kaca(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | kilat di detik t, guntur menyusul sesuai jaraknya | `petir` | petir(C, t, km=1., v=1., p=0., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | laut mengamuk: ombak besar bergulung, angin melolong, hujan mendatar | `badai_laut` | badai_laut(C, a, z, v=1., b=1) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | ombak pecah di haluan: dentum lambung, air tersembur, lalu berjatuhan di geladak | `hempasan_ombak` | hempasan_ombak(C, t, v=1., p=0., b=1, besar=1.) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi cuaca (motion/kit/cuaca.py) | satu guntur, tanpa jedanya: dekat = retakan lalu dentum, jauh = gemuruh panjang berguling | `guntur` | guntur(b=1, km=1.) | `motion/kit/cuaca.py` | main +22 cabang · belum dinilai user |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin ladang + serangga, sunyi sebelum tembakan (asal 047) | `senyap` | senyap(d, b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin musim dingin (asal 044/051) | `dingin` | dingin(C, a, z, v=1., b=1, s=.35) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | api menyala terus (asal 044) | `bakar` | bakar(C, a, z, v=1., b=1, ramai=1.2) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1 (asal 046) | `baling_air` | baling_air(d, b, hz, f=170., batuk=0.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling helikopter, tepukan rendah berulang (asal 053) | `bilah_heli` | bilah_heli(d, b, laju=11.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | celah sempit di bawah geladak, laut teredam dan lambung mengerang (asal 064) | `bawah_geladak` | bawah_geladak(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/blissful-clarke-3121gb |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | dayung sekoci (asal 049) | `dayung` | dayung(C, a, z, v=1., b=1, jeda=1.0) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama (asal 046) | `torpedo_lewat` | torpedo_lewat(b, lama, v, dekat, pas=.5) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetesan (asal 0… | `ruang_banjir` | ruang_banjir(C, a, z, v=1., b=1, deras=.5) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam pesawat, teredam; bolong = angin masuk lubang (asal 042) | `kabin_pesawat` | kabin_pesawat(C, a, z, v=1., b=1, bolong=0, f=56, **k) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di luar pesawat bermesin bintang (asal 042) | `luar_pesawat` | luar_pesawat(C, a, z, v=1., b=1, f=56, **k) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | geladak terbuka (asal 053) | `dek_terbuka` | dek_terbuka(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gelembung naik di air (asal 050) | `gelembung` | gelembung(d, b, n=30) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gema ruang batu (penjara, lorong) (asal 051) | `ruang_batu` | ruang_batu(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gemuruh laut didengar dari dalam lambung (asal 046) | `dalamair` | dalamair(d, b) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | hujan deras di geladak (asal 043) | `hujan` | hujan(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kapal selam karam, lambung mengerang dalam gelap (asal 050) | `lambung_erang` | lambung_erang(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kokpit tertembak, mesin tersendat, angin masuk, panel bergetar (asal 052) | `kokpit_rusak` | kokpit_rusak(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ladang sunyi sebelum tembakan, angin dan serangga (asal 047) | `ladang_sunyi` | ladang_sunyi(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | langkah banyak orang di tanah (asal 044/051) | `regu_jalan` | regu_jalan(C, a, z, v=1., b=1, laju=.27, pan=0., n=3) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut + angin di pantai atau geladak (asal 048) | `alas_laut` | alas_laut(C, a, z, v=.5, b=1, n=1.0) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut dalam, sunyi (asal 046) | `laut_dalam` | laut_dalam(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut malam (asal 049) | `malam_laut` | malam_laut(C, a, z, v=1., b=1, besar=1.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | meriam raksasa di cakrawala, gemuruh tanpa ketajaman (asal 043) | `meriam_jauh` | meriam_jauh(b, besar=1.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam (asal 043) | `mesin_kapal` | mesin_kapal(C, a, z, v=1., b=1, f=None) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik kapal selam merayap (asal 046) | `motor_listrik` | motor_listrik(d, b, f=62.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik torpedo: dengung bernada + desis baling-baling (asal 050) | `dengung_torpedo` | dengung_torpedo(d, b, f=240., naik=0.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | orang berbisik, katanya tidak jelas (asal 046) | `bisik` | bisik(d, b) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | panel bergetar (asal 042/053) | `geletar` | geletar(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | peluru memantul dari baja tebal, badan tank berdengung (asal 047) | `lonceng_baja` | lonceng_baja(b, f=1.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ruang kendali kapal selam di bawah air (asal 046) | `ruang_selam` | ruang_selam(C, a, z, v=1., b=0) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank berjalan: mesin diesel menggeram, rantai berderak di roda gigi, sesekali mencicit (a… | `tank_jalan` | tank_jalan(d, b, v=1.) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank merayap, diesel berat + rantai berderak (asal 044) | `rantai_tank` | rantai_tank(C, a, z, v=1., b=1, pan=0., tutupi=900) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tarik dan buang napas (asal 050) | `napas` | napas(b) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | udara mampat menendang torpedo keluar tabung (asal 046) | `embus` | embus(b, d=.9) | `motion/kit/suasana.py` | main +34 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | air mengalir, percikan, atau puing kecil jatuh; laju = rapatnya | `gemericik` | gemericik(d, b=1, laju=22) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | air menyembur deras dari selang, pipa, atau lubang | `selang` | selang(d, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | alarm atau bel berdering | `dering` | dering(d, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | angin; siulan = kerasnya lengking | `angin` | angin(d, b=1, siulan=.4) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | api menyala dan berderak; ramai = banyaknya letupan | `api` | api(d, b=1, ramai=1.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ban atau rem berdecit | `decit` | decit(d, b=1) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | banyak orang bersorak; n = jumlah orang (dinilai user kurang: episode baru pakai sorai, t… | `sorak` | sorak(d, b=1, n=54) | `motion/kit/suara.py` | main +53 cabang · dinilai user kurang, pakai sorai |
| efek suara tunggal (motion/kit/suara.py) | benda berat jatuh atau membentur; f kecil = makin berat | `gedebuk` | gedebuk(b=1, f=62., tau=.16) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | benda bergerak lewat (Doppler), dari jarak dan sumber bunyinya | `lewat` | lewat(jarak, sumber, acuan=20.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | bom jatuh | `siul` | siul(d, b=1, f0=2100., f1=820.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali | `plume` | plume(b=1, besar=1.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | haluan membelah air | `belah` | belah(d, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | kaca pecah: hentakan lalu serpihan berjatuhan | `kaca` | kaca(b=1, besar=1.) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | kertas digeser atau dibalik | `kertas` | kertas(b=1, d=.28) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | lambung kapal mengerang (stick-slip lewat resonansi pelat) (dinilai user kurang: episode … | `erang` | erang(d, b=1, f=70., kuat=1.) | `motion/kit/suara.py` | main +53 cabang · dinilai user kurang, pakai derit_baja |
| efek suara tunggal (motion/kit/suara.py) | langkah sepatu; n = jumlah, laju = jeda | `langkah` | langkah(n, laju=.5, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ledakan; besar = ukuran, jauh 0..1 = makin teredam | `ledak` | ledak(b=1, besar=1., jauh=0.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | logam berdenting; F = nada, tau = panjang gaung (kunci, gelas, lonceng) | `denting` | denting(b=1, F=(410, 933, 1480, 2210, 3070), tau=.35) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | meriam antipesawat meletus di udara | `flak` | flak(b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) pengali nada | `radial` | radial(d, b=1, f0=56., rpm=lambda u: 1. + 0 * u, kasar=.5) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin kapal: hentak + dengung; rpm(u) 0..1 | `mesin` | mesin(d, b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin pesawat pemburu, sumber untuk lewat() | `pemburu` | pemburu(b=1, f0=104.) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ombak dan laut lepas; besar = tinggi ombaknya | `laut` | laut(d, b=1, besar=1.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | pelat besi sobek | `sobek` | sobek(d, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | peluru menembus kulit aluminium: tok tajam + dengung pelat (dinilai user kurang: episode … | `kena` | kena(b=1, n=6, laju=.055) | `motion/kit/suara.py` | main +50 cabang · dinilai user kurang, pakai tembus_pelat |
| efek suara tunggal (motion/kit/suara.py) | pesawat lewat; titik terdekat di pas*lama | `lintas` | lintas(b=1, lama=1.6, dekat=9., v=130., f0=104., pas=.5) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | pompa kapal bekerja berulang | `pompa` | pompa(d, b=1, laju=2.2) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | rana + film digulung | `jepret` | jepret(b=1) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | rentetan meriam otomatis 20 mm | `meriam` | meriam(b=1, n=4, laju=.12) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | satu detak jantung (lub-dub) | `jantung` | jantung(b=1) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | satu teriakan burung camar | `camar` | camar(b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema badan | `senapan` | senapan(d, b=1, laju=12.5, berat=1.) | `motion/kit/suara.py` | main +50 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | suara orang di ujung telepon, tanpa kata (dinilai user kurang: episode baru pakai telepon… | `corong` | corong(d, b=1) | `motion/kit/suara.py` | main +53 cabang · dinilai user kurang, pakai telepon |
| efek suara tunggal (motion/kit/suara.py) | terompet Jericho + baling-baling mesin | `sirene` | sirene(b=1, f0=520., f1=760.) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | uap atau udara bocor mendesis | `desis` | desis(d, b=1) | `motion/kit/suara.py` | main +53 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | 070 | `remas_kertas` | remas_kertas(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/charming-darwin-1hrz96 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | 070 | `gelas_beradu` | gelas_beradu(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/charming-darwin-1hrz96 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | air kecil menepuk lambung kayu, malam tenang (asal 061) | `riak_lambung` | riak_lambung(C, a, z, v=.75, b=1, jeda=.78) | `motion/kit/racikan.py` | cabang claude/eps-061-krait-50dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | air menetes di ruang besi (asal 050) | `tetes` | tetes(C, t, v=.3, b=1, n=6, jeda=.62) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | api menyambar atau membesar tiba-tiba (gelombang, dipanggil lewat C) (asal 055) | `api_sambar` | api_sambar(b=1, d=.7) | `motion/kit/racikan.py` | main +30 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan atau kamera menembus daun (asal 056) | `gesek_daun` | gesek_daun(C, t, d=.5, v=.6, p=0., b=1) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | pesawat_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | seret_besi(C, a, z, v=.62, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | bata_jatuh(C, t, v=.4, b=1, n=14) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang berteriak, katanya tidak jelas (asal 051) | `teriak` | teriak(C, t, v=.28, p=0., b=1, d=1.8) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang mendorong batang kapstan, gerigi berdetak, rantai jangkar terseret (asal 0… | `kapstan` | kapstan(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/charming-darwin-1hrz96 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | dorong_meriam(C, a, z, v=.42, p=-.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | benda besi berat menghantam geladak baja, geladaknya berdengung (asal 064) | `besi_jatuh` | besi_jatuh(C, t, v=1., p=0., b=1, f=46) | `motion/kit/racikan.py` | cabang claude/blissful-clarke-3121gb |
| racikan bunyi per kejadian (motion/kit/racikan.py) | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | tembok_runtuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | cangkir digeser lalu beradu (asal 049) | `cangkir` | cangkir(C, t, v=.3, p=-.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | daun lebat berdesir kena angin, alas adegan (asal 056) | `desir_daun` | desir_daun(C, a, z, v=.4, b=1, hz=2.2) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | geser_kayu(C, t, v=.5, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret peluru menyapu air (asal 054) | `ciprat_rentet` | ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | dermaga(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | desing peluru meriam mendekat, berhenti tepat saat kena (asal 043) | `peluru_datang` | peluru_datang(C, t, v=.3, p=0., b=1, d=.75) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | jantung_lambat(C, a, z, v=.66, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | di atas menara kayu, angin dan tiang yang berderit pelan (asal 059) | `menara_angin` | menara_angin(C, a, z, v=.75, b=1) | `motion/kit/racikan.py` | main +26 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | di dalam kokpit jet: gemuruh teredam, udara masker, panel bergetar (asal 063) | `kokpit_jet` | kokpit_jet(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/racikan.py` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dua pesawat bertabrakan: suara lain disunyikan sesaat, hantaman berlapis, pelat sobek, ka… | `tabrakan_pesawat` | tabrakan_pesawat(C, t, v=1., b=30) | `motion/kit/racikan.py` | cabang claude/eloquent-mccarthy-bukbzu |
| racikan bunyi per kejadian (motion/kit/racikan.py) | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | meledak_dari_dalam(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | ledakan_raksasa(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | halaman buku dibalik: diangkat, menyapu udara, lalu jatuh (asal 049) | `halaman` | halaman(C, t, v=.34, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | haluan_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | heli_jatuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jam berdetak; bisa makin keras untuk hitung mundur (asal 051) | `detak` | detak(C, a, z, v=.12, v1=None, dt=.5) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jangkrik malam (asal 047) | `jangkrik` | jangkrik(C, a, z, v=.045, p=.3) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | jeruji(C, t, v=.5, p=-.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | kabel_seret(C, t, v=.55, p=.3, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kaca kokpit pecah kena peluru waktu gerak lambat, serpihannya berdenting melayang (asal 0… | `kaca_melayang` | kaca_melayang(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/intelligent-bell-2m8qoc |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang (asal 055) | `parasut` | parasut(C, t, v=.5, p=-.4, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | kanopi_macet(C, t, v=.7, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal besar diam di dekat, mesinnya menggeram pelan (asal 061) | `mesin_lawan` | mesin_lawan(C, a, z, v=.6, b=1, p=0., f=420) | `motion/kit/racikan.py` | cabang claude/eps-061-krait-50dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak (as… | `benturan_baja` | benturan_baja(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapur mencoret papan tulis (asal 052) | `kapur` | kapur(C, t, v=.22, b=1, n=4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kerumunan bergumam rendah (asal 054) | `gumam` | gumam(C, a, z, v=.22, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | burung(C, t, v=.12, p=.3, b=1, n=4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kuas cat menyapu pelat atau dinding, beberapa orang bergantian (asal 056) | `sapuan_kuas` | sapuan_kuas(C, a, z, v=.48, b=1, jeda=.41) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | laci besi ditarik sampai mentok (asal 049) | `laci` | laci(C, t, v=.7, p=.15, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | lampu_padam(C, t, v=.4, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | dentuman_bawah_air(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | lonceng_selam(C, t, v=.5, p=.2, b=1, n=4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | melompat masuk parit berlantai papan (asal 069) | `terjun_parit` | terjun_parit(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/exciting-goldberg-mvaomm |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | putar_menara(C, a, z, v=.55, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | menara_macet(C, a, z, v=.9, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | kantong_napas(C, t, v=.75, b=1, n=4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | mesin_mati(C, a, z, v=1.35, b=1, f=56) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin jet dimatikan: gemuruhnya hilang dulu, lengkingnya turun pelan sampai diam (asal 06… | `turbin_mati` | turbin_mati(C, t, v=1., b=1, d=1.9) | `motion/kit/racikan.py` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin jet: gemuruh semburan + lengking turbin; rpm(u) pengali nada dan tenaga (asal 063) | `jet` | jet(d, b=1, f=1650., rpm=lambda u: 1. + 0 * u, lengking=.3) | `motion/kit/racikan.py` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | mesin_dari_dalam(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | mesin_batuk(C, t, v=.28, p=.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | motor_padam(C, t, v=.8, d=2.1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | oli_menyembur(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang merayap di rumput (asal 047) | `merayap` | merayap(C, a, z, v=.22, p=.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang muncul ke permukaan (asal 049) | `kepala_muncul` | kepala_muncul(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang terjun ke air (asal 049) | `masuk_air` | masuk_air(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | kayu_derit(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | parang atau kapak menghantam batang kayu (asal 056) | `tebasan` | tebasan(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pegas di dalam bom berdenting sesudah senyap (asal 064) | `bom_berdenting` | bom_berdenting(C, t, v=1., p=.05, b=1) | `motion/kit/racikan.py` | cabang claude/blissful-clarke-3121gb |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | klik_kosong(C, t, v=1., p=.05, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | peluit_kapal(C, t, v=.35, p=.1, d=1.3) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit penjaga atau perwira (asal 051) | `peluit` | peluit(C, t, v=.10, p=.3) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | kena_besar(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru di peti meletus sendiri karena api, tidak beraturan (asal 055) | `peluru_meletus` | peluru_meletus(C, t, v=.55, b=1, n=9) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | isi_meriam(C, t, v=.5, p=.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | pantul_dari_dalam(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | pantul_tank(C, t, v=1., p=0., b=1, f=1.) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam berat berpindah tangan (asal 060) | `oper_peluru` | oper_peluru(C, t, v=.5, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/060-tahap1-50dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | tiang_air(C, t, v=.9, p=0., b=1, besar=1.5) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pemadam api menyembur dari detik a sampai z lalu habis (asal 055) | `pemadam_api` | pemadam_api(C, a, z, v=1., p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/eps-055-uji-30dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | pesawat_menembak(C, a, z, v=.7, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 detik (asal 05… | `pensil` | pensil(C, a, z, v=.3, b=1, f=9) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | periskop(C, t, v=.8, p=.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat berbaling-baling lewat tepat di atas kepala, rendah di atas laut, airnya tersibak… | `lewat_atas_air` | lewat_atas_air(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/intelligent-bell-2m8qoc |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | tertembak(C, a, z, v=.7, b=1, n=8) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat melintas dekat, dari jauh lalu menjauh (asal 048/051) | `pesawat_lewat` | pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat menukik, raungnya naik (asal 052) | `menukik` | menukik(C, a, z, v=1.25, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | mendarat_darurat(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ping sonar pemburu kapal selam (asal 049) | `asdic` | asdic(C, t, v=.13, p=.4, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | pintu_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu kayu atau bambu didobrak dari luar, engselnya mencicit (asal 059) | `pintu_didobrak` | pintu_didobrak(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +26 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | palka_bom(C, t, v=.7, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu sekat atau palka baja ditutup lalu dikunci (asal 050) | `tutup_palka` | tutup_palka(C, t, v=.55, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | pipa_pecah(C, a, z, v=.8, p=-.35, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pistol suar meletus lalu suarnya mendesing naik d detik (asal 060) | `pistol_suar` | pistol_suar(C, t, d=1.7, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/060-tahap1-50dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | pita_peluru(C, t, v=.5, p=.1, b=1, n=16) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pohon retak, rebah selama `lama` detik, lalu menghantam pasir (asal 056) | `pohon_rebah` | pohon_rebah(C, t, v=1., b=1, lama=1.32) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | radio(C, a, z, v=.34, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | roda_katup(C, t, v=.36, p=-.35, b=1, n=3) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali (asal 053) | `roda_pantul` | roda_pantul(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roket besar menyala lalu naik menjauh (asal 057) | `roket_naik` | roket_naik(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +28 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | sakelar(C, t, v=.8, p=-.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | lonceng_kapal(C, t, v=.42, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu orang melangkah di salju, remukan pendek tiap tapak (asal 066) | `langkah_salju` | langkah_salju(C, a, z, v=.9, b=1, laju=.5, p=0.) | `motion/kit/racikan.py` | cabang claude/magical-mendel-6n2sf0 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru kena besi kapal, pelatnya berdenting (asal 062) | `besi` | besi(C, t, v=.6, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/sharp-sagan-vlnynf |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru masuk air (asal 054) | `ciprat` | ciprat(C, t, v=.5, p=0., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru mendesing lewat dekat telinga (asal 062) | `desing` | desing(C, t, v=.42, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/sharp-sagan-vlnynf |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru menghantam salju (asal 066) | `peluru_salju` | peluru_salju(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/magical-mendel-6n2sf0 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu sapuan sikat di piring atau baki logam (asal 055) | `sikat` | sikat(C, t, v=.30, p=-.1, b=1) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu sekop salju: daun masuk, lalu saljunya jatuh setengah detik kemudian (asal 057) | `sekop_salju` | sekop_salju(C, t, v=.9, b=1, p=0.) | `motion/kit/racikan.py` | main +28 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | selongsong_meriam(C, t, v=.30, p=.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu tembakan senapan di tempat terbuka, letupan tajam lalu gema (asal 059) | `tembakan` | tembakan(C, t, v=1., p=0., b=1, jauh=0.) | `motion/kit/racikan.py` | main +26 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | sekat_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekop diayun lalu menghantam helm, helmnya jatuh dan memantul tiga kali di salju (asal 05… | `helm_kena` | helm_kena(C, t, v=1., b=1, p=0.) | `motion/kit/racikan.py` | main +28 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | selongsong kuningan berjatuhan dan memantul di geladak atau baja (asal 044) | `selongsong` | selongsong(C, t, v=.22, b=1, n=8, jeda=.12) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | seluruh barisan menembak bersamaan, senapan tunggal tidak beraturan ditambah dua senapan … | `baku_tembak` | baku_tembak(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +26 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | semprotan tersendat lalu habis (gelombang) (asal 055) | `semprot_habis` | semprot_habis(d=.3, b=1) | `motion/kit/racikan.py` | main +30 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin berat dari sebelah penembaknya, dentum rendah dan selongsong jatuh (asal 06… | `senapan_berat` | senapan_berat(C, a, z, v=1., b=1, p=0.) | `motion/kit/racikan.py` | cabang claude/magical-mendel-6n2sf0 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju (asal 044) | `kokang` | kokang(C, t, v=.55, p=.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sendok menyentuh piring, untuk ruang makan (asal 057) | `sendok_piring` | sendok_piring(C, t, v=.34, b=1, p=0.) | `motion/kit/racikan.py` | main +28 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | serbuk tabung pemadam bertekanan (gelombang) (asal 055) | `semprot_pemadam` | semprot_pemadam(d, b=1) | `motion/kit/racikan.py` | main +30 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | siulan pendek, ledakan, lalu tanah berjatuhan (asal 069) | `mortir_jatuh` | mortir_jatuh(C, t, v=1., p=0., b=1, besar=1.5) | `motion/kit/racikan.py` | cabang claude/exciting-goldberg-mvaomm |
| racikan bunyi per kejadian (motion/kit/racikan.py) | suar parasut menyala di atas laut: hening sekejap, sambaran, dentum, lalu mendesis (asal … | `suar_menyala` | suar_menyala(C, t, v=1., p=0., b=1, lama=1.2) | `motion/kit/racikan.py` | main +27 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tabung besi kosong jatuh ke lantai papan lalu menggelinding (asal 055) | `tabung_jatuh` | tabung_jatuh(C, t, v=.9, p=0., b=1, guling=.32) | `motion/kit/racikan.py` | main +31 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | waktu_melambat(C, t, v=1.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangan mengaduk peluru di peti; n=1 satu butir jatuh (asal 069) | `peluru_beradu` | peluru_beradu(C, t, v=.3, p=0., b=1, n=1, jeda=.075) | `motion/kit/racikan.py` | cabang claude/exciting-goldberg-mvaomm |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | tutup_tangki(C, t, v=1., p=.1, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | telapak tangan memukul api: tepukan tumpul, udara tersapu, desis pendek (asal 055) | `tepuk_api` | tepuk_api(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +29 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | meriam_tank(C, t, v=1., p=0., b=1, besar=1.4) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tiga laras penjelajah berat menembak bersamaan, dada bergetar (asal 060) | `salvo_penjelajah` | salvo_penjelajah(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/060-tahap1-50dtk |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tong bom laut bergulir, masuk air, lalu meledak di bawah (asal 049) | `bom_laut` | bom_laut(C, t, v=1., p=-.2, b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | topi jatuh ke geladak kayu lalu meluncur sebentar (asal 062) | `topi_jatuh` | topi_jatuh(C, t, v=.8, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/sharp-sagan-vlnynf |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo ditendang udara mampat dari tabung geladak (asal 043) | `torpedo_lepas` | torpedo_lepas(C, t, v=1., p=0., b=1, k=1.) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (asal 050) | `torpedo_kena` | torpedo_kena(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | truk berhenti dengan mesin menyala (asal 069) | `truk_langsam` | truk_langsam(C, a, z, v=.5, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/exciting-goldberg-mvaomm |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ujung besi berat mendarat di kaca depan: ketukan tumpul, kaca retak, besi bergeser (asal … | `besi_ke_kaca` | besi_ke_kaca(C, t, v=1., p=0., b=1, pecah=.6) | `motion/kit/racikan.py` | cabang claude/zealous-ritchie-g0mdx5 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | dentuman_puncak(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +34 cabang · disetujui user (27 Des) |

## Tekstur hasil hitungan sendiri

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam | Tekstur Daun | `daun` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/daun.webp` | main +53 cabang |
| alam | Tekstur Kerikil | `kerikil` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kerikil.webp` | main +53 cabang |
| alam | Tekstur Kulit | `kulit` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kulit.webp` | main +53 cabang |
| alam | Tekstur Serasah | `serasah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/serasah.webp` | main +53 cabang |
| alam | Tekstur Tanah | `tanah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/tanah.webp` | main +53 cabang |
| langit | Tekstur Awan cumulus | `awan-cumulus` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/awan-cumulus.webp` | main +53 cabang |
| langit | Tekstur Buih | `buih` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/buih.webp` | main +53 cabang |
| langit | Tekstur Ombak | `ombak` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/ombak.webp` | main +53 cabang |

## Alat

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| motion/kit | RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) | `resep-kamera.js` | /*@KIT resep-kamera*/ | `motion/kit/resep-kamera.js` | main +34 cabang |
| motion/kit | RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi latar (seri … | `resep-suasana.js` | /*@KIT resep-suasana*/ | `motion/kit/resep-suasana.js` | main +34 cabang |
| motion/tools | Angkanya petunjuk mencari masalah, BUKAN target: yang menentukan motion/PANDUAN.md §12. | `motion/tools/cek-bidikan.cjs` |  | `motion/tools/cek-bidikan.cjs` | main +49 cabang |
| motion/tools | Apakah episode ini dibuat sebelum aturan sekarang? Daftarnya cuma di motion/episode-lama.… | `motion/tools/aturan.py` |  | `motion/tools/aturan.py` | main +32 cabang |
| motion/tools | Bagi satu episode jadi beberapa pratinjau berurutan tanpa mengubah versi utuhnya. Adegan,… | `motion/tools/bagi-pub.py` |  | `motion/tools/bagi-pub.py` | main +29 cabang |
| motion/tools | Bank suara py | `motion/tools/bank-suara.py` |  | `motion/tools/bank-suara.py` | main +33 cabang |
| motion/tools | Batas lemah py | `motion/tools/batas-lemah.py` |  | `motion/tools/batas-lemah.py` | main +32 cabang |
| motion/tools | Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat mot… | `motion/tools/glb-data.py` |  | `motion/tools/glb-data.py` | main +74 cabang |
| motion/tools | Cek alur py | `motion/tools/cek-alur.py` |  | `motion/tools/cek-alur.py` | main +34 cabang |
| motion/tools | Cek campur py | `motion/tools/cek-campur.py` |  | `motion/tools/cek-campur.py` | main +54 cabang |
| motion/tools | Cek GERAK satu episode motion (bukan potret diam): benda yang berhenti mendadak, muncul/h… | `motion/tools/cek-gerak.cjs` |  | `motion/tools/cek-gerak.cjs` | main +53 cabang |
| motion/tools | Cek lemah cjs | `motion/tools/cek-lemah.cjs` |  | `motion/tools/cek-lemah.cjs` | main +32 cabang |
| motion/tools | Cek orang cjs | `motion/tools/cek-orang.cjs` |  | `motion/tools/cek-orang.cjs` | main +53 cabang |
| motion/tools | Cek ORANG satu episode motion: badan nembus benda, dua orang bertumpuk, orang kaku sepert… | `motion/tools/cek-tembus.cjs` |  | `motion/tools/cek-tembus.cjs` | main +49 cabang |
| motion/tools | Cek panen py | `motion/tools/cek-panen.py` |  | `motion/tools/cek-panen.py` | main +34 cabang |
| motion/tools | Cek pub cjs | `motion/tools/cek-pub.cjs` |  | `motion/tools/cek-pub.cjs` | main +53 cabang |
| motion/tools | Cek resep py | `motion/tools/cek-resep.py` |  | `motion/tools/cek-resep.py` | main +38 cabang |
| motion/tools | Cek titik cjs | `motion/tools/cek-titik.cjs` |  | `motion/tools/cek-titik.cjs` | main +53 cabang |
| motion/tools | Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/words.json (g… | `motion/tools/sejajar-vo.py` |  | `motion/tools/sejajar-vo.py` | main +54 cabang |
| motion/tools | Data ep py | `motion/tools/data-ep.py` |  | `motion/tools/data-ep.py` | main +38 cabang |
| motion/tools | Gerbang py | `motion/tools/gerbang.py` |  | `motion/tools/gerbang.py` | main +32 cabang |
| motion/tools | Gerbang sebelum pratinjau ditunjukkan ke user: semua cek dijalankan, hasilnya dua daftar,… | `motion/tools/gerbang.sh` |  | `motion/tools/gerbang.sh` | main +53 cabang |
| motion/tools | Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, semua hitunga… | `motion/tools/panggang-alam.py` |  | `motion/tools/panggang-alam.py` | main +53 cabang |
| motion/tools | Juri py | `motion/tools/juri.py` |  | `motion/tools/juri.py` | main +49 cabang |
| motion/tools | Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi episode d… | `motion/tools/ep-urai.py` |  | `motion/tools/ep-urai.py` | main +50 cabang |
| motion/tools | Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode. | `motion/tools/kit-sisip.py` |  | `motion/tools/kit-sisip.py` | main +74 cabang |
| motion/tools | Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh di speaker… | `motion/tools/sfx-heboh.sh` |  | `motion/tools/sfx-heboh.sh` | main +54 cabang |
| motion/tools | Lembar untuk JURI (tes bisu, motion/PANDUAN.md §12): tiap adegan 3 gambar (awal, tengah, … | `motion/tools/lembar-juri.cjs` |  | `motion/tools/lembar-juri.cjs` | main +49 cabang |
| motion/tools | Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, ledakan) + wak… | `motion/tools/mulai.sh` |  | `motion/tools/mulai.sh` | main +50 cabang |
| motion/tools | Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-vo.py <EP> | `motion/tools/cek-vo.py` |  | `motion/tools/cek-vo.py` | main +45 cabang |
| motion/tools | Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion/kit/langi… | `motion/tools/panggang-langit.py` |  | `motion/tools/panggang-langit.py` | main +53 cabang |
| motion/tools | Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke folder kerja … | `motion/tools/gerak-lib.py` |  | `motion/tools/gerak-lib.py` | main +73 cabang |
| motion/tools | Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar repo. Aman … | `motion/tools/siap-alat.sh` |  | `motion/tools/siap-alat.sh` | main +50 cabang |
| motion/tools | Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipakai mf.py po… | `motion/tools/chrome-cloud.sh` |  | `motion/tools/chrome-cloud.sh` | main +75 cabang |
| motion/tools | Pola 9 py | `motion/tools/pola-9.py` |  | `motion/tools/pola-9.py` | main +33 cabang |
| motion/tools | Potret cepat beberapa detik sekaligus. Dipanggil intip.sh; argumen: <EP> <folder> <detik,… | `motion/tools/intip.cjs` |  | `motion/tools/intip.cjs` | main +50 cabang |
| motion/tools | Pustaka gerak py | `motion/tools/pustaka-gerak.py` |  | `motion/tools/pustaka-gerak.py` | main +36 cabang |
| motion/tools | Rakit adegan uji aset (motion/arsip/SERAH-TERIMA.md §5 tahap A) dari adegan episode yang … | `motion/tools/uji-aset.sh` |  | `motion/tools/uji-aset.sh` | main +74 cabang |
| motion/tools | Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah menit). Pakai… | `motion/tools/intip.sh` |  | `motion/tools/intip.sh` | main +50 cabang |
| motion/tools | Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-form… | `motion/tools/bangun-pub.py` |  | `motion/tools/bangun-pub.py` | main +75 cabang |
| motion/tools | Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri. | `motion/tools/ep-rakit.py` |  | `motion/tools/ep-rakit.py` | main +73 cabang |
| motion/tools | Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang terpasang. | `motion/tools/siapkan.sh` |  | `motion/tools/siapkan.sh` | main +75 cabang |
| motion/tools | Render mp4 py | `motion/tools/render-mp4.py` |  | `motion/tools/render-mp4.py` | main +38 cabang |
| motion/tools | Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV. | `motion/tools/sfx.mjs` |  | `motion/tools/sfx.mjs` | main +75 cabang |
| motion/tools | Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume patokan 04… | `motion/tools/suara.sh` |  | `motion/tools/suara.sh` | main +50 cabang |
| motion/tools | Sfx naik py | `motion/tools/sfx-naik.py` |  | `motion/tools/sfx-naik.py` | main +50 cabang |
| motion/tools | Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (scene jadi r… | `motion/tools/simpan.sh` |  | `motion/tools/simpan.sh` | main +75 cabang |
| motion/tools | Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skill motion-f… | `motion/tools/edpatch.py` |  | `motion/tools/edpatch.py` | main +75 cabang |
| motion/tools | Titik mjs | `motion/tools/titik.mjs` |  | `motion/tools/titik.mjs` | main +33 cabang |
| motion/tools | Uji medan cjs | `motion/tools/uji-medan.cjs` |  | `motion/tools/uji-medan.cjs` | main +54 cabang |
| motion/tools | Ukur gerak cjs | `motion/tools/ukur-gerak.cjs` |  | `motion/tools/ukur-gerak.cjs` | main +33 cabang |
| motion/tools | Ukur ruang cjs | `motion/tools/ukur-ruang.cjs` |  | `motion/tools/ukur-ruang.cjs` | main +32 cabang |
| motion/tools | Vo ep py | `motion/tools/vo-ep.py` |  | `motion/tools/vo-ep.py` | main +28 cabang |
| motion/tools | Vo gratis py | `motion/tools/vo-gratis.py` |  | `motion/tools/vo-gratis.py` | main +53 cabang |
| motion/tools | words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format. | `motion/tools/kata-ep.py` |  | `motion/tools/kata-ep.py` | main +73 cabang |
| tools/forma | Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 1… | `tools/forma/alat-cerita.mjs` |  | `tools/forma/alat-cerita.mjs` | main +51 cabang |
| tools/forma | Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter)… | `tools/forma/alat-perang.mjs` |  | `tools/forma/alat-perang.mjs` | main +54 cabang |
| tools/forma | Alat kokpit jarak dekat untuk kit episode 051, 052, 053, 057: kulit kabin, kaca berbingka… | `tools/forma/alat-kokpit.mjs` |  | `tools/forma/alat-kokpit.mjs` | main +50 cabang |
| tools/forma | Alat pesawat patah untuk kit udara 063–077: membagi pesawat stok jadi beberapa keping, la… | `tools/forma/alat-bangkai.mjs` |  | `tools/forma/alat-bangkai.mjs` | main +14 cabang |
| tools/forma | Aset khusus cerita 039, 041–077 (bukan stok alutsista): gabungan DATA dari kit per episod… | `tools/forma/stok-cerita.mjs` |  | `tools/forma/stok-cerita.mjs` | main +51 cabang |
| tools/forma | Bangkai pesawat untuk 041: aset stok dipotong jadi beberapa keping, tiap keping dimiringk… | `tools/forma/bangkai-pesawat.py` |  | `tools/forma/bangkai-pesawat.py` | cabang claude/perang-041-048 |
| tools/forma | Cek awak: apakah kepala (dan helm) tentara di titik duduk/berdiri menembus atap, tiang, a… | `tools/forma/cek-awak.mjs` |  | `tools/forma/cek-awak.mjs` | main +54 cabang |
| tools/forma | Cek balik py | `tools/forma/cek-balik.py` |  | `tools/forma/cek-balik.py` | main +54 cabang |
| tools/forma | Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK d… | `tools/forma/cek-kedip.mjs` |  | `tools/forma/cek-kedip.mjs` | main +54 cabang |
| tools/forma | Cek melar py | `tools/forma/cek-melar.py` |  | `tools/forma/cek-melar.py` | main +54 cabang |
| tools/forma | Cek rantai menembus spatbor: dilihat lurus dari atas, adakah mata rantai yang muncul di a… | `tools/forma/cek-rantai.py` |  | `tools/forma/cek-rantai.py` | main +53 cabang |
| tools/forma | Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STO… | `tools/forma/stok-alutsista.mjs` |  | `tools/forma/stok-alutsista.mjs` | main +54 cabang |
| tools/forma | Daftar stok aset perang (non-karakter): nama, kelompok, poros part, dan batas gerak yang … | `tools/forma/stok-perang.mjs` |  | `tools/forma/stok-perang.mjs` | main +54 cabang |
| tools/forma | Halaman "Gudang aset perang": semua benda di stok-perang.mjs bisa diputar di browser deng… | `tools/forma/gudang-aset.mjs` |  | `tools/forma/gudang-aset.mjs` | main +54 cabang |
| tools/forma | Halaman "Medan tempur": kendaraan stok melaju di tanah berkawah (motion/kit/medan.js), te… | `tools/forma/medan-tempur.mjs` |  | `tools/forma/medan-tempur.mjs` | main +54 cabang |
| tools/forma | Halaman contoh "bongkar": aset alutsista yang punya resep isi (tools/forma/isi/resep/*.js… | `tools/forma/bongkar-contoh.mjs` |  | `tools/forma/bongkar-contoh.mjs` | main +54 cabang |
| tools/forma | Kaca bening + ruang berisi untuk badan yang tadinya pejal (kendaraan rudal, radar, dan me… | `tools/forma/kaca-ruang.mjs` |  | `tools/forma/kaca-ruang.mjs` | main +53 cabang |
| tools/forma | Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudu… | `tools/forma/lembar-episode.py` |  | `tools/forma/lembar-episode.py` | main +51 cabang |
| tools/forma | Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pem… | `tools/forma/potret.mjs` |  | `tools/forma/potret.mjs` | main +54 cabang |
| tools/forma | Memeriksa isi (interior) tiap resep bongkar: adakah komponen yang keluar menembus kulit s… | `tools/forma/cek-isi.mjs` |  | `tools/forma/cek-isi.mjs` | main +54 cabang |
| tools/forma | Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentu… | `tools/forma/ringkas-glb.mjs` |  | `tools/forma/ringkas-glb.mjs` | main +54 cabang |
| tools/forma | Native GLTFLoader r128 + formaAktor/formaDandani; no renderer. | `tools/forma/qa-paperclip-030.mjs` |  | `tools/forma/qa-paperclip-030.mjs` | main +58 cabang |
| tools/forma | Pahat tangan orang (bukan Sculta): kulit mulus dari gabungan kapsul (jarak bertanda + sam… | `tools/forma/pahat-tangan.py` |  | `tools/forma/pahat-tangan.py` | main +54 cabang |
| tools/forma | Pohon jauh yang ringan: potret pohon asli dari dua sisi, lalu jadikan dua papan bersilang… | `tools/forma/papan-pohon.mjs` |  | `tools/forma/papan-pohon.mjs` | main +50 cabang |
| tools/forma | Qa colditz 036 mjs | `tools/forma/qa-colditz-036.mjs` |  | `tools/forma/qa-colditz-036.mjs` | main +58 cabang |
| tools/forma | Qa deadhand 038 mjs | `tools/forma/qa-deadhand-038.mjs` |  | `tools/forma/qa-deadhand-038.mjs` | main +58 cabang |
| tools/forma | Qa teka teki 032 mjs | `tools/forma/qa-teka-teki-032.mjs` |  | `tools/forma/qa-teka-teki-032.mjs` | main +58 cabang |
| tools/forma | Qa vasa 033 mjs | `tools/forma/qa-vasa-033.mjs` |  | `tools/forma/qa-vasa-033.mjs` | main +58 cabang |
| tools/forma | Qa whiskey 034 mjs | `tools/forma/qa-whiskey-034.mjs` |  | `tools/forma/qa-whiskey-034.mjs` | main +58 cabang |
| tools/forma | Qa woyla 037 mjs | `tools/forma/qa-woyla-037.mjs` |  | `tools/forma/qa-woyla-037.mjs` | main +58 cabang |
| tools/forma | Qa zanzibar 035 mjs | `tools/forma/qa-zanzibar-035.mjs` |  | `tools/forma/qa-zanzibar-035.mjs` | main +58 cabang |
| tools/forma | Register every Forma GLB a story uses (formaActor('key') / barang('key') / kit:'mr-..') i… | `tools/forma/sync-glb.mjs` |  | `tools/forma/sync-glb.mjs` | main +88 cabang |
| tools/forma | Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mj… | `tools/forma/tanam-tekstur.py` |  | `tools/forma/tanam-tekstur.py` | main +54 cabang |
