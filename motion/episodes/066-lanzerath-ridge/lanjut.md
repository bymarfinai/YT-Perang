# 066: Tahap 1 selesai, Tahap 2 belum (31 Des 2026)

Branch `claude/magical-mendel-6n2sf0`. Dibuat dari nol; 066 lama tidak dibuka. 51,5 detik, 18 adegan, narator berhenti di "And it's empty." (pilihan user).
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 066-lanzerath-ridge`, `python3 motion/tools/ep-urai.py 066-lanzerath-ridge`.

## Sudah
- Narator, waktu kata, rencana, ukuran ruang (7/7 muat), 18 adegan dalam bentuk kasar, lembar potret awal dan akhir tiap adegan.
- Ukuran badan 100% untuk semua orang (1,76 m).
- Gerak lambat satu kali: 45,0–47,2 detik (adegan 17), paling lambat 17%.

## Cek tembus: 4 temuan tersisa, semuanya salah lapor alat (perlu keputusan user)
Adegan 1, 3, dan 14 (dua orang): "dada lewat tanah-alam". Jaring `tanah-alam` datar di y = 0 dan baru dibentuk di kartu grafis, sedangkan orang di lubang berdiri di y = -1,08. Tinggi tanah yang sebenarnya di titik itu -2,00 m (`TANAH(0, .2)`), jadi tidak ada salju di badan mereka. Dua di antaranya besar di layar, jadi menurut aturan butuh izin user.
Usul: `cek-tembus.cjs` mengukur `tanah-alam` dari `TANAH(x, z)`, seperti yang sudah dilakukannya untuk telapak kaki. Alatnya BELUM diubah.

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Adegan |
|---|---|---|
| mengganti sabuk peluru dan menarik kokang | tangan diam di gagang, sabuknya saja yang berjalan | 3, 10, 12 |
| mengangkat dan meniup peluit | `tripo:minum`; peluitnya hampir tidak kelihatan di kepalan | 13 |

## Belum (Tahap 2)
- Efek suara, musik, ekspresi dirapikan, lembar gerak, gambar dekat tangan (`--tangan 48`), gerbang, pratinjau.
- Kelemahan yang sudah kelihatan: adegan 9 kaki yang lari meluncur dan melayang 13–14 cm; penjaga jauh di adegan 15 melayang 18 cm; orang di 16–18 hampir diam (17 catatan KAKU di seluruh episode, sebagian memang sedang ditodong).
- Cara baca "Bouck" oleh narator belum dipastikan.
- Ukuran dan tampilan senapan mesin, peta, dan lubang belum dicocokkan ulang ke foto.
