# Aset 070: Kapal Tujuh Provinsi (31 Des 2026)
Generator: `tools/forma/kit-tujuh-provinsi.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Pratinjau adegannya tetap harus disetujui dulu.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Dornier Wal | `perahu-terbang-tandem-26` | `baling`, `baling1` z; kemudi, sirip ekor, dan dua senapan seperti pesawat stok lain |
| Kapal sesudah kena bom di anjungan | `kapal-lapis-baja-pantai-10-rusak` | sama dengan `kapal-lapis-baja-pantai-10` (meriam, baling-baling, kemudi) |
| Tiang bendera kapal, 9,4 m | `tiang-bendera-kapal-33` | `kain` py 0 = di atas, −5,6 = di tangan (sembunyikan sebelum adegan 9); `tali` x ±0,05 bergoyang |
| Kapstan jangkar | `kapstan-jangkar-10` | `putar` y, bebas; `penahan` x −0,9..0,3 |
| Ruang awak | `ruang-awak-kapal-10` | `bukaa` langit-langit, `bukab` dinding sisi −x; `ayunan1`–`ayunan4` z ±0,2; `kertas` x ±0,2; `pintu` y 0..−1,9 |

Sudah ada di stok: `kapal-lapis-baja-pantai-10` (utuh), `penjelajah-hindia-meriam-tunggal-25` (Java), `perusak-hindia-pesawat-apung-28` (Evertsen dan Piet Hein; terlewat waktu inventaris), `kapal-selam-hindia-belanda-33`, `bom-pesawat-kecil-41` (bom yang jatuh), `barang-kunci-morse`. Peta Sumatra dan orangnya dikerjakan sesi orang dan peta.

**Cek:** kedip paling tinggi 0,37% (Dornier Wal; yang lain di bawah 0,1%, batasnya 0,5%), tekstur melar 0,0%, urutan simpul sama dengan aslinya. Tepi bilah baling-baling Wal agak kasar kalau diam dan dilihat dari dekat.

**Belum pasti**
- Tempat jatuhnya bom berbeda antar sumber: anjungan (naskah), geladak depan (kronik Belanda), atau tengah kapal (Time 1933). Asetnya mengikuti naskah; luas kerusakan perkiraan.
- Dornier Wal: panjang 17,4 m dan bentang 22,5 m dari satu sumber; sumber lain menulis bentang 27 m, mungkin varian lain. Warna abu-abu perkiraan. Tanpa tanda negara.
- Kapstan: di kapal aslinya kemungkinan memakai mesin uap. Yang diputar orang mengikuti naskah ("memutar roda jangkar").
- Ruang awak dan tiang: bentuk umum, bukan dari foto kapal ini. Kertas pengumuman hanya garis, tanpa tulisan.
- Tokoh yang mendorong batang kapstan dan memegang tali belum dicoba.

## Titik untuk adegan
Meter, sumbu engine, haluan / hidung ke +z, **+x = sisi kiri kapal**.

- Wal: y = 0 lunas, garis air sekitar y = 0,75. Bom di bawah sayap (±2,1, 2,42, 0,8). Baling-baling di z = 2,28 dan −2,82, y = 3,98.
- Kapal rusak: garis air y = 6,2; asap dan api (0,9, 16,2, 20,7).
- Tiang: tali di pasak (0,27, 1,12, 0); yang memegang tali berdiri di (0,72, 0, 0,32). Kerekan (1,45, 7,94, 0).
- Kapstan: batang setinggi 1,01, enam orang di lingkaran 1,55 m (ada di `titik.berdiri`).
- Ruang awak: papan pengumuman di dinding z = 3,68, tengahnya y = 1,55; tempat berkerumun z 2,0–2,75; pintu di z = −3,7.
