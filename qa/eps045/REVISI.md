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
