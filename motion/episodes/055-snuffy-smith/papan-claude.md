# 055 — papan versi Claude (dibuat ulang dengan alur baru, 27 Des 2026)
Dunia: satu pengebom (`pengebom-benteng-43`) di udara, lorongnya (`lorong-pengebom-43`) menempel di pesawat itu; landasan Inggris (rumput dari kit alam + jalur beton); dapur barak (`dapur-barak-43`). Kerusakan menetap: dinding hangus (`r_hangus`), lubang samping, selongsong, kotak yang hilang.
Angka: api sejengkal dari kotak (4), lalu 30 / 60 / 90 MIN kecil di layar. Gerak lambat sekali di 11 (31,9–34,4 jam narator).

| # | Siapa sedang apa | Angka / judul | Bunyi + sumbernya |
|---|---|---|---|
| 1 hook | Smith di pintu menoleh; tiga parasut menjauh di luar | — | api menderu (lidah api di depan lensa), angin dari pintu |
| 2 pintu | tangan Smith di bingkai, condong lalu mundur | — | angin keras, mesin teredam |
| 3 luka | penembak ekor terluka bersandar, menatap; Smith kabur di depan | — | detak jantung pelan, api di latar |
| 4 peti | api merayap ke kotak | — | kayu meretih, desis |
| 5 luar | pengebom berasap; dua pemburu menukik di belakang | MAY 1943 · OFF THE COAST OF FRANCE | empat mesin, pemburu lewat |
| 6 palka | Smith memanjat keluar menara bola | — | logam palka, angin |
| 7 tengah | potongan: lorong tengah menyala | — | api besar |
| 8 pemadam | Smith menyemprot, tabung habis, dibuang, tabung kedua | — | desis semprot, batuk tabung, denting tabung jatuh |
| 9 balut | Smith membalut lengan yang terluka, lalu lari ke api | 30 MIN | kain, langkah, api naik |
| 10 letup | peluru meletup di kotak; Smith menyambar kotak | 60 MIN | letupan peluru beruntun, desing |
| 11 lempar | kotak keluar lewat lubang (gerak lambat), meletup di udara | — | semua meredam, detak, lalu letupan besar saat normal; angin luar |
| 12 pemburu | pemburu menembak; Smith menembak balik dengan senapan samping, lalu lari | — | meriam pemburu, senapan mesin, selongsong, peluru kena pelat |
| 13 sembilanpuluh | sepatu Smith lewat di atas lensa, selongsong menumpuk | 90 MIN | langkah, selongsong bergemerincing, detak rapat |
| 14 tangan | tangan memukul api | — | tepukan, desis kecil |
| 15 kencing | Smith siluet; yang terluka memalingkan muka | — | desis uap (lucu), jeda |
| 16 padam | bara padam; Smith terduduk | — | hening, angin tipis lewat lubang |
| 17 mendarat | roda menyentuh, badan patah; orang darat lari | — | decit ban, dentum, besi patah |
| 18 selamat | awak keluar saling memapah, Smith memapah yang terluka; orang darat datang | — | langkah, teriakan jauh, lalu angin laut |
| 19 dapur | perwira membawa kotak medali ke jendela; Smith menggosok baki; juru masak menunjuk | — | sikat, air, piring; musik barisan jauh di luar |

Sepi yang disengaja: 4 (benda), 5 (pesawat di langit, ada pemburu), 7 (potongan, Smith kecil), 13 (lantai), 16 (sesudah padam, Smith sendiri: itu ceritanya). Lorong pesawat memang hanya berisi Smith dan yang terluka sesudah tiga orang melompat (naskah).

## Efek, suara, pratinjau (27 Des, izin user walau sudut berani 37%)
- SFX: waktunya disamakan lagi dengan adegan; narator di atas efek median ±12 dB, 6 dari 206 kata kalah, tidak pecah.
- Dibetulkan sebelum pratinjau: palka menara (lubang dan tutup terbuka, Smith tidak lagi menembus lantai), pelompat tidak menembus ambang pintu, tangan di adegan 14 tidak menyilang, medali tidak lepas dari tangan sampai terkalung, awak di adegan 18 tidak kembar, tabung di adegan 13 tidak di depan mulut.
- Adegan 11: kotak hilang dan layar kosong 1,5 detik (ledakannya di titik yang sudah ditinggal kamera). Sekarang kamera berhenti di titik ledak (`TLED`).
- Titik rusak di adegan 1: `API.push` dengan kekuatan di atas ±1,06 membuat alfa lebih dari 1 dan warnanya minus. Batasi di 1,04.
- Sisa temuan gerbang yang disengaja: HILANG/MUNCUL/BERHENTI/MELONCAT di 39,4; 41,5; 45,0; 45,7; 61,1 = ganti gambar di dalam adegan; 36,7 = kotak meledak; 57,3 = pesawat utuh diganti yang patah; 58,8 dan 59,4 = awak keluar dari celah. NEMBUS menara = badan lewat lubang palka; perban = memang melilit; dapur = lengan di depan celemek.
- Sisa yang nyata tapi ringan: beberapa orang duduk masih agak diam (9, 15, 16), telapak kaki Smith 9 cm di atas lantai di adegan 9 (di luar gambar).
- `gerbang.sh` masih keluar "gagal" karena dua NEMBUS berbobot di atas 3 (dapur dan menara) yang dijelaskan di atas; cek lain lulus, titik rusak juga 0 di 241 frame tambahan.
- Pratinjau: https://claude.ai/artifact/4CTZniqEdCpkV75k4GoeiN (privat).
- Belum: juri penuh, panen ke kit, MP4.
