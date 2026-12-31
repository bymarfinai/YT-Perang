# 065: Tahap 2 selesai, menunggu user menonton pratinjau (31 Des 2026)

Branch `claude/eloquent-mccarthy-bukbzu`, belum digabung ke `main`. Revisi hanya kalau user meminta.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 065-dua-b17`, `python3 motion/tools/ep-urai.py 065-dua-b17`.

- 17 adegan, 51,2 detik; kata terakhir selesai di 47,2 dan gambarnya jalan 4 detik lagi.
- Gerbang penuh: GAGAL 0, NEMBUS 0, ukur ruang 22 dari 22 muat. Suara: narator 14 dB di atas efek, 4 dari 138 kata di bawah 0 dB, tidak pecah.
- Pratinjau (artefak privat user): slug `e643f8c3-ebc1-4aaf-9713-17a03ea4c038`.

## LEMAH (user yang memutuskan)
| Adegan | Temuan |
|---|---|
| 4 peta | isi adegannya cuma berubah 5% (batas 7%) |
| 9 tancap | isi adegannya cuma berubah 6% (batas 7%) |
| 13 peluru | awal dan akhir mirip, 10% layar berubah (batas 13%) |

## Yang perlu diketahui
- Empat gerak kelompok 11 belum disetujui user sebagai stok.
- 14 lubang: awak kedua sering tertutup awak pertama.
- 16 lompat: pintu awak pesawatnya lebih rendah dari orangnya. Awak kedua dan ketiga sengaja keluar meringkuk; jangan dikembalikan ke `lompat_pintu` dari awal, kepalanya menembus atap.
- `waktu.json` dicetak dari adegan. Kalau waktu adegan berubah, cetak ulang sebelum `suara.sh`.
