# 050: papan versi Claude (dibuat dari nol, 26 Des 2026)
Angka yang habis: **20 detik** (20 · 15 · 10 · 5), lalu orang yang keluar (13, 5, 87 → 9). Dunia: satu kapal selam dan **satu torpedo di satu lintasan** dari detik 0 sampai kena, kecepatannya tetap.
Pertanyaan pembuka: sempat menghindar tidak, dan siapa yang hidup? Dijawab "It hits her near the back" dan "Out of eighty seven, nine live".
Torpedonya listrik, jadi tanpa jejak putih: arahnya terbaca dari pendar laut yang samar dan dari gambar bawah air.

| # | Orang & aksi | Bidikan | Angka / judul | Bunyi yang kelihatan sumbernya |
|---|---|---|---|---|
| 1 hook | torpedo keluar dari haluan, lalu berbelok | bawah air, dari depan haluan | — | hentakan udara, dengung listrik |
| 2 anjungan | pengawas menunjuk, kapten (punggung) menoleh, juru mudi, dua pengawas di atas | dari belakang bahu kapten | — | seruan, ombak |
| 3 atas | kapal kecil, pendar melingkar menutup ke arahnya | tegak dari atas | 20 | dengung mendekat, detak |
| 4 cina | laut malam, kapal lawan terbakar di cakrawala | rendah, lebar | OFF CHINA · OCTOBER 1944 | dentum jauh, ombak |
| 5 tang | awak di anjungan dan penembak di belakang bekerja | menyusuri lambung | — | mesin diesel, air |
| 6 mesin | kapten memberi aba-aba, juru mudi memutar; buritan berbuih | anjungan → buritan | — | lonceng, mesin meraung |
| 7 ekor | buritan mengayun, pendar datang | dari atas buritan | — | air, dengung |
| 8 hitung | semua berpegangan → torpedo mengejar buritan → makin dekat | anjungan → bawah air → **gerak lambat** | 15 · 10 · 5 | detak makin rapat, lalu detak jantung |
| 9 kena | tiang air di buritan | luar, dekat | — | ledakan terbesar |
| 10 air | enam orang di air saling memanggil | setinggi air | — | air, napas |
| 11 turun | kapal turun, buritan dulu, sampai dasar | bawah air | 0 → 180 FEET | besi mengerang, benturan |
| 12 ruang | sebelas orang di ruang torpedo miring | sepanjang ruang | 30 MEN | napas, besi berderak |
| 13 api | satu menahan pintu, satu membawa pemadam, asap di celah | dekat pintu | — | api di balik pintu |
| 14 alat | tiga orang memasang kantong napas | dekat | — | napas lewat selang |
| 15 lubang | tiga orang di lubang keluar, air naik → keluar di geladak | dalam → luar | 1 OUT … | air mengisi, gelembung |
| 16 naik | orang naik mengikuti tali | bawah air, ke atas | 13 OUT | gelembung |
| 17 pagi | lima orang di pelampung, kapal perusak datang | setinggi air | 5 | pagi, mesin mendekat |
| 18 sembilan | yang selamat naik jala, awak kapal menunggu di pagar | sisi lambung | 87 → 9 | air, tali |
| 19 tawanan | sembilan orang duduk membelakangi kamera, dijaga | geladak | — | angin, mesin |
| 20 akhir | 23 garis lurus menyebar, satu melingkar balik, riaknya hilang | tegak dari atas, diam | 24 | dengung memudar |

Gerak lambat: satu kali, di jeda narator sesudah "Five".
Tanpa orang (sengaja): 1, 3, 7, 9, 11 karena yang dilihat kapal dan torpedonya dari luar; 20 karena laut kosong itulah ceritanya.
Luka, api pada orang, dan yang gugur tidak diperlihatkan. Wajah kapten tidak pernah kelihatan.

Temuan `cek-gerak.cjs` yang memang disengaja:
- 0.55: torpedo keluar dari tabung, tertutup semburan udara.
- 27.0 dan 53.4: pindah gambar di dalam adegan yang sama (anjungan ke bawah air, lubang keluar ke geladak luar).
- 37.31: kapal menyentuh dasar laut.
- 54.50: orang berikutnya muncul dari bawah geladak lewat lubang.

## Revisi gerak dan orang nembus (26 Des 2026)

`cek-tembus.cjs`: 48 temuan (kit terbaru, sebelum adegan diubah) → 9 temuan ringan pada langkah rapat, 3 di gerbang (langkah .4).
- Pembantu baru di adegan: `raih()` (tangan atau kaki sampai ke satu titik), `diRoda()` (dua tangan di roda), `anakTangga()` (pegangan jaring), `kayuh()` (mengapung).
- Juru mudi memegang roda; penahan pintu memegang roda pintu; dua orang mengoper kantong napas; saling mengencangkan; pemanjat memegang jaring dan tali; tidak ada lagi orang di dalam ember.
- Gerak lambat: kamera diam dan lebar sejak "Five", torpedo melintas selayar dalam setengah detik, lalu torpedo, baling-baling, dan gelembung melambat bersama ke 17%.

Sisa yang dibiarkan sesudah dilihat gambarnya:
- ruang 38.3 "melayang": orang duduk di tepi ranjang, kakinya memang menggantung.
- mesin 22.3 dan sembilan 60.5 "selip": kaki bergeser sebentar waktu badan berputar.
- lubang 53.2 dan naik 56.4: lengan menyentuh kantong napas, betis menyentuh tali, di dalam air.
- tawanan 64.6: paha di bangku (duduk).

## Rombak bidikan (26 Des 2026, menurut `motion/PENGGAMBARAN-ADEGAN.md`)

`cek-bidikan.cjs`, sebelum → sesudah: dekat 22% → 35%, muka 11% → 35%, kamera 0,23 → 0,45, bidikan 24 → 28 (3,1 → 2,6 dtk/bidikan).

| Adegan | Sekarang (yang kalah) | Jadikan: siapa dan tangannya / depan–tengah–belakang / awal → akhir / ukuran / cahaya |
|---|---|---|
| hook | satu gambar jauh 4,3 dtk | torpedo menyembur ke arah kamera, lalu potong: torpedo berbelok melewati kamera / torpedo – haluan – laut / kecil → selebar layar / besar / sinar dari permukaan |
| anjungan | tiga punggung | pelaut membalik badan, mulut terbuka; juru mudi pegang roda; kapten tetap dari belakang / muka – roda – jejak hijau / jejak makin dekat / badan → muka / lampu panel |
| atas | 2/3 layar laut kosong | kapal di bawah, jejak melengkung mengisi layar, lalu potong ke haluan yang menjulang / buih – lambung – awan / peta → badan kapal / besar / bulan |
| cina | kapal terbakar cuma titik | pelaut menaungi mata, lalu menoleh ke kita / pelaut – pagar – kapal terbakar / punggung → muka / badan / api di belakangnya |
| tang | satu gambar jauh 5 dtk | potong ke pengintai di menara, dua tangan di pagar / pagar – muka – langit / kapal → muka / jauh → muka / bulan |
| mesin | punggung kapten dan juru mudi | muka juru mudi di depan roda, tangan memutar, kapten membelakangi / roda – muka – kapten / roda lurus → miring / muka / lampu panel |
| ekor | lambung dari jauh | pelaut di pagar menunjuk jejak yang mendekat / bahu – buih – jejak / tangan turun → menunjuk / badan / jejak menyala |
| ruang | satu gambar lebar 4,9 dtk | di "About thirty" potong ke dua orang mengoper kantong napas / tangan – kantong – tangga / kiri → kanan / jauh → badan / lampu gantung |
| api | belakang kepala | muka penahan pintu, tangan di roda pintu, cahaya merah; potong ke dua orang di ranjang menunggu / muka – roda – asap / kerja → menunggu / muka → badan / api di balik pintu |
| alat | satu gambar 4,7 dtk | di "had never saved" potong ke satu muka memenuhi layar, selang di mulut / tangan – selang – muka / badan → muka / lampu gantung |
| lubang, naik | pemanjat kecil | lebih dekat, muka pemanjat menghadap kamera / tali – muka – permukaan / 1 → 13 OUT / badan / cahaya permukaan |
| pagi | lima kepala kecil | lensa dirapatkan, kapal perusak pas di belakang / pelampung – muka – kapal / kapal mendekat / badan / matahari pagi |
| sembilan | punggung di jala | dari atas jala, orang naik ke arah kamera, laut jauh di bawah / jala – orang – buih / jauh → dekat / badan / pagi |
| tawanan | semua punggung | dari belakang kapten ke muka anak buahnya, penjaga di belakang; lalu gambar lebar / punggung kapten – muka – penjaga / muka → sembilan orang / badan → jauh / pagi |

Dibiarkan (sudah kuat): hitung, gerak lambat, kena, air, turun, akhir.

## Arahan ulang 11 adegan (26 Des 2026, tabel "050 USS Tang" di `motion/PENGGAMBARAN-ADEGAN.md`)

`cek-bidikan.cjs`, sebelum → sesudah: dekat 35% → 45%, muka 35% → 45%, kamera 0,45 → 0,54, bidikan 28 → 33 (2,6 → 2,2 dtk/bidikan). Lembar gambarnya: `qa/eps050/satu-per-bidikan.jpg`.

| Adegan | Sekarang jadi | Tercapai |
|---|---|---|
| hook | torpedo menyembur ke kamera; potong ke pengawas yang lega, menoleh ke laut, lalu kaget; pendar melengkung di belakangnya | ya |
| atas | peta 1,5 dtk; lalu setinggi air, pendar melaju ke kamera di sisi lambung | ya |
| cina | pengawas berteropong, muka kena cahaya api, kapal terbakar lebih dekat; lalu menurunkan teropong dan menoleh | ya |
| tang | menyusuri geladak melewati orang dan meriam, potong ke muka pengintai di menara | sebagian: tidak berakhir di bahu penembak, orang geladak cuma lewat |
| kena | dari anjungan: kilat di belakang, semua terlempar; lalu satu gambar luar pendek | sebagian: buritan terangkat tertutup semburan air |
| ruang | miring, lampu darurat merah berdenyut, air di lantai, asap; satu terpeleset, satu menariknya sambil berpegangan | ya |
| api | api di celah pintu, asap keluar, tangan tersentak, lalu muka menoleh; dua orang di ranjang batuk dan menutup mulut | ya |
| sembilan | orang di jaring menoleh ke atas ke kamera, tangannya terangkat ke arah awak yang meraih dari geladak | ya, tangannya baru hampir bertemu di akhir |
| mesin | waktu "The captain, Richard O'Kane" yang tampil kapten dari belakang, tangan di bahu juru mudi; muka juru mudi baru sesudahnya, supaya tidak terbaca sebagai O'Kane | ya |
| alat | tambah bidikan tangan di katup dan tali; asap makin turun | ya, tapi tangannya cuma kelihatan memegang, bukan jelas memutar |
| pagi | satu muka dekat, yang lain berjarak, percikan ombak lewat lensa, satu melambai | ya, tapi yang melambai jauh dan kecil |
| tawanan | duduk di lantai geladak, kepala tertunduk, penjaga di pinggir bingkai | sebagian: laras cuma kelihatan ujungnya |
| akhir | garis 2 dtk, lalu laut malam setinggi mata; satu lingkaran pendar pelan-pelan hilang | ya |

Yang masih kurang:
- `ekor`: mukanya hampir tidak kelihatan (tidak diminta diubah).
- Sembilan temuan ringan `cek-tembus` (terberat 2,0): kepala dan tangan sedikit bergerak, kaki kapten bergeser waktu berputar, dan tiga orang terangkat di `kena` (sengaja, terlempar ledakan).
- Temuan `cek-gerak` di tengah adegan: pindah gambar, bukan benda hilang.
- Miringnya ruang torpedo dipasang sekali di awal (`RT_.rotation`), jangan di `ruang()`: kamera dihitung lebih dulu, jadi gambarnya bisa meleset.

## Sudut baru dan tangan (26 Des 2026)

Tabel di atas adalah riwayat; yang berlaku sekarang ada di `rencana.md` bagian "Putaran sudut dan tangan". `cek-tembus.cjs`: 0 temuan.

`cek-gerak.cjs`: 27 temuan, semuanya disengaja. 1.9, 7.8, 22.3, 27.0, 45.0, 53.4, dan 70.1 = pindah gambar di dalam adegan; 0.55 = torpedo melesat lewat kamera di dalam tabung; 37.3 = kapal menyentuh dasar laut.

## Berhenti di adegan 14 (permintaan user, 26 Des 2026)

Video sekarang 14 adegan, 54,5 dtk, sengaja menggantung: selesai di "a breathing bag that had never saved anybody from a real sinking", lalu 3 detik wajah yang bernapas lewat kantong itu, lampu berkedip, gelap.
Nasib awaknya sengaja tidak dijawab, jadi aturan "ending tidak boleh gantung" tidak berlaku untuk episode ini.
Adegan 15-20 tidak ditayangkan. Versi lengkap 20 adegan (73,3 dtk, dengan VO dan SFX-nya) ada di commit `4ec861a9`.
Nilai juri 9,8 adalah untuk versi 20 adegan; versi pendek ini belum dinilai.
