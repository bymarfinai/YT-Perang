# 046 — papan versi Claude (dibuat dari nol, 26 Des 2026)
Angka yang habis: **jarum baterai** (alat ukur kecil di atas layar + panel aslinya di kapal), ditambah 1, 2, 3 HOURS. Empat tempat: ruang kendali Venturer (satu ruang yang sama), ruang torpedo, bawah laut, permukaan laut.
Cerita sunyi: orang bekerja pelan sambil menahan suara. Pertanyaan pembuka: bisa kena sebelum baterainya habis? Dijawab "they run right into the fourth" dan "make it home".

| # | Orang & aksi | Bidikan | Judul / angka | Bunyi yang kelihatan sumbernya |
|---|---|---|---|---|
| 1 hook | Venturer muncul dari gelap, haluan menuju kamera | bawah laut, rendah tiga perempat depan | — | dengung motor listrik, gelembung |
| 2 dalam | dua juru kemudi kedalaman, juru dengar, juru peta, juru waktu, kapten dari belakang di tengah | menyusuri ruang kendali → panel baterai, juru listrik mencatat | jarum baterai muncul | detak, kipas, besi mengerang |
| 3 buru | dua kapal selam: yang besar berkelok, yang kecil mengikuti; lalu yang besar menghilang di gelap | dari atas, dua siluet → dari dek Venturer | jarum turun | baling-baling jauh hilang-timbul |
| 4 norwegia | tiang periskop membelah laut dingin, gunung bersalju | setinggi air | OFF NORWAY · FEBRUARY 1945 | angin, ombak |
| 5 uboat | U-864 lewat besar; mesinnya tersendat, bunyinya menyebar sebagai riak | dari bawah haluan → buritan | — | mesin batuk, satu riak tiap hentakan |
| 6 dengar | juru dengar memutar roda, kapten berdiri di belakangnya; semua menahan diri | dari balik bahu kapten → dekat juru dengar | jarum | mesin lawan di pelantang |
| 7 jam | jam dinding berputar; juru kemudi berkeringat dingin; juru dengar menekan pelantang; jarum jatuh | dekat-dekat, dipotong cepat | 1 HOUR · 2 HOURS · 3 HOURS | detak makin rapat |
| 8 peta | juru peta menggambar zigzag, juru waktu memegang jam henti, kapten mengamati | sedang → dekat peta | jarum hampir merah | goresan pensil |
| 9 titik | garis putus-putus sampai titik kosong; titik yang sama di laut, di depan U-864 | peta dari atas → laut dari atas | — | goresan, lalu dengung |
| 10 putus | kapten menurunkan tangan, semua kepala menoleh; regu torpedo menarik tuas | ruang kendali → ruang torpedo | jarum berhenti | hening, tuas, hentakan udara |
| 11 luncur | empat torpedo keluar menyebar, Venturer menukik | depan haluan | 1 2 3 4 | empat desis, lambung berderak |
| 12 hindar | U-864 berbelok, tiga torpedo lewat; yang keempat **gerak lambat** | mengikuti torpedo → samping lambung → hidung torpedo ke-4 | 1 · 2 · 3 · 4 | tiga lintasan, lalu hening |
| 13 kena | siluet disinari ledakan dari jauh | luar, jauh | — | satu ledakan dalam yang besar |
| 14 hilang | air gelap kosong, gelembung naik; lalu awak Venturer diam, juru dengar menurunkan kepala | jauh → ruang kendali | — | besi jauh, sunyi |
| 15 pulang | haluan Venturer menembus permukaan, awak di menara menatap pantai | samping haluan → menara | — | air, udara, ombak |
| 16 akhir | tangan menyelesaikan garis pensil dan berhenti tepat di titik | peta dari atas, kamera melambat | — | goresan terakhir, satu detak |

Gerak lambat: satu kali, 58,1–60,35 dtk (jeda narator). Tiga torpedo pertama kecepatan normal. Normal lagi = potong ke luar + ledakan.
Tanpa orang yang kelihatan (sengaja): 1, 3, 4, 5, 9, 11, 12, 13 dari luar kapal; 8–9 dan 16 dekat peta. Awak U-864 tidak diperlihatkan, ledakannya tidak dirayakan.

**Temuan `cek-gerak.cjs` yang memang disengaja:** semua MUNCUL/HILANG/MELONCAT/BERHENTI ada di potongan gambar di dalam satu adegan (4,59 panel baterai · 13,4 pindah ke dek Venturer · 35,1 panel · 38,3 dekat peta · 44,1 dari peta ke laut · 47,5 ruang torpedo · 64,2 kembali ke ruang kendali · 66,8 ke menara). Torpedo MUNCUL 48,8 / 49,4 / 50,0 = keluar dari tabung haluan, tertutup semburan gelembung.

**Revisi 26 Des (putaran 1):**
- **Ledakan (adegan 13):** U-864 dipotong jadi dua di depan menara (`PCH`): kilat pendek, cangkang kejut, semburan gelembung bercabang (`ledakAir`), serpihan (`SERPIH`), udara bocor dari kedua ujung patah, lalu dua bagian tenggelam. Awan bulat yang lama dibuang.
- **Baju awak:** jangan pakai `kerah: 'bulu'` untuk sweter; itu kerah bulu cerpelai (berbintik hitam, tepinya bergerigi). Sekarang tanpa kerah tambahan.
- **Ruang kendali pembuka (adegan 2):** dua juru kemudi, juru waktu, dan juru katup kelihatan di posnya di sekitar kapten.

## Revisi 2 (26 Des 2026, atas penilaian user: gerak masih kaku, orang menembus benda, gerak lambat tidak terasa)

- **Gerak lambat (58,1–60,35):** kamera pindah ke depan torpedo keempat. Setengah detik ia melesat mendekat dengan kecepatan biasa, lalu waktu turun ke 17% selama 2,0 detik; torpedo lewat di samping kamera dan masuk ke lambung, kamera bergeser menyamping. Normal lagi tepat di ledakan. Torpedo ketiga dimajukan ke 57,36 supaya ada tempat; suaranya ikut, ditambah bunyi torpedo keempat melesat.
- **Kena:** kamera dari sekitar 162 m jadi 75 m, ledakan dan patahan memenuhi lebar layar.
- **Awak:** semua yang duduk sekarang tegak dan tangannya bekerja (memutar kenop, menulis, menyetir). Klip duduk stok membungkuk dalam di tengahnya; itu yang dulu membuat kepala masuk ke peta dan juru dengar tiba-tiba tegak. Dipakai opsi baru `sikap` di `panggang-tokoh.cjs`: badan bertahan di satu sikap, tangan tetap bekerja.
- **Kapten:** memberi isyarat tahan waktu "won't use his sonar", menunjuk waktu "longer" lewat perpindahan halus (kaki tidak meluncur lagi), menunduk pelan di "lost".
- **Buru (13–16):** U-864 menyilang di depan haluan sambil meninggalkan jejak, kamera bergerak maju sepanjang geladak.
- **cek-tembus:** sebelum 9 temuan (8 kaku, 1 kaki meluncur), sesudah 0.
- **cek-gerak:** 41 temuan, semuanya di pergantian gambar di dalam adegan (4,6; 13,42; 35,1; 38,3; 44,05; 47,45; 57,6; 64,25; 66,8) atau torpedo keluar tabung (48,79; 49,43; 50,03).
- **Yang masih kurang:** di 58,35–60,0 baling-baling dan gelembung torpedo keempat ada di luar bingkai (yang kelihatan badan dan hidungnya); belum dicoba di HP asli.

## Revisi 3 (26 Des 2026, penggambaran adegan; panduan `motion/PENGGAMBARAN-ADEGAN.md`)

Naskah, suara narator, waktu kata, dan efek layar tidak berubah. Ruang kendali (adegan 2, 6, 7, 10) tidak diubah. Baris di bawah menggantikan tabel di atas untuk adegan yang sama.

| Adegan | Siapa, tangannya apa | Depan / tengah / belakang | Gambar pertama → terakhir | Ukuran | Cahaya |
|---|---|---|---|---|---|
| 1 hook | juru dengar menekan pelantang; lalu Venturer | muka / meja / ruang; lalu geladak / U-864 / permukaan | muka serius memenuhi layar → buritan U-864 tepat di depan haluan | sangat dekat → besar | lampu hangat dari meja → biru |
| 3 buru | Venturer; awak panel melonggarkan kerah | geladak / U-864 / permukaan; lalu muka / ruang | U-864 menyilang → sekali dari atas, berbelok → lewat di atas kepala sampai baling-baling → muka cemas, lampu meredup → U-864 mengecil | besar, jauh, sangat besar, muka, besar | permukaan terang di belakang siluet |
| 4 norwegia | periskop Venturer | percikan / tiang / gunung salju | laut kosong → tiang memecah air, air mengalir turun → lewat lensa, garis bidik bertemu pipa napas U-864 | sedang → sangat dekat → bulat lensa | matahari dari samping |
| 5 uboat | U-864 | geladak / menara / jejak | haluan → pipa napas dan menara lewat di depan kamera | sangat besar | sinar dari permukaan |
| 8 peta | tangan juru peta menarik garis | lengan / garis / meja | pensil di ujung garis → garis zigzag sampai pinggir | dekat; kamera ikut pensil | lampu meja |
| 11 luncur | torpedo | hidung torpedo / haluan / menara | moncong tabung → menempel torpedo kedua yang menjauh → Venturer menukik di depan kamera | besar | sinar miring |
| 12 hindar | torpedo ke-1; lalu buritan U-864; lalu torpedo ke-4 | baling-baling / lambung / permukaan | U-864 kecil di kejauhan → haluannya lewat besar di samping; torpedo ke-4 utuh dengan baling-baling dan gelembungnya, lalu lambung mengisi layar | sedang → sangat besar | gelap ke arah lambung |
| 13 kena | sekali dari luar; lalu juru dengar tersentak | muka / jam / dinding | ledakan → ruangan tenang, dentuman sampai, debu jatuh dan lampu bergetar → muka sedih | jauh sekali → muka | lampu meja bergetar |
| 15 pulang | awak menghirup udara, tersiram air laut | bibir menara / muka / kapten dari belakang | haluan menembus permukaan → muka cemas jadi lega | besar → muka | matahari rendah |

- **cek-bidikan** (sebelum → sesudah): orang dekat 16% → 24%, muka kelihatan 4% → 12%, kamera 0,25 → 0,30, bidikan 31 → 36 (2,5 → 2,2 dtk per bidikan). Pembanding 042: 12% / 6% / 0,48 / 2,7.
- **cek-tembus** 0. **cek-titik** 0. Temuan `cek-gerak` semuanya di potongan gambar di dalam adegan, atau torpedo keluar tabung.
- **SFX** ikut: detak di pelantang telinga di detik 0, baling-baling lewat di atas kepala, daya meredup, periskop memecah air, dentuman yang sampai ke ruang kendali, air menyiram menara.
- **Alat:** `bangun-pub.py` membaca `window.PANAS` (daftar detik tambahan) supaya bidikan pendek ikut disiapkan sebelum diputar.
- **Uji berdampingan:** yang paling lemah peta (tangan terpotong di pinggir), hindar bagian awal (terasa diam), dan muka di menara (terhalang). Ketiganya sudah dibidik ulang.
- **Yang masih kurang:** kamera 0,30 masih di bawah 042 (0,48); baling-baling torpedo keempat keluar bingkai lagi sekitar 59,2–60,1; "titik" dan "akhir" tetap tenang tanpa orang; belum dicoba di HP asli.

## Revisi 4 (26 Des 2026, enam catatan sesi induk)

Naskah, suara narator, waktu kata, tampilan aset, dan efek layar tidak berubah.

| Adegan | Yang berubah |
|---|---|
| 16 akhir | kertas 2,4 dtk (garis pensil sampai ke titik), lalu laut dalam: mulai dari Venturer yang menjauh di atas, kamera turun sampai U-864 yang patah tenggelam di bawahnya. Sesudah kata terakhir tetap 3,8 dtk tenang |
| 12 hindar | bidikan baru 1,6 dtk di dalam U-864: lampu merah, satu awak menatap ke atas mendengar baling-baling, ruangan miring, ia memegang tiang, temannya berpegangan. Torpedo pertama dipelankan supaya U-864 sudah kelihatan sejak awal, butir air lebih cepat |
| 12 torpedo keempat | utuh di dalam bingkai (hidung sampai baling-baling) sepanjang gerak lambat |
| 7 jam dan ruang kendali | lampu ruang meredup mengikuti jarum baterai; di antara jam dinding dan jarum ada muka juru kemudi berkeringat, melirik ke atas (1,4 dtk) |
| hook, buru, luncur | puncak terang di bawah air diredam di hitungan air adegan, jadi sirip haluan tidak putih lagi |
| 15 pulang | empat orang: satu mengusap muka lalu menoleh ke temannya, dua lain kelihatan mukanya, kapten dari belakang |

- **cek-bidikan** (revisi 3 → 4): orang dekat 24% → 26%, muka 12% → 15%, kamera 0,30 → 0,28, bidikan 36 → 38.
- **cek-tembus** 0 dari 19 orang. **cek-titik** 0. 91 temuan `cek-gerak` semuanya di potongan gambar atau torpedo keluar tabung.
- **Suara** ikut: baling-baling terdengar dari dalam U-864, lambung mengerang, awak terbanting; di penutup Venturer menjauh, udara terakhir naik. Median narator 13,2 dB di atas efek, 6 dari 190 kata di bawah 0 dB, tidak pecah.
- **Tokoh baru:** `ua`, `ub`, `uc` (awak U-864, dari laci stok, tanpa lambang).
- **Yang masih kurang:** ruang U-864 memakai ruangan yang sama dengan Venturer, dibedakan lampu dan orangnya; awak ketiga hampir tertutup; angka kamera masih di bawah 042; belum dicoba di HP asli.

## Revisi 5 (26 Des 2026, kartu skor `motion/KARTU-SKOR.md`)

Hanya baris yang dicetak juri yang ditulis ulang. Naskah, suara narator, waktu kata, tampilan aset, dan efek layar tidak berubah.

| Adegan | Gambar (dibaca tanpa suara) | Yang berubah dari awal ke akhir | Meniru |
|---|---|---|---|
| 1 hook | juru dengar memegang pelantang; lalu kapal selam kecil kita sendirian di laut gelap | U-864 yang jauh lebih besar muncul di atasnya | 042: ancaman muncul dari ruang kosong |
| 2 baterai | juru listrik memutar tuas di panel jarum | jarum jatuh, ia menoleh cemas ke kamera | 041: satu orang satu alat |
| 3 zigzag | dari atas: U-864 menggores jejak gelembung berkelok, Venturer mengikuti | jejak lurus jadi zigzag; lalu baling-baling kita berhenti dan musuh hilang | 039: garis di peta yang tumbuh |
| 5 Jepang + mesin | pion U-864 di peta dunia, rute merah dari Norwegia sampai Jepang; ruang mesin diesel | mesin mulai berasap dan batuk, awaknya menutup telinga | 041: awak dan mesin yang rusak |
| 6 sonar mati | juru dengar, kotak sonar menyala | tangan kapten menurunkan tuas, lampu padam, ia menekan pelantang ke telinga | 042: tangan melakukan satu hal |
| 10 tembak | juru torpedo menggenggam tuas | tuas ditarik, empat lampu merah jadi hijau, uap keluar | 041: muka + tangan + akibat |
| 12 menghindar | awak U-864 mendengar, ruangan miring; dari atas tiga torpedo lewat di depan, belakang, dan bawah | tiga jejak lewat; lalu torpedo keempat dalam gerak lambat (tetap) | 039 dan 042 |
| 16 akhir | seperti revisi 4 | bangkai U-864 lebih dekat dan lebih besar | — |

- **Peta dunia**: garis pantai Natural Earth yang disederhanakan (domain publik), digambar di `scene.ed`; kotak peta tanpa batas negara dan tanpa lambang.
- **Aset stok yang baru dipakai**: `isi-mesin-kapal-v16` (dikecilkan ke 1024 untuk episode ini). Tuas, kotak sonar, dan lampu dibuat di adegannya.
- **Suara ikut**: daya turun, baling-baling melambat lalu berhenti, rute merayap di kertas, diesel batuk, tuas sonar, tuas tembak.

### Putaran 2 (26 Des 2026): sudut berani, tangan, dan tidak ada yang tembus

Kamera adegan yang lemah diganti; adegan yang sudah kuat dibiarkan. Peristiwa, naskah, dan waktunya tetap.

| Adegan | Kamera ada di mana | Tangan |
|---|---|---|
| 1 hook | di geladak Venturer, di belakang menara; U-864 lewat di atas kepala | memegang pelantang |
| 2 baterai | menempel di panel; lalu **di balik kaca jarum baterai**, muka juru listrik terlihat di antara angkanya | gagang sakelar digenggam |
| 4 Norwegia | setinggi air, periskop menyembul tepat di depan lensa | — |
| 6 sonar | dari mata kapten; lalu menempel di pelantang telinga | tuas sonar dan roda hidrofon |
| 7 jam | menempel di jam dinding; lalu dari balik roda kemudi | dua tangan di roda kemudi |
| 8 peta | setinggi ujung pensil di atas kertas | pensil dijepit jari |
| 10 tembak | di atas deretan lampu, menghadap juru torpedo | gagang tuas digenggam |
| 11 luncur | **di dalam tabung torpedo**, melihat torpedo keluar | — |
| 12 menghindar | di lantai U-864 yang miring | dua awak berpegangan tiang |
| 14 73 orang | di atas bangkai yang tenggelam, dua topi pelaut jatuh melewati lensa | — |
| 15 pulang | dari atas anjungan, tiga muka lega | mengusap muka |

Orang di anjungan (adegan 15) dulu berdiri 30 cm di bawah lantai; sekarang tepat di atasnya.

Nilai juri (dua juri tanpa konteks, `motion/tools/juri.py`): sebelum revisi 8,9 (kartu lama) → putaran 1 9,0 (kartu lama) → putaran 2 **9,1**, sudut berani 50%, lulus (kartu baru).

Sesudah putaran 2, adegan 8, 9, dan 16 diubah sekali lagi tanpa dinilai ulang: kedua juri bilang pensil seperti mencuat dari kepalan. Kamera pindah ke sisi kiri tangan supaya jepitan jarinya kelihatan, dan garis merah tumbuh persis dari ujung pensil.

Yang masih lemah menurut juri: 16 (rekor sama-sama menyelam tidak terbaca tanpa suara), 12 (tiga torpedo yang meleset mirip satu sama lain), 6 (alasan sonar dimatikan tidak terbaca).

Perbaikan tangan (26 Des, sesudah kartu skor, tanpa juri lagi): telapak menempel di luar bantalan headphone (adegan 1 dan 13); gagang T tuas tembak ditipiskan dengan bola di kedua ujung (10); juru kemudi mundur supaya mukanya tidak menembus roda, rodanya warna kayu (7); mulut bicara tidak lagi dipakai di muka takut (7 dan 12).

Versi 14 adegan (26 Des, permintaan user: "sampai 14 aja biar ngegantung gitu aja"): adegan 15 (pulang) dan 16 (rekor) dibuang, narasi berhenti di "All seventy three men on board are lost.". Adegan 14 dipanjangkan sampai 68,6 dtk: topi pelaut turun, bangkai menjauh, gelap. Suara dan waktu kata di `episodes/046-venturer-u864/` ikut dipotong; versi 16 adegan ada di commit eba031f0. Narator sekarang mulai di 0,4 dtk seperti waktu katanya (`vo at: .4`); sebelumnya `at: 0`, jadi suara 0,4 dtk mendahului subtitle, gerak, dan SFX.
