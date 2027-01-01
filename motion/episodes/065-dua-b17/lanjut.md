# 065: Tahap 2 dan revisi 1 selesai, menunggu user menonton pratinjau (31 Des 2026)

Branch `claude/eloquent-mccarthy-bukbzu`, belum digabung ke `main`. Revisi hanya kalau user meminta.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 065-dua-b17`, `python3 motion/tools/ep-urai.py 065-dua-b17`.

- 17 adegan, 51,2 detik; kata terakhir selesai di 47,2 dan gambarnya jalan 4 detik lagi.
- Gerbang penuh: GAGAL 0, NEMBUS 0, LEMAH 0, ukur ruang 23 dari 23 muat. Suara: narator 14 dB di atas efek, 4 dari 138 kata di bawah 0 dB, tidak pecah.
- Pratinjau privat Tahap 2: slug `e643f8c3-ebc1-4aaf-9713-17a03ea4c038`. Revisi 1: slug `74bf6f0b-2810-46fb-a93b-d4cbf33804d0` (halaman terpisah; yang lama belum ditimpa).

## Revisi 1 (permintaan user: betulkan 3 yang LEMAH)
| Adegan | Isi yang berubah, dulu → sekarang (batas) | Yang dibuat |
|---|---|---|
| 4 peta | 5% → 12% (7%) | 11 pengebom kecil terbang pulang ke laut, dua pesawat utama tertinggal dan menempel |
| 9 tancap | 6% → 53% (7%) | api pesawat bawah merambat ke arah awak, cahaya jingga dan asap masuk kabin, awak ketiga ketakutan |
| 13 peluru | 10% → 92% (13%) | api kecil di belakang membesar sampai menelan sabuk; kilat letusan tidak terpotong lantai lagi |

## Yang perlu diketahui
- Empat gerak kelompok 12 disetujui user sebagai stok (1 Jan 2027).
- 14 lubang: awak kedua sering tertutup awak pertama.
- 16 lompat: pintu awak pesawatnya lebih rendah dari orangnya. Awak kedua dan ketiga sengaja keluar meringkuk; jangan dikembalikan ke `lompat_ambang` dari awal, kepalanya menembus atap.
- `waktu.json` dicetak dari adegan. Kalau waktu adegan berubah, cetak ulang sebelum `suara.sh`.
