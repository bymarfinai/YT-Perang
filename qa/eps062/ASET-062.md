# Aset 062: kapal selam Growler (31 Des 2026)
Generator: `tools/forma/kit-growler.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Pratinjau adegannya tetap harus disetujui dulu.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Growler sesudah menabrak | `kapal-selam-armada-haluan-bengkok-43` | sama dengan `kapal-selam-armada-42` (versi utuh); titik kapalnya sama, jadi bisa ditukar di tempat |
| Ruang menara di bawah palka | `ruang-bawah-palka-selam-43` | `palka` 0 = terbuka, −1,746 = tertutup; `setir`, `periskop`, `tuas`; `bukaa` langit-langit, `bukab` dinding sisi −x |
| Kapal pemasok lawan | `kapal-pemasok-bersenjata-42` | `m1` meriam haluan, `mitra1`, `mitra2` senapan mesin, `kemudi`, `prop1`, `prop2` |

Sudah ada di stok: `kapal-selam-armada-42`, `anjungan-selam-armada-44`, `ruang-kapal-selam-kendali-41` (tipe Jerman, untuk bidikan gelap).

**Cek:** kedip paling tinggi 0,08%, tekstur melar 0,0%, urutan simpul sama dengan aslinya.

**Belum pasti**
- Haluan bengkok 18 kaki (5,5 m) ke kiri menurut sumber; bentuk lipatan dan sobekannya perkiraan, belum dibandingkan dengan foto kerusakan.
- Hayasaki: ukuran, sarat, dan jumlah senjata dari data kelas Kinesaki; bentuk bangunan, tiang, dan warnanya perkiraan.
- Ruang menara dilebarkan sedikit supaya kamera muat, susunan alatnya disederhanakan.
- Jangan menggambar kapal pemasok tenggelam.

## Titik untuk adegan
Meter, sumbu engine, haluan ke +z, jadi **+x = sisi kiri kapal**. Garis air: Growler y = 5,2; kapal pemasok y = 3,11. Titik lain di `DATA` generatornya (`stok-cerita.mjs`).
