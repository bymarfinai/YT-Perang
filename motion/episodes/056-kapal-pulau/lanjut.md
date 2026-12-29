# 056: keadaan sesudah Tahap 2 (29 Des 2026)

Branch `claude/eps-056-dua-tahap`. Tahap 1 dan 2 selesai, **menunggu user menilai pratinjau**. Jangan mengubah apa pun sebelum user menjawab. Container baru: PANDUAN §1, `motion/tools/siapkan.sh 056-kapal-pulau`, `python3 motion/tools/ep-urai.py 056-kapal-pulau`.

## Sudah
- Titik berhenti narator "Where's the island?" disetujui user (29 Des).
- 16 adegan berisi detail, 208 bunyi (`sfx.py`), gerbang: GAGAL 0, LEMAH 4. NEMBUS 0.
- Narator di atas efek: median 12,9 dB, 7 dari 139 kata di bawah 0 dB. `suara.sh` dijalankan dengan `PLAFON=.90`; masih 1 sampel di atas batas dari 4,5 juta.

## LEMAH, user yang memutuskan
- 1 hook: 12% layar berubah dari awal ke akhir (batas 13%).
- 6 peta: isi adegannya cuma berubah 5% (batas 7%).
- 9 sendiri: 10% layar berubah (batas 13%).
- 11 cat: 13% layar berubah, tepat di batas.

## Belum dicek
- Belum didengar telinga manusia; yang diukur hanya angkanya.
- Belum ditonton sebagai video utuh; yang dilihat potret diam (38 detik terpilih) dan cek gerak otomatis.
- MP4 belum dirender (hanya kalau diminta).
- `motion/kit/samar.js` disalin dari kode episode ini dan diuji angkanya di luar adegan; belum pernah dipakai di adegan lewat penanda kit.

## Gerak yang kurang
"Memanggul dahan sambil berjalan" (adegan 10, 12, 13) masih tambalan: klip `jalan` + tangan kanan menggenggam (`panggul()`). User tidak meminta dibuatkan.
