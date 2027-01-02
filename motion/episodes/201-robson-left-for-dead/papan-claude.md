# 201: papan versi Claude (Tahap 2, 2 Jan 2027)

Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`. Segmen fiksi *The Robson Files*, di luar seri history.

- Aturan naskah: kamera tidak pernah keluar dari tank. Jalan di luar adalah set sendiri (`LUAR`, x 500) yang dirender ke tekstur (`RL`), lalu ditempel di layar penembak. Membesarkan Cole = mempersempit kamera layarnya (`sasaran(t)`), bukan memindahkan kamera utama.
- Yang dibangun di kode adegan: layar penembak tegak 30 × 44 cm (retak, garis bidik, gangguan gambar), balok dan pelat yang menjepit kaki, pelat roboh di kursi kanan, tombol merah bertutup, lampu radio, pelat langit-langit.

## Jebakan yang ketemu di sini
- Kepala tokoh sekitar 56 cm, sedangkan layar hanya 40 cm di depan mukanya: kamera muka harus dari samping layar (x .30–.38, z 2.8–2.9), bukan dari tempat layarnya.
- `tekuk(A, maju, miring, puter)`: miring minus = condong ke kiri orangnya (+x).
- `kt("=you're")` tidak pernah cocok karena tanda petiknya dibuang: tulis `kt('=youre')`.
- Kaca tembus pandang harus digambar terakhir (`renderOrder` 30, `depthWrite` mati), kalau tidak mata dan alis tokoh di belakangnya hilang.
- Kamera `tegakLurus` gampang terpelintir oleh goyangan kecil: goyangnya dimatikan di adegan 7.
- Kursi tank ini cuma 12 cm di atas lantai; titik berdirinya dinaikkan 3 cm dari hasil ukur (y .182) supaya sol sepatu tidak masuk lantai.
- Kit `cuaca` menaruh hujan di sekitar `cam`. Untuk layar yang dirender dari kamera lain, `cam` dipinjam sebentar (posisi 6,5 m di depan lensa layar) lalu dikembalikan. Di dalam ruang panggil lagi `CUACA.atur(t, {})`, kalau tidak hujannya ikut masuk.
- `RB.kepala(false)` bertahan sampai dipanggil lagi: tulis keadaannya di awal setiap frame, bukan hanya di adegannya. Kalau tidak, melompat dari adegan 13 ke 14 membuat Robson tanpa kepala.
- Raut `sakit` memperlihatkan gigi dan terbaca seperti senyum. Untuk pingsan dibuat raut sendiri, `pejam` (mata tertutup tenang).
- Gerak duduk kelompok 16 diturunkan 2 cm untuk `tarik` dan `raih`, supaya telapaknya tidak melayang.
