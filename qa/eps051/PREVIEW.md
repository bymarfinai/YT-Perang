# 051 Penjara Amiens: catatan pratinjau motion (26 Des 2026)

Papan: `motion/episodes/051-penjara-amiens/papan-claude.md`. Durasi 67,8 dtk, 22 adegan, satu gerak lambat (45,8–47,8 dtk, 17% kecepatan).

## Yang dijaga
- Satu dunia: penjara, lubang di tembok, ujung gedung yang runtuh, asap, dan jejak kaki sama di semua adegan sesudah kejadiannya.
- Jam hitung mundur habis tepat saat waktu melambat. **Angka jamnya dramatisasi**, bukan catatan waktu serangan yang persis.
- Muka Pickard tidak pernah kelihatan. Navigatornya (tidak disebut namanya di naskah) sekarang kelihatan mukanya di "It's his call"; itu muka karangan. Korban dan pesawat yang jatuh tidak diperlihatkan.

## Temuan gerbang yang sengaja dibiarkan
- `pj-tembok`/`pj-gedung` hilang dan `-r`/`puing` muncul (28,3 dan 33,8 dtk): pergantian tembok utuh ke jebol dan gedung utuh ke runtuh, tertutup kilat ledakannya.
- Adegan tanpa orang: rombongan, jam, kejar, pulang (pesawat atau jam yang jadi pokoknya). Adegan penutup sengaja satu penjaga saja.

## Yang perlu diketahui
- `tanpaUngu()` di `ep.src` menetralkan tepi ungu di gambar papan pohon, khusus episode ini.
- Nama palet `dalam` sudah dipakai kit laut (gelap, di dalam air) dan menimpa palet episode. Ruang dalam di sini memakai nama `sel51`.
- Disalin dari branch 044: `cemara-salju-papan.glb`, `pohon-gundul-salju-papan.glb`, pilihan `--cepat` di `cek-gerak.cjs`, dan `warnaTitik` di `panggang-tokoh.cjs`. Kedua pohon papan belum dinilai user.
- Volume: `PLAFON=.88 motion/tools/suara.sh 051-penjara-amiens` (dengan batas biasa ada 1–2 sampel yang pecah).

## Hasil versi terakhir (26 Des, sesudah bidikan dirombak)
- Titik rusak 0 dari 85 gambar.
- Gerak: 11 temuan. Sepuluh pergantian tembok/gedung di atas; satu "berhenti mendadak" di 1,82 dtk adalah potongan ke bidikan kedua adegan jendela.
- Tokoh (`cek-tembus`): 32 di versi pertama, sekarang 16 (10 telapak melayang ringan pada orang yang berlari, 4 kaki meluncur ringan, 2 kaku di lorong). Tidak ada yang menembus benda atau kembar. Dua yang kaku memang sedang mendorong troli dan menjulurkan tangan. Sisanya belum dibetulkan.
- Bidikan (`cek-bidikan`), sebelum → sesudah: orang dekat 20% → 27%, muka kelihatan 1% → 20%, kamera 0,44 → 0,49. Angka jumlah bidikan tidak bisa dipakai di adegan kokpit karena pesawatnya bergerak.
- Halaman pratinjau (`cek-pub`): **gagal 2 dari 3 kali** dengan "putar TIDAK jalan". Diperiksa terpisah: 30 gambar uji mengantre di mesin tanpa GPU, klik baru diproses 26 dtk kemudian, lalu video jalan normal sampai 20 dtk lebih tanpa galat. Tanpa sapuan itu video langsung jalan. Belum dibuktikan di HP.
- Lembar gerak ke-22 adegan dilihat pada versi ini.
- Suara: narator di atas efek median 14,1 dB, 3 dari 188 kata di bawah 0 dB, tidak pecah.
- Belum dicek: didengar telinga manusia, diputar di HP, MP4.
- Pratinjau privat: https://claude.ai/artifact/4RCfi1UT1PhKNXSeQrzvrv
