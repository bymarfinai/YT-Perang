# 068: keadaan sesudah dipotong sampai adegan 15 (1 Jan 2027)

Sudah di `main` (1 Jan 2027, atas permintaan user). Pratinjau 3 terkirim (artefak privat), belum diberi nilai, belum dirender MP4.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 068-saburo-sakai`, `python3 motion/tools/ep-urai.py 068-saburo-sakai`, lalu lanjut di `output/mf/068-saburo-sakai/ep.src`.

## Sudah
- 15 adegan, 48,4 dtk, narator gratis (128 kata), berhenti di "You don't think you'll make it home." Suara dipotong lewat `potong-vo.txt`; `voice.mp3` di `episodes/` tetap utuh.
- Enam gambar lemah dari Tahap 1 dibetulkan: 1, 2/13, 5, 8, 9, 11.
- Suara: narator di atas efek median 15,7 dB, tidak pecah. 6 dari 128 kata di bawah efek, yang terberat "You" di 0,4 dtk dan "you." di 31,8 dtk (katanya sendiri diucapkan pelan).
- Gerbang: penuh, GAGAL 0, LEMAH 1: adegan 7 mirip adegan 6 (53%, batas 47%), belum dibetulkan. Tinggi badan: Sakai dan dua rekannya 1,60 m, dua penembak 1,70 m.
- Gerak yang belum ada di library: tidak ada.

## Belum
- Lembar gerak otomatis (`cek-gerak.cjs --lembar`) tidak selesai dalam batas waktu; diganti potret rapat adegan 1, 2, 4, 7, 10–15.
