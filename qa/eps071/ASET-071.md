# Aset 071: Dokter gigi Ben Salomon (31 Des 2026)
Generator: `tools/forma/kit-darat-benda.mjs`. Lembar gambar: `../eps066/lembar-darat-1.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1, 2, 5, 6 · isi tenda | `tenda-bedah-dalam`, dipasang di titik nol `tenda-komando` | `tandu1`–`tandu8` masing-masing bisa diangkat keluar atau disembunyikan; `lampu` |
| 9 · penutup | `kacamata-bulat` | `gagangkiri`, `gagangkanan` bisa dilipat |

`tenda-komando` otomatis membawa isi lamanya (`tenda-komando-dalam`); isi itu jangan dimuat untuk 071.

**Belum pasti:** susunan tenda perkiraan dari pos bedah lapangan umum. Tiang tengah tenda ada di (0, 0), jadi meja bedah ditaruh di belakangnya. Tanpa palang merah.

## Titik untuk adegan
Meter, sumbu engine (x kanan, y atas, z depan). Titik ada di DATA (`stok-cerita.mjs`), belum diuji dengan tokoh.
- Tandu ganjil di bawah, genap di atas. Titik `baring` memberi tinggi pasien tiap tandu; jarak antartingkat 0,68 m, jadi pasien di bawah harus berbaring datar.
- Kacamata di atas `tembok-karung-lurus`: (0,45; 1,16; 0), diputar 20°.
