# Kartu skor episode: minimal 9, dinilai SEBELUM dibangun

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

**Per adegan (A–E)**
| | Pertanyaan | 2 | 1 | 0 |
|---|---|---|---|---|
| A **Terbaca** | Tebakan dari gambar bisu cocok dengan kalimatnya? | siapa dan kejadian utamanya benar | tempat atau topiknya benar, kejadian utamanya tidak | salah atau tidak tahu |
| B **Satu pusat** | Mata langsung ke satu hal? | satu hal, besar atau berdiri sendiri, lepas dari latar | ada, tapi kecil, gelap, terpotong, atau bersaing | tidak jelas |
| C **Kejadian** | Apa yang berubah dari gambar pertama ke terakhir? Kamera yang bergerak dan tulisan yang muncul TIDAK dihitung | keadaan orang, benda, atau pengetahuan kita berubah (terisi, pecah, kosong, terungkap, sampai) | bergerak atau berpindah, keadaannya tetap | hampir sama |
| D **Bersih** | Ada yang salah? (gayanya memang kartun, itu bukan kesalahan) | tidak ada | satu hal mengganggu: terlalu pucat atau terang, terpotong janggal, ekspresi salah nada | tembus, melayang, hilang, rusak |
| E **Baru** | Dibanding SEMUA adegan sebelumnya | jenis gambarnya beda dan informasinya baru | salah satu saja | mengulang |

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

Lulus = 9,0 ke atas, dan tidak ada adegan yang menurut kedua juri tidak terbaca (A = 0) atau rusak (D = 0).

Yang menilai bukan yang membuat, karena pembuat sudah tahu maksudnya. Juri = agen baru tanpa konteks (alat Agent, `general-purpose`), dua sekaligus.
```bash
node motion/tools/lembar-juri.cjs <EP>        # potret bisu, sekitar 2 menit
python3 motion/tools/juri.py siap <EP>        # mencetak dua perintah juri, salin apa adanya
python3 motion/tools/juri.py nilai <EP> --simpan   # sesudah kedua juri selesai
```
Gerbang 1 memakai perintah yang sama dengan `--rencana` dan tanpa `lembar-juri.cjs`. Jangan memberi tahu juri mana patokannya, jangan menambah penjelasan, dan jangan mengulang juri sampai dapat angka yang enak: nilai pertama yang dipakai, ulang hanya sesudah adegannya berubah.

## Tiga gerbang: salah ketahuan waktu masih murah
| Gerbang | Yang dinilai | Lulus | Kalau tidak lulus |
|---|---|---|---|
| **1. Rencana** (belum ada kode, sekitar 5 menit) | `rencana.md`, satu baris per adegan. Juri membaca kolom gambarnya **tanpa kalimatnya**, dibandingkan dengan rencana 039 dan 041 | `juri.py nilai --rencana` **≥ 9** | tulis ulang baris yang dicetak. **Jangan mulai membangun** |
| **2. Kasar** (semua adegan ada, belum ada efek dan detail) | `lembar-juri.cjs`, lalu **pembuatnya sendiri** membandingkan lembarnya dengan `patokan-*.jpg` di A, B, dan C (tanpa juri) | tidak ada A = 0 atau B = 0 | betulkan bidikannya sekarang, sebelum efek dan suara |
| **3. Jadi** | `lembar-juri.cjs` + `juri.py`, gerbang teknis (`gerbang.sh`, `cek-tembus`), suara | **≥ 9** | perbaiki hanya adegan yang dicetak `juri.py`, paling banyak dua putaran, lalu lapor apa adanya |

**Paling sering kalah di C dan E.** Sebelum menulis baris, tanya: apa yang *berubah*, dan sudah pernahkah penonton melihat gambar ini? Kalimat yang isinya "masih begitu" ("ten minutes, thirty, almost an hour", "he keeps firing") digambar lewat akibatnya yang bertambah: selongsong setinggi lutut, laras merah, musuh sudah di jarak lempar.

Kerja paling mahal ada di antara gerbang 2 dan 3. Dengan rencana yang sudah 9, gerbang 3 biasanya tinggal soal D.

### Isi `rencana.md`
Contoh jadinya: `qa/contoh-adegan/rencana-039.md` dan `rencana-041.md`. Di atas tabel, lima baris berawalan `- `: **benda pengikat** (muncul di adegan mana saja), **gambar pertama ↔ gambar terakhir**, **palet dan titik baliknya**, **angka yang habis**, **puncak dan gerak lambatnya**.

| # | Kalimat | Jenis gambar | Yang dilihat (satu hal) | Awal → akhir (kata kerja) | Dtk | Contoh yang ditiru |
|---|---|---|---|---|---|---|
| 7 | down to his last bird | benda tunggal | sangkar berisi di sebelah sangkar kosong | kamera bergeser dari yang kosong, satu demi satu, sampai satu-satunya yang berisi | 3,3 | 039 `bekal` |

Kolom terakhir wajib: tiru susunan bidikan yang sudah terbukti, ganti isinya. Kodenya dicari dengan `grep` nama adegan itu di `scene.ed` episodenya.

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
