# Cara menggambarkan adegan, supaya setara 039/041/042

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
- **Muka**: minimal 3 adegan yang mukanya jelas dan ekspresinya cocok, satu di antaranya memenuhi layar (041 `telepon`, 039 `lubang`). Tokoh sejarah bernama tetap dari belakang; ambil **muka orang di sebelahnya** yang bereaksi, atau tangannya dari dekat.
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

   042 dan 041 hidup karena kameranya; 039 kameranya tenang tapi mukanya kelihatan. Episode baru harus kuat di **salah satunya**, jangan lemah di dua-duanya. Angka ini cuma penunjuk tempat mencari; keputusannya dari melihat.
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
