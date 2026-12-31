# Aset 061: kapal nelayan Krait (31 Des 2026)
Generator: `tools/forma/kit-selat-lombok.mjs`, peta `tools/forma/kit-peta-cerita.mjs`, baju `engine/pasukan-perang.js`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Pratinjau adegannya tetap harus disetujui dulu.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Krait, luar dan geladak | `kapal-nelayan-kayu-34` | `papanka`, `papanki` turun membuka celah tembak; `palka` bergeser ke buritan; `setir`, `derek`, `kerek`, `prop1`, `kemudi`; sembunyikan `r_terpal` kalau kamera dari atas |
| Ruang bawah geladak | `palka-kapal-nelayan-34` | `palka` bergeser; `lampu` berayun; `tudung` turun menutup cahaya; `bukaa` langit-langit, `bukab` dinding belakang |
| Kayak lipat | `kayak-lipat-gelap-43` | `kemudi` |
| Peledak tempel | `peledak-tempel-lambung-43` | `pemicu`; enam magnet, bidang tempel di sisi magnet |
| Tongkat penempel | `tongkat-tempel-lambung-43` | - |
| Kapal penjaga lawan | `penyapu-ranjau-polos-41` | `kemudi`, `prop1`, `prop2` |
| Peta | `peta-singapura-australia-43` | `rute1`–`14`, `perahu`, `jaga`, `pinsingapura`, `pinaustralia` |
| Awak yang menyamar | pasukan `nelayanSamaran` | 5 ragam baju: caping, ikat kepala, sarung, celana pendek, kaki telanjang. Kulit tidak digelapkan. Tanpa barang di tangan |

Sudah ada di stok: `kapal-kargo-konvoi-42`, `kapal-kargo`, bagian dermaga, `lorong-penjara-44` (lorong pintu tertutup).

**Cek:** kedip paling tinggi 0,13% (peta), tekstur melar 0,0%, urutan simpul sama dengan aslinya.

**Peta dibetulkan (31 Des 2026, batch orang dan peta):** rutenya sekarang lewat Selat Karimata (semula menyeberangi Belitung), dicek dengan hitungan tidak memotong daratan; kedua kapal menghadap selatan. Gambar terbaru: `peta.jpg`; gambar peta di `lembar.jpg` masih versi lama.

**Belum pasti**
- Panjang dan lebar Krait (21,3 × 3,35 m) dari Wikipedia. Warna, tata geladak, sarat, letak celah tembak, dan isi palka perkiraan; belum dibandingkan dengan foto asli.
- Ukuran peledak perkiraan; enam magnet dan talinya dari koleksi Australian War Memorial, tongkat 1,5 m dari Wikipedia.
- Kapal penjaga: badan aslinya tipe Jerman. Aman dari jauh atau malam, jangan jadi fokus dekat.
- Rute dan letak kapal di peta perkiraan, bukan skala. Garis pantai GSHHG, keadaan zaman sekarang.
- Kepala awak yang duduk di palka belum diuji dengan tokoh. Tinggi ruang sekitar 1,9 m di tengah.

## Titik untuk adegan
Meter, sumbu engine, haluan ke +z, jadi **+x = sisi kiri kapal**. Garis air Krait y = 1,45. Titik berdiri, duduk, pegang, dan kamera lengkap ada di `DATA` generatornya (`stok-cerita.mjs`).
