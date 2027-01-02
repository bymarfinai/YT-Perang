# 201: papan versi Claude (versi gabungan, 2 Jan 2027)

Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`. Segmen fiksi *The Robson Files*, di luar seri history.

- Jalan di luar adalah set sendiri (`LUAR`, x 500). Sejak Revisi 1 dipakai dua cara: dirender ke tekstur (`RL`) untuk layar penembak, dan didatangi langsung oleh kamera utama (`LUR` = daftar bidikan luar, `diLuar(t)`, `WL(t)` = jam luar dengan gerak lambatnya). Membesarkan Cole = mempersempit kamera layarnya (`sasaran(t)`), bukan memindahkan kamera utama.
- Yang dibangun di kode adegan: layar penembak tegak 30 × 44 cm (retak, garis bidik, gangguan gambar), balok dan pelat yang menjepit kaki, pelat roboh di kursi kanan, tombol merah bertutup, lampu radio, pelat langit-langit.

## Jebakan yang ketemu di sini
- Kepala tokoh terlalu besar untuk bidikan dari balik bahu di kabin ini: layarnya tertutup. Pakai layar penuh, atau dari lantai dekat radio.
- Guncangan kamera ledakan hanya boleh ke bawah dan ke dalam kabin: ke atas 9 cm saja kameranya menembus atap, 2–3 frame kosong biru.
- Lapisan dinding belakang kabin sampai z 1,44. Benda yang ditempel di situ taruh di z 1,50 ke atas, kalau tidak tertutup.
- Yang kelihatan di belakang kepala kebanyakan cuma dinding antara dua kursi (x .1–.5): kerusakan penting taruh di sana.
- Noda muka yang pekat dan bertepi tegas terbaca seperti corak sapi. Jelaga harus tipis, bergaris searah, dan menumpuk di pipi dan dagu.
- Permukaan `genangan` memantulkan api jadi kotak-kotak: kasarnya dinaikkan ke .30, gelombangnya dikecilkan ke .14.
- Aspal basah memantulkan cahaya ledakan jadi garis putih tegak: turunkan `basah` ke .22 di bidikan yang ada ledakannya.
- Model `rudal-lepas-kamera-80` membawa dudukannya (`r_dudukan*`) dan jetnya membawa roda (`kaki`): sembunyikan dulu.
- Rudal yang kena jangan langsung dihilangkan (gerbang menghitungnya hilang di dalam layar): teruskan masuk ke badan tank sambil mengecil, di balik bola api.
- `ikutPeluncur` memotong lengan atas di detik 1,9–2,2 gerak angkat: di sini peluncurnya digeser 10 cm ke atas dan 5 cm ke depan sebentar.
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
