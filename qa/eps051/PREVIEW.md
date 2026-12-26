# 051 Penjara Amiens: catatan pratinjau motion (26 Des 2026)

Papan: `motion/episodes/051-penjara-amiens/papan-claude.md`. Durasi 67,8 dtk, 20 adegan, satu gerak lambat (44,9–47,8 dtk, 20% kecepatan).

## Yang dijaga
- Satu dunia: penjara, lubang di tembok, ujung gedung yang runtuh, asap, dan jejak kaki sama di semua adegan sesudah kejadiannya.
- Jam hitung mundur habis tepat saat waktu melambat. **Angka jamnya dramatisasi**, bukan catatan waktu serangan yang persis.
- Muka Pickard tidak pernah kelihatan. Di "It's his call" yang tampak jempolnya di atas tombol. Korban dan pesawat yang jatuh tidak diperlihatkan.

## Temuan gerbang yang sengaja dibiarkan
- `pj-tembok`/`pj-gedung` hilang dan `-r`/`puing` muncul (28,3 dan 33,8 dtk): pergantian tembok utuh ke jebol dan gedung utuh ke runtuh, tertutup kilat ledakannya.
- Adegan tanpa orang: perintah dan tutup (hanya tangan), jam, peta, bom, asap, gedung, palka, pulang.

## Yang perlu diketahui
- `tanpaUngu()` di `ep.src` menetralkan tepi ungu di gambar papan pohon, khusus episode ini.
- Nama palet `dalam` sudah dipakai kit laut (gelap, di dalam air) dan menimpa palet episode. Ruang dalam di sini memakai nama `sel51`.
- Disalin dari branch 044: `cemara-salju-papan.glb`, `pohon-gundul-salju-papan.glb`, pilihan `--cepat` di `cek-gerak.cjs`, dan `warnaTitik` di `panggang-tokoh.cjs`. Kedua pohon papan belum dinilai user.
- Volume: `PLAFON=.85 motion/tools/suara.sh 051-penjara-amiens` (dengan batas biasa ada 1–2 sampel yang pecah).

**Pratinjau versi 20 adegan disetujui user (26 Des 2026).**

## Hasil versi terakhir (26 Des, versi 20 adegan)
- Kartu skor: sebelum revisi 8,4 (belum lulus); putaran 1 9,9 tapi belum lulus karena pensil di adegan 2 tidak tergenggam; putaran 2 **10,2, lulus**, sudut berani 55%. Rencana: 9,3.
- Satu penilaian di antaranya dibatalkan: 12 dari 20 adegan terpotret hitam karena memori habis. Sesudah pensil dan tiang dibetulkan, dipotret ulang dan dinilai dua juri baru. Jangan jalankan `lembar-juri` bersamaan dengan `gerbang.sh`.
- Titik rusak 0 dari 85 gambar. Halaman pratinjau lulus.
- Tokoh: NEMBUS 0. Sepuluh temuan ringan: 6 pelari di atas puing dan kaki pilot di pedal (MELAYANG), 1 KAKU di halaman, 2 SELIP pendek.
- Gerak: 23 temuan, semuanya potongan bidikan di dalam adegan (jendela, halaman, kokpit, lari), pergantian tembok/gedung utuh ke jebol, atau berhenti karena dihadang (tangkap).
- Nilai yang masih paling lemah: halaman (orang kecil lalu dua muka), asap (nyaris diam), rendah (atap depan pucat), peta (maket menutupi nama kota), jempol pilot besar dan pucat.
- Suara: PLAFON=.85; median narator di atas efek sekitar 15 dB, tidak pecah.
- Belum dicek: didengar telinga manusia, diputar di HP, MP4.
- Pratinjau privat: https://claude.ai/artifact/4RCfi1UT1PhKNXSeQrzvrv

## Versi gantung (user, 26 Des: "sampai 14 aja biar ngegantung")
- 14 adegan, 52,7 dtk. Penutup baru: jam 00:00 muncul lagi, tiga pengebom lewat di atas orang yang lari, gelap, suara putus.
- Pratinjau privat: https://claude.ai/artifact/QNSfuzZiC6785FcNV6LsTc. Pratinjau versi 20 adegan tetap di tautan di atas.
- Gerbang: titik rusak 0 dari 66, NEMBUS 0, halaman lulus, jeda akhir 3,3 dtk. Suara: median 15,3 dB, tidak pecah.
- Belum dinilai juri lagi; nilai 10,2 milik versi 20 adegan. **Dipilih user sebagai versi yang dipakai (26 Des).**
- Kode versi 20 adegan: commit `15348879`.
- Narator tadinya mendahului gambar 0,4 dtk (`at: 0`); dibetulkan ke `at: .4` di versi gantung, `cek-vo.py` lulus. Versi 20 adegan yang disetujui tidak disentuh, jadi masih begitu.
