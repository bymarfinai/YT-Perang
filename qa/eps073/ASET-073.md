# Aset 073: Bat 21 dan kode golf (31 Des 2026)
Generator: `tools/forma/kit-darat-benda.mjs`. Lembar gambar: `lembar-darat-2.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Jangan ubah tampilannya tanpa izin user; pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 9, 10 · perahu | `sampan-kayu-kecil` | `dayung` belakang berayun; garis air di y = 0 |
| 9 · bambu ditutupkan | `bambu-penutup-perahu`, titik nol sama dengan sampan | `lapis1`–`lapis3` diturunkan satu-satu dari atas |
| 10 · penutup | `helm-awak-heli-68` | tidak ada; garis air di y = 0, sudah miring |
| 5 · desa dari atas | `gubuk-desa-daun` | tidak ada |
| 6, 7 · garis golf | `garis-lapangan-golf` | `isi` (rumput, pasir) disembunyikan kalau mau garis saja; `jejak01`–`jejak12` muncul satu-satu; `tanda` |
| 2 · botol air kosong | `botol-air-lapangan` | lihat `../eps069/ASET-069.md` |

**Belum pasti:** bentuk hole golf umum, bukan hole nomor satu Tucson National; naskah menyebut arah dan jaraknya persis, jadi cek dulu ke sumber kalau garisnya jadi fokus. Tipe helm dan bentuk sampan dari ciri umum.

## Titik untuk adegan
Meter, sumbu engine (x kanan, y atas, z depan). Titik ada di DATA (`stok-cerita.mjs`), belum diuji dengan tokoh.
- Golf: skala 1:100 (satu hole ± 3,9 m), perbesar 100 kali untuk medan asli.
- Lantai sampan sedikit di atas garis air supaya air adegan tidak kelihatan di dalam. Ruang di bawah bambu sekitar 0,33 m di tengah.
