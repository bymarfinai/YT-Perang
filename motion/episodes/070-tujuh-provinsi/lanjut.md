# 070: Tahap 1 selesai (31 Des 2026), menunggu Tahap 2

Branch `claude/charming-darwin-1hrz96`, belum masuk `main`. Baca: `motion/PANDUAN.md`, berkas ini, `rencana.md`.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 070-tujuh-provinsi`, `python3 motion/tools/ep-urai.py 070-tujuh-provinsi`.

## Sudah
- 16 adegan ditulis semua, 50,9 detik, narator Kokoro am_michael. Ukuran badan 100% (1,76 m) di semua adegan; ruang 16/16 MUAT.
- Cek tembus: NEMBUS 0. Titik rusak 0 dari 204 frame. Tangan di tali, gelas, batang kapstan, dan roda kemudi sampai ke bendanya (sisa jarak paling besar 2,9 cm, gelas adegan 8). Tangan di kunci morse (10) dan kertas (14) belum diukur, hanya dilihat di potret.
- Gerak lambat 16%.

## Belum (Tahap 2)
- Efek suara, gerbang penuh, lembar gerak, pratinjau.
- Ucapan "Surabaya" di suara narator belum didengar orang.
- KAKU: tokoh utama adegan 1 (badan cuma condong), dua teman di belakangnya. KERUT: satu teman di adegan 7 detik 20,4 (di tepi layar).
- Dilihat di potret, belum dibetulkan: detik 41,5 pesawat terlalu dekat sampai bentuknya susah dibaca; adegan 10 kunci morse hampir tertutup tangan; adegan 7 detik 20,2 muka terpotong di kiri; adegan 13 kapal penghadang berjejer jadi satu garis.
- Resep yang juga dipakai 056 dan yang bernilai rendah di episode lama: lihat keluaran `cek-alur.py`.

## Gerak yang kurang (sudah dilaporkan ke user, adegan memakai gerak terdekat)
| KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
|---|---|---|---|---|---|
| mendorong batang kapstan sambil jalan melingkar (adegan 9) | `dorong_gerobak` | condong ke depan, melangkah menyamping sedikit | dua tangan di batang setinggi 1,01 m | `kapstan-jangkar-10` | lingkaran jari-jari 1,55 m, enam orang |
| mengangkat gelas lalu bersulang (adegan 8) | `idle` + tangan diarahkan | tegak, condong sedikit saat bersulang | satu tangan, dada sampai setinggi muka | gelas bertangkai | berdiri berhadapan 1 m |
| melepas kain dari genggaman (adegan 16) | `idle` + tangan diarahkan | tegak menghadap tiang, melihat ke atas | kiri membuka dan turun, kanan tetap di tali | lembar kain, tali tiang | geladak, 0,75 m dari tiang |
