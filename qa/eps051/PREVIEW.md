# 051 Penjara Amiens: catatan pratinjau motion (26 Des 2026)

Papan: `motion/episodes/051-penjara-amiens/papan-claude.md`. Durasi 67,8 dtk, 22 adegan, satu gerak lambat (45,45 dtk sampai "running").

## Yang dijaga
- Satu dunia: penjara, lubang di tembok, ujung gedung yang runtuh, asap, dan jejak kaki sama di semua adegan sesudah kejadiannya.
- Jam hitung mundur habis tepat saat waktu melambat. **Angka jamnya dramatisasi**, bukan catatan waktu serangan yang persis.
- Pickard dan navigatornya hanya kelihatan dari belakang. Korban dan pesawat yang jatuh tidak diperlihatkan.

## Temuan gerbang yang sengaja dibiarkan
- `pj-tembok`/`pj-gedung` hilang dan `-r`/`puing` muncul (28,3 dan 33,8 dtk): pergantian tembok utuh ke jebol dan gedung utuh ke runtuh, tertutup kilat ledakannya.
- Adegan tanpa orang: rombongan, jam, kejar, pulang (pesawat atau jam yang jadi pokoknya). Adegan penutup sengaja satu penjaga saja.

## Yang perlu diketahui
- `tanpaUngu()` di `ep.src` menetralkan tepi ungu di gambar papan pohon, khusus episode ini.
- Nama palet `dalam` sudah dipakai kit laut (gelap, di dalam air) dan menimpa palet episode. Ruang dalam di sini memakai nama `sel51`.
- Disalin dari branch 044: `cemara-salju-papan.glb`, `pohon-gundul-salju-papan.glb`, pilihan `--cepat` di `cek-gerak.cjs`, dan `warnaTitik` di `panggang-tokoh.cjs`. Kedua pohon papan belum dinilai user.
- Volume: `PLAFON=.88 motion/tools/suara.sh 051-penjara-amiens` (dengan batas biasa ada 1–2 sampel yang pecah).
