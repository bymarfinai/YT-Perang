# Aset 067: USS William D. Porter (31 Des 2026)
Generator: `tools/forma/kit-porter.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user sebagai stok (31 Des 2026).** Pratinjau adegannya tetap harus disetujui dulu.

| Benda | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Geladak kapal tempur dengan pagar, 16 m | `geladak-tempur-pagar-43` | `pintu` y −1,9 atau 1,9; `bangunan` (dinding dan isinya, sembunyikan bersama `pintu` kalau kamera di belakang tokoh) |
| Kursi roda kayu | `kursi-roda-kayu-41` | `roda1`, `roda2` x (putaran, jari-jari 0,27 m); `kastor1`, `kastor2` y |
| Isian pendorong torpedo, lepas | `isian-pendorong-torpedo-42` | - |
| Bilik pendorong di atas tabung | `bilik-pendorong-torpedo-42` | `tutup` y 0 = terbuka, −2,007 = tertutup; `isian` pz sampai −0,45 = tercabut; `pelatuk` x ±0,8 |

Sudah ada di stok: `kapal-perusak-biru-44` atau `kapal-perusak-42` (Porter), `kapal-tempur-cepat-43` (Iowa), `tabung-torpedo-lima-42`, `torpedo-perusak-amerika-38`, `lampu-isyarat-42`, `geladak-perusak-42`, `ruang-kapal-anjungan-42`, `gagang-telepon-kapal`. Peta Atlantik dan orangnya dikerjakan sesi orang dan peta.

**Cek:** kedip paling tinggi 0,04%, tekstur melar 0,0%, urutan simpul sama dengan aslinya.

**Belum pasti**
- Kursi roda: bentuk umum dari kursi Roosevelt di museum (tanpa sandaran tangan, dua roda besar di depan, dua roda kecil berputar di belakang, pijakan kaki kayu). Kursi yang benar-benar dibawa ke Iowa tidak ditemukan. Ukurannya dari kursi lain, sekitar 97 × 43 × 94 cm.
- Isian dan bilik pendorong: bentuk dan ukuran perkiraan. Sumber hanya menyebut isian yang lupa dilepas dan meledak mendorong torpedo keluar. Pita merahnya tambahan supaya bagian ini mudah dikenali di layar.
- `bilik-pendorong-torpedo-42` untuk bidikan dekat; bentuknya tidak sama persis dengan pendorong di `tabung-torpedo-lima-42`, jadi jangan tampilkan berdampingan.
- Susunan dinding, pintu, dan benda geladak Iowa perkiraan.
- Duduk dan mendorong belum dicoba dengan tokoh. Lebar dudukan 40 cm.

## Titik untuk adegan
Meter, sumbu engine, haluan ke +z, **+x = sisi kiri kapal**.

- Geladak: y = 0 papan, y = −7 garis air. Pagar di x = 4,1; dinding di x = −3,6; pintu di z = 1,2.
- Kursi di pagar (3,1, 0, 0) hadap +x; sebelum didorong (−1,6, 0, 1,2). Yang mendorong berdiri 0,72 m di belakang titik tengah kursi.
- Kursi: hadap +z, dudukan y = 0,505, pijakan (0, 0,13, 0,40), pegangan pendorong (±0,17, 0,90, −0,27).
- Bilik: isian di (0, 0,82, −0,34), dicabut ke −z.
