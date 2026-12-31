# 064: Tahap 2 selesai (31 Des 2026), menunggu jawaban user atas pratinjau

Branch `claude/blissful-clarke-3121gb`. Belum di `main`; penggabungan hanya kalau user meminta.
Pratinjau 2 (terbaru, privat): https://claude.ai/artifact/K6u9YgrT7qSqZWWUZqPJnV (slug 92975a07-76fb-4d1e-a48b-7d7b6fa6ce62). Pratinjau 1, sebelum enam LEMAH dibetulkan: https://claude.ai/artifact/DwRzvuBpRwBbcCBCun1G3H. Jangan diterbitkan ulang sebelum user setuju.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 064-thrasher`, `python3 motion/tools/ep-urai.py 064-thrasher`.

## Keadaan
- Gerbang: GAGAL 0. `cek-tembus` NEMBUS 0. `ruang.json` 32 dari 32 MUAT. Alasan yang wajar: `gerbang-wajar.json`.
- Suara: `sfx.py`, 194 bunyi. Narator di atas efek median 12,5 dB (patokan sekitar 14), 4 dari 141 kata di bawah 0 dB, yang terendah −1 dB.
- Belum: MP4, nilai user.

## Dibetulkan dari daftar lemah Tahap 1
| Adegan | Sekarang |
|---|---|
| 4 | kapal oleng lebih dalam, ombak menyapu geladak mendahului bomnya |
| 7, 10 | tangan menggenggam lingkaran roda selam dan ikut memutar; lampu tepi hangat |
| 12, 13 | tiga dorongan dengan seluruh badan, terhuyung waktu bom lepas; bom tenggelam di balik semburan |
| 15, 16 | benar-benar merayap maju (`tripo:merayap_celah`); lensa senter ikut mati |
| 17 | jari tidak lagi menembus ekor bom |
| 18 | muka Roberts penuh di layar, bukan terpotong di pinggir |
| 19 | muka Gould dan ekor bom sama-sama kelihatan waktu bom berdenting |

## Enam LEMAH, dibetulkan atas permintaan user (LEMAH sekarang 0)
| Adegan | Sekarang |
|---|---|
| 2 | kamera mundur sejajar geladak sampai awak di menara kelihatan (7,7% layar, tadinya 5%) |
| 4 | bom menabrak tiang lalu terpental balik, tidak lagi berhenti mendadak |
| 6 | kamera menempel di depan bidak kapal yang berjalan mengikuti rutenya, lalu naik sampai pantai Kreta dan tiga bidak lawan masuk |
| 8 | periskop turun dari langit ke kapal, lalu diperbesar dua kali; apinya lebih besar |
| 9 | kamera miring dan mendekat dari bawah, sampai badan kapal memenuhi layar |

Suara: kata "you" di 8,1 dan 24,0 sekarang terdengar. Penyebabnya gema hantaman, yang tidak ikut turun oleh `redam`; dipakai `C.diam` (baru di `motion/kit/suara.py`).

## Gerak yang masih KURANG
| KURANG | Adegan | Dipakai sekarang |
|---|---|---|
| dua orang menggulingkan bom ke tepi lalu melepasnya | 12, 13 | `merangkak`, badan dan tangan digerakkan mengikuti bom |
| menarik bom ke dada sambil telentang | 17 | `tarik_celah_b`, tangan ditempel ke ekor bom |

`merayap_celah` disalin utuh dari branch `claude/gerak-inventaris-060-077` (kelompok 10) bersama berkas gerak lain di kelompoknya, karena daftar gerak dan berkasnya harus lengkap bersama.
