# Aset 065: Dua B-17 yang menempel (31 Des 2026)
Generator: `tools/forma/kit-tindih.mjs` dan `tools/forma/kit-jam-panel.mjs`, alat bersama `alat-kokpit.mjs` dan `alat-bangkai.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026)**; jangan ubah tampilannya tanpa izin user. Pratinjau adegannya tetap harus disetujui dulu sebelum dipasang ke episode.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Pesawat atas, perut bolong | `pengebom-tindih-atas-44` | `baling1`–`baling4`, kubah senapan, sirip kemudi |
| Pesawat bawah, punggung bolong dan kaca kokpit ringsek | `pengebom-tindih-bawah-44` | sama |
| Bangkai di ladang | `bangkai-pengebom-benteng-ladang-44` | `tanah` gundukan, sembunyikan kalau tanah adegannya sudah ada |
| Jam bensin dari dekat | `jam-panel-bensin` | `bensin` (z 0 penuh, -4,363 kosong) |
| Jam ketinggian dari dekat | `jam-panel-ketinggian` | `tinggia` jarum panjang, `tinggib` jarum pendek, `sakelar1`–`sakelar4` |

**Cara memasang bertumpuk:** pesawat bawah di titik nol, pesawat atas digeser (0, 2,45, 3,1) dan diputar -5° pada sumbu tegak. Angkanya ada di `TINDIH` di `kit-tindih.mjs`. Sayap, baling, dan ekornya sudah dilihat tidak bertabrakan dengan posisi itu.

**Cek:** berkedip paling tinggi 0,01% (batas 0,5%), tekstur melar 0,0% (batas 1%). Gambar bertekstur sudah dilihat dari beberapa sudut. Tempat duduk dan berdiri belum diuji dengan tokoh.

**Belum pasti**
- Letak dua lubang, jarak dan sudut kedua pesawat, serta letak patahan bangkai perkiraan. Yang tercatat: menara atas pesawat bawah menancap ke perut pesawat atas, dan dua pilotnya selamat di hidung yang tetap utuh.
- Jumlah angka dan garis jam disederhanakan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), semua bagian di posisi nol.

**`pengebom-tindih-atas-44`**
- Duduk: (-0.42, 3.08, 3.55 kopilot) (0.42, 3.08, 3.55 pilot) (0.42, 2.41, -2.42 operator radio)
- Berdiri: (0, 2.66, 2.25 penembak punggung) (0.08, 1.97, -5.45 penembak pinggang kiri) (-0.08, 1.97, -4.75 penembak pinggang kanan)
- Kamera (letak lalu arah): (-0.2, 3.28, -7.95, 0.12, 2.63, -4) (-0.45, 3.33, -2.95, 0.55, 2.68, -1.3) (0, 3.73, 1.9, 0, 3.33, 5.2)
- Dudukan: (-0.07, 1.6, -0.82 menara pesawat bawah masuk di sini)
- Mesin: (6.7, 2.7, 4.5) (3.2, 2.45, 5.3) (-3.2, 2.45, 5.3) (-6.7, 2.7, 4.5)

**`pengebom-tindih-bawah-44`**
- Duduk: (-0.42, 3.08, 3.55 kopilot) (0.42, 3.08, 3.55 pilot) (0.42, 2.41, -2.42 operator radio)
- Berdiri: (0, 2.66, 2.25 penembak punggung) (0.08, 1.97, -5.45 penembak pinggang kiri) (-0.08, 1.97, -4.75 penembak pinggang kanan)
- Kamera (letak lalu arah): (-0.2, 3.28, -7.95, 0.12, 2.63, -4) (-0.45, 3.33, -2.95, 0.55, 2.68, -1.3) (0, 3.73, 1.9, 0, 3.33, 5.2)
- Api: (0.3, 3.7, -0.6 punggung bolong) (-3.2, 3, 1.2 mesin dalam kanan)
- Pintu keluar: (-1.2, 2.5, -7.6 pintu belakang, awak melompat)

**`bangkai-pengebom-benteng-ladang-44`**
- Asap: (-2.6, 1.3, 0.6) (0, 1.6, -3.2)
- Duduk di tanah: (3.1, 0, 5.4 dua pilot duduk bersebelahan) (3.8, 0, 5.4)
- Berdiri: (2.4, 0.05, -3.6 dekat patahan)

**`jam-panel-bensin`**
- Kamera (letak lalu arah): (0, 0.02, 0.32, 0, 0, 0)

**`jam-panel-ketinggian`**
- Kamera (letak lalu arah): (0, 0.02, 0.32, 0, 0, 0)
