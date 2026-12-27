# Daftar pusat bahan seri Opa Jenderal

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2026-12-27), dari 60 cabang. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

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
| [Resep kamera (sudut khas)](#resep-kamera-sudut-khas) | 21 | 0 |
| [Resep suasana (cahaya, cuaca, warna, bunyi latar)](#resep-suasana-cahaya-cuaca-warna-bunyi-latar) | 25 | 0 |
| [Benda 3D (GLB)](#benda-3d-glb) | 4239 | 40 |
| [Komponen interior (isi-*)](#komponen-interior-isi) | 105 | 0 |
| [Tokoh dan karakter stok](#tokoh-dan-karakter-stok) | 51 | 0 |
| [Pasukan perang](#pasukan-perang) | 28 | 0 |
| [Tentara racikan episode](#tentara-racikan-episode) | 185 | 78 |
| [Barang di tangan](#barang-di-tangan) | 46 | 0 |
| [Gerak (PUSTAKA-GERAK.md)](#gerak-pustaka-gerak-md) | 205 | 9 |
| [Kit dunia dan efek (motion/kit)](#kit-dunia-dan-efek-motion-kit) | 64 | 8 |
| [Efek suara (suara.py)](#efek-suara-suara-py) | 69 | 89 |
| [Tekstur hasil hitungan sendiri](#tekstur-hasil-hitungan-sendiri) | 8 | 0 |
| [Alat](#alat) | 75 | 1 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | Bangkai pesawat untuk 041: aset stok dipotong jadi beberapa keping, tiap keping… | `tools/forma/bangkai-pesawat.py` | `tools/forma/bangkai-pesawat.py` | claude/perang-041-048 |
| gerak | duduk (tripo:sit + duduk) | `054:duduk` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| gerak | dudukl (tripo:sit + duduk) | `054:dudukl` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| gerak | gosok (tripo:idle + pegang setir) | `055:gosok` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| gerak | gulung (tripo:idle + pegang putar) | `054:gulung` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| gerak | kemudi (tripo:idle + pegang setir) | `054:kemudi` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| gerak | pegang (tripo:idle + pegang) | `055:pegang` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| gerak | semprot (tripo:idle + pegang) | `055:semprot` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| gerak | tembak (tripo:idle + pegang) | `055:tembak` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| gerak | turun (tripo:jump_down + tahan) | `054:turun` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| kit | // tiap frame; jarakTempuh (m) menentukan fase langkah, jadi telapak tidak seli… | `barisan.js:atur` | `motion/kit/barisan.js` | claude/perang-041-048 |
| kit | BARISAN JAUH: ratusan tentara stok yang berjalan, murah digambar | `barisan.js` | `motion/kit/barisan.js` | claude/perang-041-048 |
| kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (du… | `racikan.py` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| kit | SAMUDRA — laut lepas, tiang air, api & asap tebal, tali, jangkauan tangan (041,… | `samudra.js` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | // lingkaran buih bekas bom | `samudra.js:jatuh` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | // opsional, maks 24 titik: jejak baling-baling yang MELENGKUNG; setengahLebar … | `samudra.js:atur` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | // tangan tentara stok ke titik tertentu (IK dua ruas) | `samudra.js:jangkau` | `motion/kit/samudra.js` | claude/perang-041-048 |
| kit | LT.kapalMati(i) // buih di garis air + jejak di belakang; ukuran = SETENGAH pan… | `samudra.js:kapal` | `motion/kit/samudra.js` | claude/perang-041-048 |
| suara | air menetes di ruang besi (asal 050) | `tetes` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | beberapa orang berteriak tanpa kata (asal 051) | `teriak` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | cangkir digeser lalu beradu (asal 049) | `cangkir` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | deret peluru menyapu air (asal 054) | `ciprat_rentet` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | halaman buku dibalik (asal 049) | `halaman` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | jam berdetak dari a sampai z; v1 = keras di akhir, untuk hitung mundur (asal 05… | `detak` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | jangkrik malam (asal 047) | `jangkrik` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air te… | `benturan_baja` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kapur mencoret papan tulis (asal 052) | `kapur` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kerumunan bergumam rendah (asal 054) | `gumam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | laci besi ditarik sampai mentok (asal 049) | `laci` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | orang merayap di rumput (asal 047) | `merayap` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | orang muncul ke permukaan (asal 049) | `kepala_muncul` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | orang terjun ke air (asal 049) | `masuk_air` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | parasut mengembang (asal 055) | `parasut` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluit penjaga atau perwira (asal 051) | `peluit` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru di peti meletus sendiri karena api (asal 055) | `peluru_meletus` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | peluru meriam mendekat, tepat sebelum kena di t (asal 043) | `peluru_datang` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pensil menggores kertas atau peta (asal 051) | `pensil` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pesawat melintas, paling dekat di t (asal 048/051) | `pesawat_lewat` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pesawat menukik, raungnya naik (asal 052) | `menukik` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | ping sonar pemburu kapal selam (asal 049) | `asdic` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pintu sekat atau palka baja ditutup (asal 050) | `tutup_palka` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | roda pesawat menghantam geladak, ban berdecit (asal 053) | `roda_pantul` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | satu peluru masuk air (asal 054) | `ciprat` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | selongsong berjatuhan di geladak atau baja (asal 044) | `selongsong` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | senapan mesin dikokang, dua ketukan (asal 044) | `kokang` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | tong bom laut bergulir, masuk air, lalu meledak di bawah (t = ledakannya) (asal… | `bom_laut` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | torpedo ditendang udara mampat dari tabung geladak; k < 1 = lambat (asal 043) | `torpedo_lepas` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (… | `torpedo_kena` | `motion/kit/racikan.py` | claude/pustaka-bersama |
| suara | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | `motion/kit/racikan.py` | claude/pustaka-bersama |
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
| tentara episode | buruh bh (054-lightoller-dunkirk) | `054:bh` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-2 t1 (054-lightoller-dunkirk) | `054:t1` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-3 t2 (054-lightoller-dunkirk) | `054:t2` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-4 t3 (054-lightoller-dunkirk) | `054:t3` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-5 t4 (054-lightoller-dunkirk) | `054:t4` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-6 t5 (054-lightoller-dunkirk) | `054:t5` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-7 t6 (054-lightoller-dunkirk) | `054:t6` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-8 t7 (054-lightoller-dunkirk) | `054:t7` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | inggris16-9 t8 (054-lightoller-dunkirk) | `054:t8` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | laksamana nv (054-lightoller-dunkirk) | `054:nv` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | nelayan lt (054-lightoller-dunkirk) | `054:lt` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | nelayan rg (054-lightoller-dunkirk) | `054:rg` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | nelayan sc (054-lightoller-dunkirk) | `054:sc` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | nenek ib (054-lightoller-dunkirk) | `054:ib` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | penerbang yp (054-lightoller-dunkirk) | `054:yp` | `motion/episodes/054-lightoller-dunkirk/tentara.json` | claude/eps-054-lightoller-dunkirk |
| tentara episode | amerika44-8 t3 (055-snuffy-smith) | `055:t3` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | amerika44-8 up (055-snuffy-smith) | `055:up` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | buruh jm (055-snuffy-smith) | `055:jm` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | buruh kd2 (055-snuffy-smith) | `055:kd2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | mekanik kd (055-snuffy-smith) | `055:kd` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | penerbang a1 (055-snuffy-smith) | `055:a1` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | penerbang a2 (055-snuffy-smith) | `055:a2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | penerbang lk (055-snuffy-smith) | `055:lk` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | penerbang sm (055-snuffy-smith) | `055:sm` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| tentara episode | perwira pw (055-snuffy-smith) | `055:pw` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-alur-baru |
| tentara episode | teknisi dp (055-snuffy-smith) | `055:dp` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | teknisi t1 (055-snuffy-smith) | `055:t1` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |
| tentara episode | teknisi t2 (055-snuffy-smith) | `055:t2` | `motion/episodes/055-snuffy-smith/tentara.json` | claude/eps-055-snuffy-smith |

Benda 3D yang hanya ada di cabang: 40 (claude/perang-041-048, claude/cool-newton-efx07v, claude/cozyclay-gerak); lihat `katalog.json`.

## Resep kamera (sudut khas)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Benda melayang lewat dekat lensa | `bendaKeLensa` | dipakai 3 adegan (046, 051, 052), juri S 1,7 E 2,0, user 1,3, gabungan 1,4 · Kamera diam di samping lintasan; roda, bom, topi, atau selongsong terbang mendekat dan lewat persis di depan lensa · RK.bendaKeLensa({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Dari atas ekor ke pengejar | `atasEkor` | dipakai 1 adegan (052), juri S 2,0 E 2,0, user 2,0, gabungan 2,0 · Kamera di atas badan belakang menghadap ke belakang; ekor dan sirip di depan lensa, pengejar membesar di belakangnya · RK.atasEkor({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Dari dalam tabung atau laras | `dalamTabung` | dipakai 4 adegan (043, 046, 047, 050), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera di dalam tabung torpedo atau laras beralur, mulutnya bulat terang, lalu dunia di luar atau benda keluar lewat lensa · RK.dalamTabung({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Dari hidung kaca pengebom | `hidungKaca` | dipakai 5 adegan (042), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di dalam hidung kaca, rangka kaca membingkai layar, laut atau sasaran di bawah dan di depan · RK.hidungKaca({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Dari mata pelakunya | `mataPelaku` | dipakai 11 adegan (039, 043, 046, 049, 051, 053), juri S 1,9 E 1,8, user 1,3, gabungan 1,5 · Kamera di mata orang yang berbuat, tangannya sendiri masuk layar (menulis, turun tangga, memutar katup) · RK.mataPelaku({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Dari mata pilot | `mataPilot` | dipakai 7 adegan (042, 051, 052), juri S 1,8 E 1,3, user 1,7, gabungan 1,8 · Kamera di mata pilot menghadap kaca depan, panel dan bingkai kanopi di layar, cakrawala ikut miring saat pesawat berbelok · RK.mataPilot({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Di bawah perut yang menyapu lewat | `bawahPerut` | dipakai 10 adegan (041, 046, 048, 051, 052, 053), juri S 1,4 E 1,8, user 1,1, gabungan 1,2 · Kamera rendah di bawah jalur pesawat atau kapal; perut, roda, ruang bom menutup layar saat lewat di atas · RK.bawahPerut({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Di depan benda sambil menoleh ke belakang | `depanMenoleh` | dipakai 1 adegan (048), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera terbang di depan peluru atau pesawat, melihat ke belakang: benda itu dan penembaknya di belakang · RK.depanMenoleh({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Lawan di cermin kokpit | `cerminKokpit` | dipakai 1 adegan (052), juri S 2,0 E 1,0, user 2,0, gabungan 2,0 · Kamera dekat sekali ke cermin di bingkai kanopi; yang terlihat di cermin adalah pengejar di belakang. Cermin pantul dipasang di episode · RK.cerminKokpit({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Lensa di tanah, benda lewat di atasnya | `lensaTanah` | dipakai 10 adegan (044, 045, 047, 053), juri S 1,6 E 1,9, user 1,0, gabungan 1,2 · Kamera ditanam di tanah, salju, air, atau landasan, menengadah: rantai tank, kolong truk, sepatu bot, atau roda pesawat lewat di atas lensa · RK.lensaTanah({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Lewat celah atau lubang | `lewatCelah` | dipakai 15 adegan (041, 044, 045, 046, 047, 048, 049, 050, 051), juri S 1,8 E 1,8, user 1,1, gabungan 1,3 · Kamera tepat di balik celah intip, jari-jari roda, lubang pintu, palka, atau laci: bingkai gelap di tepi, yang dilihat di tengah · RK.lewatCelah({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Lewat lingkaran bidikan lawan | `lewatBidikan` | dipakai 2 adegan (052), juri S 2,0 E 1,5, user 2,0, gabungan 2,0 · Kamera di mata penembak lawan, sasaran bergoyang di dalam lingkaran bidik lalu masuk ke tengah. Cincin bidik dipasang di episode · RK.lewatBidikan({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Menempel di belakang benda yang melaju | `ikutBelakang` | dipakai 9 adegan (039, 041, 042, 046, 047, 048, 051, 052), juri S 1,4 E 1,4, user 1,4, gabungan 1,4 · Kamera menempel tepat di belakang torpedo, peluru, bom, atau burung; dunia lewat, benda itu tetap di tengah sampai kena · RK.ikutBelakang({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Menunggang laras, melihat balik ke awak | `tungganLaras` | dipakai 4 adegan (043, 044, 046, 048), juri S 2,0 E 1,8, user 1,0, gabungan 1,3 · Kamera di atas ujung laras atau ujung benda, menghadap ke belakang: laras memanjang ke awaknya yang membidik · RK.tungganLaras({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Menyusuri laras dari moncong ke muka penembak | `susurLaras` | dipakai 2 adegan (044, 047), juri S 1,0 E 1,5, user 1,0, gabungan 1,0 · Kamera mulai di depan moncong, bergeser menyusuri laras sampai muka penembak di ujungnya · RK.susurLaras({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Muka di balik kaca jarum | `balikKaca` | dipakai 3 adegan (043, 046, 053), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kamera di balik kaca alat ukur: jarum dan angka besar di depan, muka orang yang membacanya di belakang · RK.balikKaca({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Mundur dari detail sampai semuanya terlihat | `mundurUngkap` | dipakai 7 adegan (041, 044, 045, 052, 053), juri S 1,3 E 1,5, user 1,1, gabungan 1,2 · Mulai dari detail kecil memenuhi layar (kabel bom, muka di jendela), mundur terus sampai keadaan besarnya terungkap · RK.mundurUngkap({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Naik lurus dari bawah | `naikLurus` | dipakai 3 adegan (039, 044), juri S 1,5 E 2,0, user 1,3, gabungan 1,4 · Kamera naik tegak dari satu titik (lubang, menara), terus menatap titik itu sampai keadaan di sekelilingnya terlihat · RK.naikLurus({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Potongan: dalam dan luar sekaligus | `potongan` | dipakai 4 adegan (041, 045, 047, 050), juri S 1,7 E 1,7, user 1,3, gabungan 1,4 · Kamera tegak lurus ke bidang potong (dinding tank, tangki kapal): luar kena tembak, dalam orangnya selamat · RK.potongan({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Tegak lurus dari atas | `tegakLurus` | dipakai 8 adegan (043, 045, 046, 048, 049, 050, 053), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Kamera tepat di atas, menghadap lurus ke bawah: bentuk dan bayangan benda masuk pas ke tempatnya (dok, geladak, lingkaran jejak) · RK.tegakLurus({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |
| Turun menembus geladak | `turunMenembus` | dipakai 1 adegan (041), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera turun lurus menembus geladak atau atap ke ruang di bawahnya (tangki, palka, ruang mesin), lalu mendatar · RK.turunMenembus({…}) | `motion/kit/resep-kamera.js` | main +4 cabang · disetujui user (27 Des) |

## Resep suasana (cahaya, cuaca, warna, bunyi latar)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Di bawah laut | `bawah-laut` | dipakai 10 adegan (046, 050), juri S 1,6 E 1,8, user 1,0, gabungan 1,2 · Biru hijau pekat, sinar dari permukaan, salju laut melayang. Kapal selam berburu, torpedo di air · RS.pakai('bawah-laut') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Di dalam badan pesawat | `kabin-pesawat` | dipakai 8 adegan (042, 053), juri S 1,6 E 1,6, user 1,4, gabungan 1,4 · Ruang rusuk logam, sinar matahari masuk dari jendela samping. Penembak, juru foto, penumpang · RS.pakai('kabin-pesawat') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Fajar di laut | `fajar-laut` | dipakai 1 adegan (045), juri S 2,0 E 1,0, user 1,0, gabungan 1,3 · Langit biru pucat ke jingga di cakrawala, cahaya rendah dari depan. Pagi sesudah malam yang panjang · RS.pakai('fajar-laut') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Fajar di padang | `padang-fajar` | dipakai 1 adegan (047), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Cakrawala jingga, kabut pagi tebal, matahari rendah di belakang benda. Sebelum serangan · RS.pakai('padang-fajar') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Geladak terbakar | `geladak-terbakar` | dipakai 7 adegan (043), juri S 1,6 E 1,7, user 1,0, gabungan 1,2 · Siang kelabu tembaga, asap hitam mengepul, api di geladak. Kapal kena tembak · RS.pakai('geladak-terbakar') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Kabut hutan tempur | `kabut-hutan` | dipakai 6 adegan (039), belum dinilai juri, user 2,0, gabungan 2,0 · Kelabu cokelat, kabut tebal rendah di antara pohon, matahari pucat. Hutan Argonne, terkepung · RS.pakai('kabut-hutan') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Kokpit di udara | `kokpit` | dipakai 7 adegan (052), juri S 1,7 E 1,0, user 2,0, gabungan 1,9 · Langit tinggi, cahaya dari depan atas masuk kaca, isi lembut di panel. Mata pilot, cermin, bidikan · RS.pakai('kokpit') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Lampu darurat merah | `darurat-merah` | dipakai 2 adegan (050), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Hampir hitam, satu lampu merah redup, kabut tebal. Kapal selam karam, ruang gelap tanpa listrik · RS.pakai('darurat-merah') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Landasan siang | `landasan` | dipakai 3 adegan (042, 048), juri S 1,0 E 2,0, user 1,3, gabungan 1,2 · Biru muda, cahaya keras, kabut tipis di landasan. Pesawat lepas landas, pangkalan pulau · RS.pakai('landasan') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Langit tinggi | `langit-tinggi` | dipakai 21 adegan (042, 051, 052), juri S 1,7 E 1,8, user 1,7, gabungan 1,7 · Biru dalam di atas awan, cahaya keras, kabut nyaris tidak ada. Pesawat di ketinggian 7.000 m · RS.pakai('langit-tinggi') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Laut kelabu, langit mendung | `kelabu-laut` | dipakai 18 adegan (043, 053), juri S 1,6 E 1,8, user 1,0, gabungan 1,2 · Awan rendah, cahaya datar dingin, laut gelap. Pertempuran laut yang berat, hujan badai · RS.pakai('kelabu-laut') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Lorong batu terang | `ruang-batu` | dipakai 7 adegan (051), juri S 1,4 E 1,9, user 1,0, gabungan 1,1 · Dinding kelabu pucat, cahaya dari atas, kabut nyaris tidak ada. Penjara, lorong benteng · RS.pakai('ruang-batu') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Malam di laut | `malam-laut` | dipakai 23 adegan (045, 049, 050), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Hampir hitam biru, bulan dingin dari samping, laut memantul samar. Menyusup malam, kapal selam di permukaan · RS.pakai('malam-laut') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Malam di padang | `malam-padang` | dipakai 2 adegan (047), juri S 1,5 E 2,0, user 1,0, gabungan 1,2 · Biru gelap, bulan pucat dari samping rendah. Zeni menyelinap, ledakan malam terlihat terang · RS.pakai('malam-padang') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Padang siang terang | `padang-siang` | dipakai 19 adegan (047), juri S 1,5 E 1,7, user 1,0, gabungan 1,2 · Langit biru, ladang hijau, kabut tipis di kejauhan. Tank di jalan, pertempuran terbuka · RS.pakai('padang-siang') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Pantai tropis siang | `pantai-tropis` | dipakai 9 adegan (048), juri S 1,3 E 1,8, user 1,0, gabungan 1,1 · Biru tajam, cakrawala putih, matahari tinggi. Pulau, pantai pendaratan · RS.pakai('pantai-tropis') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Ruang kantor lampu kuning | `kantor-lampu` | dipakai 2 adegan (049), juri S 1,0 E 2,0, user 1,0, gabungan 1,0 · Cokelat gelap, lampu meja hangat, kabut tipis. Membaca dokumen, ruang komandan · RS.pakai('kantor-lampu') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Ruang kapal kemasukan air | `ruang-banjir` | dipakai 12 adegan (041, 049), juri S 1,7 E 1,5, user 1,1, gabungan 1,3 · Gelap hijau kehitaman, senter dan cahaya dari palka, air naik. Mengambil buku sandi sebelum tenggelam · RS.pakai('ruang-banjir') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Ruang kendali kapal selam | `ruang-kapal-selam` | dipakai 11 adegan (046, 050), juri S 1,5 E 1,5, user 1,0, gabungan 1,2 · Gelap kelabu dingin, cahaya putih dari lampu atas, kabut rapat. Periskop, jarum, juru torpedo · RS.pakai('ruang-kapal-selam') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Salju siang kelabu | `salju-siang` | dipakai 13 adegan (044), juri S 1,5 E 1,8, user 1,0, gabungan 1,2 · Langit putih kelabu, salju turun, cahaya datar. Ladang salju, hutan cemara musim dingin · RS.pakai('salju-siang') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Salju terang tinggi | `salju-terang` | dipakai 8 adegan (051), juri S 1,4 E 1,8, user 1,0, gabungan 1,1 · Biru jernih, salju berkilau, matahari rendah keemasan. Terbang rendah di atas desa salju · RS.pakai('salju-terang') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Senja di salju | `salju-senja` | dipakai 5 adegan (044), juri S 1,4 E 1,6, user 1,0, gabungan 1,1 · Biru tua ke jingga merah di cakrawala, matahari hampir tenggelam. Pertahanan terakhir sebelum gelap · RS.pakai('salju-senja') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Siang cerah di laut | `siang-laut` | dipakai 19 adegan (041, 048, 052), juri S 1,6 E 1,8, user 1,6, gabungan 1,6 · Langit biru tua, cakrawala terang, laut bergelombang. Konvoi, kapal berlayar, serangan udara siang · RS.pakai('siang-laut') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Sore keemasan | `sore-emas` | dipakai 4 adegan (041, 043, 053), juri S 1,3 E 1,7, user 1,3, gabungan 1,3 · Matahari rendah jingga dari samping, bayangan panjang. Pulang, selamat, penutup yang lega · RS.pakai('sore-emas') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |
| Tabir asap keemasan | `tabir-asap` | dipakai 1 adegan (043), juri S 2,0 E 2,0, user 1,0, gabungan 1,3 · Kabut kuning kecokelatan menelan kapal, matahari tembus samar. Kapal bersembunyi di asap · RS.pakai('tabir-asap') | `motion/kit/resep-suasana.js` | main +4 cabang · disetujui user (27 Des) |

## Benda 3D (GLB)

4279 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Rudal | 429 | `rudal-antarbenua-16-roda-97`, `rudal-antarbenua-18-roda-23`, `rudal-antarbenua-22-roda-22`, `rudal-antarbenua-baja-59` |
| Kapal | 399 | `kapal-penabrak-dok-42-remuk`, `kapal-penabrak-dok-42`, `kapal-selam-inggris-43`, `kapal-bantalan-patroli-rawa-66` |
| Senapan | 243 | `senapan-alur-inggris-00`, `senapan-antimateriel-20mm-98`, `senapan-antimateriel-azerbaijan-08`, `senapan-antimateriel-prancis-93` |
| Tank | 234 | `tank-pendamping-13`, `tank`, `tank-amfibi-pelampung-42`, `tank-anak-benua-01` |
| Jet | 187 | `jet-anggun-dua-awak-58`, `jet-badai-gurun-52`, `jet-bangau-14`, `jet-bangau-85` |
| Meriam | 177 | `meriam-jip-amerika-17`, `meriam-truk-belanda-93`, `meriam-truk-korea-18`, `meriam-truk-india-21` |
| Drone | 141 | `drone-dua-baling-21`, `drone-dua-turboprop-19`, `drone-kanard-08`, `drone-raksasa-eropa-27` |
| Barang kecil | 108 | `barang-amplop-surat-klasik`, `barang-amunisi`, `barang-bak-mandi-enamel`, `barang-bangku` |
| Helikopter | 105 | `heli-autogiro-34`, `heli-layang-kapal-selam-42`, `heli`, `heli-angkut-68` |
| Pistol | 102 | `pistol-batu-api`, `pistol-rusia-96`, `pistol-gelombang-97`, `pistol-dinas-11` |
| Pesawat pemburu | 101 | `pemburu-amuk-laut-47`, `pemburu-anak-anjing-16`, `pemburu-anak-panah-44`, `pemburu-anjing-italia-43` |
| Peluncur | 93 | `peluncur-roket-sekali-pakai-43`, `peluncur-motor-pemburu-selam-41`, `peluncur-motor-serbu-42`, `peluncur-roket-40-63` |
| Bom | 86 | `bom-100kg-indonesia-12`, `bom-250kg-39`, `bom-landasan-77`, `bom-atom-gemuk-45` |
| Howitzer | 82 | `howitzer-singapura-93`, `howitzer-lapangan-42`, `howitzer-berat-79`, `howitzer-berat` |
| Panser | 76 | `panser-angkut-kecil-50`, `panser-tempur-india-14`, `panser-angkut-meriam-83`, `panser-amfibi-marinir-20` |
| Kendaraan | 72 | `kendaraan-antiranjau-timur-14`, `kendaraan-antiranjau-afrika-96`, `kendaraan-antiranjau-rusia-19`, `kendaraan-antiranjau-turki-19` |
| Pesawat pengebom | 72 | `pengebom-cerutu-41`, `pengebom-baling-ganda-81`, `pengebom-benteng-43`, `pengebom-benteng-patah-43` |
| Fregat | 64 | `fregat-antiselam-ombak-60`, `fregat-kotak-panjang-77`, `fregat-bola-08`, `fregat-haluan-ganda-22` |
| Mobil | 60 | `mobil-angkut-senjata-42`, `mobil-intai-inggris-52`, `mobil-intai-inggris-73`, `mobil-intai-inggris-40` |
| Angkut | 56 | `angkut-cerutu-turboprop-57`, `angkut-dua-baling-54`, `angkut-dua-geladak-55`, `angkut-dua-tingkat-52` |
| Truk | 53 | `truk-raksasa-roda-delapan-rusia-04`, `truk`, `truk-30`, `truk-ambulans-inggris-40` |
| Radar | 50 | `radar-terbang-balok-06`, `radar-terbang-piringan-84`, `radar-terbang-piringan-15`, `radar-terbang-gemuk-24` |
| Torpedo | 47 | `torpedo-perut-besar-43`, `torpedo-sayap-ganda-39`, `torpedo-tiga-awak-41`, `torpedo` |
| Barang genggam | 45 | `genggam-bambu-runcing`, `genggam-bendera-polos`, `genggam-bola`, `genggam-boneka` |
| Penjelajah | 44 | `penjelajah-antiselam-cerobong-besar-73`, `penjelajah-antiselam-menara-piramida-69`, `penjelajah-antiudara-tepi-meriam-72`, `penjelajah-berat-belang-tajam-43` |
| Ranjau | 41 | `ranjau-antitank-62`, `ranjau-antitank-amerika-53`, `ranjau-antitank-ring-jepang-33`, `ranjau-antitank-soviet-46` |
| Mortir | 37 | `mortir-raksasa-14`, `mortir`, `mortir-berat-soviet-49`, `mortir-batalion-soviet-37` |
| Perabot | 34 | `perabot-arsip`, `perabot-dudukan-kapal-museum`, `perabot-gantungan`, `perabot-jam-dinding` |
| Fasad | 32 | `fasad-adobe`, `fasad-adobe2`, `fasad-amerika50`, `fasad-amerika50b` |
| Pelontar | 30 | `pelontar-tabung-tanam-inggris-17`, `pelontar-pemberat-raksasa`, `pelontar-batu-romawi`, `pelontar-bom-laut-42` |
| Ruang | 30 | `ruang-kapal-anjungan-42`, `ruang-kapal-anjungan-modern-15`, `ruang-kapal-geladak-meriam-05`, `ruang-kapal-hanggar-43` |
| Peluru | 26 | `peluru-kaliber-kecil`, `peluru-meriam-57`, `peluru-5inci-41`, `peluru-meriam-5inci-51` |
| Granat | 25 | `granat-antitank-50`, `granat-asap-42`, `granat-asap-putih-59`, `granat-bakelit-40` |
| Pengangkut | 25 | `pengangkut-amfibi-72`, `pengangkut-berat-menara-anjing-90`, `pengangkut-kotak-perisai-66`, `pengangkut-menara-geser-66` |
| Penghancur | 24 | `penghancur-tank-terjun-05`, `penghancur-tank-baji-65`, `penghancur-tank-terbuka-43`, `penghancur-tank-terbuka-gurun-42` |
| Roket | 24 | `roket-atom-rel-53`, `roket-komando`, `roket-laut-kapal-selam-65`, `roket-mysore-gerobak-bambu-1792` |
| Jip | 23 | `jip-40`, `jip-amerika-60`, `jip-timur-65`, `jip-prancis-81` |
| Korvet | 21 | `korvet-antiselam-81`, `korvet-antiselam-badan-x-14`, `korvet-antiselam-lebar-70`, `korvet-enam-tabung-rudal-69` |
| Pedang | 20 | `pedang-berluk-moro`, `pedang-cakram-india`, `pedang-dua-tangan-raksasa`, `pedang-dua-tangan-skotlandia` |
| Perahu | 20 | `perahu-cepat-roket-84`, `perahu-karet-serbu-85`, `perahu-karet-tempur-98`, `perahu-kora-kora-maluku-00` |
| Karabin | 19 | `karabin-bayonet-lipat-45`, `karabin-bayonet-samping-44`, `karabin-selubung-88`, `karabin-hutan-44` |
| Gedung | 18 | `gedung-bengkel-kereta-klasik`, `gedung-bletchley-park`, `gedung-deco`, `gedung-gudang-kilang-la42` |
| Mr | 18 | `mr-019-0`, `mr-020-0`, `mr-021-0`, `mr-022-0` |
| Perusak | 18 | `perusak-satu-cerobong-armada-39`, `perusak-kubah-haluan-berat-42`, `perusak-cerobong-besar-laut-tengah-38`, `perusak-darurat-cerobong-pisah-44` |
| Latih | 17 | `latih-aerobatik-soviet-76`, `latih-cukiu-45`, `latih-kedok-benjol-46`, `latih-komposit-13` |
| Serang | 17 | `serang-serbaguna-65`, `serang-ekor-t-75`, `serang-lapis-baja-43`, `serang-dua-ekor-68` |
| Patroli | 16 | `patroli-laut-baling-68`, `patroli-laut-baling-jet-55`, `patroli-laut-baling-lawan-57`, `patroli-laut-dua-baling-08` |
| Pengintai | 16 | `pengintai-cepat-dinah-41`, `pengintai-dua-kipas-12`, `pengintai-empat-baling-kano-69`, `pengintai-hutan-antena-84` |
| Helikopter serang | 13 | `heli-serang-pemburu-tank-84`, `heli-serang-berundak-14`, `heli-serang-gurun-99`, `heli-serang-paruh-12` |
| Tombak | 13 | `tombak-api`, `tombak-bilah-lengkung-jepang`, `tombak-bulan-sabit-guandao`, `tombak-kapak` |
| Kapal selam lama | 12 | `kapal-selam-armada-42`, `kapal-selam-minyak-10`, `kapal-selam-jelajah-dua-meriam-18`, `kapal-selam-listrik-44` |
| Kapal selam Perang Dingin | 12 | `batiskaf-laut-dalam-53`, `kapal-selam-serang-kecil-80`, `kapal-selam-diesel-jelajah-57`, `kapal-selam-diesel-senyap-80` |
| Kapal tempur dan penjelajah | 12 | `kapal-tempur-belang-42`, `kapal-tempur-besar-40`, `kapal-tempur-cepat-43`, `kapal-tempur-jelajah-20` |
| Menara | 11 | `menara-bambu`, `menara-jaga-kayu`, `menara-jam-pesisir-klasik`, `menara-kontrol` |
| Motor | 10 | `motor-sespan-timur-57`, `motor-sespan-jerman-41`, `motor-gandeng`, `motor-kurir-amerika-42` |
| Pos | 10 | `pos-komando-rantai-63`, `pos-pendengar-selam-43`, `pos-komando-terbang-89`, `pos-dengar-selam-43` |
| Revolver | 10 | `revolver-dinas-95`, `revolver-prancis-92`, `revolver-geser-01`, `revolver-kaliber-besar-55` |
| Tanker | 10 | `tanker-dua-jet-11`, `tanker-dua-jet-19`, `tanker-empat-jet-57`, `tanker-jet-ekor-t-87` |
| 042 Old 666 | 9 | `foto-udara-pantai`, `pantai-bougainville-udara`, `kamera-foto-udara-42`, `landasan-karang-pasifik` |
| Peta | 9 | `peta-bougainville-43`, `peta-jawa-australia-42`, `peta-kejar-selam`, `peta-arafura-62` |
| 043 Johnston | 8 | `geladak-perusak-42`, `haluan-penjelajah-lepas`, `meriam-5inci-dek-42`, `penjelajah-haluan-putus-44` |
| Pengacau | 8 | `pengacau-drone-buggy-19`, `pengacau-jet-bisnis-24`, `pengacau-kereta-empat-papan-08`, `pengacau-piring-truk-13` |
| Robot | 8 | `robot-gendong-rantai-19`, `robot-jihandak-05`, `robot-penjinak-02`, `robot-serigala-25` |
| Traktor | 8 | `traktor-artileri-rantai-42`, `traktor-meriam-berat-inggris-37`, `traktor-meriam-inggris-39`, `traktor-meriam-38` |
| Laser | 7 | `laser-antidrone-22`, `laser-antidrone-truk-24`, `laser-antiroket-kontainer-25`, `laser-kapal-truk-25` |
| Penukik | 7 | `penukik-sayap-patah-40`, `penukik-kapal-induk-42`, `penukik-bersepatu-41`, `penukik-ekor-besar-43` |
| Penyembur | 7 | `penyembur-api-35`, `penyembur-api-41`, `penyembur-api-43`, `penyembur-api-jepang-40` |
| Pesawat | 7 | `pesawat`, `pesawat-kepala-negara-90`, `pesawat-layang-colditz-pajangan`, `pesawat-patroli-maritim` |
| Rumah | 7 | `rumah-hancur-eropa`, `rumah-kampung-terbakar`, `rumah-ladang`, `rumah-limasan-jawa` |
| Busur | 6 | `busur-lengkung-balik`, `busur-panah`, `busur-silang`, `busur-silang-berengkol` |
| Kapal induk | 6 | `kapal-induk-hanggar-38`, `kapal-induk-armada-43`, `kapal-induk-tertutup-38`, `kapal-induk-asia-41` |
| Kapal pendarat dan pembantu | 6 | `kapal-kargo-konvoi-42`, `kapal-pendarat-bak-42`, `kapal-pendarat-sedang-42`, `kapal-pendarat-tank-43` |
| Kokpit | 6 | `kokpit-pemburu-gemuk-43`, `kokpit-pengebom-42`, `kokpit-pengebom-42-hancur`, `kokpit-pengebom-hidung-kaca-45` |
| Pikap | 6 | `pikap`, `pikap-meriam-kembar`, `pikap-senapan-mesin`, `pikap-rudal-gurun-87` |
| Gatling | 5 | `gatling-roda-62`, `gatling-helikopter-soviet-73`, `gatling-listrik-63`, `gatling-mikro-66` |
| Gerbang | 5 | `gerbang-benteng-kayu`, `gerbang-dok-raksasa`, `gerbang-dok-raksasa-42`, `gerbang-dok-raksasa-hancur` |
| Gudang | 5 | `gudang-dermaga-42`, `gudang-ikan-inggris`, `gudang-ikan-islandia`, `gudang-pelabuhan` |
| Kapal perusak dan pengawal | 5 | `kapal-perusak-torpedo-28`, `kapal-perusak-42`, `kapal-perusak-suku-38`, `kapal-perusak-tua-22` |
| Lampu | 5 | `lampu-isyarat-42`, `lampu-jalan-kolonial`, `lampu-set-film-55`, `lampu-sorot` |
| Parit | 5 | `parit-belok`, `parit-belok-dalam-isi`, `parit-belok-isi`, `parit-gua` |
| Perisai | 5 | `perisai-bundar-yunani`, `perisai-kulit-zulu`, `perisai-lengkung-romawi`, `perisai-salawaku` |
| Setengah | 5 | `setengah-rantai`, `setengah-rantai-jerman-39`, `setengah-rantai-jerman-41`, `setengah-rantai-peti-roket-samping-40` |
| Tabung | 5 | `tabung-bom-kelelawar`, `tabung-meriam-20mm`, `tabung-bangalore-12`, `tabung-roket-19` |
| Alat | 4 | `alat-dengar-pesawat-35`, `alat-napas-44`, `alat-pemotong-jaring`, `alat-sadap` |
| Amfibi | 4 | `amfibi-jet-pemadam-98`, `amfibi-penolong-53`, `amfibi-sayap-camar-65`, `amfibi-penyelamat-17` |
| Intai | 4 | `intai-apung-ketapel-40`, `intai-apung-sayap-ganda-41`, `intai-apung-tiga-awak-41`, `intai-dua-pelampung-39` |
| Meja | 4 | `meja-paranormal`, `meja-pemecah-sandi-42`, `meja-peta-lapangan`, `meja-teh-dermaga-40` |
| Merpati | 4 | `merpati`, `merpati-pos`, `merpati-pos-terbang`, `merpati-terbang` |
| Pengamat | 4 | `pengamat-anjing-burung-50`, `pengamat-tarik-dorong-67`, `pengamat-ringan-43`, `pengamat-sipil-75` |
| Peti | 4 | `peti-dek-kayu-42`, `peti-granat`, `peti-peluru`, `peti-senjata` |
| Tembok | 4 | `tembok-atlantik`, `tembok-karung-lurus`, `tembok-penjara-jebol-44`, `tembok-roboh-bata` |
| Ayam | 3 | `ayam`, `ayam-beku`, `ayam-putih` |
| Belati | 3 | `belati-jarum-italia`, `belati-jepang`, `belati-tinju-india` |
| Benteng | 3 | `benteng-batu-kolonial`, `benteng-laut-dua-silinder-42`, `benteng-pagar-kayu` |
| Buggy | 3 | `buggy-ringan-09`, `buggy-gurun-91`, `buggy-serbu-ringan-amerika-13` |
| Derek | 3 | `derek-dermaga-42`, `derek-gantri`, `derek-pelabuhan` |
| Gada | 3 | `gada-bersirip`, `gada-bola-berduri`, `gada-parit-17` |
| Gerobak | 3 | `gerobak-motor-amerika-57`, `gerobak-panah-api-1451`, `gerobak-perbekalan` |
| Helikopter angkut pasukan | 3 | `heli-angkut-lima-bilah-18`, `heli-angkut-serbaguna-79`, `heli-pasukan-khusus-95` |
| Helm | 3 | `helm-baja-45`, `helm-baja-41`, `helm-tertutup-yunani` |
| Hidung | 3 | `hidung-merpati`, `hidung-pengebom-42`, `hidung-pengebom-42-pecah` |
| Jung | 3 | `jung-perang-badan-merah-00`, `jung-perang-bilah-61`, `jung-perang-nusantara-13` |
| Kota | 3 | `kota-benteng-malta`, `kota-lampu`, `kota-taksi` |
| Penyapu | 3 | `penyapu-ranjau-kayu-kecil-40`, `penyapu-ranjau-menyamar-pulau-42`, `penyapu-ranjau-rantai-pukul-97` |
| Rak | 3 | `rak-peluncur-drone-23`, `rak-peluru-5inci-41`, `rak-senapan` |
| Tangan | 3 | `tangan-pegang`, `tangan-tahan`, `tangan-tulis` |
| Telepon | 3 | `telepon-kapal`, `telepon-lapangan-43`, `telepon-lapangan-44` |
| Tenda | 3 | `tenda-bundar-kuno`, `tenda-komando`, `tenda-prajurit` |
| Tokoh dan senapan pahatan | 3 | `infantri-tripo`, `opa-badan`, `senapan-tripo` |
| Tongkang | 3 | `tongkang-dermaga-delapan-kaki-25`, `tongkang-jembatan-pantai-25`, `tongkang-sungai-pendarat-40` |
| Tribun | 3 | `tribun`, `tribun-stadion-1969`, `tribun-stadion-atap-1969` |
| Truk khusus | 3 | `jip-ambulans-amerika-85`, `truk-sendi-dua-badan-69`, `truk-gurun-prancis-67` |
| Balok | 2 | `balok-es`, `balok-paikrit` |
| Balon dan kapal udara | 2 | `balon-pengamat-16`, `kapal-udara-raksasa-15` |
| Bangkai | 2 | `bangkai-pengebom-41`, `bangkai-penukik-40` |
| Barak | 2 | `barak-bambu-45`, `barak-hancur-41` |
| Bayonet | 2 | `bayonet-jarum-segitiga`, `bayonet-pisau-98` |
| Bioskop | 2 | `bioskop-rialto`, `bioskop-layar-55` |
| Buldoser | 2 | `buldoser-lapis-baja-00`, `buldoser-tempur-mangkuk-86` |
| Cemara | 2 | `cemara-lituania`, `cemara-salju` |
| Dapur | 2 | `dapur-barak-43`, `dapur-lapangan` |
| Dermaga | 2 | `dermaga-apung-empat-kaki-44`, `dermaga-kayu` |
| Gagang | 2 | `gagang-telepon-43`, `gagang-telepon-kapal` |
| Gelombang | 2 | `gelombang-mikro-kereta-panel-23`, `gelombang-mikro-peti-kemas-piring-19` |
| Gerbong | 2 | `gerbong-meriam-lapis-baja-42`, `gerbong-pasukan-lapis-baja-42` |
| Glider | 2 | `glider-kayu-43`, `glider-serbu-43` |
| Golok | 2 | `golok`, `golok-besar-dadao` |
| Helikopter pengintai dan latih | 2 | `heli-pengintai-telur-66`, `heli-serbaguna-mungil-65` |
| Jam | 2 | `jam-dinding-selam-43`, `jam-tangan-45` |
| Jaring | 2 | `jaring-kamuflase`, `jaring-panjat-kapal-42` |
| Jembatan | 2 | `jembatan-hancur`, `jembatan-kayu-darurat` |
| Kamera | 2 | `kamera-film-55`, `kamera-peta-udara-40` |
| Kapak | 2 | `kapak-perang-berjanggut`, `kapak-perang-berkuda` |
| Kapal cepat dan patroli | 2 | `kapal-torpedo-cepat-41`, `kapal-torpedo-kayu-43` |
| Kapal induk modern | 2 | `kapal-induk-drone-loncatan-25`, `kapal-perusak-geladak-heli-09` |
| Kawah | 2 | `kawah-salju-45`, `kawah-ledakan` |
| Kawat | 2 | `kawat-berduri-gulung`, `kawat-berduri-tiang` |
| Kelelawar | 2 | `kelelawar`, `kelelawar-tidur` |
| Kotak | 2 | `kotak-peledak`, `kotak-peluru-terbakar-43` |
| Kursi | 2 | `kursi-lipat-lapangan`, `kursi-van` |
| Lembing | 2 | `lembing-lempar-afrika`, `lembing-romawi` |
| Lokomotif | 2 | `lokomotif-lapis-baja-42`, `lokomotif-uap` |
| Lorong | 2 | `lorong-pengebom-43`, `lorong-penjara-44` |
| Lubang | 2 | `lubang-keluar-selam-44`, `lubang-tembus-88` |
| Map | 2 | `map-rahasia`, `map-terbuka` |
| Pagar | 2 | `pagar-kayu-rusak`, `pagar-perbatasan` |
| Panel | 2 | `panel-baterai-selam-43`, `panel-tekanan-mesin` |
| Panjandrum | 2 | `panjandrum`, `panjandrum-3` |
| Papan | 2 | `papan-film-55`, `papan-permainan` |
| Peledak | 2 | `peledak-zeni-41`, `peledak-kendali-kabel-42` |
| Pendarat | 2 | `pendarat-meriam-sirip-44`, `pendarat-rantai-sirip-44` |
| Penjara | 2 | `penjara-amiens-44`, `penjara-amiens-44-jebol` |
| Pisau | 2 | `pisau-bengkok-nepal`, `pisau-komando-41` |
| Pohon | 2 | `pohon-gundul-salju`, `pohon-hangus` |
| Sekoci | 2 | `sekoci-kapal-perusak-42`, `sekoci-pendarat-asia-37` |
| Sepeda | 2 | `sepeda-infanteri-jepang-41`, `sepeda-lipat-payung-42` |
| Tangga | 2 | `tangga-naik-kapal-42`, `tangga-pesawat` |
| Terowongan | 2 | `terowongan`, `terowongan-industri-lengkung` |
| 043 USS Johnston | 1 | `rakit-penolong-44` |
| Ambulans | 1 | `ambulans-lapangan` |
| Amunisi | 1 | `amunisi-cerdas-drone-15` |
| Anjing | 1 | `anjing-jaga` |
| Anjungan | 1 | `anjungan-selam-armada-44` |
| Api | 1 | `api-unggun-kamp` |
| Atol | 1 | `atol-wake-udara` |
| Badik | 1 | `badik` |
| Birch | 1 | `birch-lituania` |
| Blok | 1 | `blok-peledak-plastik-60` |
| Bola | 1 | `bola-meriam-tumpuk` |
| Bolder | 1 | `bolder-tarik-kapal` |
| Bombard | 1 | `bombard-raksasa-abad-15` |
| Botol | 1 | `botol-bakar-39` |
| Buku | 1 | `buku-sandi-42` |
| Bumerang | 1 | `bumerang-berburu` |
| Bundel | 1 | `bundel-buku-sandi-42` |
| Bunker | 1 | `bunker-beton-kecil` |
| Cabang | 1 | `cabang` |
| Capit | 1 | `capit` |
| Celurit | 1 | `celurit` |
| Dahan | 1 | `dahan-potong-42` |
| Dalam | 1 | `dalam-menara-kv-41` |
| Deretan | 1 | `deretan-magasin-senapan` |
| Detektor | 1 | `detektor-ranjau` |
| Dok | 1 | `dok-kering-raksasa` |
| Drone multirotor dan heli | 1 | `drone-heli-kapal-25` |
| Ekranoplan | 1 | `ekranoplan` |
| Emu | 1 | `emu` |
| Gandeng | 1 | `gandeng-88` |
| Gardu | 1 | `gardu-ronda` |
| Geladak | 1 | `geladak-induk-75` |
| Gergaji | 1 | `gergaji` |
| Ghali | 1 | `ghali-nusantara-20` |
| Gigi | 1 | `gigi-naga` |
| Gores | 1 | `gores-pantul-50` |
| Gundukan | 1 | `gundukan-makam-41` |
| Hangar | 1 | `hangar` |
| Helikopter laut | 1 | `heli-laut-bilah-dayung-88` |
| Hulu | 1 | `hulu-ledak-banyak-86` |
| Ikan | 1 | `ikan-kod` |
| Ikat | 1 | `ikat-peledak-41` |
| Jala | 1 | `jala-panjat-62` |
| Jalan | 1 | `jalan-hutan-lituania` |
| Jebakan | 1 | `jebakan-bambu-runcing-65` |
| Jemuran | 1 | `jemuran-seragam` |
| Kabin | 1 | `kabin-kapal-pesiar-40` |
| Kaleng | 1 | `kaleng-cat-42` |
| Kano | 1 | `kano-perang-ukir-pasifik-69` |
| Kantong | 1 | `kantong-mesiu-5inci-41` |
| Kapal cepat dan patroli Perang Dingin | 1 | `kapal-terbang-rendah-angkut-79` |
| Kapal serbu dan pendarat modern | 1 | `kapal-angkut-katamaran-cepat-12` |
| Kasemat | 1 | `kasemat-meriam-pantai-42` |
| Kaset | 1 | `kaset` |
| Katana | 1 | `katana` |
| Kayak | 1 | `kayak-lipat-komando-54` |
| Kelewang | 1 | `kelewang-marsose-11` |
| Kendaraan antiranjau | 1 | `truk-lapis-baja-rusia-14` |
| Kerambit | 1 | `kerambit` |
| Keranjang | 1 | `keranjang-merpati` |
| Kerbau | 1 | `kerbau-lumpur` |
| Kereta | 1 | `kereta-tali-pembuka-jalan-88` |
| Kincir | 1 | `kincir-angin` |
| Klip | 1 | `klip-peluru-40` |
| Kompas | 1 | `kompas` |
| Kujang | 1 | `kujang` |
| Ladang | 1 | `ladang-salju-tepi-hutan` |
| Landak | 1 | `landak-baja` |
| Makam | 1 | `makam-tanpa-nama-41` |
| Mandau | 1 | `mandau` |
| Monoplane | 1 | `monoplane-kawat-15` |
| Mortir dan meriam ringan | 1 | `meriam-mortir-soviet-86` |
| Muatan | 1 | `muatan-beton-42` |
| Mulut | 1 | `mulut-tangki-minyak` |
| Nosel | 1 | `nosel-selang-api` |
| Panji | 1 | `panji-polos` |
| Pantai | 1 | `pantai-wake` |
| Parang | 1 | `parang` |
| Patung | 1 | `patung-sandi` |
| Pedati | 1 | `pedati-kerbau-45` |
| Pelampung | 1 | `pelampung-tali-44` |
| Pelantang | 1 | `pelantang-telinga-43` |
| Pembawa | 1 | `pembawa-peledak-kendali-radio-42` |
| Pemimpin | 1 | `pemimpin-perusak-biru-langit-39` |
| Pemutar | 1 | `pemutar-pita` |
| Penarik | 1 | `penarik-berat-soviet-60` |
| Penebar | 1 | `penebar-ranjau-roket-84` |
| Penembus | 1 | `penembus-ranjau-10` |
| Pengendus | 1 | `pengendus-nuklir-65` |
| Pengeras | 1 | `pengeras-suara` |
| Perintis | 1 | `perintis-rangka-kayu-09` |
| Periskop | 1 | `periskop` |
| Pinisi | 1 | `pinisi-bersenjata-46` |
| Pita | 1 | `pita-peluru-127-45` |
| Pondok | 1 | `pondok-pantai` |
| Pos kendali | 1 | `pos-kendali-drone-08` |
| Prototipe | 1 | `prototipe-es` |
| Proyektor | 1 | `proyektor-film-55` |
| Puing | 1 | `puing-tumpuk` |
| Radio | 1 | `radio-lapangan` |
| Ranjang | 1 | `ranjang-lapangan` |
| Rencong | 1 | `rencong` |
| Rintangan | 1 | `rintangan-bambu-runcing` |
| Rudal serang darat & antikapal | 1 | `rudal-jelajah-mini-israel-99` |
| Rumpun | 1 | `rumpun-katup-dek` |
| Sabuk | 1 | `sabuk-peluru-127` |
| Sedan | 1 | `sedan-30` |
| Sel | 1 | `sel-penjara-44` |
| Selongsong | 1 | `selongsong-senapan-berat-45` |
| Semak | 1 | `semak-lituania` |
| Senter | 1 | `senter-42` |
| Serbaguna | 1 | `serbaguna-gelatik-64` |
| Sewar | 1 | `sewar` |
| Silo | 1 | `silo-roket` |
| Sloop | 1 | `sloop-pemburu-tiga-kubah-39` |
| Suar | 1 | `suar-parasut-62` |
| Sumpit | 1 | `sumpit-dayak` |
| Surat | 1 | `surat-minta-tolong-75` |
| Tameng | 1 | `tameng-huru-hara` |
| Tanaman | 1 | `tanaman-jagung-dewasa` |
| Tandu | 1 | `tandu-lapangan` |
| Tangki | 1 | `tangki-bbm` |
| Tas | 1 | `tas-peledak-44` |
| Tempat | 1 | `tempat-cukur-45` |
| Tempur | 1 | `tempur-dua-cerobong-44` |
| Tender | 1 | `tender-uap` |
| Tepi | 1 | `tepi-sungai-loire` |
| Terminal | 1 | `terminal-satelit-lapangan-05` |
| Tiang | 1 | `tiang-bendera` |
| Titian | 1 | `titian-pipa-dek` |
| Tnt | 1 | `tnt-tali-peledak` |
| Truk angkut modern | 1 | `truk-soviet-roda-enam-66` |
| Tugu | 1 | `tugu-pal-putih` |
| Tumbuk | 1 | `tumbuk-lada` |
| Tumpukan | 1 | `tumpukan-ransum` |
| Tunggul | 1 | `tunggul-pecah` |
| Ukiran | 1 | `ukiran-elang` |
| Van | 1 | `van` |
| Wadah | 1 | `wadah-bom-landasan-85` |
| Wahana | 1 | `wahana-modul-bulan` |
| Wedhung | 1 | `wedhung` |
| Zeni & jihandak | 1 | `robot-angkut-roda-delapan-18` |

## Komponen interior (isi-*)

105 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Komponen interior | 105 | `isi-aki`, `isi-antena-piring`, `isi-baling-lipat`, `isi-bangku-dayung` |

## Tokoh dan karakter stok

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 20 tokoh siap pakai (YTOrangTripo) | Bapak kampung | `bapak` | YTOrangTripo tokoh 'bapak' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Baret | `baret` | YTOrangTripo tokoh 'baret' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Buruh pabrik | `buruh` | YTOrangTripo tokoh 'buruh' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Infantri | `infantri` | YTOrangTripo tokoh 'infantri' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Inggris | `inggris` | YTOrangTripo tokoh 'inggris' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Insinyur | `insinyur` | YTOrangTripo tokoh 'insinyur' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Laksamana | `laksamana` | YTOrangTripo tokoh 'laksamana' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Mekanik perempuan | `mekanik` | YTOrangTripo tokoh 'mekanik' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nelayan | `nelayan` | YTOrangTripo tokoh 'nelayan' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nona kota | `nona` | YTOrangTripo tokoh 'nona' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejabat berjas | `pejabat` | YTOrangTripo tokoh 'pejabat' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang | `pejuang` | YTOrangTripo tokoh 'pejuang' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang perempuan | `pejuangwati` | YTOrangTripo tokoh 'pejuangwati' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penerbang | `penerbang` | YTOrangTripo tokoh 'penerbang' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penyandi | `penyandi` | YTOrangTripo tokoh 'penyandi' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira | `perwira` | YTOrangTripo tokoh 'perwira' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira Blok Timur | `soviet` | YTOrangTripo tokoh 'soviet' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani ladang | `petani` | YTOrangTripo tokoh 'petani' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani padi | `capingan` | YTOrangTripo tokoh 'capingan' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Profesor | `profesor` | YTOrangTripo tokoh 'profesor' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Seniman | `seniman` | YTOrangTripo tokoh 'seniman' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Sultan | `sultan` | YTOrangTripo tokoh 'sultan' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Turis | `turis` | YTOrangTripo tokoh 'turis' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Wartawan | `wartawan` | YTOrangTripo tokoh 'wartawan' | `engine/orang-tripo.js` | main +26 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Anak kecil | `anak` | YTOrangTambahan.TOKOH['anak'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Astronot | `astronot` | YTOrangTambahan.TOKOH['astronot'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Awak tank | `awakTank` | YTOrangTambahan.TOKOH['awakTank'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Dokter gigi | `dokterGigi` | YTOrangTambahan.TOKOH['dokterGigi'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Fotografer | `fotografer` | YTOrangTambahan.TOKOH['fotografer'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nakhoda kapal | `nakhoda` | YTOrangTambahan.TOKOH['nakhoda'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nenek | `nenek` | YTOrangTambahan.TOKOH['nenek'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pasukan khusus | `pasukanKhusus` | YTOrangTambahan.TOKOH['pasukanKhusus'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pedagang Inggris abad ke-17 | `saudagar` | YTOrangTambahan.TOKOH['saudagar'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pejuang Amerika 1775 | `milisi` | YTOrangTambahan.TOKOH['milisi'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut asing | `pelautAsing` | YTOrangTambahan.TOKOH['pelautAsing'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Belanda abad ke-17 | `pelautVoc` | YTOrangTambahan.TOKOH['pelautVoc'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Indonesia | `pelautIndonesia` | YTOrangTambahan.TOKOH['pelautIndonesia'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Penjaga penjara Jerman | `penjaga` | YTOrangTambahan.TOKOH['penjaga'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Raja Swedia | `raja` | YTOrangTambahan.TOKOH['raja'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Teknisi radio | `teknisi` | YTOrangTambahan.TOKOH['teknisi'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Australia | `australia` | YTOrangTambahan.TOKOH['australia'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Belanda 1949 | `belanda49` | YTOrangTambahan.TOKOH['belanda49'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Vietnam 1960-an | `vietnam` | YTOrangTambahan.TOKOH['vietnam'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Warga Banda | `wargaBanda` | YTOrangTambahan.TOKOH['wargaBanda'] | `engine/orang-tambahan.js` | main +25 cabang · stok karakter, disetujui user |
| peran di pasukan perang | Peran pasukan: juru radio | `peran-radio` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pemimpin regu | `peran-pemimpin` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengangkut | `peran-pengangkut` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengintai | `peran-pengintai` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: penjaga malam | `peran-lentera` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: petugas medis | `peran-medis` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: terluka | `peran-terluka` |  | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |

## Pasukan perang

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Gerilyawan rimba (1960-an) | `gerilyaRimba` | pasukanPerang('gerilyaRimba') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri abu 1918 (1918) | `jerman18` | pasukanPerang('jerman18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri Amerika (1944) | `amerika44` | pasukanPerang('amerika44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri Amerika 1918 (1918) | `amerika18` | pasukanPerang('amerika18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri Amerika Vietnam (1968) | `amerika68` | pasukanPerang('amerika68') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri helm berduri (1914) | `jerman14` | pasukanPerang('jerman14') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri helm piring (1916 / 1940) | `inggris16` | pasukanPerang('inggris16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri jas hijau (1812) | `grenadierHijau` | pasukanPerang('grenadierHijau') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri Jepang (1942) | `jepang42` | pasukanPerang('jepang42') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri Jerman (1944) | `jerman44` | pasukanPerang('jerman44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri mantel biru (1916) | `prancis16` | pasukanPerang('prancis16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Infanteri topi tabung (1812) | `grenadier` | pasukanPerang('grenadier') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Laskar Nusantara (abad ke-19) | `laskarNusantara` | pasukanPerang('laskarNusantara') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Laskar rakyat (1945–1949) | `laskar45` | pasukanPerang('laskar45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Pasukan musim dingin (1942) | `sovietDingin` | pasukanPerang('sovietDingin') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Pejuang bawah tanah Eropa (1943) | `partisan` | pasukanPerang('partisan') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Pejuang pegunungan (1980-an) | `pejuangGunung` | pasukanPerang('pejuangGunung') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Pengawal istana Zanzibar (1896) | `pengawalIstana` | pasukanPerang('pengawalIstana') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Prajurit topi lebar (1915–1945) | `anzac` | pasukanPerang('anzac') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Serdadu Hindia Belanda (1900-an) | `kolonial` | pasukanPerang('kolonial') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Serdadu jas merah (1775) | `jasMerah` | pasukanPerang('jasMerah') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Serdadu kompeni (abad ke-17) | `kompeni` | pasukanPerang('kompeni') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara Belanda (1947–1949) | `belandaKnil` | pasukanPerang('belandaKnil') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara gurun modern (2000-an) | `gurunModern` | pasukanPerang('gurunModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara hutan modern (1980–sekarang) | `rimbaModern` | pasukanPerang('rimbaModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara jas biru (1776) | `kontinental` | pasukanPerang('kontinental') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara Merah (1943) | `soviet43` | pasukanPerang('soviet43') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |
| Tentara republik (1947–1949) | `tentara45` | pasukanPerang('tentara45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +25 cabang · belum disetujui user |

## Tentara racikan episode

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 039-lost-battalion | amerika18-10 a9 (039-lost-battalion) | `039:a9` | resep amerika18-10 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-11 u1 (039-lost-battalion) | `039:u1` | resep amerika18-11, diubah: topi ransel · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-2 a1 (039-lost-battalion) | `039:a1` | resep amerika18-2 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-3 a2 (039-lost-battalion) | `039:a2` | resep amerika18-3 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-4 a3 (039-lost-battalion) | `039:a3` | resep amerika18-4 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-5 a4 (039-lost-battalion) | `039:a4` | resep amerika18-5 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-6 a6 (039-lost-battalion) | `039:a6` | resep amerika18-6 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-7 a5 (039-lost-battalion) | `039:a5` | resep amerika18-7 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-8 a7 (039-lost-battalion) | `039:a7` | resep amerika18-8 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | amerika18-9 a8 (039-lost-battalion) | `039:a8` | resep amerika18-9 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | jerman18-1 j1 (039-lost-battalion) | `039:j1` | resep jerman18-1 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | jerman18-2 j2 (039-lost-battalion) | `039:j2` | resep jerman18-2 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 039-lost-battalion | jerman18-3 j3 (039-lost-battalion) | `039:j3` | resep jerman18-3 · salin dari motion/episodes/039-lost-battalion/tentara.json | `motion/episodes/039-lost-battalion/tentara.json` | main +25 cabang |
| 041-tanker-ohio | anak m4 (041-tanker-ohio) | `041:m4` | resep anak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | anak w4 (041-tanker-ohio) | `041:w4` | resep anak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | bapak w6 (041-tanker-ohio) | `041:w6` | resep bapak · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | buruh m1 (041-tanker-ohio) | `041:m1` | resep buruh · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +25 cabang |
| 041-tanker-ohio | buruh w2 (041-tanker-ohio) | `041:w2` | resep buruh · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | inggris b1 (041-tanker-ohio) | `041:b1` | resep inggris · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | inggris-2 b2 (041-tanker-ohio) | `041:b2` | resep inggris-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | inggris-3 b3 (041-tanker-ohio) | `041:b3` | resep inggris-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | laksamana c1 (041-tanker-ohio) | `041:c1` | resep laksamana · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nelayan m3 (041-tanker-ohio) | `041:m3` | resep nelayan · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | nelayan w1 (041-tanker-ohio) | `041:w1` | resep nelayan · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nenek m5 (041-tanker-ohio) | `041:m5` | resep nenek · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | nenek w5 (041-tanker-ohio) | `041:w5` | resep nenek · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | nona m2 (041-tanker-ohio) | `041:m2` | resep nona · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | nona w3 (041-tanker-ohio) | `041:w3` | resep nona · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing a1 (041-tanker-ohio) | `041:a1` | resep pelautAsing · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | pelautAsing p1 (041-tanker-ohio) | `041:p1` | resep pelautAsing · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-2 a2 (041-tanker-ohio) | `041:a2` | resep pelautAsing-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | pelautAsing-2 p2 (041-tanker-ohio) | `041:p2` | resep pelautAsing-2 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-3 a3 (041-tanker-ohio) | `041:a3` | resep pelautAsing-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | pelautAsing-3 p3 (041-tanker-ohio) | `041:p3` | resep pelautAsing-3 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | cabang claude/perang-041-048 |
| 041-tanker-ohio | pelautAsing-4 a4 (041-tanker-ohio) | `041:a4` | resep pelautAsing-4 · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 041-tanker-ohio | pelautIndonesia-4 n1 (041-tanker-ohio) | `041:n1` | resep pelautIndonesia-4, diubah: kulit · salin dari motion/episodes/041-tanker-ohio/tentara.json | `motion/episodes/041-tanker-ohio/tentara.json` | main +24 cabang |
| 042-old-666 | amerika44-1 m1 (042-old-666) | `042:m1` | resep amerika44-1 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | amerika44-2 m2 (042-old-666) | `042:m2` | resep amerika44-2 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | amerika44-3 m3 (042-old-666) | `042:m3` | resep amerika44-3 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | amerika44-4 m4 (042-old-666) | `042:m4` | resep amerika44-4 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | amerika44-8 t3 (042-old-666) | `042:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | jepang42-1 j1 (042-old-666) | `042:j1` | resep jepang42-1 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | jepang42-2 j2 (042-old-666) | `042:j2` | resep jepang42-2 · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang b (042-old-666) | `042:b` | resep penerbang, diubah: warnaTopi baju · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang bm (042-old-666) | `042:bm` | resep penerbang, diubah: kulit baju celana warnaTopi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang ft (042-old-666) | `042:ft` | resep penerbang, diubah: kulit rambut baju celana warnaTopi · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang g (042-old-666) | `042:g` | resep penerbang, diubah: warnaTopi baju kulit · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang ga (042-old-666) | `042:ga` | resep penerbang, diubah: kulit rambut baju warnaTopi · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang gb (042-old-666) | `042:gb` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang j5 (042-old-666) | `042:j5` | resep penerbang, diubah: kulit rambut baju celana warnaTopi wajah · salin dari motion/episodes/042-old-666/te… | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang k (042-old-666) | `042:k` | resep penerbang, diubah: warnaTopi baju rambut · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang kp (042-old-666) | `042:kp` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/042-old-666/tentara.… | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang p (042-old-666) | `042:p` | resep penerbang · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | cabang claude/perang-041-048 |
| 042-old-666 | penerbang pl (042-old-666) | `042:pl` | resep penerbang, diubah: kumis · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | penerbang rd (042-old-666) | `042:rd` | resep penerbang, diubah: kulit rambut baju topi headset gaya · salin dari motion/episodes/042-old-666/tentara… | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 042-old-666 | teknisi t1 (042-old-666) | `042:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| 043-uss-johnston | amerika44-1 a1 (043-uss-johnston) | `043:a1` | resep amerika44-1, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-2 a2 (043-uss-johnston) | `043:a2` | resep amerika44-2, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-3 a3 (043-uss-johnston) | `043:a3` | resep amerika44-3, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-4 a4 (043-uss-johnston) | `043:a4` | resep amerika44-4, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-5 a5 (043-uss-johnston) | `043:a5` | resep amerika44-5, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-6 a6 (043-uss-johnston) | `043:a6` | resep amerika44-6, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-7 a7 (043-uss-johnston) | `043:a7` | resep amerika44-7, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-8 a8 (043-uss-johnston) | `043:a8` | resep amerika44-8, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | amerika44-9 kp (043-uss-johnston) | `043:kp` | resep amerika44-9, diubah: baju celana kaos atasan rompi rompiPenuh · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | jepang42-1 l2 (043-uss-johnston) | `043:l2` | resep jepang42-1, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | jepang42-3 lw (043-uss-johnston) | `043:lw` | resep jepang42-3, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | jepang42-5 l3 (043-uss-johnston) | `043:l3` | resep jepang42-5, diubah: baju celana kaos atasan lengan kantong · salin dari motion/episodes/043-uss-johnsto… | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| 043-uss-johnston | pelautAsing p1 (043-uss-johnston) | `043:p1` | resep pelautAsing, diubah: baju kaos celana kerah simpul lengan · salin dari motion/episodes/043-uss-johnston… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | pelautAsing-2 p2 (043-uss-johnston) | `043:p2` | resep pelautAsing-2, diubah: baju kaos celana kerah simpul lengan · salin dari motion/episodes/043-uss-johnst… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | pelautAsing-4 p3 (043-uss-johnston) | `043:p3` | resep pelautAsing-4, diubah: baju kaos celana warnaPola pola lengan · salin dari motion/episodes/043-uss-john… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 043-uss-johnston | perwira k1 (043-uss-johnston) | `043:k1` | resep perwira, diubah: warnaTopi pitaTopi baju celana kaos dasi · salin dari motion/episodes/043-uss-johnston… | `motion/episodes/043-uss-johnston/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-10 a4 (044-audie-murphy) | `044:a4` | resep amerika44-10 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-12 a5 (044-audie-murphy) | `044:a5` | resep amerika44-12, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-12 u3 (044-audie-murphy) | `044:u3` | resep amerika44-12, diubah: atasan lengan baju celana tangan topi · salin dari motion/episodes/044-audie-murp… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | amerika44-2 mp (044-audie-murphy) | `044:mp` | resep amerika44-2, diubah: atasan baju celana warnaHelm tangan ransel · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | amerika44-2 mu (044-audie-murphy) | `044:mu` | resep amerika44-2, diubah: topi ransel lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-3 u4 (044-audie-murphy) | `044:u4` | resep amerika44-3, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | amerika44-4 a1 (044-audie-murphy) | `044:a1` | resep amerika44-4, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-4 u1 (044-audie-murphy) | `044:u1` | resep amerika44-4, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | amerika44-6 a2 (044-audie-murphy) | `044:a2` | resep amerika44-6 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | amerika44-6 u2 (044-audie-murphy) | `044:u2` | resep amerika44-6, diubah: atasan lengan baju celana tangan warnaHelm · salin dari motion/episodes/044-audie-… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | amerika44-8 a3 (044-audie-murphy) | `044:a3` | resep amerika44-8, diubah: lengan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | fotografer k1 (044-audie-murphy) | `044:k1` | resep fotografer · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | fotografer s1 (044-audie-murphy) | `044:s1` | resep fotografer · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-13 d4 (044-audie-murphy) | `044:d4` | resep jerman44-13, diubah: pola topi warnaTopi pitaTopi baju celana · salin dari motion/episodes/044-audie-mu… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | jerman44-2 d1 (044-audie-murphy) | `044:d1` | resep jerman44-2, diubah: baju celana tangan warnaTopi ransel rok · salin dari motion/episodes/044-audie-murp… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | jerman44-2 j1 (044-audie-murphy) | `044:j1` | resep jerman44-2 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-3 j2 (044-audie-murphy) | `044:j2` | resep jerman44-3 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-5 d2 (044-audie-murphy) | `044:d2` | resep jerman44-5, diubah: pola topi baju celana tangan warnaTopi · salin dari motion/episodes/044-audie-murph… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | jerman44-5 j3 (044-audie-murphy) | `044:j3` | resep jerman44-5 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-7 j4 (044-audie-murphy) | `044:j4` | resep jerman44-7 · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | jerman44-8 d3 (044-audie-murphy) | `044:d3` | resep jerman44-8, diubah: pola topi baju celana tangan warnaTopi · salin dari motion/episodes/044-audie-murph… | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | nona k4 (044-audie-murphy) | `044:k4` | resep nona · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | teknisi k3 (044-audie-murphy) | `044:k3` | resep teknisi · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | teknisi s2 (044-audie-murphy) | `044:s2` | resep teknisi · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 044-audie-murphy | wartawan k2 (044-audie-murphy) | `044:k2` | resep wartawan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | main +11 cabang |
| 044-audie-murphy | wartawan s3 (044-audie-murphy) | `044:s3` | resep wartawan · salin dari motion/episodes/044-audie-murphy/tentara.json | `motion/episodes/044-audie-murphy/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-2 c1 (045-st-nazaire) | `045:c1` | resep inggris16-2, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-2 k1 (045-st-nazaire) | `045:k1` | resep inggris16-2, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-3 c2 (045-st-nazaire) | `045:c2` | resep inggris16-3, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-3 k2 (045-st-nazaire) | `045:k2` | resep inggris16-3, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-4 p1 (045-st-nazaire) | `045:p1` | resep inggris16-4, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-5 c3 (045-st-nazaire) | `045:c3` | resep inggris16-5, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-5 k3 (045-st-nazaire) | `045:k3` | resep inggris16-5, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-6 p2 (045-st-nazaire) | `045:p2` | resep inggris16-6, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-7 c4 (045-st-nazaire) | `045:c4` | resep inggris16-7, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-7 k4 (045-st-nazaire) | `045:k4` | resep inggris16-7, diubah: ransel · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | inggris16-8 p3 (045-st-nazaire) | `045:p3` | resep inggris16-8, diubah: baju celana kaos kanvas kulitnya sepatu · salin dari motion/episodes/045-st-nazair… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | inggris16-9 c5 (045-st-nazaire) | `045:c5` | resep inggris16-9, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/045-st-nazai… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | jerman44-1 j1 (045-st-nazaire) | `045:j1` | resep jerman44-1, diubah: ransel kulit · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | jerman44-1 o4 (045-st-nazaire) | `045:o4` | resep jerman44-1, diubah: rambut baju · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | jerman44-12 o1 (045-st-nazaire) | `045:o1` | resep jerman44-12, diubah: baju celana kaos ransel pola kantong · salin dari motion/episodes/045-st-nazaire/t… | `motion/episodes/045-st-nazaire/tentara.json` | main +11 cabang |
| 045-st-nazaire | jerman44-14 o2 (045-st-nazaire) | `045:o2` | resep jerman44-14, diubah: baju celana ransel pola kantong topi · salin dari motion/episodes/045-st-nazaire/t… | `motion/episodes/045-st-nazaire/tentara.json` | main +11 cabang |
| 045-st-nazaire | jerman44-5 j2 (045-st-nazaire) | `045:j2` | resep jerman44-5, diubah: ransel pola · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | jerman44-5 o3 (045-st-nazaire) | `045:o3` | resep jerman44-5 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | jerman44-9 j3 (045-st-nazaire) | `045:j3` | resep jerman44-9, diubah: ransel pola topi warnaTopi pitaTopi rambut · salin dari motion/episodes/045-st-naza… | `motion/episodes/045-st-nazaire/tentara.json` | main +10 cabang |
| 045-st-nazaire | pelautAsing s1 (045-st-nazaire) | `045:s1` | resep pelautAsing · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | pelautAsing-2 s2 (045-st-nazaire) | `045:s2` | resep pelautAsing-2 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 045-st-nazaire | pelautAsing-3 s3 (045-st-nazaire) | `045:s3` | resep pelautAsing-3 · salin dari motion/episodes/045-st-nazaire/tentara.json | `motion/episodes/045-st-nazaire/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | laksamana c1 (046-venturer-u864) | `046:c1` | resep laksamana · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | laksamana kp (046-venturer-u864) | `046:kp` | resep laksamana, diubah: rambut janggut kumis warnaTopi pitaTopi baju · salin dari motion/episodes/046-ventur… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan dg (046-venturer-u864) | `046:dg` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan jm (046-venturer-u864) | `046:jm` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan k1 (046-venturer-u864) | `046:k1` | resep nelayan, diubah: nama kulit rambut topi warnaTopi pitaTopi · salin dari motion/episodes/046-venturer-u8… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan k2 (046-venturer-u864) | `046:k2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan nv (046-venturer-u864) | `046:nv` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan t1 (046-venturer-u864) | `046:t1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +17 cabang |
| 046-venturer-u864 | nelayan t2 (046-venturer-u864) | `046:t2` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +17 cabang |
| 046-venturer-u864 | nelayan ua (046-venturer-u864) | `046:ua` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan ub (046-venturer-u864) | `046:ub` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan uc (046-venturer-u864) | `046:uc` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/046-venturer-u864/ten… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | nelayan vl (046-venturer-u864) | `046:vl` | resep nelayan, diubah: nama kulit rambut gaya topi warnaTopi · salin dari motion/episodes/046-venturer-u864/t… | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| 046-venturer-u864 | pelautAsing g2 (046-venturer-u864) | `046:g2` | resep pelautAsing, diubah: topi rambut baju kaos celana kerah · salin dari motion/episodes/046-venturer-u864/… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | pelautAsing-2 a1 (046-venturer-u864) | `046:a1` | resep pelautAsing-2, diubah: topi headset baju kaos kerah simpul · salin dari motion/episodes/046-venturer-u8… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 046-venturer-u864 | pelautAsing-4 g1 (046-venturer-u864) | `046:g1` | resep pelautAsing-4, diubah: topi headset baju kaos celana warnaPola · salin dari motion/episodes/046-venture… | `motion/episodes/046-venturer-u864/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | awakTank aw (047-kv-raseiniai) | `047:aw` | resep awakTank · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | awakTank s1 (047-kv-raseiniai) | `047:s1` | resep awakTank, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | awakTank-2 s2 (047-kv-raseiniai) | `047:s2` | resep awakTank-2, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-rasei… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | awakTank-3 s3 (047-kv-raseiniai) | `047:s3` | resep awakTank-3, diubah: kulit baju celana kaos warnaTopi pitaTopi · salin dari motion/episodes/047-kv-rasei… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-1 k1 (047-kv-raseiniai) | `047:k1` | resep jerman44-1, diubah: kulit · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-1 pj (047-kv-raseiniai) | `047:pj` | resep jerman44-1 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-10 p1 (047-kv-raseiniai) | `047:p1` | resep jerman44-10, diubah: ransel pola baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-13 p2 (047-kv-raseiniai) | `047:p2` | resep jerman44-13, diubah: pola baju celana topi warnaTopi rambut · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-14 p3 (047-kv-raseiniai) | `047:p3` | resep jerman44-14, diubah: baju celana rambut pola topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-17 p4 (047-kv-raseiniai) | `047:p4` | resep jerman44-17, diubah: baju celana rambut pola topi warnaTopi · salin dari motion/episodes/047-kv-raseini… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-2 g1 (047-kv-raseiniai) | `047:g1` | resep jerman44-2, diubah: ransel baju celana topi warnaTopi pola · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-2 j1 (047-kv-raseiniai) | `047:j1` | resep jerman44-2 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-3 g2 (047-kv-raseiniai) | `047:g2` | resep jerman44-3, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-3 h1 (047-kv-raseiniai) | `047:h1` | resep jerman44-3, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-3 j2 (047-kv-raseiniai) | `047:j2` | resep jerman44-3 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-5 g3 (047-kv-raseiniai) | `047:g3` | resep jerman44-5, diubah: baju celana topi warnaTopi pola rambut · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-5 j3 (047-kv-raseiniai) | `047:j3` | resep jerman44-5 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 047-kv-raseiniai | jerman44-7 g4 (047-kv-raseiniai) | `047:g4` | resep jerman44-7, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-7 h2 (047-kv-raseiniai) | `047:h2` | resep jerman44-7, diubah: pola ransel baju celana topi warnaTopi · salin dari motion/episodes/047-kv-raseinia… | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| 047-kv-raseiniai | jerman44-7 j4 (047-kv-raseiniai) | `047:j4` | resep jerman44-7 · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | cabang claude/perang-041-048 |
| 048-pulau-wake | amerika44-10 g5 (048-pulau-wake) | `048:g5` | resep amerika44-10, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | amerika44-12 g6 (048-pulau-wake) | `048:g6` | resep amerika44-12, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | amerika44-14 g7 (048-pulau-wake) | `048:g7` | resep amerika44-14, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | amerika44-16 g8 (048-pulau-wake) | `048:g8` | resep amerika44-16, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | amerika44-18 h1 (048-pulau-wake) | `048:h1` | resep amerika44-18, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | amerika44-2 g1 (048-pulau-wake) | `048:g1` | resep amerika44-2, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | amerika44-20 h2 (048-pulau-wake) | `048:h2` | resep amerika44-20, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | amerika44-22 m2 (048-pulau-wake) | `048:m2` | resep amerika44-22, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | amerika44-4 g2 (048-pulau-wake) | `048:g2` | resep amerika44-4, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | amerika44-6 g3 (048-pulau-wake) | `048:g3` | resep amerika44-6, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | amerika44-8 g4 (048-pulau-wake) | `048:g4` | resep amerika44-8, diubah: topi warnaTopi ransel kantong kaos kanvas · salin dari motion/episodes/048-pulau-w… | `motion/episodes/048-pulau-wake/tentara.json` | main +15 cabang |
| 048-pulau-wake | buruh m1 (048-pulau-wake) | `048:m1` | resep buruh, diubah: celana gaya rambut · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | jepang42-2 k1 (048-pulau-wake) | `048:k1` | resep jepang42-2, diubah:  · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | pelautAsing j1 (048-pulau-wake) | `048:j1` | resep pelautAsing, diubah: baju celana kaos kulit rambut topi · salin dari motion/episodes/048-pulau-wake/ten… | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | pelautAsing s1 (048-pulau-wake) | `048:s1` | resep pelautAsing · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | pelautAsing-2 s2 (048-pulau-wake) | `048:s2` | resep pelautAsing-2 · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 048-pulau-wake | penerbang p1 (048-pulau-wake) | `048:p1` | resep penerbang, diubah: kumis · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| 049-u559 | laksamana s5 (049-u559) | `049:s5` | resep laksamana, diubah: rambut janggut kumis warnaTopi pitaTopi baju · salin dari motion/episodes/049-u559/t… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan br (049-u559) | `049:br` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan fs (049-u559) | `049:fs` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan gz (049-u559) | `049:gz` | resep nelayan, diubah: janggut kumis pola atasan topi warnaTopi · salin dari motion/episodes/049-u559/tentara… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan j1 (049-u559) | `049:j1` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan j2 (049-u559) | `049:j2` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan s1 (049-u559) | `049:s1` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan s2 (049-u559) | `049:s2` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan s3 (049-u559) | `049:s3` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | nelayan s4 (049-u559) | `049:s4` | resep nelayan, diubah: janggut kumis pola atasan topi celana · salin dari motion/episodes/049-u559/tentara.js… | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | penyandi pk (049-u559) | `049:pk` | resep penyandi · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 049-u559 | profesor pf (049-u559) | `049:pf` | resep profesor · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| 050-uss-tang | nelayan a1 (050-uss-tang) | `050:a1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan a2 (050-uss-tang) | `050:a2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan b1 (050-uss-tang) | `050:b1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan b2 (050-uss-tang) | `050:b2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan b3 (050-uss-tang) | `050:b3` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan b4 (050-uss-tang) | `050:b4` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan b5 (050-uss-tang) | `050:b5` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan kp (050-uss-tang) | `050:kp` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan s1 (050-uss-tang) | `050:s1` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 050-uss-tang | nelayan s2 (050-uss-tang) | `050:s2` | resep nelayan, diubah: nama kulit rambut gaya topi janggut · salin dari motion/episodes/050-uss-tang/tentara.… | `motion/episodes/050-uss-tang/tentara.json` | main +13 cabang |
| 051-penjara-amiens | buruh a1 (051-penjara-amiens) | `051:a1` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | buruh a2 (051-penjara-amiens) | `051:a2` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | buruh a3 (051-penjara-amiens) | `051:a3` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | buruh a4 (051-penjara-amiens) | `051:a4` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | buruh a5 (051-penjara-amiens) | `051:a5` | resep buruh, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penjara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | jerman44-8 g3 (051-penjara-amiens) | `051:g3` | resep jerman44-8, diubah: pola topi baju celana tangan ransel · salin dari motion/episodes/051-penjara-amiens… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | nenek w3 (051-penjara-amiens) | `051:w3` | resep nenek, diubah: nama kulit pola baju kaos celana · salin dari motion/episodes/051-penjara-amiens/tentara… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | penerbang nv (051-penjara-amiens) | `051:nv` | resep penerbang, diubah: nama kulit rambut baju warnaTopi celana · salin dari motion/episodes/051-penjara-ami… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | penerbang pl (051-penjara-amiens) | `051:pl` | resep penerbang, diubah: kumis · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | penjaga g1 (051-penjara-amiens) | `051:g1` | resep penjaga, diubah:  · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | penjaga g2 (051-penjara-amiens) | `051:g2` | resep penjaga, diubah: nama kulit rambut topi warnaTopi pitaTopi · salin dari motion/episodes/051-penjara-ami… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | penyandi w1 (051-penjara-amiens) | `051:w1` | resep penyandi, diubah: nama kacamata rambut baju kaos celana · salin dari motion/episodes/051-penjara-amiens… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | profesor a6 (051-penjara-amiens) | `051:a6` | resep profesor, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penj… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 051-penjara-amiens | profesor w2 (051-penjara-amiens) | `051:w2` | resep profesor, diubah: kantong sabuk celanaPanjang kacamata pola rompi · salin dari motion/episodes/051-penj… | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| 052-robert-johnson | amerika44-8 t3 (052-robert-johnson) | `052:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | penerbang ga (052-robert-johnson) | `052:ga` | resep penerbang, diubah: kulit rambut baju warnaTopi · salin dari motion/episodes/052-robert-johnson/tentara.… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | penerbang gb (052-robert-johnson) | `052:gb` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-johnson/t… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | penerbang mp (052-robert-johnson) | `052:mp` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-joh… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | penerbang rj (052-robert-johnson) | `052:rj` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/052-robert-joh… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | penerbang t4 (052-robert-johnson) | `052:t4` | resep penerbang, diubah: kulit baju celana topi rambut · salin dari motion/episodes/052-robert-johnson/tentar… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | teknisi t1 (052-robert-johnson) | `052:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 052-robert-johnson | teknisi t2 (052-robert-johnson) | `052:t2` | resep teknisi, diubah: headset kulit rambut baju kacamata gaya · salin dari motion/episodes/052-robert-johnso… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| 053-buang-ly | anak k1 (053-buang-ly) | `053:k1` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | anak k2 (053-buang-ly) | `053:k2` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | anak k3 (053-buang-ly) | `053:k3` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | anak k4 (053-buang-ly) | `053:k4` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | anak k5 (053-buang-ly) | `053:k5` | resep anak, diubah: kulit rambut baju kaos pola wajah · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | nona ib (053-buang-ly) | `053:ib` | resep nona, diubah: kulit rambut gaya baju kaos celana · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang ay (053-buang-ly) | `053:ay` | resep penerbang, diubah: kulit rambut topi gaya headset baju · salin dari motion/episodes/053-buang-ly/tentar… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c1 (053-buang-ly) | `053:c1` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c2 (053-buang-ly) | `053:c2` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c3 (053-buang-ly) | `053:c3` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c4 (053-buang-ly) | `053:c4` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c5 (053-buang-ly) | `053:c5` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | penerbang c6 (053-buang-ly) | `053:c6` | resep penerbang, diubah: kulit rambut baju warnaTopi pitaTopi celana · salin dari motion/episodes/053-buang-l… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | perwira kp (053-buang-ly) | `053:kp` | resep perwira, diubah: kulit rambut kumis baju celana warnaTopi · salin dari motion/episodes/053-buang-ly/ten… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 053-buang-ly | teknisi rd (053-buang-ly) | `053:rd` | resep teknisi, diubah: baju kaos dasi celana headset kacamata · salin dari motion/episodes/053-buang-ly/tenta… | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| 054-lightoller-dunkirk | buruh bh (054-lightoller-dunkirk) | `054:bh` | resep buruh, diubah: nama · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-2 t1 (054-lightoller-dunkirk) | `054:t1` | resep inggris16-2, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-3 t2 (054-lightoller-dunkirk) | `054:t2` | resep inggris16-3, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-4 t3 (054-lightoller-dunkirk) | `054:t3` | resep inggris16-4, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-5 t4 (054-lightoller-dunkirk) | `054:t4` | resep inggris16-5, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-6 t5 (054-lightoller-dunkirk) | `054:t5` | resep inggris16-6, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-7 t6 (054-lightoller-dunkirk) | `054:t6` | resep inggris16-7, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-8 t7 (054-lightoller-dunkirk) | `054:t7` | resep inggris16-8, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | inggris16-9 t8 (054-lightoller-dunkirk) | `054:t8` | resep inggris16-9, diubah: kanvas kulitnya kaos sepatu kantong baju · salin dari motion/episodes/054-lightoll… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | laksamana nv (054-lightoller-dunkirk) | `054:nv` | resep laksamana, diubah: nama rambut janggut kumis warnaTopi pitaTopi · salin dari motion/episodes/054-lighto… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | nelayan lt (054-lightoller-dunkirk) | `054:lt` | resep nelayan, diubah: nama janggut kumis pola atasan topi · salin dari motion/episodes/054-lightoller-dunkir… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | nelayan rg (054-lightoller-dunkirk) | `054:rg` | resep nelayan, diubah: nama janggut kumis pola atasan topi · salin dari motion/episodes/054-lightoller-dunkir… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | nelayan sc (054-lightoller-dunkirk) | `054:sc` | resep nelayan, diubah: nama janggut kumis pola atasan lengan · salin dari motion/episodes/054-lightoller-dunk… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | nenek ib (054-lightoller-dunkirk) | `054:ib` | resep nenek, diubah: nama · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 054-lightoller-dunkirk | penerbang yp (054-lightoller-dunkirk) | `054:yp` | resep penerbang, diubah: nama kulit rambut topi headset gaya · salin dari motion/episodes/054-lightoller-dunk… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| 055-snuffy-smith | amerika44-8 t3 (055-snuffy-smith) | `055:t3` | resep amerika44-8, diubah: topi · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | amerika44-8 up (055-snuffy-smith) | `055:up` | resep amerika44-8, diubah:  · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | buruh jm (055-snuffy-smith) | `055:jm` | resep buruh, diubah: baju celana topi atasan warnaTopi · salin dari motion/episodes/055-snuffy-smith/tentara.… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | buruh kd2 (055-snuffy-smith) | `055:kd2` | resep buruh, diubah: baju celana · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | mekanik kd (055-snuffy-smith) | `055:kd` | resep mekanik, diubah: kulit rambut gaya topi warnaTopi baju · salin dari motion/episodes/055-snuffy-smith/te… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | penerbang a1 (055-snuffy-smith) | `055:a1` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi · salin dari motion/episodes/055-snuffy-smith/tent… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | penerbang a2 (055-snuffy-smith) | `055:a2` | resep penerbang, diubah: kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smith/ten… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | penerbang lk (055-snuffy-smith) | `055:lk` | resep penerbang, diubah: kumis kulit rambut baju celana warnaTopi · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | penerbang sm (055-snuffy-smith) | `055:sm` | resep penerbang, diubah: kumis kulit rambut baju warnaTopi celana · salin dari motion/episodes/055-snuffy-smi… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| 055-snuffy-smith | perwira pw (055-snuffy-smith) | `055:pw` | resep perwira, diubah:  · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| 055-snuffy-smith | teknisi dp (055-snuffy-smith) | `055:dp` | resep teknisi, diubah: headset kacamata kulit rambut baju celana · salin dari motion/episodes/055-snuffy-smit… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | teknisi t1 (055-snuffy-smith) | `055:t1` | resep teknisi, diubah: headset · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| 055-snuffy-smith | teknisi t2 (055-snuffy-smith) | `055:t2` | resep teknisi, diubah: headset kulit rambut baju kacamata gaya · salin dari motion/episodes/055-snuffy-smith/… | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| uji-alam | amerika18-2 a1 (uji-alam) | `uji:a1` | resep amerika18-2 · salin dari motion/episodes/uji-alam/tentara.json | `motion/episodes/uji-alam/tentara.json` | main +24 cabang |
| uji-alam | amerika18-3 a2 (uji-alam) | `uji:a2` | resep amerika18-3 · salin dari motion/episodes/uji-alam/tentara.json | `motion/episodes/uji-alam/tentara.json` | main +24 cabang |
| uji-alam | amerika18-4 a3 (uji-alam) | `uji:a3` | resep amerika18-4 · salin dari motion/episodes/uji-alam/tentara.json | `motion/episodes/uji-alam/tentara.json` | main +24 cabang |

## Barang di tangan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Bambu runcing | `bambu-runcing` | barang: [['bambu-runcing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Bendera polos | `bendera-polos` | barang: [['bendera-polos']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Bola | `bola` | barang: [['bola']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Boneka beruang | `boneka` | barang: [['boneka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Bor gigi | `bor-gigi` | barang: [['bor-gigi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Buku | `buku-tutup` | barang: [['buku-tutup']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Buku catatan | `buku-terbuka` | barang: [['buku-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Cangkir | `cangkir` | barang: [['cangkir']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Cangkul | `cangkul` | barang: [['cangkul']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Ember | `ember` | barang: [['ember']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Gulungan peta | `peta-gulung` | barang: [['peta-gulung']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Gulungan tambang | `tambang` | barang: [['tambang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Jeriken | `jeriken` | barang: [['jeriken']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Kaca mulut | `kaca-mulut` | barang: [['kaca-mulut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Kamera | `kamera` | barang: [['kamera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Kantong koin | `kantong-koin` | barang: [['kantong-koin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Keranjang pala | `keranjang-pala` | barang: [['keranjang-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Keris | `keris` | barang: [['keris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Kuas | `kuas-lukis` | barang: [['kuas-lukis']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Kunci inggris | `kunci-inggris` | barang: [['kunci-inggris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Layang-layang | `layangan` | barang: [['layangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Lentera | `lentera` | barang: [['lentera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Palet cat | `palet` | barang: [['palet']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Palu | `palu` | barang: [['palu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Pancing | `pancing` | barang: [['pancing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Papan jepit | `papan-jepit` | barang: [['papan-jepit']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Pedang pelaut | `pedang-pelaut` | barang: [['pedang-pelaut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Pena bulu | `pena-bulu` | barang: [['pena-bulu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Permen lolipop | `lolipop` | barang: [['lolipop']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Peta terbuka | `peta-terbuka` | barang: [['peta-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Radio genggam | `radio-genggam` | barang: [['radio-genggam']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Seikat padi | `ikat-padi` | barang: [['ikat-padi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tampah pala | `tampah-pala` | barang: [['tampah-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tas belanja | `tas-belanja` | barang: [['tas-belanja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tas kerja | `tas-kerja` | barang: [['tas-kerja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tas tangan | `tas-tangan` | barang: [['tas-tangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Teropong | `teropong-dua` | barang: [['teropong-dua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Teropong panjang | `teropong-panjang` | barang: [['teropong-panjang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tombak | `tombak` | barang: [['tombak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tongkat jalan | `tongkat-jalan` | barang: [['tongkat-jalan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tongkat kayu | `tongkat-tua` | barang: [['tongkat-tua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tongkat kerajaan | `tongkat-raja` | barang: [['tongkat-raja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
|  | Tongkat komando | `tongkat-komando` | barang: [['tongkat-komando']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
| laras | Senapan | `senapan` | barang: [['senapan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
| laras | Senapan lontak | `senapan-lontak` | barang: [['senapan-lontak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |
| laras | Senapan pendek | `karabin` | barang: [['karabin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +25 cabang · disetujui user |

## Gerak (PUSTAKA-GERAK.md)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Gerak bersenjata | ⚔angkat-bidik-tembak | `⚔angkat-bidik-tembak` | Dari siaga: angkat, bidik, tembak, turun lagi. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔awas-sekeliling | `⚔awas-sekeliling` | Menoleh waspada sambil siaga. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔baris-sandang | `⚔baris-sandang` | Baris-berbaris bersenjata. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔berdiri-bidik | `⚔berdiri-bidik` | Berdiri membidik. · dipakai 6 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔berdiri-sandang | `⚔berdiri-sandang` | Berdiri, senapan menyilang di dada. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔berdiri-siaga | `⚔berdiri-siaga` | Berdiri jaga, laras ke bawah. · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔berdiri-tembak | `⚔berdiri-tembak` | Berdiri menembak satu-satu. · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔geser-bidik | `⚔geser-bidik` | Melangkah ke samping sambil membidik. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔jalan-sandang | `⚔jalan-sandang` | Jalan tegap, senapan di dada. · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔jongkok-bidik | `⚔jongkok-bidik` | Turun jongkok lalu membidik. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔jongkok-tembak | `⚔jongkok-tembak` | Turun jongkok lalu menembak. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔kuda-kuda-bidik | `⚔kuda-kuda-bidik` | Kuda-kuda tempur, membidik. · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔kuda-kuda-tembak | `⚔kuda-kuda-tembak` | Kuda-kuda tempur, menembak. · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔lari-berhenti-bidik | `⚔lari-berhenti-bidik` | Lari, berhenti, langsung membidik. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔lari-sandang | `⚔lari-sandang` | Lari kecil, senapan di dada. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔lari-siaga | `⚔lari-siaga` | Lari kecil, laras ke bawah. · dipakai 5 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔lompat-rintangan-sandang | `⚔lompat-rintangan-sandang` | Melompati rintangan sambil membawa senapan. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔maju-tembak | `⚔maju-tembak` | Maju sambil menembak. · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔mengendap-bidik | `⚔mengendap-bidik` | Mengendap sambil membidik. · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔mengendap-siaga | `⚔mengendap-siaga` | Mengendap merunduk, senapan siap. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔merunduk-bidik | `⚔merunduk-bidik` | Merunduk lalu membidik. · dipakai 5 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔merunduk-siaga | `⚔merunduk-siaga` | Merunduk berlindung, senapan siap. · dipakai 6 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔mulai-lari-sandang | `⚔mulai-lari-sandang` | Dari diam langsung lari, senapan diangkat ke dada. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔mundur-tembak | `⚔mundur-tembak` | Mundur sambil menembak (tembakan perlindungan). | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔patroli | `⚔patroli` | Jalan patroli, laras ke bawah. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔patroli-bidik | `⚔patroli-bidik` | Maju pelan sambil membidik. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔pincang-siaga | `⚔pincang-siaga` | Prajurit terluka tetap membawa senapan. · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔serbu-tembak-pinggul | `⚔serbu-tembak-pinggul` | Maju cepat menembak dari pinggul. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔sprint-sandang | `⚔sprint-sandang` | Lari kencang membawa senapan. · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔takut-siaga | `⚔takut-siaga` | Maju ragu-ragu, senapan dipeluk. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tembak-cepat | `⚔tembak-cepat` | Tembakan beruntun cepat. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tembak-pinggul | `⚔tembak-pinggul` | Menembak dari pinggul. · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tiarap-bidik | `⚔tiarap-bidik` | Menjatuhkan diri tiarap lalu membidik. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tiarap-tembak | `⚔tiarap-tembak` | Tiarap lalu menembak. | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-balik-siaga | `⚔tripo-balik-siaga` | turn · berdiri-siaga | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-celingukan-siaga | `⚔tripo-celingukan-siaga` | look_around · berdiri-siaga | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-diam-siaga | `⚔tripo-diam-siaga` | idle · berdiri-siaga · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-jalan-sandang | `⚔tripo-jalan-sandang` | walk · jalan-sandang · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-kaget-merunduk | `⚔tripo-kaget-merunduk` | afraid · {'nama': 'kaget, merunduk', 'catatan': 'kaget (siaga, senapan ditarik ke dada, si · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-kaget-mundur | `⚔tripo-kaget-mundur` | frightened · {'nama': 'kaget, mundur selangkah', 'catatan': 'kaget (siaga, senapan ditarik · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-lari-sandang | `⚔tripo-lari-sandang` | run · sprint-sandang · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-menunggu-sandang | `⚔tripo-menunggu-sandang` | wait · berdiri-sandang · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-patroli | `⚔tripo-patroli` | walk · patroli · dipakai 7 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | ⚔tripo-takut-sandang | `⚔tripo-takut-sandang` | scared_01 · {'nama': 'ketakutan, senapan didekap', 'catatan': 'sandang', 'sikap': 'sandang | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:afraid | `tripo:afraid` | takut · dipakai 10 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:agree | `tripo:agree` | mengangguk setuju | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:angry_01 | `tripo:angry_01` | marah 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:angry_02 | `tripo:angry_02` | marah 2 (sambil jalan) | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:angry_03 | `tripo:angry_03` | marah 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:basketball_shot | `tripo:basketball_shot` | tembakan basket | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:bow | `tripo:bow` | membungkuk hormat | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:box_01 | `tripo:box_01` | tinju 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:box_02 | `tripo:box_02` | tinju 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:box_03 | `tripo:box_03` | tinju 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:cast_a_spell | `tripo:cast_a_spell` | merapal mantra | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:cheer | `tripo:cheer` | bersorak · dipakai 5 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:chop | `tripo:chop` | membacok / menebang · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:clap | `tripo:clap` | tepuk tangan · dipakai 4 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:climb | `tripo:climb` | memanjat naik · dipakai 5 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:complain_01 | `tripo:complain_01` | mengeluh 1 · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:complain_02 | `tripo:complain_02` | mengeluh 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:cross_body_crunch | `tripo:cross_body_crunch` | sit-up silang | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:crossover_dribble | `tripo:crossover_dribble` | giring silang basket | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:cry | `tripo:cry` | menangis | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_01 | `tripo:dance_01` | joget 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_02 | `tripo:dance_02` | joget 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_03 | `tripo:dance_03` | joget 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_04 | `tripo:dance_04` | joget 4 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_05 | `tripo:dance_05` | joget 5 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dance_06 | `tripo:dance_06` | joget 6 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:defeat_02 | `tripo:defeat_02` | kalah 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:defeat_03 | `tripo:defeat_03` | kalah 2 (ambruk) | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:depressed | `tripo:depressed` | jalan lesu · dipakai 10 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dig | `tripo:dig` | menggali | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dive | `tripo:dive` | terjun berguling · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:dribble | `tripo:dribble` | menggiring bola basket | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:fall | `tripo:fall` | jatuh roboh · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:fire | `tripo:fire` | tembak (diam) | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:flee_01 | `tripo:flee_01` | kabur 1 · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:flee_02 | `tripo:flee_02` | kabur 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:flip | `tripo:flip` | salto | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:fold_arms | `tripo:fold_arms` | lipat tangan · dipakai 4 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:football_catch | `tripo:football_catch` | kiper menangkap bola · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:football_pass | `tripo:football_pass` | umpan bola | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:football_save | `tripo:football_save` | kiper menyelamatkan bola | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:freaky | `tripo:freaky` | gemetar aneh | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:frightened | `tripo:frightened` | kaget ketakutan · dipakai 9 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:front_kick_01 | `tripo:front_kick_01` | tendang depan 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:front_kick_02 | `tripo:front_kick_02` | tendang depan 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:frustrated_01 | `tripo:frustrated_01` | frustrasi 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:frustrated_02 | `tripo:frustrated_02` | frustrasi 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:golf | `tripo:golf` | golf | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:greet_01 | `tripo:greet_01` | menyapa 1 (sambil jalan) · dipakai 11 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:greet_02 | `tripo:greet_02` | menyapa 2 · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:greet_03 | `tripo:greet_03` | menyapa 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:greet_04 | `tripo:greet_04` | menyapa 4 (sambil jalan) | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:heart_pose | `tripo:heart_pose` | pose hati | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hit_to_body_01 | `tripo:hit_to_body_01` | kena pukul badan 1 · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hit_to_body_02 | `tripo:hit_to_body_02` | kena pukul badan 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hit_to_head | `tripo:hit_to_head` | kena pukul kepala | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hit_to_side | `tripo:hit_to_side` | kena pukul samping | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hit_to_stomach | `tripo:hit_to_stomach` | kena pukul perut | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hug | `tripo:hug` | berpelukan | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:hurt | `tripo:hurt` | kesakitan (duduk di tanah) · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:idle | `tripo:idle` | berdiri diam · dipakai 30 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:jump | `tripo:jump` | lompat · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:jump_down | `tripo:jump_down` | lompat turun · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:jump_rope_01 | `tripo:jump_rope_01` | lompat tali 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:jump_rope_02 | `tripo:jump_rope_02` | lompat tali 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:laugh_01 | `tripo:laugh_01` | tertawa 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:laugh_02 | `tripo:laugh_02` | tertawa 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:lift_heavy | `tripo:lift_heavy` | angkat beban berat · dipakai 11 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:look_around | `tripo:look_around` | celingak-celinguk · dipakai 16 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:make_a_call_01 | `tripo:make_a_call_01` | menelepon 1 (duduk) · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:make_a_call_02 | `tripo:make_a_call_02` | menelepon 2 · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:pitch_baseball | `tripo:pitch_baseball` | lempar bisbol | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:play_mobile_game | `tripo:play_mobile_game` | main HP (duduk) · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:play_video_game | `tripo:play_video_game` | main gim (duduk) | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:press-up | `tripo:press-up` | push-up · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:run | `tripo:run` | lari · dipakai 11 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:run_upstairs | `tripo:run_upstairs` | lari naik tangga | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:scared_01 | `tripo:scared_01` | ngeri 1 · dipakai 6 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:scared_02 | `tripo:scared_02` | ngeri 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:scratch | `tripo:scratch` | peregangan | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:shoot | `tripo:shoot` | maju lalu menembak jongkok · dipakai 8 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:shovel | `tripo:shovel` | menyekop | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sing_01 | `tripo:sing_01` | menyanyi 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sing_02 | `tripo:sing_02` | menyanyi 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sing_03 | `tripo:sing_03` | menyanyi 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sing_04 | `tripo:sing_04` | menyanyi 4 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sit | `tripo:sit` | duduk · dipakai 51 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:slash | `tripo:slash` | menebas | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:sob | `tripo:sob` | tersedu | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:standing_relax | `tripo:standing_relax` | berdiri santai · dipakai 4 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:surf | `tripo:surf` | berselancar | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:swagger | `tripo:swagger` | jalan petantang-petenteng | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:swim | `tripo:swim` | berenang · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:turn | `tripo:turn` | berbalik | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:victory_celebration | `tripo:victory_celebration` | rayakan menang · dipakai 3 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:volleyball | `tripo:volleyball` | voli | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:wait | `tripo:wait` | menunggu · dipakai 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:walk | `tripo:walk` | jalan · dipakai 11 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:warm_up | `tripo:warm_up` | pemanasan | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:wave_goodbye_01 | `tripo:wave_goodbye_01` | dadah 1 (duduk) · dipakai 1 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | tripo:wave_goodbye_02 | `tripo:wave_goodbye_02` | dadah 2 | `motion/PUSTAKA-GERAK.md` | main +6 cabang · pustaka gerak tentara stok |
| racikan episode | arah (tripo:sit + duduk engkol) | `048:arah` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| racikan episode | bidik (tripo:sit + duduk engkol) | `048:bidik` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| racikan episode | bidikan (tripo:sit + duduk) | `042:bidikan` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| racikan episode | dadah (tripo:idle + pegang) | `052:dadah` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | dadah2 (tripo:idle + pegang) | `052:dadah2` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | dayung (tripo:sit + duduk) | `049:dayung` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| racikan episode | dengar (tripo:sit + duduk putar) | `046:dengar` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | dKepala (tripo:sit + duduk) | `043:dKepala` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | dorong (tripo:sit + duduk) | `052:dorong` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | dorong2 (tripo:sit + duduk) | `052:dorong2` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | dPeluk (tripo:sit + duduk) | `043:dPeluk` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | dTali (tripo:sit + duduk) | `043:dTali` | ["tripo:sit", 1.9, 6.9, "worried", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | dTunjuk (tripo:sit + duduk) | `043:dTunjuk` | ["tripo:sit", 1.9, 6.9, "worried", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | duduk (tripo:sit + duduk) | `043:duduk` | ["tripo:sit", 1.9, 6.9, "sad", 8, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | duduk (tripo:sit + duduk) | `051:duduk` | ["tripo:sit", 2, 6.8, "sad", 8, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| racikan episode | duduk (tripo:sit + duduk) | `053:duduk` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | duduk (tripo:sit + duduk) | `054:duduk` | ["tripo:sit", 0, 1.9, "worried", 10, {duduk: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| racikan episode | dudukl (tripo:sit + duduk) | `054:dudukl` | ["tripo:sit", 0, 1.9, "sad", 10, {duduk: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| racikan episode | dudukt (tripo:sit + duduk) | `053:dudukt` | ["tripo:sit", 2, 6.8, "takut", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | gagang (tripo:idle + pegang putar) | `043:gagang` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | gosok (tripo:idle + pegang setir) | `055:gosok` | ["tripo:idle", 0, 5, "neutral", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| racikan episode | gulung (tripo:idle + pegang putar) | `054:gulung` | ["tripo:idle", 0, 5, "neutral", 8, {pegang: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.j… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| racikan episode | intip (tripo:idle + pegang) | `048:intip` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| racikan episode | jaga (tripo:idle + pegang) | `052:jaga` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | jaga2 (tripo:look_around + pegang) | `052:jaga2` | ["tripo:look_around", 0, 7, "stern", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara… | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | juru (tripo:sit + duduk) | `049:juru` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| racikan episode | ka (tripo:sit + duduk) | `053:ka` | ["tripo:sit", 2, 6.8, "takut", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | katup (tripo:idle + pegang setir) | `046:katup` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | kb (tripo:sit + duduk) | `053:kb` | ["tripo:sit", 2, 6.8, "happy", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | kemudi (tripo:idle + pegang setir) | `043:kemudi` | ["tripo:idle", 0, 5, "tegang", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | kemudi (tripo:idle + pegang setir) | `054:kemudi` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tentara.json | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |
| racikan episode | kemudi (tripo:sit + duduk setir) | `046:kemudi` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | kemudi (tripo:sit + duduk) | `047:kemudi` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| racikan episode | kemudi (tripo:sit + duduk) | `052:kemudi` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | kemudi2 (tripo:sit + duduk) | `052:kemudi2` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | lambaiA (tripo:sit + duduk) | `052:lambaiA` | ["tripo:sit", 0, 1.9, "neutral", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | lambaiB (tripo:sit + duduk) | `052:lambaiB` | ["tripo:sit", 0, 1.9, "neutral", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | meringkuk (tripo:sit + duduk) | `048:meringkuk` | ["tripo:sit", 1.9, 6.9, "takut", 8, {duduk: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| racikan episode | pegang (tripo:idle + pegang) | `055:pegang` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru |
| racikan episode | periksa (tripo:idle + pegang) | `052:periksa` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | periksa2 (tripo:idle + pegang) | `052:periksa2` | ["tripo:idle", 0, 5, "worried", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | radio (tripo:sit + duduk putar) | `053:radio` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | radio (tripo:sit + duduk) | `042:radio` | ["tripo:sit", 2, 6.8, "worried", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| racikan episode | semprot (tripo:idle + pegang) | `055:semprot` | ["tripo:idle", 0, 5, "tegang", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-alur-baru, claude/eps-055-snuffy-smith |
| racikan episode | setir (tripo:sit + duduk setir) | `043:setir` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | setir (tripo:sit + duduk setir) | `053:setir` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | setir (tripo:sit + duduk) | `042:setir` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/042-old-666/tentara.json | `motion/episodes/042-old-666/tentara.json` | main +20 cabang |
| racikan episode | setir (tripo:sit + duduk) | `051:setir` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| racikan episode | setir (tripo:sit + duduk) | `052:setir` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | setir2 (tripo:sit + duduk putar) | `043:setir2` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | setir2 (tripo:sit + duduk) | `052:setir2` | ["tripo:sit", 0, 1.9, "stern", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | setir2 (tripo:sit + duduk) | `053:setir2` | ["tripo:sit", 2, 6.8, "happy", 10, {duduk: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | setirp (tripo:sit + duduk setir) | `051:setirp` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/051-penjara-amiens/tentara.json | `motion/episodes/051-penjara-amiens/tentara.json` | main +11 cabang |
| racikan episode | silau (tripo:idle + pegang) | `052:silau` | ["tripo:idle", 0, 5, "neutral", 10, {pegang: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | takut (tripo:sit + duduk) | `052:takut` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | takut2 (tripo:sit + duduk) | `052:takut2` | ["tripo:sit", 0, 1.9, "takut", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | tarik (tripo:sit + duduk) | `052:tarik` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | tarik2 (tripo:sit + duduk) | `052:tarik2` | ["tripo:sit", 0, 1.9, "tegang", 10, {duduk: …}] · salin dari motion/episodes/052-robert-johnson/tentara.json | `motion/episodes/052-robert-johnson/tentara.json` | main +17 cabang |
| racikan episode | telinga (tripo:sit + duduk) | `046:telinga` | ["tripo:sit", 2, 6.8, "tegang", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | tembak (tripo:idle + pegang) | `055:tembak` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/055-snuffy-smith/tentara.json | `motion/episodes/055-snuffy-smith/tentara.json` | cabang claude/eps-055-snuffy-smith |
| racikan episode | tembakmg (tripo:sit + duduk) | `047:tembakmg` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/047-kv-raseiniai/tentara.json | `motion/episodes/047-kv-raseiniai/tentara.json` | main +10 cabang |
| racikan episode | terjun (tripo:dive + tahan) | `048:terjun` | ["tripo:dive", 0.2, 1.7, "shock", 16, {tahan: …}] · salin dari motion/episodes/048-pulau-wake/tentara.json | `motion/episodes/048-pulau-wake/tentara.json` | main +14 cabang |
| racikan episode | terkam (tripo:dive + tahan) | `053:terkam` | ["tripo:dive", 0, 0, "tegang", 30, {tahan: …}] · salin dari motion/episodes/053-buang-ly/tentara.json | `motion/episodes/053-buang-ly/tentara.json` | main +9 cabang |
| racikan episode | teropong (tripo:idle + pegang) | `043:teropong` | ["tripo:idle", 0, 5, "stern", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | tulis (tripo:sit + duduk tulis) | `046:tulis` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | tulis (tripo:sit + duduk) | `049:tulis` | ["tripo:sit", 2, 6.8, "stern", 10, {duduk: …}] · salin dari motion/episodes/049-u559/tentara.json | `motion/episodes/049-u559/tentara.json` | main +12 cabang |
| racikan episode | tunjuk (tripo:idle + pegang) | `046:tunjuk` | ["tripo:idle", 0, 5, "stern", 8, {pegang: …}] · salin dari motion/episodes/046-venturer-u864/tentara.json | `motion/episodes/046-venturer-u864/tentara.json` | main +16 cabang |
| racikan episode | tunjukL (tripo:idle + pegang) | `043:tunjukL` | ["tripo:idle", 0, 5, "shock", 10, {pegang: …}] · salin dari motion/episodes/043-uss-johnston/tentara.json | `motion/episodes/043-uss-johnston/tentara.json` | main +15 cabang |
| racikan episode | turun (tripo:jump_down + tahan) | `054:turun` | ["tripo:jump_down", 0, 0, "tegang", 30, {tahan: …}] · salin dari motion/episodes/054-lightoller-dunkirk/tenta… | `motion/episodes/054-lightoller-dunkirk/tentara.json` | cabang claude/eps-054-lightoller-dunkirk |

## Kit dunia dan efek (motion/kit)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam.js | alur roda/rantai yang muncul tepat waktu dilewati · AL.pijak(aktor, .07) sesudah L.pose(t… | `alam.js:jejakKendaraan` | jejakKendaraan(L, {mulai: detik, dalam: .07, lapis: 0/1}) | `motion/kit/alam.js` | main +24 cabang · disetujui user (26 Des) |
| alam.js | kawah bom yang baru ada sesudah detik itu (pasangan kit efek) · AL.siap() sekali, sesudah… | `alam.js:kawah` | kawah(x, z, jari, detik) | `motion/kit/alam.js` | main +24 cabang · disetujui user (26 Des) |
| alam.js | tinggi tanah termasuk perbukitan di luar peta | `alam.js:tinggi` | tinggi(x, z) | `motion/kit/alam.js` | main +24 cabang · disetujui user (26 Des) |
| barisan.js | // tiap frame; jarakTempuh (m) menentukan fase langkah, jadi telapak tidak selip; [] = se… | `barisan.js:atur` | atur([[x, y, z, ry, jarakTempuh, benih], …]) | `motion/kit/barisan.js` | cabang claude/perang-041-048 |
| bawahlaut.js | jejak gelembung di belakang benda yang lewat (torpedo, baling-baling) | `bawahlaut.js:jejak` | jejak(w, tb => V3 / null, {laju, umur, benih}) | `motion/kit/bawahlaut.js` | main +4 cabang |
| bawahlaut.js | semburan gelembung sekali, u = detik sejak mulai (torpedo lepas, ledakan) | `bawahlaut.js:gelembungAwal` | gelembungAwal(x, y, z, u, n, benih, s) | `motion/kit/bawahlaut.js` | main +4 cabang |
| bongkar.js | bagian yang disentuh → {id, nama, info}; BK.sorot(id) menyalakannya, BK.sorot(null) memad… | `bongkar.js:kena` | kena(raycaster) | `motion/kit/bongkar.js` | main +25 cabang |
| bongkar.js | kotak batas saat itu, untuk mengatur kamera | `bongkar.js:kotak` | kotak(t, k) | `motion/kit/bongkar.js` | main +25 cabang |
| bongkar.js | sembunyikan separuh kiri yang sudah bergeser (potongan bersih dari samping) | `bongkar.js:kiri` | kiri(false) | `motion/kit/bongkar.js` | main +25 cabang |
| drama.js | angka besar di atas layar (jam, jarak, peluru); <small> untuk satuannya. hitung(t, [[t, n… | `drama.js:tampil` | tampil(html, alfa, skala) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| drama.js | jam dunia: melambat mulus mulai detik a, normal lagi tepat di detik b. Semua benda memaka… | `drama.js:jamLambat` | jamLambat({a, b, v: .17}) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| drama.js | ledakan benda yang kena tembak: kilat, percikan, lidah api tertiup ke arah e; untuk dentu… | `drama.js:kenaMesin` | kenaMesin(d, [x,y,z], [ex,ey,ez], {s}) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| drama.js | letakkan pesawat di p, hidung ke q (letaknya sesaat lagi); garisnya harus terus maju | `drama.js:terbang` | terbang(g, p, q, miring, {rpm, w, naik}) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| drama.js | rel kamera mulus (Catmull-Rom) → fungsi t untuk BIDIKAN. guncangan: pulsa(t - detik, kuat) | `drama.js:rel` | rel([[t, [p], [s], fov], …]) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| drama.js | satu garis cahaya; warna 0 = jingga, 1 = hijau | `drama.js:push` | push(p, arah, panjang, tebal, warna) | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| efek.js | → [dx, dy, dz, miring] untuk kamera; makin jauh makin kecil, datang sedikit terlambat (ge… | `efek.js:guncang` | guncang(t, [[detik, x, z, s], …], cam) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | cangkang udara mampat saja (sudah termasuk di bom/air) | `efek.js:kejut` | kejut(u, x, y, z, s) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | meledak di AIR: kilat teredam, kejut di muka air, kolom air (kolomAir), cincin buih | `efek.js:air` | air(u, x, y, z, s, {benih}) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | peluru/bom meledak di TANAH. u = detik sejak meledak (boleh minus), s = besar (1 = granat… | `efek.js:bom` | bom(u, x, y, z, s, {benih, tanah: 0..1}) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | roda/kaki menghantam genangan (tirai air; butirnya AL.percik) | `efek.js:ciprat` | ciprat(t, tb => [x, y, z, yaw, kuat], benih, s) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | satu peluru pelacak · EFEK.hujam(u, x, y, z, s, benih) peluru menghunjam tanah: semburan … | `efek.js:pelacak` | pelacak(u, dari, ke, laju) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| efek.js | tembakan meriam/senapan: lidah api, asap ke depan, debu terangkat dari tanah di bawah lar… | `efek.js:moncong` | moncong(u, [x,y,z], [arah], s, {tanah}) | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| laut.js | ledakan di darat/geladak: kilat, bola api, asap, pecahan | `laut.js:ledakan` | ledakan(u, x, y, z, s, o) | `motion/kit/laut.js` | main +24 cabang · dipakai 041 yang disetujui |
| laut.js | semburan ledakan di air, u = detik sejak meledak | `laut.js:kolomAir` | kolomAir(u, x, y, z, tinggi, jari, o) | `motion/kit/laut.js` | main +24 cabang · dipakai 041 yang disetujui |
| laut.js | tinggi air (sama dengan shader) | `laut.js:ombakH` | ombakH(x, z, t) | `motion/kit/laut.js` | main +24 cabang · dipakai 041 yang disetujui |
| medan.js | benda diam: ditaruh & dimiringkan mengikuti tanah (condong 0 = tetap tegak) | `medan.js:taruh` | taruh(aktor, x, z, ry, {condong: 1, benam: .02, alas: [lebar, panj) | `motion/kit/medan.js` | main +25 cabang |
| medan.js | tinggi tanah (persis permukaan segitiganya); MD.normal(x, z) | `medan.js:tinggi` | tinggi(x, z) | `motion/kit/medan.js` | main +25 cabang |
| motion/kit | ============ [10b] KARAKTER SERI (engine chars3d + aturan motion-shorts-3d) | `tokoh.js` | /*@KIT tokoh*/ | `motion/kit/tokoh.js` | main +46 cabang |
| motion/kit | ============ [8] MEJA PERANG (studio seri, dari 007) | `meja.js` | /*@KIT meja*/ | `motion/kit/meja.js` | main +46 cabang |
| motion/kit | ALAM (seri Opa Jenderal) | `alam.js` | /*@KIT alam*/ | `motion/kit/alam.js` | main +24 cabang · disetujui user (26 Des) |
| motion/kit | ALAT MEJA PERANG: gunting, pion bunker, peta kertas berlubang | `alat-meja.js` | /*@KIT alat-meja*/ | `motion/kit/alat-meja.js` | main +45 cabang |
| motion/kit | BARISAN JAUH: ratusan tentara stok yang berjalan, murah digambar | `barisan.js` | /*@KIT barisan*/ | `motion/kit/barisan.js` | cabang claude/perang-041-048 |
| motion/kit | BAWAH LAUT (dipanen dari 046 Venturer vs U-864, disetujui user 26 Des 2026) | `bawahlaut.js` | /*@KIT bawahlaut*/ | `motion/kit/bawahlaut.js` | main +4 cabang |
| motion/kit | BONGKAR (seri Opa Jenderal) | `bongkar.js` | /*@KIT bongkar*/ | `motion/kit/bongkar.js` | main +25 cabang |
| motion/kit | BULDOSER RANTAI 1940-an (generik, baja dicat zaitun, tanpa lambang/nomor) | `buldoser.js` | /*@KIT buldoser*/ | `motion/kit/buldoser.js` | main +45 cabang |
| motion/kit | Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang d… | `suasana.py` | /*@KIT suasana*/ | `motion/kit/suasana.py` | main +4 cabang |
| motion/kit | DEKOI KARET TIUP (seri Opa Jenderal; 002 Ghost Army) | `karet.js` | /*@KIT karet*/ | `motion/kit/karet.js` | main +45 cabang |
| motion/kit | DRAMA (rumus 042 Old 666 yang disetujui user, 26 Des 2026) | `drama.js` | /*@KIT drama*/ | `motion/kit/drama.js` | main +20 cabang · rumus 042, disetujui user |
| motion/kit | EFEK LEDAKAN & TEMBAKAN (seri Opa Jenderal) | `efek.js` | /*@KIT efek*/ | `motion/kit/efek.js` | main +24 cabang · disetujui user (26 Des) |
| motion/kit | FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | /*@KIT forma*/ | `motion/kit/forma.js` | main +45 cabang |
| motion/kit | GENANG: air yang naik di dalam ruangan tertutup, senter, dan cahaya darurat (seri Opa Jen… | `genang.js` | /*@KIT genang*/ | `motion/kit/genang.js` | main +19 cabang |
| motion/kit | KENDARAAN HALUS (seri Opa Jenderal) | `kendaraan.js` | /*@KIT kendaraan*/ | `motion/kit/kendaraan.js` | main +46 cabang |
| motion/kit | Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh nump… | `suara.py` | /*@KIT suara*/ | `motion/kit/suara.py` | main +24 cabang |
| motion/kit | LANGIT BERAWAN (seri Opa Jenderal) | `langit.js` | /*@KIT langit*/ | `motion/kit/langit.js` | main +24 cabang · dipakai 041 yang disetujui |
| motion/kit | LAUT, AIR, API, ASAP (seri Opa Jenderal) | `laut.js` | /*@KIT laut*/ | `motion/kit/laut.js` | main +24 cabang · dipakai 041 yang disetujui |
| motion/kit | LINGKUNGAN P7 (seri Opa Jenderal) | `lingkungan.js` | /*@KIT lingkungan*/ | `motion/kit/lingkungan.js` | main +45 cabang |
| motion/kit | MEDAN TEMPUR (seri Opa Jenderal) | `medan.js` | /*@KIT medan*/ | `motion/kit/medan.js` | main +25 cabang |
| motion/kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu terting… | `racikan.py` | /*@KIT racikan*/ | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| motion/kit | RAIH: tangan dan badan tentara stok mengikuti benda (seri Opa Jenderal) | `raih.js` | /*@KIT raih*/ | `motion/kit/raih.js` | main +19 cabang |
| motion/kit | SALJU (dipanen dari 044 Audie Murphy, disetujui user 26 Des 2026) | `salju.js` | /*@KIT salju*/ | `motion/kit/salju.js` | main +4 cabang |
| motion/kit | SAMUDRA — laut lepas, tiang air, api & asap tebal, tali, jangkauan tangan (041, dipakai j… | `samudra.js` | /*@KIT samudra*/ | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| motion/kit | SERI — mesin episode Opa Jenderal (dari pola 003) | `seri.js` | /*@KIT seri*/ | `motion/kit/seri.js` | main +44 cabang |
| motion/kit | STUDIO UJI ASET (alur "aset dulu", SERAH-TERIMA §5 tahap A) | `studio-uji.js` | /*@KIT studio-uji*/ | `motion/kit/studio-uji.js` | main +45 cabang |
| motion/kit | Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tri… | `tentara.js` | /*@KIT tentara*/ | `motion/kit/tentara.js` | main +25 cabang |
| motion/kit | VEGETASI HALUS (seri Opa Jenderal) | `vegetasi.js` | /*@KIT vegetasi*/ | `motion/kit/vegetasi.js` | main +46 cabang |
| raih.js | badan atas membungkuk (radian), dibagi ke tiga ruas punggung | `raih.js:tekuk` | tekuk(A, maju, miring, putar) | `motion/kit/raih.js` | main +19 cabang |
| raih.js | kepala | `raih.js:nunduk` | nunduk(A, angguk, geleng) | `motion/kit/raih.js` | main +19 cabang |
| raih.js | MENGGENGGAM gagang: titik = tengah gagang, sumbu = arah gagang ke sisi IBU JARI, tebal = … | `raih.js:pegang` | pegang(A, 'Right' / 'Left', titik, sumbu, {tebal, jari, siku, k, ge) | `motion/kit/raih.js` | main +19 cabang |
| raih.js | merangkak dengan telapak dan lutut di tanah; klip = klip badan rebah (mis. 'tripo:swim' d… | `raih.js:rangkak` | rangkak(A, klip, {x, z, ry, d, fase, tanah}) | `motion/kit/raih.js` | main +11 cabang |
| raih.js | telapak kaki di titik (anak tangga, bibir perahu) | `raih.js:pijak` | pijak(A, 'Right' / 'Left', titik, {k, lutut}) | `motion/kit/raih.js` | main +19 cabang |
| raih.js | telapak tangan sampai di titik; k 0..1 campuran; siku = arah siku; jari = arah jari; tela… | `raih.js:raih` | raih(A, 'Right' / 'Left', titik, {k, siku, jari, telapak, genggam) | `motion/kit/raih.js` | main +19 cabang |
| resep-kamera.js | → nama resep; RK.R[nama].nama / .ket / .asal keterangan. Lembar pratinjau: motion/resep/l… | `resep-kamera.js:daftar` | daftar() | `motion/kit/resep-kamera.js` | main +4 cabang |
| resep-suasana.js | → {pal, laut, kit, bunyi, …}: pal = baris PALET; laut = {tampak, amp}; kit = kit yang har… | `resep-suasana.js:pakai` | pakai(nama) | `motion/kit/resep-suasana.js` | main +4 cabang |
| resep-suasana.js | semua resep masuk PALET dengan kuncinya sendiri ('malam-laut', 'kokpit', …), lalu EP.pal … | `resep-suasana.js:pasang` | pasang() | `motion/kit/resep-suasana.js` | main +4 cabang |
| resep-suasana.js | tiap frame (opsional): LAUT.visible dan LAUTU.uAmp.value menurut resep; UK.uAir kalau kit… | `resep-suasana.js:dunia` | dunia(nama, t) | `motion/kit/resep-suasana.js` | main +4 cabang |
| salju.js | jejak satu orang berjalan lurus, sudah ada di belakang, bertambah di depan | `salju.js:jejakOrang` | jejakOrang(A, klip, x, z, ry, w0, w1, blk) | `motion/kit/salju.js` | main +4 cabang |
| salju.js | satu lubang kaki di salju (pakai AL dan TENTARA_LAJU dari episode) | `salju.js:lubangKaki` | lubangKaki(x, z, ry, w, kiri) | `motion/kit/salju.js` | main +4 cabang |
| samudra.js | // lingkaran buih bekas bom | `samudra.js:jatuh` | jatuh([{t, x, z, s}], t) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | // opsional, maks 24 titik: jejak baling-baling yang MELENGKUNG; setengahLebar 0 = putus … | `samudra.js:atur` | atur(t, {jejak: [[x, z, setengahLebar, kuat], …]}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | // tangan tentara stok ke titik tertentu (IK dua ruas) | `samudra.js:jangkau` | jangkau(A, 'Left', titikDunia, {kutub}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| samudra.js | LT.kapalMati(i) // buih di garis air + jejak di belakang; ukuran = SETENGAH panjang & leb… | `samudra.js:kapal` | kapal(i, {x, z, ry, pj, lb, laju}) | `motion/kit/samudra.js` | cabang claude/perang-041-048 |
| tentara.js | → berjalan lurus dari (x, z), telapak tidak selip; A.maju('jalan', detik) → jarak tempuh … | `tentara.js:jalan` | jalan('jalan', detik, {x, z, ry, mulai: detikAwal}) | `motion/kit/tentara.js` | main +25 cabang |

## Efek suara (suara.py)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | 047 | `ladang_sunyi` | ladang_sunyi(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin ladang + serangga, sunyi sebelum tembakan (asal 047) | `senyap` | senyap(d, b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin musim dingin (asal 044/051) | `dingin` | dingin(C, a, z, v=1., b=1, s=.35) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | api menyala terus (asal 044) | `bakar` | bakar(C, a, z, v=1., b=1, ramai=1.2) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1 (asal 046) | `baling_air` | baling_air(d, b, hz, f=170., batuk=0.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling helikopter, tepukan rendah berulang (asal 053) | `bilah_heli` | bilah_heli(d, b, laju=11.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | dayung sekoci (asal 049) | `dayung` | dayung(C, a, z, v=1., b=1, jeda=1.0) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama (asal 046) | `torpedo_lewat` | torpedo_lewat(b, lama, v, dekat, pas=.5) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetesan (asal 0… | `ruang_banjir` | ruang_banjir(C, a, z, v=1., b=1, deras=.5) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam pesawat, teredam; bolong = angin masuk lubang (asal 042) | `kabin_pesawat` | kabin_pesawat(C, a, z, v=1., b=1, bolong=0, f=56, **k) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di luar pesawat bermesin bintang (asal 042) | `luar_pesawat` | luar_pesawat(C, a, z, v=1., b=1, f=56, **k) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | geladak terbuka (asal 053) | `dek_terbuka` | dek_terbuka(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gelembung naik di air (asal 050) | `gelembung` | gelembung(d, b, n=30) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gema ruang batu (penjara, lorong) (asal 051) | `ruang_batu` | ruang_batu(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gemuruh laut didengar dari dalam lambung (asal 046) | `dalamair` | dalamair(d, b) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | hujan deras di geladak (asal 043) | `hujan` | hujan(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kapal selam karam, lambung mengerang dalam gelap (asal 050) | `lambung_erang` | lambung_erang(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kokpit tertembak, mesin tersendat, angin masuk, panel bergetar (asal 052) | `kokpit_rusak` | kokpit_rusak(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | langkah banyak orang (asal 044/051) | `regu_jalan` | regu_jalan(C, a, z, v=1., b=1, laju=.27, pan=0., n=3) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut + angin di pantai atau geladak (asal 048) | `alas_laut` | alas_laut(C, a, z, v=.5, b=1, n=1.0) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut dalam, sunyi (asal 046) | `laut_dalam` | laut_dalam(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut malam (asal 049) | `malam_laut` | malam_laut(C, a, z, v=1., b=1, besar=1.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | meriam raksasa di cakrawala, gemuruh tanpa ketajaman (asal 043) | `meriam_jauh` | meriam_jauh(b, besar=1.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam (asal 043) | `mesin_kapal` | mesin_kapal(C, a, z, v=1., b=1, f=None) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik kapal selam merayap (asal 046) | `motor_listrik` | motor_listrik(d, b, f=62.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik torpedo: dengung bernada + desis baling-baling (asal 050) | `dengung_torpedo` | dengung_torpedo(d, b, f=240., naik=0.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | orang berbisik tanpa kata (asal 046) | `bisik` | bisik(d, b) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | panel bergetar (asal 042/053) | `geletar` | geletar(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | peluru memantul dari baja tebal, badan tank berdengung (asal 047) | `lonceng_baja` | lonceng_baja(b, f=1.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ruang kendali kapal selam di bawah air (asal 046) | `ruang_selam` | ruang_selam(C, a, z, v=1., b=0) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank berjalan (asal 047) | `tank_jalan` | tank_jalan(d, b, v=1.) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank merayap, diesel berat + rantai berderak (asal 044) | `rantai_tank` | rantai_tank(C, a, z, v=1., b=1, pan=0., tutupi=900) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tarik dan buang napas (asal 050) | `napas` | napas(b) | `motion/kit/suasana.py` | main +4 cabang |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | udara mampat menendang torpedo keluar tabung (asal 046) | `embus` | embus(b, d=.9) | `motion/kit/suasana.py` | main +4 cabang |
| efek suara tunggal (motion/kit/suara.py) | Angin | `angin` | angin(d, b=1, siulan=.4) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | Api | `api` | api(d, b=1, ramai=1.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | bom jatuh | `siul` | siul(d, b=1, f0=2100., f1=820.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali | `plume` | plume(b=1, besar=1.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Camar | `camar` | camar(b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Decit | `decit` | decit(d, b=1) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | Denting | `denting` | denting(b=1, F=(410, 933, 1480, 2210, 3070), tau=.35) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Dering | `dering` | dering(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Desis | `desis` | desis(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Flak | `flak` | flak(b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Gedebuk | `gedebuk` | gedebuk(b=1, f=62., tau=.16) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Gemericik | `gemericik` | gemericik(d, b=1, laju=22) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | haluan membelah air | `belah` | belah(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Jantung | `jantung` | jantung(b=1) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | jarak: array meter per sampel; sumber(tau_detik) → sinyal pada waktu sumber | `lewat` | lewat(jarak, sumber, acuan=20.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | kaca pecah: hentakan lalu serpihan berjatuhan | `kaca` | kaca(b=1, besar=1.) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | Kertas | `kertas` | kertas(b=1, d=.28) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | lambung kapal mengerang (stick-slip lewat resonansi pelat) | `erang` | erang(d, b=1, f=70., kuat=1.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Langkah | `langkah` | langkah(n, laju=.5, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Laut | `laut` | laut(d, b=1, besar=1.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Ledak | `ledak` | ledak(b=1, besar=1., jauh=0.) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) pengali nada | `radial` | radial(d, b=1, f0=56., rpm=lambda u: 1. + 0 * u, kasar=.5) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | mesin kapal: hentak + dengung; rpm(u) 0..1 | `mesin` | mesin(d, b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | pelat besi sobek | `sobek` | sobek(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | peluru menembus kulit aluminium: tok tajam + dengung pelat | `kena` | kena(b=1, n=6, laju=.055) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | pesawat lewat; titik terdekat di pas*lama | `lintas` | lintas(b=1, lama=1.6, dekat=9., v=130., f0=104., pas=.5) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | Pompa | `pompa` | pompa(d, b=1, laju=2.2) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | rana + film digulung | `jepret` | jepret(b=1) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | rentetan meriam otomatis 20 mm | `meriam` | meriam(b=1, n=4, laju=.12) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | Selang | `selang` | selang(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema badan | `senapan` | senapan(d, b=1, laju=12.5, berat=1.) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | Sorak | `sorak` | sorak(d, b=1, n=54) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | suara orang di ujung telepon, tanpa kata | `corong` | corong(d, b=1) | `motion/kit/suara.py` | main +24 cabang |
| efek suara tunggal (motion/kit/suara.py) | sumber untuk lewat() | `pemburu` | pemburu(b=1, f0=104.) | `motion/kit/suara.py` | main +20 cabang |
| efek suara tunggal (motion/kit/suara.py) | terompet Jericho + baling-baling mesin | `sirene` | sirene(b=1, f0=520., f1=760.) | `motion/kit/suara.py` | main +24 cabang |
| racikan bunyi per kejadian (motion/kit/racikan.py) | air menetes di ruang besi (asal 050) | `tetes` | tetes(C, t, v=.3, b=1, n=6, jeda=.62) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | pesawat_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | seret_besi(C, a, z, v=.62, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | bata_jatuh(C, t, v=.4, b=1, n=14) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang berteriak tanpa kata (asal 051) | `teriak` | teriak(C, t, v=.28, p=0., b=1, d=1.5) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | dorong_meriam(C, a, z, v=.42, p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | tembok_runtuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | cangkir digeser lalu beradu (asal 049) | `cangkir` | cangkir(C, t, v=.3, p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | geser_kayu(C, t, v=.5, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret peluru menyapu air (asal 054) | `ciprat_rentet` | ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | dermaga(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | jantung_lambat(C, a, z, v=.66, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | meledak_dari_dalam(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | ledakan_raksasa(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | halaman buku dibalik (asal 049) | `halaman` | halaman(C, t, v=.34, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | haluan_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | heli_jatuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jam berdetak dari a sampai z; v1 = keras di akhir, untuk hitung mundur (asal 051) | `detak` | detak(C, a, z, v=.12, v1=None, dt=.5) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jangkrik malam (asal 047) | `jangkrik` | jangkrik(C, a, z, v=.045, p=.3) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | jeruji(C, t, v=.5, p=-.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | kabel_seret(C, t, v=.55, p=.3, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | kanopi_macet(C, t, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak (as… | `benturan_baja` | benturan_baja(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapur mencoret papan tulis (asal 052) | `kapur` | kapur(C, t, v=.22, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kerumunan bergumam rendah (asal 054) | `gumam` | gumam(C, a, z, v=.22, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | burung(C, t, v=.12, p=.3, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | laci besi ditarik sampai mentok (asal 049) | `laci` | laci(C, t, v=.7, p=.15, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | lampu_padam(C, t, v=.4, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | dentuman_bawah_air(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | lonceng_selam(C, t, v=.5, p=.2, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | putar_menara(C, a, z, v=.55, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | menara_macet(C, a, z, v=.9, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | kantong_napas(C, t, v=.75, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | mesin_mati(C, a, z, v=1.35, b=1, f=56) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | mesin_dari_dalam(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | mesin_batuk(C, t, v=.28, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | motor_padam(C, t, v=.8, d=2.1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | oli_menyembur(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang merayap di rumput (asal 047) | `merayap` | merayap(C, a, z, v=.22, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang muncul ke permukaan (asal 049) | `kepala_muncul` | kepala_muncul(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang terjun ke air (asal 049) | `masuk_air` | masuk_air(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | kayu_derit(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | parasut mengembang (asal 055) | `parasut` | parasut(C, t, v=.5, p=-.4, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | klik_kosong(C, t, v=1., p=.05, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | peluit_kapal(C, t, v=.35, p=.1, d=1.3) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit penjaga atau perwira (asal 051) | `peluit` | peluit(C, t, v=.10, p=.3) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | kena_besar(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru di peti meletus sendiri karena api (asal 055) | `peluru_meletus` | peluru_meletus(C, t, v=.55, b=1, n=9) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | isi_meriam(C, t, v=.5, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | pantul_dari_dalam(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | pantul_tank(C, t, v=1., p=0., b=1, f=1.) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | tiang_air(C, t, v=.9, p=0., b=1, besar=1.5) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam mendekat, tepat sebelum kena di t (asal 043) | `peluru_datang` | peluru_datang(C, t, v=.3, p=0., b=1, d=.75) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | pesawat_menembak(C, a, z, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pensil menggores kertas atau peta (asal 051) | `pensil` | pensil(C, a, z, v=.3, b=1, f=9) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | periskop(C, t, v=.8, p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | tertembak(C, a, z, v=.7, b=1, n=8) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat melintas, paling dekat di t (asal 048/051) | `pesawat_lewat` | pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat menukik, raungnya naik (asal 052) | `menukik` | menukik(C, a, z, v=1.25, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | mendarat_darurat(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ping sonar pemburu kapal selam (asal 049) | `asdic` | asdic(C, t, v=.13, p=.4, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | pintu_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | palka_bom(C, t, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu sekat atau palka baja ditutup (asal 050) | `tutup_palka` | tutup_palka(C, t, v=.55, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | pipa_pecah(C, a, z, v=.8, p=-.35, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | pita_peluru(C, t, v=.5, p=.1, b=1, n=16) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | radio(C, a, z, v=.34, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | roda_katup(C, t, v=.36, p=-.35, b=1, n=3) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda pesawat menghantam geladak, ban berdecit (asal 053) | `roda_pantul` | roda_pantul(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | sakelar(C, t, v=.8, p=-.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | lonceng_kapal(C, t, v=.42, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru masuk air (asal 054) | `ciprat` | ciprat(C, t, v=.5, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | selongsong_meriam(C, t, v=.30, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | sekat_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | selongsong berjatuhan di geladak atau baja (asal 044) | `selongsong` | selongsong(C, t, v=.22, b=1, n=8, jeda=.12) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin dikokang, dua ketukan (asal 044) | `kokang` | kokang(C, t, v=.55, p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | waktu_melambat(C, t, v=1.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | tutup_tangki(C, t, v=1., p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | meriam_tank(C, t, v=1., p=0., b=1, besar=1.4) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tong bom laut bergulir, masuk air, lalu meledak di bawah (t = ledakannya) (asal 049) | `bom_laut` | bom_laut(C, t, v=1., p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo ditendang udara mampat dari tabung geladak; k < 1 = lambat (asal 043) | `torpedo_lepas` | torpedo_lepas(C, t, v=1., p=0., b=1, k=1.) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (asal 050) | `torpedo_kena` | torpedo_kena(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |
| racikan bunyi per kejadian (motion/kit/racikan.py) | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | dentuman_puncak(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/pustaka-bersama |

## Tekstur hasil hitungan sendiri

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam | Tekstur Daun | `daun` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/daun.webp` | main +24 cabang |
| alam | Tekstur Kerikil | `kerikil` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kerikil.webp` | main +24 cabang |
| alam | Tekstur Kulit | `kulit` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kulit.webp` | main +24 cabang |
| alam | Tekstur Serasah | `serasah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/serasah.webp` | main +24 cabang |
| alam | Tekstur Tanah | `tanah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/tanah.webp` | main +24 cabang |
| langit | Tekstur Awan cumulus | `awan-cumulus` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/awan-cumulus.webp` | main +24 cabang |
| langit | Tekstur Buih | `buih` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/buih.webp` | main +24 cabang |
| langit | Tekstur Ombak | `ombak` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/ombak.webp` | main +24 cabang |

## Alat

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| motion/kit | RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) | `resep-kamera.js` | /*@KIT resep-kamera*/ | `motion/kit/resep-kamera.js` | main +4 cabang |
| motion/kit | RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi latar (seri … | `resep-suasana.js` | /*@KIT resep-suasana*/ | `motion/kit/resep-suasana.js` | main +4 cabang |
| motion/tools | Angkanya petunjuk mencari masalah, BUKAN target: yang menentukan motion/KARTU-SKOR.md. | `motion/tools/cek-bidikan.cjs` |  | `motion/tools/cek-bidikan.cjs` | main +19 cabang |
| motion/tools | Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat mot… | `motion/tools/glb-data.py` |  | `motion/tools/glb-data.py` | main +45 cabang |
| motion/tools | Cek alur py | `motion/tools/cek-alur.py` |  | `motion/tools/cek-alur.py` | main +3 cabang |
| motion/tools | Cek campur py | `motion/tools/cek-campur.py` |  | `motion/tools/cek-campur.py` | main +25 cabang |
| motion/tools | Cek GERAK satu episode motion (bukan potret diam): benda yang berhenti mendadak, muncul/h… | `motion/tools/cek-gerak.cjs` |  | `motion/tools/cek-gerak.cjs` | main +24 cabang |
| motion/tools | Cek orang cjs | `motion/tools/cek-orang.cjs` |  | `motion/tools/cek-orang.cjs` | main +24 cabang |
| motion/tools | Cek ORANG satu episode motion: badan nembus benda, dua orang bertumpuk, orang kaku sepert… | `motion/tools/cek-tembus.cjs` |  | `motion/tools/cek-tembus.cjs` | main +19 cabang |
| motion/tools | Cek panen py | `motion/tools/cek-panen.py` |  | `motion/tools/cek-panen.py` | main +4 cabang |
| motion/tools | Cek pub cjs | `motion/tools/cek-pub.cjs` |  | `motion/tools/cek-pub.cjs` | main +24 cabang |
| motion/tools | Cek resep py | `motion/tools/cek-resep.py` |  | `motion/tools/cek-resep.py` | main +8 cabang |
| motion/tools | Cek titik cjs | `motion/tools/cek-titik.cjs` |  | `motion/tools/cek-titik.cjs` | main +24 cabang |
| motion/tools | Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/words.json (g… | `motion/tools/sejajar-vo.py` |  | `motion/tools/sejajar-vo.py` | main +25 cabang |
| motion/tools | Data ep py | `motion/tools/data-ep.py` |  | `motion/tools/data-ep.py` | main +8 cabang |
| motion/tools | Gerbang sebelum pratinjau motion ditunjukkan ke user: titik rusak (kotak hitam), gerak, j… | `motion/tools/gerbang.sh` |  | `motion/tools/gerbang.sh` | main +24 cabang |
| motion/tools | Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, semua hitunga… | `motion/tools/panggang-alam.py` |  | `motion/tools/panggang-alam.py` | main +24 cabang |
| motion/tools | Juri py | `motion/tools/juri.py` |  | `motion/tools/juri.py` | main +19 cabang |
| motion/tools | Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi episode d… | `motion/tools/ep-urai.py` |  | `motion/tools/ep-urai.py` | main +20 cabang |
| motion/tools | Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode. | `motion/tools/kit-sisip.py` |  | `motion/tools/kit-sisip.py` | main +45 cabang |
| motion/tools | Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh di speaker… | `motion/tools/sfx-heboh.sh` |  | `motion/tools/sfx-heboh.sh` | main +25 cabang |
| motion/tools | Lembar untuk JURI (tes bisu, motion/KARTU-SKOR.md): tiap adegan 3 gambar (awal, tengah, a… | `motion/tools/lembar-juri.cjs` |  | `motion/tools/lembar-juri.cjs` | main +19 cabang |
| motion/tools | Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, ledakan) + wak… | `motion/tools/mulai.sh` |  | `motion/tools/mulai.sh` | main +20 cabang |
| motion/tools | Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-vo.py <EP> | `motion/tools/cek-vo.py` |  | `motion/tools/cek-vo.py` | main +15 cabang |
| motion/tools | Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion/kit/langi… | `motion/tools/panggang-langit.py` |  | `motion/tools/panggang-langit.py` | main +24 cabang |
| motion/tools | Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke folder kerja … | `motion/tools/gerak-lib.py` |  | `motion/tools/gerak-lib.py` | main +44 cabang |
| motion/tools | Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar repo. Aman … | `motion/tools/siap-alat.sh` |  | `motion/tools/siap-alat.sh` | main +20 cabang |
| motion/tools | Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipakai mf.py po… | `motion/tools/chrome-cloud.sh` |  | `motion/tools/chrome-cloud.sh` | main +46 cabang |
| motion/tools | Potret cepat beberapa detik sekaligus. Dipanggil intip.sh; argumen: <EP> <folder> <detik,… | `motion/tools/intip.cjs` |  | `motion/tools/intip.cjs` | main +20 cabang |
| motion/tools | Pustaka gerak py | `motion/tools/pustaka-gerak.py` |  | `motion/tools/pustaka-gerak.py` | main +6 cabang |
| motion/tools | Rakit adegan uji aset (SERAH-TERIMA §5 tahap A) dari adegan episode yang sudah disiapkan … | `motion/tools/uji-aset.sh` |  | `motion/tools/uji-aset.sh` | main +45 cabang |
| motion/tools | Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah menit). Pakai… | `motion/tools/intip.sh` |  | `motion/tools/intip.sh` | main +20 cabang |
| motion/tools | Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-form… | `motion/tools/bangun-pub.py` |  | `motion/tools/bangun-pub.py` | main +46 cabang |
| motion/tools | Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri. | `motion/tools/ep-rakit.py` |  | `motion/tools/ep-rakit.py` | main +44 cabang |
| motion/tools | Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang terpasang. | `motion/tools/siapkan.sh` |  | `motion/tools/siapkan.sh` | main +46 cabang |
| motion/tools | Render mp4 py | `motion/tools/render-mp4.py` |  | `motion/tools/render-mp4.py` | main +8 cabang |
| motion/tools | Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV. | `motion/tools/sfx.mjs` |  | `motion/tools/sfx.mjs` | main +46 cabang |
| motion/tools | Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume patokan 04… | `motion/tools/suara.sh` |  | `motion/tools/suara.sh` | main +20 cabang |
| motion/tools | Sfx naik py | `motion/tools/sfx-naik.py` |  | `motion/tools/sfx-naik.py` | main +20 cabang |
| motion/tools | Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (scene jadi r… | `motion/tools/simpan.sh` |  | `motion/tools/simpan.sh` | main +46 cabang |
| motion/tools | Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skill motion-f… | `motion/tools/edpatch.py` |  | `motion/tools/edpatch.py` | main +46 cabang |
| motion/tools | Uji medan cjs | `motion/tools/uji-medan.cjs` |  | `motion/tools/uji-medan.cjs` | main +25 cabang |
| motion/tools | Vo gratis py | `motion/tools/vo-gratis.py` |  | `motion/tools/vo-gratis.py` | main +24 cabang |
| motion/tools | words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format. | `motion/tools/kata-ep.py` |  | `motion/tools/kata-ep.py` | main +44 cabang |
| tools/forma | Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 1… | `tools/forma/alat-cerita.mjs` |  | `tools/forma/alat-cerita.mjs` | main +21 cabang |
| tools/forma | Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter)… | `tools/forma/alat-perang.mjs` |  | `tools/forma/alat-perang.mjs` | main +25 cabang |
| tools/forma | Alat kokpit jarak dekat untuk kit episode 051, 052, 053, 057: kulit kabin, kaca berbingka… | `tools/forma/alat-kokpit.mjs` |  | `tools/forma/alat-kokpit.mjs` | main +20 cabang |
| tools/forma | Aset khusus cerita 039, 041–059 (bukan stok alutsista): gabungan DATA dari kit per episod… | `tools/forma/stok-cerita.mjs` |  | `tools/forma/stok-cerita.mjs` | main +21 cabang |
| tools/forma | Bangkai pesawat untuk 041: aset stok dipotong jadi beberapa keping, tiap keping dimiringk… | `tools/forma/bangkai-pesawat.py` |  | `tools/forma/bangkai-pesawat.py` | cabang claude/perang-041-048 |
| tools/forma | Cek awak: apakah kepala (dan helm) tentara di titik duduk/berdiri menembus atap, tiang, a… | `tools/forma/cek-awak.mjs` |  | `tools/forma/cek-awak.mjs` | main +25 cabang |
| tools/forma | Cek balik py | `tools/forma/cek-balik.py` |  | `tools/forma/cek-balik.py` | main +25 cabang |
| tools/forma | Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK d… | `tools/forma/cek-kedip.mjs` |  | `tools/forma/cek-kedip.mjs` | main +25 cabang |
| tools/forma | Cek melar py | `tools/forma/cek-melar.py` |  | `tools/forma/cek-melar.py` | main +25 cabang |
| tools/forma | Cek rantai menembus spatbor: dilihat lurus dari atas, adakah mata rantai yang muncul di a… | `tools/forma/cek-rantai.py` |  | `tools/forma/cek-rantai.py` | main +24 cabang |
| tools/forma | Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STO… | `tools/forma/stok-alutsista.mjs` |  | `tools/forma/stok-alutsista.mjs` | main +25 cabang |
| tools/forma | Daftar stok aset perang (non-karakter): nama, kelompok, poros part, dan batas gerak yang … | `tools/forma/stok-perang.mjs` |  | `tools/forma/stok-perang.mjs` | main +25 cabang |
| tools/forma | Halaman "Gudang aset perang": semua benda di stok-perang.mjs bisa diputar di browser deng… | `tools/forma/gudang-aset.mjs` |  | `tools/forma/gudang-aset.mjs` | main +25 cabang |
| tools/forma | Halaman "Medan tempur": kendaraan stok melaju di tanah berkawah (motion/kit/medan.js), te… | `tools/forma/medan-tempur.mjs` |  | `tools/forma/medan-tempur.mjs` | main +25 cabang |
| tools/forma | Halaman contoh "bongkar": aset alutsista yang punya resep isi (tools/forma/isi/resep/*.js… | `tools/forma/bongkar-contoh.mjs` |  | `tools/forma/bongkar-contoh.mjs` | main +25 cabang |
| tools/forma | Kaca bening + ruang berisi untuk badan yang tadinya pejal (kendaraan rudal, radar, dan me… | `tools/forma/kaca-ruang.mjs` |  | `tools/forma/kaca-ruang.mjs` | main +24 cabang |
| tools/forma | Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudu… | `tools/forma/lembar-episode.py` |  | `tools/forma/lembar-episode.py` | main +21 cabang |
| tools/forma | Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pem… | `tools/forma/potret.mjs` |  | `tools/forma/potret.mjs` | main +25 cabang |
| tools/forma | Memeriksa isi (interior) tiap resep bongkar: adakah komponen yang keluar menembus kulit s… | `tools/forma/cek-isi.mjs` |  | `tools/forma/cek-isi.mjs` | main +25 cabang |
| tools/forma | Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentu… | `tools/forma/ringkas-glb.mjs` |  | `tools/forma/ringkas-glb.mjs` | main +25 cabang |
| tools/forma | Native GLTFLoader r128 + formaAktor/formaDandani; no renderer. | `tools/forma/qa-paperclip-030.mjs` |  | `tools/forma/qa-paperclip-030.mjs` | main +29 cabang |
| tools/forma | Pahat tangan orang (bukan Sculta): kulit mulus dari gabungan kapsul (jarak bertanda + sam… | `tools/forma/pahat-tangan.py` |  | `tools/forma/pahat-tangan.py` | main +25 cabang |
| tools/forma | Pohon jauh yang ringan: potret pohon asli dari dua sisi, lalu jadikan dua papan bersilang… | `tools/forma/papan-pohon.mjs` |  | `tools/forma/papan-pohon.mjs` | main +20 cabang |
| tools/forma | Qa colditz 036 mjs | `tools/forma/qa-colditz-036.mjs` |  | `tools/forma/qa-colditz-036.mjs` | main +29 cabang |
| tools/forma | Qa deadhand 038 mjs | `tools/forma/qa-deadhand-038.mjs` |  | `tools/forma/qa-deadhand-038.mjs` | main +29 cabang |
| tools/forma | Qa teka teki 032 mjs | `tools/forma/qa-teka-teki-032.mjs` |  | `tools/forma/qa-teka-teki-032.mjs` | main +29 cabang |
| tools/forma | Qa vasa 033 mjs | `tools/forma/qa-vasa-033.mjs` |  | `tools/forma/qa-vasa-033.mjs` | main +29 cabang |
| tools/forma | Qa whiskey 034 mjs | `tools/forma/qa-whiskey-034.mjs` |  | `tools/forma/qa-whiskey-034.mjs` | main +29 cabang |
| tools/forma | Qa woyla 037 mjs | `tools/forma/qa-woyla-037.mjs` |  | `tools/forma/qa-woyla-037.mjs` | main +29 cabang |
| tools/forma | Qa zanzibar 035 mjs | `tools/forma/qa-zanzibar-035.mjs` |  | `tools/forma/qa-zanzibar-035.mjs` | main +29 cabang |
| tools/forma | Register every Forma GLB a story uses (formaActor('key') / barang('key') / kit:'mr-..') i… | `tools/forma/sync-glb.mjs` |  | `tools/forma/sync-glb.mjs` | main +59 cabang |
| tools/forma | Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mj… | `tools/forma/tanam-tekstur.py` |  | `tools/forma/tanam-tekstur.py` | main +25 cabang |
