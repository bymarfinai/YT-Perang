> **ARSIP (27 Des 2026), aturannya tidak berlaku lagi.** Yang berlaku: `motion/PANDUAN.md`. Disimpan sebagai jejak dan rujukan catatan episode lama.

# Kartu skor episode: minimal 9, dinilai sejak LEMBAR KASAR

User, 26 Des 2026: *"gua mau semua 1:1 sprti 039 dan 041 skor 9"*, *"mestinya lu punya skor card dong supaya jadi standard"*, *"single shot sekali jadi langsung udh 9"*.
**9 = setara 039 dan 041.** Lihat dulu wujudnya: `qa/contoh-adegan/patokan-039-1.jpg`, `patokan-039-2.jpg`, `patokan-041-1.jpg`, `patokan-041-2.jpg`. Tiap kotak satu adegan: awal, tengah, akhir, tanpa subtitle.

## Apa yang membuat 039 dan 041 bernilai 9
Dibedah bidikan demi bidikan, lalu dibandingkan dengan 043–052 yang terasa turun.
1. **Tanpa suara dan subtitle pun ceritanya terbaca.** Sangkar burung terakhir di sebelah sangkar kosong. Tangan menulis surat yang makin penuh. Tangki minyak persis di bawah kaki orang yang memadamkan api.
2. **Satu adegan satu hal.** Mata langsung tahu harus melihat ke mana; latarnya tenang.
3. **Kejadiannya selesai di dalam bidikan itu.** Kapal terangkat lalu jatuh, jarum turun ke nol, geladak retak. Karena itu bidikannya boleh 3–8 detik tanpa membosankan.
4. **Jenis gambarnya terus berganti:** muka, udara, benda, peta, meriam, tangan, burung terbang, senyap, gerobak, kertas.
5. **Satu benda mengikat cerita** dari awal sampai akhir (burung dan surat; kapal dan minyaknya), dan gambar terakhir membalas gambar pertama.
6. **Satu suasana, dibalik sekali.** 039 cokelat keemasan, lalu abu-abu dingin tepat di "SILENCE".

Yang **bukan** penyebabnya: potongan cepat, banyak muka dekat, atau kamera yang selalu bergerak. 039 punya peta 8 detik, kamera 0,12, dan penutup 7 detik berupa kertas kosong. Episode 043–052 sempat dipotong tiap 2,0–2,3 detik demi mengejar angka `cek-bidikan.cjs`, dan justru terasa beda cara berceritanya. **Angka itu hanya petunjuk mencari masalah, bukan target.**

## Kartu
<!-- KARTU -->
Tiap jawaban 0, 1, atau 2. Ragu = angka yang lebih rendah.

**Per adegan (A–E dan S)**
| | Pertanyaan | 2 | 1 | 0 |
|---|---|---|---|---|
| A **Terbaca** | Tebakan dari gambar bisu cocok dengan kalimatnya? | siapa dan kejadian utamanya benar | tempat atau topiknya benar, kejadian utamanya tidak | salah atau tidak tahu |
| B **Satu pusat** | Mata langsung ke satu hal? | satu hal, besar atau berdiri sendiri, lepas dari latar | ada, tapi kecil, gelap, terpotong, atau bersaing | tidak jelas |
| C **Kejadian** | Apa yang berubah dari gambar pertama ke terakhir? Kamera yang bergerak dan tulisan yang muncul TIDAK dihitung | keadaan orang, benda, atau pengetahuan kita berubah (terisi, pecah, kosong, terungkap, sampai) | bergerak atau berpindah, keadaannya tetap | hampir sama |
| D **Bersih** | Ada yang salah? (gayanya memang kartun, itu bukan kesalahan) | tidak ada | satu hal mengganggu: terlalu pucat atau terang, terpotong janggal, ekspresi salah nada | tembus, melayang, hilang, rusak |
| E **Baru** | Dibanding SEMUA adegan sebelumnya | jenis gambarnya beda dan informasinya baru | salah satu saja | mengulang |
| S **Sudut** | Kameranya ditaruh di mana? | di tempat yang mengagetkan dan cuma ada di cerita ini: menempel di benda, dari mata pelakunya, lewat celah atau cermin, atau benda berdetail memenuhi layar | rapi tapi biasa: dari samping atau depan setinggi mata | jauh, datar, asal kelihatan |

Tangan yang dekat ke kamera tapi tidak menggenggam bendanya, atau badan dan tangan yang menembus benda: D = 0.

Senyap yang disengaja boleh C = 2 kalau kalimatnya memang tentang senyap atau itu penutup, paling banyak dua adegan per video.

**Per video (F–J)**
| | 2 | 1 | 0 |
|---|---|---|---|
| F **Pembuka** | bahaya dan orangnya terbaca di adegan 1 | salah satu saja | tidak terbaca |
| G **Utas dan penutup** | satu benda atau orang mengikat awal, tengah, akhir, dan gambar terakhir membalas yang pertama | ada pengikatnya, penutupnya biasa | adegan lepas-lepas |
| H **Suasana** | satu palet khas, dan berubah tepat di titik balik cerita | paletnya khas tapi rata terus | campur aduk atau pucat |
| I **Irama** | panjang adegan bervariasi jelas dan mengikuti cerita, momen besar diberi waktu | cukup, tapi rata atau terburu-buru | monoton |
| J **Puncak** | momen terbesar jadi gambar terbesar dan akibatnya menetap sesudahnya | ada puncak, tapi kecil atau akibatnya hilang | tidak ada puncak |
<!-- /KARTU -->

**Angka = 70% rata-rata adegan (ditimbang durasi) + 30% video.** Hitungannya dikerjakan `motion/tools/juri.py`.

## Nilai 9 = tidak kalah dari 039 dan 041 di mata juri yang sama
Juri selalu pelit: dinilai sendirian, 039 cuma dapat 7,1 dan 041 7,4 (diuji 26 Des), padahal itu yang disebut user "9". Karena itu episode baru **selalu dinilai bersama patokannya**, tanpa juri tahu mana yang mana: satu juri lawan 039, satu juri lawan 041.

Dua nilai dihitung, **yang terendah yang dipakai**, dirata-rata dari dua juri:
- **Total** = 9 + (angka episode − angka patokan).
- **Cerita** = 9 + selisih A, C, dan E saja, dalam skala 10. Dipisah karena di sinilah episode baru kalah: 044 lolos di total berkat gambarnya yang bersih, padahal kejadiannya (0,94 lawan 1,20) dan kebaruannya (1,46 lawan 1,68) di bawah patokan; lima adegannya sama-sama "masih menembak". Gambar bagus tidak boleh menambal cerita yang berputar di tempat.

Lulus = 9,0 ke atas, dan:
- tidak ada adegan yang menurut kedua juri tidak terbaca (A = 0) atau rusak (D = 0);
- **paling sedikit setengah adegannya S = 2** (052: 15 dari 27 adegan dipilih user sebagai "dramatis banget");
- **syarat mutlak tangan dan tembus** di bawah ini terpenuhi. Nilai 9,5 pun tidak lulus kalau ini gagal.

Yang menilai bukan yang membuat, karena pembuat sudah tahu maksudnya. Juri = agen baru tanpa konteks (alat Agent, `general-purpose`), dua sekaligus.
```bash
node motion/tools/lembar-juri.cjs <EP>        # potret bisu, sekitar 2 menit
python3 motion/tools/juri.py siap <EP>        # mencetak dua perintah juri, salin apa adanya
python3 motion/tools/juri.py nilai <EP> --simpan   # sesudah kedua juri selesai
```
Lembar kasar memakai perintah yang sama dengan `--kasar`. Untuk 055 ke atas nilainya selalu tersimpan (`skor-kasar.json`, `skor.json`). Jangan memberi tahu juri mana patokannya, jangan menambah penjelasan, dan jangan mengulang juri sampai dapat angka yang enak: nilai pertama yang dipakai, ulang hanya sesudah adegannya berubah.

## Syarat mutlak: tangan menggenggam, tidak ada yang tembus
User, 26 Des: *"harus ada nilai tangan sih menggenggam apapun bendanya seperti pistol, trus yg stuck dia mau buka kaca pesawat di atas, megang senjata di pesawat, setir, dll itu harus bener"*, *"tembus itu gaboleh ada juga tembus di dalem pesawat, di pinggir kapal dll"*.
Contoh: `qa/contoh-adegan/tangan-benar.jpg` lawan `tangan-salah.jpg` (kepalan melayang di depan gagang, dari 052).
- **Pakai `pegang(A, 'Right', titik, sumbu, {tebal})` dari `motion/kit/raih.js`**: jarinya melingkar di gagang. Untuk gagang kanopi, tuas, setir, pegangan senapan mesin, pistol, tali, pagar, teropong. `raih()` tanpa jari hanya untuk menyentuh atau menepuk. Kembaliannya di atas 0,03 = tangannya tidak sampai; dekatkan orang atau gagangnya. Lengan tokoh pendek: gagang di atas kepala paling tinggi setinggi mata.
- Gagangnya sendiri harus ada dan sebesar tangan (jari-jari 1,5–3 cm). Tidak ada gagang = tambahkan benda kecil di adegan itu, jangan biarkan tangan mengepal udara. Benda bergerak (setir berputar, kanopi bergetar) → titik dan sumbunya ikut dihitung tiap frame.
- Barang kecil yang dibawa (pistol, radio, teropong): `engine/barang-tangan.js` lewat `tentara.json`, jarinya sudah pas.
- **Periksa**: `node motion/tools/cek-tembus.cjs <EP> --tangan 48`, lalu lihat **setiap** kotak di `output/mf/<EP>/tangan/lembar-*.jpg`. `KOSONG` = tidak ada benda dalam jangkauan telapak: boleh hanya kalau memang melambai, menunjuk, atau menggantung di samping badan. `sentuh` belum tentu menggenggam, tetap dilihat.
- Alat yang sama sekarang juga mengukur bahu, batok kepala, dan lengan bawah terhadap dinding, pagar, dan **kaca** (kepala nongol dari kanopi, bahu masuk dinding kabin, lengan menembus tepi kapal). Baris `NEMBUS` harus 0. Kalau yakin salah lapor, lampirkan gambarnya (`--potret 16`).
- **055 ke atas memakai cara ketat (27 Des 2026):** badan dihitung bersama tebalnya, orang dekat kamera dicek tiap 0,2 detik, barang di tangan dan badan orang lain ikut dicek. NEMBUS harus 0 **sebelum** juri lembar kasar dan sebelum juri penuh; `juri.py siap` menolak kalau belum, juga dengan `--izin-user`. Temuan besar di layar (tanda `!!`) tidak boleh dibiarkan; salah lapor yang kecil ditulis beserta alasannya di `tembus-wajar.json`.
- Yang belum terlihat alat: baju tembus baju, kerumunan InstancedMesh, dan benda yang tidak dipegang siapa pun. Gambarnya tetap dilihat.
- Pratinjau tidak boleh ditunjukkan ke user selama masih ada tangan yang salah atau yang tembus.

## Sudut kamera: berani, tapi bukan jiplakan
User, 26 Des, tentang 052: *"itu keren krna memanfaatkan sudut2 yg bagus banget sehingga org tuh kagum. soalnya asset yg kita pegang udh sangat detil sayang banget kalo gak dipake shot2 dramatisnya"*. Pilihannya ada di `qa/contoh-adegan/sudut-052.jpg`. Lalu: *"jangan niru plek ketiplek nnti malah berulang yaa itu contoh inovatif"*, *"dipake lagi sesekali gapapa, tapi jangan terus2 an"*.

Yang ditiru **cara mikirnya**. Untuk tiap adegan tanya enam hal ini, ambil jawaban yang paling mengagetkan:
1. **Kamera bisa menempel di mana?** Ekor, sayap, laras, roda, tali, peluru, tutup palka, bukan melayang di udara kosong. (052: di atas ekor, lawan membesar di belakang)
2. **Dari mata siapa?** Pelakunya, lalu lawannya, lalu orang ketiga. (052: kokpit kita, lalu lewat bidikan lawan)
3. **Lewat apa melihatnya?** Cermin, lubang peluru, celah palka, teropong, sela roda, pantulan. (052: cermin kokpit)
4. **Bagian mana dari aset yang paling detail?** Penuhi layar dengan bagian itu saat ia bekerja. (052: moncong senapan, selongsong berjatuhan, lalu berhenti)
5. **Apa yang lewat dekat sekali di depan lensa?** (052: perut pesawat menutup layar, lalu menjauh)
6. **Lensanya sendiri bisa berubah?** Kena oli, embun, air, debu, asap, retak. (052: kaca depan jadi gelap total)

Aturannya:
- Tiap episode mencari sudut dari **bendanya sendiri**: kapal selam punya periskop, tabung torpedo, dan palka; tank punya celah intip dan rantai; surat punya sela jari.
- Sudut yang sudah tercatat di `motion/SUDUT.md` boleh dipakai lagi **paling banyak 3 adegan per episode**, dan bukan sudut khas episode tepat sebelumnya.
- Berani bukan berarti bingung: A tetap 2. Sudut yang bikin penonton bertanya "ini apa?" diganti.
- Tidak semua adegan harus berani. Setengahnya cukup; sisanya tenang supaya yang berani terasa.

## Alur juri (keputusan user, 27 Des 2026; berlaku 055 ke atas)
Juri rencana tulisan **dihapus**. Buktinya 054: tulisannya lulus 9,3, videonya 8,0 lalu 8,2, karena revisinya memilih dua cacat kecil dan kelemahan besarnya tidak disentuh.

| Tahap | Juri | Revisi | Kalau tidak lulus |
|---|---|---|---|
| **Rencana** (`rencana.md`) | tidak ada. Tetap ditulis: kolomnya dipakai alat (`cek-resep.py`, `cek-alur.py`) | – | – |
| **1. Lembar kasar**: semua adegan sudah ada (stok, posisi orang, kamera dari resep, waktu dari narator); belum ada gerak halus, efek, suara. **Kejadian kuncinya sudah terlihat** (lihat bawah) | dua juri tanpa konteks, `lembar-juri.cjs` + `juri.py siap <EP> --kasar`. Juri diberi tahu bahwa efek dan detail belum ada tapi kejadiannya harus sudah terlihat, dan mendapat gambar kecil resep kameranya | **paling banyak 2** | berhenti sebelum masuk tahap mahal, lapor ke user |
| **2. Jadi** (juri penuh) + gerbang teknis (`gerbang.sh`, `cek-tembus`) + suara | satu kali, `juri.py siap <EP>` | **1 kali**, yang dinilai ulang hanya adegan yang diubah (`--adegan 3,7`), digabung dengan nilai adegan lain | tutup, lapor ke user: adegan mana dan kurang berapa. User yang memutuskan |

Lulus tetap **≥ 9** di kedua tahap. `juri.py` menolak putaran di atas batas; `--izin-user` hanya kalau user sendiri yang meminta lanjut, dan `jalan --pilih` tetap harus tercatat dulu.

### Kejadian kunci wajib ada di lembar kasar
Yang boleh belum ada hanya efek halus (asap, percikan, ledakan, cahaya akhir, gerak halus). **Kejadian yang disebut kalimatnya harus sudah terlihat berubah dari awal ke akhir adegan, walau bentuknya kasar:** api mengecil sampai padam, perban terpasang di luka, benda patah dua, pintu terbuka, orang roboh. Cukup benda stok yang diganti, dikecilkan, atau dipindah. Di 055 ketiga putaran jurinya mencatat "kejadian kunci tak terlihat" (luka, api padam, patah dua), dan F sampai J tertahan di 1.
Cek sendiri sebelum memanggil juri: tutup kalimatnya, lihat gambar awal dan akhir tiap adegan, sebutkan apa yang berubah. Tidak bisa disebut = belum siap dinilai.

### Jalan ke 9 (wajib sebelum tiap revisi)
```bash
python3 motion/tools/juri.py jalan <EP> [--kasar]                          # semua kelemahan, dari kenaikan terbesar
python3 motion/tools/juri.py jalan <EP> [--kasar] --pilih "16:CS,18:E,8:A"  # paling banyak 8 adegan; perkiraan + janji per butir tercatat di jalan.json
```
- Paling atas selalu yang wajib: adegan bernilai 0 dan syarat sudut berani 50%.
- **Revisi baru boleh mulai kalau perkiraannya ≥ 9,3** (cadangan 0,3). Diperiksa `juri.py siap` dan `cek-alur.py` (ikut `gerbang.sh`).
- Pilih yang memang akan dikerjakan, bukan yang membuat angkanya cukup.
- **Perkiraannya dari juri, bukan dari alat.** Untuk tiap nilai di bawah 2, juri menulis perbaikan konkret (`ubah`: apa yang harus terlihat) dan nilai yang tercapai sesudahnya (`jadi`). Kedua juri berbeda = yang lebih rendah; tanpa usul = tidak dihitung naik. Dulu alat menganggap semua pilihan jadi 2: di 055 perkiraannya 9,53 dan 10,67, hasilnya 8,1 dua kali.
- **Paling banyak 8 adegan per putaran**, lebih dari itu ditolak. F sampai J ikut menghitung adegan yang disebut di usulnya. Sedikit tapi benar-benar terlihat, bukan semua disentuh sedikit.
- `jalan` juga mencetak batas atasnya: kalau 8 adegan terkuat pun tidak sampai 9,3, berhenti dan lapor ke user.
- **Janji dicek:** di penilaian berikutnya alat membandingkan nilai yang didapat dengan `jadi` tiap butir yang dipilih, selisihnya di `jalan.json` bagian `hasil`. Itu data uji ukur: sering meleset = juri terlalu optimistis atau perbaikannya belum terlihat.
- Nilai lama tanpa usul (055): `juri.py usul <EP> --kasar`, dua juri, lalu `juri.py usul <EP> --kasar --ambil`. Nilainya tidak berubah dan jatah putaran tidak terpakai.
- F sampai J hanya bisa dipilih di lembar kasar. Di tahap jadi juri cuma melihat adegan yang diubah, jadi kelemahan video utuh (pembuka, puncak, irama) harus beres di lembar kasar.
- Kalau tidak ada pilihan masuk akal yang sampai 9,3: jangan revisi, lapor ke user.

### Yang sudah bagus dikunci (user, 27 Des; dipaksa `juri.py`)
Di putaran terakhir 055, adegan 10 dan 14 direvisi untuk kelemahan lain, tapi sudutnya yang sudah 2 dari kedua juri ikut terganti jadi 1. Nilainya naik ke 9,3, sudut berani turun dari 50% ke 37%, jadi tidak lulus.
- **Adegan yang rata-rata dua jurinya ≥ 9 dikunci** (dan tidak ada juri yang memberi A atau D = 0): `jalan --pilih` menolaknya, termasuk kalau tersentuh lewat usul F sampai J. Dibuka hanya dengan `--buka "11=tembus"`; alasannya `tembus`, `rusak`, atau `user` (kalau user sendiri yang meminta).
- **Di adegan yang direvisi, butir yang sudah 2 dari kedua juri dijaga.** `jalan` mencetak daftar **JAGA**. S ada di daftar = kameranya jangan dipindah; yang diubah hanya kelemahannya.
- **Simpan dan commit dulu** versi yang dinilai (`simpan.sh`), kalau tidak revisi belum boleh mulai. Itu jalan pulangnya.
- **Gambarnya dibandingkan:** sebelum juri ulang, `siap` mencocokkan tiap adegan dengan gambar putaran lalu. Adegan terkunci yang berubah = berhenti; adegan lain yang berubah tanpa dipilih = peringatan.
- **Mundur:** butir yang dijaga lalu turun di **kedua** juri dicetak sesudah penilaian. Kembalikan hanya bagian itu; di putaran berikutnya wajib ikut dipilih. Turun di satu juri saja dianggap goyangan: jurinya baru tiap putaran, dan adegan yang tidak disentuh pun bisa bergeser sampai 0,9.

### Yang dicek alat, bukan juri
`motion/tools/cek-alur.py <EP>`: resep di `rencana.md` = resep yang dipanggil kode adegan itu; satu resep paling banyak 3 adegan; peringatan kalau resepnya dipakai episode sebelumnya atau nilainya rendah di katalog. Juri **tidak** diberi tahu riwayat resep, supaya nilainya tidak ikut-ikutan. Sesudah juri penuh, resep tiap adegan otomatis tercatat di `motion/resep/asal.json`.

**Paling sering kalah di C dan E.** Sebelum menulis baris, tanya: apa yang *berubah*, dan sudah pernahkah penonton melihat gambar ini? Kalimat yang isinya "masih begitu" ("ten minutes, thirty, almost an hour", "he keeps firing") digambar lewat akibatnya yang bertambah: selongsong setinggi lutut, laras merah, musuh sudah di jarak lempar.

Kerja paling mahal ada di antara lembar kasar dan versi jadi, jadi kelemahan besar (kejadian, adegan mirip, sudut) dibereskan di lembar kasar.

### Catatan juri disimpan, lalu jadi pola (27 Des)
`juri.py nilai --simpan` menulis alasan, usul, dan janji lawan hasil tiap putaran ke `motion/episodes/<EP>/juri/<kasar|jadi>-<putaran>.json` (ikut di-commit), lalu `motion/tools/pola-9.py` memperbarui **`motion/POLA-9.md`**: kesalahan yang berulang, perbaikan yang terbukti berhasil, dan contoh adegan bernilai 2. Sesi episode membacanya **sebelum** menulis rencana. **Juri tidak pernah diberi `POLA-9.md`, folder `juri/`, atau `motion/pola-user.json`.** Kata-kata user tentang sebuah episode ditambahkan di `motion/pola-user.json`, lalu `python3 motion/tools/pola-9.py`.

### Isi `rencana.md`
Kolom tambahan wajib untuk 056 ke atas, diperiksa `cek-alur.py` (penjelasan dan contohnya di `POLA-9.md` bagian 5): **Yang berubah (keadaan)**, bentuknya `keadaan awal → keadaan akhir`, bukan gerak kamera, atau diawali `senyap` (paling banyak dua adegan); dan **Kejadian kunci di lembar kasar**, yaitu apa yang sudah terlihat walau bentuknya kasar.
Contoh jadinya: `qa/contoh-adegan/rencana-039.md` dan `rencana-041.md`. Di atas tabel, lima baris berawalan `- `: **benda pengikat** (muncul di adegan mana saja), **gambar pertama ↔ gambar terakhir**, **palet dan titik baliknya**, **angka yang habis**, **puncak dan gerak lambatnya**.

| # | Kalimat | Jenis gambar | Yang dilihat (satu hal) | Awal → akhir (kata kerja) | Dtk | Kamera ada di mana | Tangan memegang apa | Yang berubah (keadaan) | Kejadian kunci di lembar kasar | Resep kamera | Resep suasana |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | down to his last bird | benda tunggal | sangkar berisi di sebelah sangkar kosong | melewati yang kosong satu demi satu sampai satu-satunya yang berisi | 3,3 | setinggi sangkar, melihat lewat jeruji sangkar kosong | tidak ada tangan | kita mengira masih banyak burung → tinggal satu | sangkar-sangkar kosong dan satu burung di sangkar terakhir | lewatCelah | kabut-hutan |

Kolom **kamera** menyebut tempat yang nyata ("menempel di laras", "dari celah palka"), bukan "close-up" atau "dinamis". Kolom **tangan** menyebut gagangnya; kalau bendanya tidak punya gagang, tulis apa yang ditambahkan. Kolom **resep kamera** dan **resep suasana** (wajib 055 ke atas, diperiksa `cek-resep.py` dan `cek-alur.py`) berisi nama dari `node katalog/katalog.cjs cari --jenis kamera|suasana …`, atau `-` kalau sudutnya buatan sendiri; juri tidak membaca kolomnya, tapi di lembar kasar mendapat gambar kecil resep kameranya. Susunan bidikan 039/041/042 di tabel bawah boleh jadi bahan, bukan untuk disalin.

### Jenis gambar dan contohnya
Minimal 7 jenis per episode, dan jenis yang sama tidak dua kali berturut-turut.
| Jenis | Untuk kalimat seperti | Contoh |
|---|---|---|
| muka bereaksi | takut, menunggu, sadar | 039 `lubang`, 041 `telepon` |
| orang mengerjakan | "you put it out", "keeps shooting" | 041 `hook`, `api`; 042 `bangkit` |
| tangan dan kertas dari mata pelakunya | menulis, membaca, memilih | 039 `tulis`, `nota`, `tutup` |
| benda tunggal yang bercerita | "last bird", "engines are dead" | 039 `kandang`, `bekal`; 041 `mesin` |
| naik ke udara mengungkap keadaan | terkepung, sendirian, luas | 039 `kepung`; 041 `tutup` |
| ikut benda yang bergerak | torpedo, bom, burung, pesawat | 039 `terbang`; 041 `torpedo`, `patah`; 042 `tukik` |
| peta yang bergerak | letak, jumlah, arah; boleh sampai 8 dtk kalau isinya terus bertambah | 039 `peta`, `salah`; 041 `peta` |
| dibelah, yang tidak terlihat | "under your feet" | 041 `bawah`, `pompa` |
| besar melawan kecil | "lift the whole ship" | 041 `angkat`, `gandeng` |
| banyak orang | sorak, mundur, keluar | 041 `sorak`; 039 `keluar` |
| senyap | berhenti, terlambat, hilang | 039 `sunyi`, `mendarat` |
