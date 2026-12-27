> **ARSIP (27 Des 2026), aturannya tidak berlaku lagi.** Yang berlaku: `motion/PANDUAN.md`. Disimpan sebagai jejak dan rujukan catatan episode lama.

# Cara menggambarkan adegan, supaya setara 039/041/042

> **Penilaiannya sekarang di `motion/KARTU-SKOR.md` (minimal 9).** Kalau dokumen ini berbeda dengan kartu, kartunya yang benar. Angka `cek-bidikan.cjs` di bawah hanya petunjuk mencari masalah: mengejarnya membuat 043–052 dipotong tiap 2 detik dan cara berceritanya menjauh dari 039/041.

User (26 Des 2026): "dr penggambaran scene aja kaya gua ngerasa beda". Penyebabnya bukan aset atau alat (sama semua), tapi **apa yang dipilih untuk dilihat kamera**. Lihat dulu `qa/contoh-adegan/banding.jpg`: baris atas yang disetujui, baris bawah yang kurang.

## Bedanya
| Yang disetujui | Yang terasa turun |
|---|---|
| Penonton ada **di samping orangnya**, bahaya kelihatan di belakang orang itu dalam bingkai yang sama | Penonton di belakang barisan punggung, bahayanya titik di cakrawala |
| Orang **mengerjakan** kata kerja kalimatnya, lalu muka atau tangannya didekati | Orang berdiri menghadap kejadian; muka tidak pernah kelihatan |
| Gambar akhir adegan **berbeda** dari gambar awalnya (kapal terangkat lalu jatuh, kaca pecah, pesawat musuh terungkap) | Gambar pertama dan terakhir hampir sama, hanya digeser pelan |
| Bidikan berganti jenis: muka → besar → tangan → udara | Tiga empat bidikan berturut-turut sejenis: kapal dari samping, laut di dua pertiga layar |
| Ada warna hangat (api, lampu, kilat) melawan warna dingin | Abu-abu biru di atas abu-abu biru; benda utama sewarna latarnya |
| Akibatnya kelihatan: selongsong menumpuk, kaca di lantai, asap | Ruang bersih seperti baru |

## Aturan per adegan (tulis di papan SEBELUM membuat adegan)
Tiap baris papan menjawab lima hal. Kalau salah satunya kosong, adegannya belum jadi.
1. **Siapa yang kita ikuti** di adegan ini, dan apa yang tangannya kerjakan.
2. **Depan, tengah, belakang**: benda dekat kamera (bahu, pagar, gagang, kaca), orang atau benda utamanya, lalu bahaya atau tempatnya.
3. **Gambar pertama → gambar terakhir**: apa yang berubah. "Kamera mendekat" bukan perubahan.
4. **Ukuran**: muka/tangan (orang ≥45% tinggi layar), badan (25–45%), atau besar (benda utama mengisi ≥ setengah lebar layar). Tidak boleh tiga adegan berturut-turut dengan ukuran sama.
5. **Warna**: sumber cahaya hangatnya apa, dan benda utama terpisah dari latar karena apa.

Tambahan:
- **Detik 0–3**: dua bidikan. Bahaya + orang yang bekerja, lalu mukanya. Pola: 041 `hook`.
- **Muka**: minimal 3 adegan yang mukanya jelas dan ekspresinya cocok, satu di antaranya memenuhi layar (041 `telepon`, 039 `lubang`). Muka tokoh bernama **boleh tampil**, juga dari depan, seperti Audie Murphy di 044 (keputusan user, 27 Des; larangan lama tidak berlaku lagi).
- **Adegan lebih dari 3,5 detik**: ganti bidikan di tengah, atau kejadian baru di tengah. Peta dan penutup boleh lebih lama.
- **Kamera mengikuti sesuatu yang bergerak** (torpedo, bom, orang lari, selongsong), bukan mengelilingi benda diam. Adegan luar yang cepat: menempel di kendaraan atau berpapasan dekat.
- **Bidikan jauh** hanya untuk tempat dan jumlah, maksimal sekitar 3 detik, dan tetap ada satu hal yang terjadi di dalamnya.
- **Benda utama jangan lebih kecil dari orang di sebelahnya** kalau ia yang diceritakan. Musuh yang "19 mil jauhnya" pun boleh diperlihatkan besar lewat teropong atau potongan pendek ke geladaknya.
- **Laut, langit, salju, dan air gelap kosong** paling banyak sepertiga layar, kecuali sunyi itu ceritanya.
- Yang terjadi pada orang: tersentak saat dentuman, menengok ke sumber bunyi, menutup kepala, saling mengoper. Semua orang di satu adegan tidak berpose sama.

## Mengecek
1. `node motion/tools/cek-bidikan.cjs <EP>`: ukuran orang, muka, kamera, dan jumlah bidikan per adegan. Pembanding:

| Episode | Orang dekat | Muka kelihatan | Kamera | dtk/bidikan |
|---|---|---|---|---|
| 042 | 12% | 6% | 0,48 | 2,7 |
| 041 | 9% | 4% | 0,30 | 3,2 |
| 039 | 7% | 27% | 0,12 | 3,5 |
| 043 versi pertama | 4% | **0%** | **0,10** | 3,6 |
| 044 versi pertama | 13% | 3% | 0,14 | 2,9 |
| 045 revisi 1 | 4% | 6% | 0,24 | 3,2 |
| 046 versi pertama | 16% | 2% | 0,21 | 2,5 |

   042 dan 041 hidup karena kameranya; 039 kameranya tenang tapi mukanya kelihatan. Angka ini cuma penunjuk tempat mencari; keputusannya dari kartu skor.
2. **Uji berdampingan (wajib sebelum pratinjau):** satu gambar per adegan jadi satu lembar (`intip.sh`), taruh di sebelah `qa/contoh-adegan/banding.jpg`. Tanpa teks dan suara, apakah tiap gambar menceritakan kalimatnya? Tiga adegan terlemah dibuat ulang bidikannya, bukan dipoles.

## Arahan ulang 043–046
Naskah, suara, dan waktu kata tidak berubah. Aset sama. Yang diubah bidikan dan apa yang dikerjakan orangnya. Adegan yang tidak disebut boleh tetap.

### 043 USS Johnston (paling perlu dirombak)
| Adegan | Sekarang | Jadikan |
|---|---|---|
| hook | tiga punggung 5,7 dtk, musuh titik | (a) kamera di laut dekat haluan raksasa, moncong meriamnya menyala mengisi layar; (b) balik ke anjungan dari DEPAN: muka pengintai menurunkan teropong, tiang air meledak di belakangnya, semua tersentak |
| tabung | tabung menutupi separuh layar, awak kecil | dekat ke tangan juru bidik memutar roda, muka dari samping, lalu tabung di latar ikut berputar |
| kapten | punggung diam | roda kemudi dibanting dari dekat, badan juru mudi miring, muka penerus perintah melihat ke kapten |
| balik | tiga kapal kecil dari udara | kamera rendah di buritan, jejak putih melengkung, kapal induk berpapasan berlawanan arah dekat |
| maju, hujan | lambung lewat | menempel di haluan, air menyapu orang di geladak, mereka menunduk lalu lanjut mengoper peluru, satu muka jelas |
| torpedo | orang noktah di atas tabung | sebelum lambat: dua torpedo cepat; saat lambat: kamera di depan mulut tabung, torpedo keluar melewati kamera, muka juru bidik di belakangnya |
| habis | orang terpotong di pinggir | juru bidik di tengah, muka lelah, lima tabung kosong berasap di belakangnya |
| kena | ledakan dari samping kapal | di geladak: kilat, orang terlempar ke balik pelindung, tiang patah jatuh ke arah kamera |
| gelap | gelap semua, dua punggung | lampu merah darurat atau cahaya api dari jendela di muka juru mudi, roda berputar kosong |
| rakit | punggung semua | dari depan rakit: muka mereka, kapal tenggelam di belakang bahu kamera atau sebaliknya bergantian |

### 044 Audie Murphy
Gambarnya paling dekat ke patokan. Yang kurang: Murphy hanya berdiri, dan salju kosong mengisi setengah layar.
| Adegan | Jadikan |
|---|---|
| hook | badan bergoyang mengikuti tembakan, laras menyapu, selongsong berhamburan ke arah kamera, api di depan bingkai |
| barisan | mulai dari sepatu di salju dekat kamera, naik ke muka barisan depan, tank menyembul di belakang mereka |
| tembak, api | sisi depan-samping (muka tertutup laras/asap), tanah meledak di antara barisan, dia menunduk lalu balik lagi |
| tentara | dua orang tiarap, satu lari, satu menembak; jangan semua berjalan tegak |
| jam1–3 | tiap lompatan ukuran berbeda: tangan → badan → seluruh kendaraan, bukan sudut yang sama |
| sepi | muka anak buahnya (orang tanpa nama), pantulan api di muka |
| pohon | tepi ungu/merah muda di dahan dibuang |

### 045 St Nazaire
| Adegan | Jadikan |
|---|---|
| dek | dekat ke muka komando di balik pelat, satu menelan ludah, satu memegang bahu temannya; haluan di latar |
| sorot | cahaya menyapu geladak dari sudut pandang komando: silau, semua menunduk, muka terang sesaat; jangan kapal lewat 3,5 dtk |
| isyarat | awak meriam di tepi: satu tangan di pelatuk, perwira menahan lengannya; bukan empat orang berdiri menonton |
| gempur | di geladak bersama penembak, tiang air dan percik di pelat, satu bidikan luar pendek |
| meter | gerbang membesar dari anjungan lewat bahu, muka orang yang berpegangan |
| pagi | muka perwira yang naik dan orang yang menonton; papan apung di air diganti dermaga |
| ledak | urutannya: senyap, burung terbang, kilat, gelombang kejut sampai ke kamera, baru suara dan asap |

### 046 Venturer
Ruang kendalinya sudah kuat. Yang lemah adegan luar.
| Adegan | Jadikan |
|---|---|
| buru | mulai menempel di dek Venturer, U-864 besar melintas di depannya, baru sekali dari atas |
| norwegia | periskop naik menembus air dekat kamera, air mengalir turun dari kacanya, lalu lihat lewat lensanya |
| luncur | kamera di mulut tabung, torpedo melewati kamera, lalu ikut torpedo pertama |
| hindar | kamera menumpang torpedo; lambung U-864 mengisi layar saat meleset |
| kena | dari ruang kendali: semua diam, dentuman sampai, debu jatuh dan lampu bergetar, muka juru dengar; gambar luar cukup sekali |
| pulang | muka awak di menara menghirup udara, air laut menyiram |

## Arahan ulang 050–052
Dinilai sesi induk 26 Des 2026 (user: "yg 50 keatas jg masih kureng"). Versi yang dilihat: 050 `721c61aa`, 051 `29738484`, 052 `0fcdba2c`. Nilai dibanding 041/042 = 10. Kalau versi terbaru sudah lebih baik di satu baris, baris itu selesai.

### 050 USS Tang (6,5): ruang dalam lumayan, bagian luar gelap, jauh, dan seperti diagram
| Adegan | Sekarang | Jadikan |
|---|---|---|
| hook | 4,3 dtk bawah air gelap, torpedo sebesar jarum, tanpa orang | (a) torpedo keluar tepat di depan kamera dan melesat; (b) di anjungan dari depan: muka pengawas yang tadinya lega berubah kaget, pendar melengkung balik di belakangnya |
| atas | diagram 4,8 dtk | dari atas cukup 1,5 dtk, lalu setinggi air: pendar melaju ke kamera, kapal di belakangnya |
| cina | kapal terbakar kecil di laut kosong | siluet pengawas berteropong besar di depan, muka kena cahaya api, kapal terbakar di antara dia dan cakrawala |
| tang | dari samping, awak noktah | menyusuri geladak dekat orang yang bekerja, berakhir di bahu penembak |
| kena | tiang air putih dari jauh | dari anjungan: kilat di belakang mereka, semua terlempar, buritan terangkat; baru satu bidikan luar pendek |
| ruang | berdiri tegak di ruang krem yang terang dan bersih | ruang miring, lampu darurat merah, air di lantai, asap; mereka berpegangan ke ranjang, terpeleset, saling menarik |
| api | 3,5 dtk punggung; kalimatnya "a fire" tapi api tidak kelihatan | cahaya api berkedip di celah pintu, asap merayap keluar, tangannya tersentak karena panas, lalu mukanya menoleh ke yang lain |
| alat | muka bagus, kamera diam 4,7 dtk | tambah bidikan tangan menarik tali dan memutar katup; asap makin turun |
| pagi | lima kepala sejajar | jarak berbeda-beda, satu muka dekat kamera, ombak lewat menutup lensa, satu melambai |
| tawanan | duduk rapi di bangku seperti penumpang kapal wisata | duduk di lantai geladak, merapat, kepala tertunduk; bayangan dan laras penjaga di depan bingkai |
| akhir | diagram garis 8,5 dtk | garis cukup 2 dtk, lalu laut malam sungguhan setinggi air: satu lingkaran pendar pelan-pelan hilang |

### 051 Penjara Amiens (6,5; versi sebelumnya 5,5): muka sudah hidup, gambarnya masih pucat
| Adegan | Sekarang | Jadikan |
|---|---|---|
| semua luar ruang | pesawat, salju, dan langit satu warna susu | kabut dunia ditipiskan di jarak dekat dan sedang, matahari rendah yang hangat, bayangan jelas; pesawat dan orang harus lebih gelap dari latarnya. Ini cahaya adegan, bukan efek layar |
| hook | gambar pertama matanya terpejam, jeruji menutup hidung | mata terbuka dan melihat ke pesawat; kedip dipindah |
| rombongan | 4,2 dtk dari samping, pesawat seperti diam | dari depan dan rendah: salju tersapu baling-baling, dahan bergoyang, satu lewat di atas kamera |
| udara | 4 dtk hampir diam | melayang turun melewati tembok sampai ke orang di halaman, menyambung ke adegan berikutnya |
| rendah, bom | orang berdiri, ledakan pucat | pesepeda menjatuhkan diri, topi terbang; bom memantul di salju lalu menghantam tembok, bata beterbangan ke kamera, asapnya gelap |
| puing | bongkahan sebesar badan, seperti balok mainan | tampilan aset tidak diubah: tutup dengan serpihan bata kecil, debu, dan salju, dan jangan didekati lama |
| kokpit | muka pilot kelihatan tepat di kalimat "It's his call", jadi terbaca sebagai Pickard | tokoh bernama tidak bermuka: tangannya di tuas gas, matanya tertutup pantulan kacamata terbang, atau navigator yang jelas-jelas duduk di sebelahnya |
| lari | menggerombol di satu titik | tersebar, satu jatuh dan ditarik, satu lewat dekat kamera, pesawat menderu rendah di atas kepala |
| sunyi | perempuan bermantel merah tua tampak seperti berkumis | lihat dari dekat, betulkan raciknya |
| pulang | dua pesawat menempel di langit kosong 3,2 dtk | dari belakang bahu pengejar atau dari sayap Pickard: peluru lewat, asap, awan menyambar |
| tutup | punggung penjaga 6,5 dtk | mulai dari jejak kaki dekat kamera yang pelan tertutup salju, naik ke lubang |

### 052 Robert Johnson (6): cerita paling tegang, tapi pesawatnya seperti mainan yang dijajarkan
Patokannya 042 `tukik`, `putar`, `pulang` (kamera 1,7–2,5); luar ruang 052 hanya 0,05–0,2.
| Adegan | Sekarang | Jadikan |
|---|---|---|
| semua luar ruang | dari samping, jarak sama, pesawat tidak berguncang; awan berpilin seperti marmer | kamera menempel di sayap, ekor, atau baling-baling dan ikut berguncang; awan dan ladang melaju; pesawat oleng dan turun. Awan pakai gumpalan seperti 042 |
| hook | pesawat dari samping, pilot kecil | di dalam: dua tangan memukul kanopi, kaca berlumur oli, lawan muncul di cermin dalam bidikan yang sama |
| cermin | lawan kecil di cermin kecil | lawan membesar sampai memenuhi cermin |
| tak, harap | dua pesawat melayang | dari balik kaca bidik lawan: Thunderbolt masuk lingkaran bidik; pelat copot terbang ke kamera |
| kilas, johnson | 7 dtk terbang tenang | menembus sela-sela formasi pengebom, dekat sekali; satu bidikan saja |
| enambelas | titik-titik | menukik melewati kamera satu per satu, penembak pengebom memutar senapan mengikutinya |
| celah | helm menutup 60% layar | dari samping celah: jari terjepit keluar, syal tersedot, tanah kelihatan jauh di bawah |
| serbu 1–3 | tiga kali mirip | tiga tempat dan tiga akibat: (1) ekor sobek, (2) di balik pelat kursi: hantaman, percikan, badan tersentak, (3) oli menyembur menutup kaca. Kerusakannya menetap |
| sejajar, lambai, salam | dua mainan bersebelahan | dari kursi Johnson lewat kaca samping: lawan mengisi jendela, pilotnya menatap kerusakan, lalu melambai |
| tebing | pesawat kecil di laut | rendah di atas ombak, mesin batuk, tebing membesar lewat kaca yang retak |
| empat | lapangan kosong | muka kru menatap langit, satu menghitung dengan jari, lalu menurunkan tangannya |
| cahaya, lagi | dua punggung 5,7 dtk | sinar dari lubang jatuh ke muka montir; lalu tangan Johnson menepuk badan pesawat baru, lepas landas di atas kamera, pesawat berlubang tertinggal di depan bingkai |
| orang | muka Johnson kelihatan kecil di beberapa bidikan; tangan di `celah` tampak belang | tokoh bernama pakai kacamata terbang dan masker atau dari belakang; periksa tangan dari dekat |

## Kesalahan yang berulang di 043–052 (periksa sebelum lapor)
Ditemukan sesi induk waktu melihat sendiri versi rombakannya, 26 Des 2026.
1. **Peta, kertas, atau diagram yang diam.** Boleh lama (039: peta 8 dtk, surat 7 dtk) kalau isinya terus bertambah: pion muncul, kepungan menutup, tulisan terisi. Kalau tidak ada yang bertambah, pindah sesudah 2 dtk.
2. **Penutup yang diam tanpa arti.** Diam boleh (039 menutup dengan kertas kosong 7 dtk) kalau bendanya sudah dikenal penonton dan gambarnya membalas pembuka. Pemandangan yang baru muncul di akhir tidak punya arti apa-apa.
3. **Muka tokoh lain memenuhi layar tepat waktu narator menyebut nama atau "he".** Terbaca sebagai tokoh bernama itu, padahal orang lain. Di kata itu tampilkan tokohnya sendiri (mukanya boleh tampil, 27 Des); muka orang lain sebelum atau sesudahnya.
4. **Adegan besar tanpa orang sama sekali** (kapal lawan kapal, pesawat lawan pesawat). Sisipkan 1–1,5 dtk orang yang merasakan akibatnya.
5. **Tiap adegan mulai dari hitam**, terasa berkedip kalau bidikannya pendek. Pakai `EP.sambung`; hitam hanya untuk 2–3 pergantian waktu yang besar.
6. **Tiang air dan asap putih tebal seperti kapas** menutup benda yang kena. Taruh di sisinya dan biarkan jatuh; yang dilihat penonton harus kerusakannya.
7. **Kapal atau sirip putih menyala di malam hari atau di bawah air.** Turunkan cahaya dasarnya, terang hanya di bagian yang kena lampu.
8. **Tegang tapi ruangannya terang rata dan bersih.** Cahaya, asap, air, dan kemiringan ruang harus ikut memburuk bersama ceritanya.
9. **Ekspresi salah nada**: tersenyum sesudah korban disebut, atau menyeringai waktu seharusnya takut.
