# 049 — papan versi Claude (26 Des 2026)
**Angka yang habis:** air yang naik di ruang kendali, dibaca di benda yang sama tiap kali kembali: meja peta (daun 0,94 m) dan dua roda katup kemudi (0,74–1,16 m). TRIP 1 · 2 · 3. Nolnya = kapal jatuh ("she just goes"), tepat sesudah gerak lambat.
**Pertanyaan pembuka:** mereka keluar bersama bukunya tidak? **Jawaban:** "with both of them still inside" dan "they saved the books". Naskah tidak gantung.

**Tempat (4):** A ruang kendali (satu ruangan yang sama, airnya naik terus, miringnya bertambah) · B laut malam: kapal selam, kapal perusak, sekoci · C bawah air (satu potongan) · D meja pemecah sandi.

**Perubahan sesudah pratinjau 3 (26 Des):** atas permintaan user video selesai di adegan 20; adegan 21 dan kalimat "And the only one who made it out was sixteen…" dilepas (VO, `words.json`, dan narasi ikut dipotong; versi utuhnya ada di riwayat git). Penutupnya: huruf selesai, tangan menjauh, satu dentang jauh. Panjang 62,7 dtk. Narator digeser ke `at: .4` supaya pas dengan subtitle dan gambar (`cek-vo.py`). SFX dibuat dengan kuat 3,5 di `sfx-heboh.sh` (bukan 5), karena tanpa adegan 21 yang tenang campurannya jadi lebih menekan narator. Kartu skor 9,3 dinilai waktu adegan 21 masih ada; versi 20 adegan belum dinilai ulang.

**Yang berlaku sekarang: pratinjau 3** (rencana lengkapnya di `rencana.md`). Tabel lama di bawahnya milik pratinjau 2, disimpan sebagai riwayat.

| # | Yang terjadi (pratinjau 3) | Kamera |
|---|---|---|
| 1 hook | turun tangga melewati air, tangan menarik gagang laci, bukunya terlihat | mata orang yang turun; lalu lurus ke laci terendam |
| 2 lompat | dua awak kapal selam melompat, jatuh ke laut | setinggi air di samping kapal, orangnya lewat depan lensa |
| 3 naik | roda katup diputar, pipa di atasnya pecah | dari balik jari-jari roda |
| 4 apung | geladak tenggelam pelan dari haluan | dari atas menara ke sepanjang geladak |
| 5 buru | bom laut digulirkan, perwira membaca jam, senja jadi malam | samping drum, muka perwira, atas geladak |
| 6 muncul | haluan menembus air | setinggi air, bulan di belakang |
| 7 laci | laci dibuka, tangan mengambil buku merah | dari dalam laci |
| 8 sandi | tinta luntur, buku ditutup | tegak di atas halaman, lalu tangan |
| 9 ambil | tiga bundel ditumpuk sampai menutup pandangan | dari permukaan meja peta |
| 10 oper, 13 trip2 | Brown menerima bundel | dari atas, lewat lubang palka |
| 11 kantin | Brown menggeser cangkir ke dua pelaut, satu tersisa | dari balik bahu Brown |
| 12 trip1 | bundel naik dari tangan ke tangan | dari belakang kepala orang di bawah |
| 14 trip3 | gerak lambat, tangan menggenggam tali bundel terakhir | menempel di bundel |
| 15 jatuh | air menghantam dari lubang | setinggi air di dalam ruangan |
| 16 tenggelam | kapal selam hilang, pendayung melongo | jauh, lalu di dalam sekoci |
| 17 bawah | Brown terseret, lalu lepas | dari bawah air, ikut naik |
| 18 kepala | kepala menyembul, kedua lengannya digenggam | setinggi air, dari belakang |
| 19 buku | bundel terakhir ditaruh di tumpukan | dari permukaan tumpukan buku |
| 20 meja | huruf muncul satu per satu | tegak di atas kertas |
| ~~21 tutup~~ (dilepas) | Brown sendirian, tiga cangkir di peti | jauh, lalu dari balik cangkir |

**Hasil periksa pratinjau 3 (26 Des):** `cek-tembus` NEMBUS 0 (tadinya 7), juga pada langkah 0,15 dtk; sisanya 2–3 temuan ringan kaki (orang melompat dan berenang) · tiap kotak `--tangan 48` dilihat · `cek-titik` 0 dari 86 · `cek-pub` lulus · puncak suara 0,92, tidak pecah.
**Temuan gerak yang dijelaskan:** 2,75 = pergantian bidikan di 1; 20,10 dan 52,45 = memang menyembul cepat; 28,29 = buku terbuka diganti buku tertutup; 30,21 dan 31,41 = bundel dan orangnya muncul di balik tumpukan; 35,10 dan 39,50 = akhir serah terima.
**Masih kurang:** 11 (banyak muka bersaing), 7 (tangan sangat dekat ke lensa), 13 (0,6 dtk, mirip 10), 17 (seretannya kurang terbaca).

## Riwayat: tabel pratinjau 2

| # | Tempat · air | Siapa sedang apa | Bidikan | Angka | Bunyi dan sumbernya |
|---|---|---|---|---|---|
| 1 hook | A · 0,12 → 0,50 m | Fasson menyentak laci yang macet, kertas hanyut lewat, ruangan oleng | 3 bidikan: dari lubang palka yang mengucurkan air turun ke tangan; rendah di muka air; laci terbuka tepat di kata "books" | — | air dari palka, laci menyentak lalu terbuka |
| 2 lompat | B | satu awak kapal selam muncul megap-megap di depan kamera, pelaut di jaring mengulurkan tangan, tiga lagi berenang | setinggi air, menara di belakang | — | kepala menembus air, ombak |
| 3 naik | A · naik | Grazier memutar roda katup, Brown di tangga | rendah di muka air, roda katup terbaca | — | roda katup berderit, air mencurah |
| 4 apung | B | sekoci menempel, pendayung bekerja, satu orang menahan lambung kapal selam | kamera berjalan mendekat ke pendayung | — | ombak memukul lambung |
| 5 buru | B senja → malam | drum bom laut menggelinding ke luar buritan, perwira penghitung waktu melihat jam, awak di rak | 3 bidikan: di samping drum lalu ke semburan; muka perwira dari dekat; di atas geladak, senja jadi malam dalam satu gerak | OCTOBER 1942 lalu 0 → 16 HOURS | drum bergulir, bom laut |
| 6 muncul | B malam | pengintai di pagar menunjuk, lampu sorot menyapu, haluan menembus air | dari balik bahu pengintai | 16 HOURS | air tumpah, lambung mengerang |
| 7 laci | A · 0,42 | Fasson membungkuk di atas laci terbuka, bundel merah di dalamnya | dari atas bahu, makin dekat ke bundel | — | laci besi, air |
| 8 sandi | A dekat buku | tetes jatuh di halaman, tinta luntur di "able to read", senter goyang, buku ditutup lalu didekap ke dada | 2 bidikan: dekat buku sambil berputar, lalu tangan dan dada | 10 MONTHS | tetes, buku ditutup |
| 9 ambil | A · 0,58 | Fasson dua kali mengambil bundel dari laci dan menaruhnya di tumpukan Grazier | setinggi pinggang | — | langkah di air |
| 10 oper | A · 0,66 | Grazier mengoper ke atas, Brown menyambut di tangga | dari bawah tangga ke lubang | — | tangga besi |
| 11 kantin | B menara | Brown di tangga besi sisi menara menyodorkan bundel, sekoci naik turun di bawahnya | dari sekoci, wajah Brown tidak kelihatan | — | anak tangga, dayung, ombak |
| 12 trip1 | A · 0,78 | tangan ke tangan | **bidikan tetap yang sama** | TRIP 1 | detak, air makin keras |
| 13 trip2 | A · 0,98 | sama, meja mulai terendam, lampu lebih redup | sama | TRIP 2 | detak rapat |
| 14 trip3 | A · 1,20 | bundel terakhir pindah dari Grazier ke Brown, air sudah jatuh dari lubang | sama lalu maju, **gerak lambat**, tetesan ikut melambat | TRIP 3 | semua menjauh, detak jantung |
| 15 jatuh | A · 1,3 → 1,7 | dua orang berpegangan di tangga saat air menghantam dari sekat | kamera ikut miring | TRIP 3 memudar | dentuman terbesar, sekat jebol |
| 16 tenggelam | B | menara hilang; pendayung melongo, satu orang berdiri menunjuk | 2 bidikan: jauh (sorotnya diredupkan), lalu di dalam sekoci dekat muka mereka | — | gemuruh, lalu dentum dalam |
| 17 bawah | C | Brown terseret, menendang lepas ke arah cahaya | dari bawah, siluet | — | dunia teredam, detak |
| 18 kepala | B | kepala menembus air di depan kamera (dari belakang), pelaut meraih dengan dua tangan | setinggi air | — | cebur, napas |
| 19 buku | B sekoci | pelaut memeluk bundel, lentera | dekat bundel | — | tetes, ombak kecil |
| 20 meja | D | pemecah sandi menulis, huruf muncul satu per satu; satu orang di rak buku | halaman yang dijemur, lalu turun tegak lurus ke kertas | — | jam dinding, pensil per huruf |
| 21 tutup | B fajar | Brown dari belakang di ujung buritan, selimut di bahu | 2 bidikan: jauh, lalu dekat serong belakang mulai "He'd lied", berhenti pelan | 16 YEARS OLD | ombak, satu dentang lonceng jauh |

**Gerak lambat:** satu kali, di jeda narator sesudah "Three.", tepat saat bundel terakhir pindah dari Grazier ke Brown. Normal lagi tepat waktu sekat jebol.
**Sepi disengaja (hasil `cek-orang`):** 7, 8 (kerja tangan satu orang), 6 (yang datang kapalnya, bukan orangnya), 17 (sendirian di bawah air), 19 (satu orang dan bukunya), 20 (bidikan dekat kertas), 21 (sendirian itulah ceritanya).
**Tokoh bernama** (Fasson, Grazier, Brown) hanya dari belakang, samping, siluet, atau tertutup. Tenggelamnya dua orang tidak diperlihatkan. Tanpa bendera, nomor, lambang.
**Warna hangat:** senter dan lampu ruang kendali di dalam, matahari senja di 5, meja pemecah sandi di 20, fajar di 21; laut malam sengaja dingin.

**Hasil periksa pratinjau 2 (26 Des):** `cek-titik` 0 dari 86 frame · `cek-pub` lulus (0 shader baru, jeda akhir 3,8 dtk) · `cek-tembus` 8 temuan ringan · gerak lambat 41,1–43,2 dtk, 17% · `cek-bidikan` orang dekat 51% (tadinya 39%), muka 15% (10%), kamera 0,24 (0,13), 27 bidikan · `cek-campur` median 14,1 dB, 6 dari 171 kata di bawah 0, tidak pecah. Gambar: `qa/eps049/sebelum-sesudah.jpg`, `satu-per-bidikan.jpg`.
**Temuan yang dijelaskan:** 28,29 = buku terbuka diganti buku tertutup tepat di pergantian bidikan; 29,31 = bundel baru muncul di dalam laci; 52,45 = kepala memang menyembul cepat; `cek-tembus` 22,3 = lengan masuk ke laci, 37,7 = kaki di anak tangga.
**Masih kurang:** muka pengintai di 6 dan semua tokoh bernama memang tidak kelihatan; buku di 8 didekap ke dada, belum masuk ke balik baju; di 10–14 kamera sengaja tetap; satu dayung menyentuh badan pendayung di kantin.

## Kartu skor pratinjau 2 (26 Des, penilaian pertama, adegan tidak diubah)
```
049-u559 · gerbang jadi
  lawan 039: total 9.9 · cerita 9.7   A 1.76/1.89  B 1.29/1.42  C 1.43/1.00  D 1.71/1.74  E 1.52/1.42   F1/2 G1/1 H2/1 I2/1 J2/1
  lawan 041: total 9.7 · cerita 8.7   A 1.76/1.88  B 1.52/1.53  C 1.43/1.24  D 1.48/1.53  E 1.43/1.71   F2/2 G1/2 H2/1 I2/1 J2/1
  NILAI 9.2  (total 9.8 · cerita 9.2, dipakai yang terendah)  LULUS
  yang paling menurunkan nilai:
   10  -0.26  A1B0C1D1E1 belakang kepala menutup serah terima buku | A1B1C1D1E1 A: bukunya tidak terbaca; B: kepala depan menutupi; C: hanya naik; D: kepala menutup serah terima; E: tangga yang sama
    1  -0.23  A2B1C2D1E2 kepala terpotong dan tiga bidikan bersaing | A2B1C2D1E2 B: tiga bidikan bersaing; D: kepala terpotong
    4  -0.21  A1B1C1D2E2 sekoci merapat, waktu apung yang tak pasti tidak terbaca | A1B1C1D2E1 A: terbaca sekoci mendekat, bukan waktu yang tak pasti; B: banyak awak kecil; C: hanya bergerak; E: informasinya tidak jelas
    7  -0.18  A2B2C1D2E0 laci merah yang sama dengan no. 1 | A2B2C1D2E0 C: laci sudah terbuka; E: mengulang laci adegan 1
    9  -0.18  A2B1C2D2E1 dua orang dan tumpukan bersaing; ruang mirip | A2B2C2D1E1 D: tumpukan buku seperti melayang; E: ruang dan buku yang sama
   20  -0.17  A2B1C2D1E2 kepala menutup kertas, pusat berpindah | A2B1C2D1E2 B: kertas, pensil, jemuran bersaing; D: bahu depan menutupi
   14  -0.15  A2B1C1D2E1 serah terima mirip no. 12-13, pusatnya tertutup kepala | A2B2C2D1E1 D: kepala depan menutupi; E: bidikan sejenis
    2  -0.15  A1B1C1D1E2 terbaca penyelamatan, bukan awak yang melompat; pose di jaring kaku | A1B1C1D1E2 A: terbaca sebagai penolongan, bukan awak yang sudah melompat; B: penolong dan perenang bersaing; C: hanya bergerak; D: pose di jaring kaku
```
Nilainya milik versi yang sama persis dengan pratinjau 2. Kalau nanti direvisi, mulai dari adegan 10 `oper` (kepala menutup serah terima buku; kedua juri menunjuknya), lalu 4 `apung`, 7 `laci`, 2 `lompat`, 13 `trip2`.


## Kartu skor pratinjau 3 (26 Des, putaran pertama dan satu-satunya)
```
049-u559 · gerbang jadi
  lawan 039: total 9.7 · cerita 10.2   A 1.86/1.89  B 1.52/1.63  C 1.71/1.05  D 1.48/1.58  E 1.76/1.68  S 1.48/1.21   F2/2 G1/1 H2/1 I2/2 J1/1
  lawan 041: total 8.8 · cerita 8.8   A 1.81/1.94  B 1.48/1.53  C 1.57/1.47  D 1.48/1.76  E 1.76/1.82  S 1.57/1.18   F1/2 G1/2 H2/1 I2/2 J1/1
  NILAI 9.3  (total 9.3 · cerita 9.5, dipakai yang terendah)  sudut berani 52%  LULUS
  yang paling menurunkan nilai:
    1  -0.24  A2B1C2D1E2S2 B: gambar awal terpotong badan dan lengan; D: genggaman di laci tidak meyakinkan | A1B1C2D1E2S2 Kapal selam dan pelakunya tidak langsung terbaca; gambar tangga ruwet
   21  -0.22  A2B2C1D2E2S1 C: orangnya hanya berdiri; S: dari belakang, biasa | A2B2C2D2E2S1 Sudut belakang yang biasa
   11  -0.18  A2B1C1D1E2S1 B: banyak muka bersaing; C: hanya bergerak; D: kepala depan terpotong; S: setinggi mata | A1B1C1D1E2S1 Tokoh utamanya bersaing dengan banyak muka terpotong; pekerjaannya tidak jelas
    7  -0.15  A1B1C2D1E1S2 A: tangan dan buku merah terbaca, tapi membingungkan; B: bidang merah gelap terpotong; D: benda terpotong janggal; E: buku merah sudah di adegan 1 | A2B1C2D1E2S2 Tangan jadi gumpalan besar, bukunya terpotong
   16  -0.14  A2B1C2D2E2S1 B: kapal, sekoci, dan awak bersaing; S: biasa | A2B1C2D2E2S1 Perahu dan kapal selam bersaing
    5  -0.13  A2B2C2D2E2S1 S: setinggi mata | A2B2C2D2E2S1 Sudutnya rapi tapi biasa
   15  -0.13  A2B1C2D1E2S1 B: air dan dua kepala bersaing; D: kabut memucatkan orangnya; S: dari belakang, biasa | A2B1C1D1E2S2 Kabut dan air pucat menutupi orang; keadaan hampir tetap
   12  -0.13  A2B1C2D2E1S1 B: buku kecil; E: mengulang operan; S: dari belakang, biasa | A2B1C1D1E1S1 Kepala menutupi, bundel kecil, mengulang operan
```
Catatan: juri yang membandingkan dengan 039 melapor bahwa AGENTS.md ikut termuat di konteksnya, jadi ia mengenali kedua video dan nilai lama 049. Angkanya bisa bias. Juri 041 tidak melaporkan hal itu.
