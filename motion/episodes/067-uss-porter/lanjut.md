# 067: revisi 1 selesai, digabung ke `main` atas permintaan user (1 Jan 2027)

Branch `claude/ecstatic-pascal-dsco6y`. Pratinjau revisi 1: https://claude.ai/artifact/95vc2hfrr9s8ioCYVJWzAb. Pratinjau pertama (pembanding, jangan ditimpa): https://claude.ai/artifact/Km2hPtVr4czBGZxerncr6T.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 067-uss-porter`, `python3 motion/tools/ep-urai.py 067-uss-porter`.

## Yang berubah di revisi 1 (permintaan user: betulkan yang lemah)
| Adegan | Perubahan |
|---|---|
| 1 | gema peluncuran torpedo dikecilkan, kata "You" naik dari -13 ke -4 dB |
| 2 | kamera melewati gagang radio sampai ke muka takutnya. Awalnya tetap sama dengan adegan 15 |
| 3 | mulai rapat di baling-baling, mundur dan naik sampai jarak ke kapal presiden kelihatan |
| 5 | pion lebih besar dan berlayar lebih jauh, kamera turun sambil memutar |
| 6 | mulai dari dua penjaga di anjungan, mundur naik, Iowa menyusul dari belakang; label kapal tidak lagi menimpa Iowa |
| 9 | laut terbuka, lalu mata menempel ke bidikan; garis silangnya sekarang tergambar |
| 11 | mulai rendah di atas awak tabung, lalu naik |

## Hasil cek
- Gerbang: GAGAL 0, LEMAH 0. Penuh sekali, lalu sebagian untuk adegan 5 dan 6. NEMBUS 0.
- Suara (`PLAFON=.88 motion/tools/suara.sh 067-uss-porter`): median 13,8 dB, 5 dari 141 kata di bawah 0 dB, pecah 0.
- Lembar gerak keenam adegan yang berubah sudah dilihat.
- Ukuran badan 1,60 m untuk semua orang di semua adegan, jangan diubah.

## Belum
- Suara belum didengar telinga orang; baru diukur.
- MP4 belum dirender (menunggu user setuju).
