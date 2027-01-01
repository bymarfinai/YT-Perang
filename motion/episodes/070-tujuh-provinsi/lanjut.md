# 070: digabung ke `main` (1 Jan 2027, permintaan user), belum diberi nilai

Branch `claude/charming-darwin-1hrz96`, sudah di `main`. Pratinjau privat revisi 1: https://claude.ai/artifact/2WVx4fwFYUyvSboVQaTmJt (sebelum revisi: https://claude.ai/artifact/BJx2fnmpEaG9EJpXgQkQ1P)
Baca: `motion/PANDUAN.md`, berkas ini, `rencana.md`. Container baru: PANDUAN §1, `motion/tools/siapkan.sh 070-tujuh-provinsi`, `python3 motion/tools/ep-urai.py 070-tujuh-provinsi`.

## Sudah
- 16 adegan, 50,9 detik, narator Kokoro am_michael, efek suara `sfx.py` terpasang.
- Gerbang: GAGAL 0, LEMAH 0. Tangan di kunci morse dan kertas pesan adegan 15 diukur: jarak paling jauh 0,1 cm.
- Revisi 1: adegan 2 pesawat memburu sampai kapal membesar; adegan 5 mulai dekat di penanda lalu naik, warna jajahan merembes ke seluruh Sumatra (Semenanjung Malaya tidak ikut); adegan 10 kertas berisi kode morse NOBODY HURT digeser tangan kiri; adegan 12 jejak tinta di belakang kapal. Tinta petanya di `motion/kit/tinta-peta.js`.

## Belum
- Narator kalah dari efek di 8 dari 147 kata, paling jauh "You" detik 26,6 dan "the" detik 25,7.
- Ucapan "Surabaya" (detik 32,4) belum didengar orang.
- Adegan 13: tiga kapal sudah terpisah dan berasap, tapi masih kecil di cakrawala.

## Gerak yang kurang (sudah dilaporkan ke user, adegan memakai gerak terdekat)
| KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
|---|---|---|---|---|---|
| mendorong batang kapstan sambil jalan melingkar (adegan 9) | `dorong_gerobak` | condong ke depan, melangkah menyamping sedikit | dua tangan di batang setinggi 1,01 m | `kapstan-jangkar-10` | lingkaran jari-jari 1,55 m, enam orang |
| mengangkat gelas lalu bersulang (adegan 8) | `idle` + tangan diarahkan | tegak, condong sedikit saat bersulang | satu tangan, dada sampai setinggi muka | gelas bertangkai | berdiri berhadapan 1 m |
| melepas kain dari genggaman (adegan 16) | `idle` + tangan diarahkan | tegak menghadap tiang, melihat ke atas | kiri membuka dan turun, kanan tetap di tali | lembar kain, tali tiang | geladak, 0,75 m dari tiang |
