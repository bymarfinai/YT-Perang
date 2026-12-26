# 051 Penjara Amiens: catatan pratinjau motion (26 Des 2026)

Papan: `motion/episodes/051-penjara-amiens/papan-claude.md`. Durasi 67,8 dtk, 22 adegan, satu gerak lambat (45,8–47,8 dtk, 17% kecepatan).

## Yang dijaga
- Satu dunia: penjara, lubang di tembok, ujung gedung yang runtuh, asap, dan jejak kaki sama di semua adegan sesudah kejadiannya.
- Jam hitung mundur habis tepat saat waktu melambat. **Angka jamnya dramatisasi**, bukan catatan waktu serangan yang persis.
- Muka Pickard tidak pernah kelihatan. Di "It's his call" yang tampak tangannya di tuas gas. Korban dan pesawat yang jatuh tidak diperlihatkan.

## Temuan gerbang yang sengaja dibiarkan
- `pj-tembok`/`pj-gedung` hilang dan `-r`/`puing` muncul (28,3 dan 33,8 dtk): pergantian tembok utuh ke jebol dan gedung utuh ke runtuh, tertutup kilat ledakannya.
- Adegan tanpa orang: rombongan, jam, kejar, pulang (pesawat atau jam yang jadi pokoknya). Adegan penutup sengaja satu penjaga saja.

## Yang perlu diketahui
- `tanpaUngu()` di `ep.src` menetralkan tepi ungu di gambar papan pohon, khusus episode ini.
- Nama palet `dalam` sudah dipakai kit laut (gelap, di dalam air) dan menimpa palet episode. Ruang dalam di sini memakai nama `sel51`.
- Disalin dari branch 044: `cemara-salju-papan.glb`, `pohon-gundul-salju-papan.glb`, pilihan `--cepat` di `cek-gerak.cjs`, dan `warnaTitik` di `panggang-tokoh.cjs`. Kedua pohon papan belum dinilai user.
- Volume: `PLAFON=.85 motion/tools/suara.sh 051-penjara-amiens` (dengan batas biasa ada 1–2 sampel yang pecah).

## Hasil versi terakhir (26 Des, sesudah putaran cahaya)
- Titik rusak 0 dari 85 gambar. Halaman pratinjau lulus (`cek-pub` yang sudah diperbaiki).
- Gerak: 12 temuan. Sepuluh pergantian tembok/gedung di atas; 1,82 dtk potongan bidikan jendela; 42,73 dtk navigator disembunyikan di potongan ke tangan pilot.
- Tokoh (`cek-tembus`): 32 di versi pertama, 16 di versi sebelumnya, sekarang 14: 7 telapak melayang dan 4 kaki meluncur ringan, 2 kaku di lorong (mendorong troli, menjulurkan tangan), 1 betis pilot lewat rangka kokpit yang tidak kelihatan di bidikannya.
- Bidikan (`cek-bidikan`), versi sebelumnya → sekarang: orang dekat 27% → 23%, muka 20% → 16% (turun karena muka navigator diganti tangan dan penutup mulai dari jejak kaki), kamera 0,49 → 0,58.
- Suara: narator di atas efek median 15,0 dB; 4 dari 188 kata di bawah 0 dB, tiga di antaranya kata sambung, satu "you" (−1 dB); tidak pecah. Efek baru: bom memantul, sepeda dan badan jatuh. Pakai `PLAFON=.85`.
- Lembar gerak ke-22 adegan dilihat; empat yang berubah terakhir dilihat ulang.
- Masih lemah: tepi ungu tipis di ranting (muncul dari efek layar, tidak diubah), sebagian `lihat` masih kekuningan, kilat putih sekejap saat bom kena, penutup hampir diam di 3 dtk terakhir.
- Belum dicek: didengar telinga manusia, diputar di HP, MP4.
- Pratinjau privat: https://claude.ai/artifact/4RCfi1UT1PhKNXSeQrzvrv
