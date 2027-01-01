# 066: Tahap 2 dan revisi 1 selesai, menunggu nilai user (1 Jan 2027)

Branch `claude/magical-mendel-6n2sf0`. Pratinjau privat: https://claude.ai/artifact/9rUs8H94PfowaHVyHcLs4R (slug `47b1b9d8-13ef-46ea-a754-7950f8c99bf6`). 48,3 detik, 17 adegan, narator berhenti di "he pulls the trigger." (user, 1 Jan 2027).
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 066-lanzerath-ridge`, `python3 motion/tools/ep-urai.py 066-lanzerath-ridge`.

## Sudah
- Kelemahan Tahap 1: tidak ada lagi orang melayang (tadinya 6), kaku 17 → 6, kaki di adegan 9 dikunci dari telapaknya (sisa luncur paling besar 1,0 m/dtk), peluit kelihatan dan digenggam.
- Efek suara: 429 bunyi, median narator 14,2 dB di atas efek, 5 dari 143 kata kalah.
- Gerbang: penuh satu kali (1 GAGAL di adegan 11), lalu sesudah dibetulkan diulang untuk adegan 11 saja: GAGAL 0.
- Masuk kit: `tapak.js` (`jalanTapak`, `uap`), `RAIH.tekukSenapan`, `langkah_salju`, `senapan_berat`, `peluru_salju`.

## Revisi 1 (1 Jan 2027)
- Berhenti di adegan 17: "And it's empty." dilepas (`potong-vo.txt`), penutupnya jari menekan pelatuk, lalu gelap dan senyap. Tidak ada bunyi klik, supaya jawabannya tidak bocor.
- "Rok putih" = jaket loreng yang kehilangan warnanya waktu dipanggang. Sekarang `"warnaTitik": "motif"` di g1, g2, g3.
- 2: menunduk ke laras, lalu kabut tersibak di "five hundred". 7: mata telanjang, teropong naik, barisan jadi dekat. 12: rentetan terakhir, asap, penembak tersentak. 15: penyergap datang dari belakang, yang disergap berbalik lalu angkat tangan.
- Gerbang penuh diulang: GAGAL 0, LEMAH 4.

## LEMAH, menunggu keputusan user
- 1 hook · KAKU · kepala dan tangan cuma bergerak 6,1 cm selama 1,9 dtk
- 3 sabuk · KAKU · 6,8 cm selama 2,1 dtk
- 5 peta · CUMA KAMERA YANG GERAK · isi adegannya cuma berubah 5% (batas 7%)
- 17 pelatuk · KAKU · 2,0 cm selama 3,2 dtk (sengaja: todongan dan gerak lambat)

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| mengganti sabuk peluru dan menarik kokang | tangan diam di gagang, sabuknya saja yang berjalan | 3, 10, 12 |
| mengangkat dan meniup peluit | `tripo:minum` ditambah tangan yang diarahkan ke peluit; ia mengangkatnya, tidak meniup | 13 |

## Belum pasti
- Cara baca "Bouck" oleh narator: tidak ketemu sumber yang menyebut bunyinya.
- Ukuran dan tampilan senapan mesin, peta, dan lubang belum dicocokkan ke foto.
- Kelancaran di perangkat user belum dicek.
