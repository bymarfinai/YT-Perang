# 045 St Nazaire: revisi

## Revisi 1 (26 Des 2026): user bilang "gerakannya masih banyak yg off"

Kenapa lolos: `cek-gerak.cjs` hanya mengukur posisi badan, dan lembar 4 gambar/dtk terlalu jarang. Sekarang ada `motion/episodes/045-st-nazaire/cek-tubuh.cjs` (telapak, sendi, badan beku, klip mundur).

| Yang salah | Dibetulkan jadi |
|---|---|
| Klip yang bukan siklus (`diam`, `toleh`, `santai`) habis lalu orangnya beku | diulang maju dengan silang-lebur (`org()`) |
| `merunduk-siaga`/`-bidik` berisi turun lalu berdiri lagi: seregu seperti squat bersama | hanya bagian mantapnya dipakai, napas kecil (`TAHAN`) |
| `berdiri-tembak`/`-bidik` memutar badan ±70°, dan diputar bolak-balik | ditahan di bidikan mantap; sentakan dan kilat laras per orang |
| Pelaut meluncur ke kemudi dengan pose diam | berlari dan tiba tepat di kemudi; yang kena tembak jatuh ke belakang (`fall`) |
| Perwira naik tangga dengan kaki mati | tangan dan kaki bergantian memegang anak tangga (`raih` + `pijak`) |
| Kapal makin cepat sesudah menabrak (9 → 19 m/dtk) | melambat rata sampai berhenti; komando terlempar ke depan |
| `greet_01` ("tunjuk") ternyata jalan di tempat sambil hormat | berdiri, lengan menunjuk ke kapal |
| Klip `run` bergeser hampir 1 m dari titik pijaknya | digeser balik (`pusat`) |
| Lari dipercepat 1,8 kali; "jump off" tidak ada lompatannya | 1,35 kali; komando pertama melompat dari ujung papan |

Pelajaran: lihat isi klip dari awal sampai habis sebelum dipakai, jangan percaya namanya.

## Revisi 2 (26 Des 2026): "org nembus, masih banyak yg off, dan tidak ada slow mo nya"

| Yang salah | Dibetulkan jadi |
|---|---|
| Gerak lambat jatuh di kapal yang memang pelan, jadi tidak terasa | yang dilambatkan tumbukannya: haluan menyentuh gerbang di laju penuh (39,0), lalu balok patah, pelat sobek, percikan, dan peluru melayang di 17% sampai 41,4, normal lagi bersama haluan remuk. Kamera di sisi laut, muka gerbang kelihatan |
| Ledakan kecil di kejauhan, kapal masih ada di balik asap | kamera dekat, kilat memenuhi layar, bagian depan kapal hilang, puing jatuh ke air |
| Sepatu tentara terbenam di tepi sungai | tinggi tanah dibaca langsung dari asetnya (`tanahTepi`) |
| Tentara cuma berdiri di samping lampu | awak memutar lampu, satu menunjuk, satu berlari, satu mengarahkan meriam |
| Dua penembak Jerman ternyata berdiri di atas air | dipindah ke dermaga |
| Rambut kuning dan kulit perwira menyala | warna bahannya digelapkan di `tentara.json`; efek layar tidak disentuh |
| Sepatu juru mudi yang jatuh masih kelihatan di lantai | kamera naik ke kemudi, ia keluar dari gambar |

`cek-tembus.cjs`: 13 temuan (4 nembus) menjadi 0 nembus; sisanya ada di bawah, sudah diperiksa.
- MELAYANG: sol sepatu diukur langsung dari kulit model, 0,4–6 cm dari tanah (tumit terangkat atau sedang berlari), bukan melayang.
- SELIP 45,1 dan 47,5: terbaca melintasi potongan kamera, orangnya memang pindah tempat.

Suara: sesudah `suara.sh`, `sfx-045.mp3` dilewatkan `alimiter=limit=0.72:attack=3:release=60:level=disabled:latency=1` supaya gabungan dengan narator tidak pecah (puncak 0,92; kata yang kalah 5 dari 197).
- KAKU 10,6: awak lampu memegang lampu 2 detik, tangannya ikut lampu berputar (4 cm); dibiarkan.
- `gerbang.sh` menulis GAGAL selama `cek-tembus` punya temuan apa pun, termasuk empat yang ringan ini; titik rusak 0 dan halaman lulus.
- Komando ditambahkan di geladak haluan supaya terlihat terlempar saat gerak lambat.

## Revisi 3 (26 Des 2026): "dr penggambaran scene aja kaya gua ngerasa beda"

Bidikan dan kerja orang dirombak menurut `motion/PENGGAMBARAN-ADEGAN.md` (naskah, suara, waktu kata, dan efek layar tidak berubah).

| Adegan | Dulu | Sekarang |
|---|---|---|
| hook | pelaut membelakangi kita | menyambung kabel merah ke drum, menoleh cemas, lalu mundur ke seluruh haluan |
| dek | dari atas, komando kecil | muka mereka dari dekat, lalu lewat punggung ke haluan |
| sorot | kapal lewat 3,5 detik | cahaya menyapu geladak: menunduk, lalu mendongak ternganga |
| isyarat | empat orang berdiri menonton | perwira menahan lengan penembak, lalu keduanya memandang kapal lewat punggung mereka |
| gempur | semua dari jauh | di samping penembak, tiang air naik di belakangnya |
| kemudi | muka tertutup jari-jari roda | dari samping roda, mukanya jelas |
| meter | dari luar | gerbang membesar dari geladak, tumbukan lambat, lalu muka yang berpegangan |
| turun | punggung semua | dari depan samping, senapan terbidik, kapal di belakang |
| pagi | kapal dari luar, orang di papan apung | muka yang menunggu, perwira naik tangga (perahu dayung), perwira berjalan di geladak |
| ledak | langsung meledak | senyap, camar terbang, kilat, cincin kejut di air, baru api dan asap |

Bug lama yang ikut ketemu: dua senapan buritan (oerlikon 7 dan 8) larasnya menghadap ke dalam kapal dan awaknya berdiri di ujung laras; dibalik.

| `cek-bidikan` | revisi 1 | revisi 3 | 042 |
|---|---|---|---|
| orang dekat | 4% | 13% | 12% |
| muka kelihatan | 6% | 22% | 6% |
| kamera | 0,24 | 0,27 | 0,48 |
| detik per bidikan | 3,2 | 2,3 | 2,7 |

`cek-tembus`: 0 nembus. Sisa 2: SELIP 47,5 (terbaca melintasi potongan kamera) dan MELAYANG 44,3 (komando sedang melompat).
Yang masih di bawah 042: kamera lebih diam. Dek dan sorot memakai sudut geladak yang mirip (sengaja, sebelum dan sesudah kena cahaya).

## Revisi 4 (26 Des 2026): malam, gerak, dan adegan yang masih diam

Sembilan catatan dari penilaian sesi induk (bukan dari user langsung). Naskah, suara, waktu kata, tampilan aset, dan efek layar tidak berubah.

| Bagian | Sekarang |
|---|---|
| malam | cahaya dasar turun jauh, kapal jadi abu kebiruan; yang terang hanya yang kena lampu sorot atau api |
| dok | tiga orang di tepi dok, bayangan kapal raksasa meluncur melewati mereka, lalu gerbang dari dekat |
| gempur | penembak dari depan samping: laras, api moncong, selongsong, badan tersentak seirama; haluan datang setinggi air dan makin cepat |
| kemudi | tiga bidikan: roda berputar liar dan kaca pecah, orang kedua kena, orang ketiga lari dan menyambar roda |
| meter | orangnya berpegangan ke pagar dan menunduk, satu menatap gerbang (dulu membidik ke lantai) |
| turun | lompatan dari bawah, mendarat di samping kamera; senapan diletakkan, tangan naik pelan, penjaga masuk |
| api gudang | lidah api kecil bertumpuk di lereng atap, asap gelap, cahaya jingga di dinding |
| akhir | kamera menyusuri lambung ke haluan, dua perwira berjalan di geladak, diam 3,6 detik |
| sambungan | redup hitam hanya sebelum timer, pagi, dan kosong |

Yang ikut dibetulkan: api moncong senapan 7 dan 8 dulu tidak menempel di ujung laras (letaknya sekarang diukur dari asetnya); pecahan besar tidak lagi menutup lensa.

`cek-bidikan`: orang dekat 12%, muka 28%, kamera 0,33 (revisi 3: 13% / 22% / 0,27; 042: 12% / 6% / 0,48), 2,2 detik per bidikan.
`cek-tembus`: 0 nembus. Sisa ringan: penembak dibaca kaku (tangannya memang di pegangan senapan), kaki meluncur di kemudi 36,1 (terlempar) dan turun 44,3 (melompat), sisanya terbaca di potongan kamera 45,1.

## Revisi 5 (26 Des 2026): sudut kamera, tangan, dan kartu skor

Dua putaran, sesuai batas dari sesi induk. Naskah, narator, waktu kata, tampilan aset, dan efek layar tidak berubah.

| | revisi 4 | putaran 1 | putaran 2 (dipakai) |
|---|---|---|---|
| nilai juri (terendah dari total dan cerita) | 8,9 | 9,4 | **9,2** |
| sudut berani (perlu 50%) | lihat `skor.json` lama di riwayat git | 34% | **41%, belum lulus** |

Juri tiap putaran orang yang berbeda, jadi selisih 9,4 dan 9,2 tidak berarti banyak. Putaran 2 dipakai karena sudutnya lebih berani.

| Bagian | Sekarang |
|---|---|
| dek | gerbang tembus pandang di ujung haluan sebagai tujuan |
| sorot | komando dari atas, lalu kapal dari setinggi air |
| isyarat | lampu berkedip dekat sekali, lalu dari balik laras meriam pantai yang turun |
| dok | tegak lurus dari atas: bayangan kapal raksasa masuk pas ke dok, lalu hilang |
| kemudi | tangan benar-benar memegang roda |
| meter | dari celah antara haluan dan gerbang; gerak lambat hanya sebelum kena |
| hantam | dari permukaan air di depan haluan; haluan ringsek dan menetap |
| timer dan akhir | sumbu yang dimakan cairan; di akhir belum habis |
| kosong | dari atas gerbang yang bolong, sisa besi jatuh ke air |
| akhir | kapal dibelah: orang di geladak, bom di bawahnya, lalu orangnya menghilang satu per satu |

Tangan: `raih.js` di kabel, pagar, kemudi, dan tangga. `cek-tembus`: **0 nembus**. Sisa 9: KAKU 5 (tiga di `akhir` dan satu di `isyarat` terbaca sebelum orangnya masuk layar; penembak di `gempur`), SELIP 3 (terlempar, melompat, potongan kamera), MELAYANG 1 (sedang melompat).
Gerbang: titik rusak 0, halaman lulus.

Yang masih lemah menurut juri: `akhir` (pengandaian kapal kosong susah terbaca tanpa suara), `pagi` (genggaman di tangga kurang jelas dan sudutnya biasa), `sorot` (komando di tangga yang rebah sekilas tampak melayang), `kosong` (keadaannya tidak berubah).

**Disetujui user (26 Des 2026): "udh ok sih".** Tidak ada putaran tambahan untuk sudut kamera. MP4 belum dirender.

## Revisi 6 (26 Des 2026): selesai di adegan 15

Permintaan user: "ini sampai adegan 15 aja cukup biar gantung". Adegan 16 (`akhir`) dibuang beserta tiga kalimat terakhir narator ("The bomb was late. If it had gone off on time, that ship might have been almost empty."). Kalimat terakhir sekarang "That dock was out of action for the rest of the war."

- Panjang 72,4 menjadi 66,5 detik. `voice.mp3` hanya dipotong, tidak direkam ulang; `words.json` dan `kata.js` ikut dipotong. Versi utuhnya ada di riwayat git (commit e4787a4e).
- Sesudah kata terakhir ada 3,5 detik: satu keping gerbang lagi patah dan jatuh ke air, lalu layar menggelap.
- Gerbang: titik rusak 0, halaman lulus, 0 nembus. Nilai juri di `skor.json` milik versi 16 adegan; versi ini tidak dinilai ulang.
