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
