# Aset 043: USS Johnston (26 Des 2026)
Generator: `tools/forma/kit-johnston.mjs`, peta `tools/forma/kit-peta-cerita.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user (26 Des 2026).**

Urutan baris mengikuti naskah pilihan user (26 Des 2026).

| Baris naskah | Benda | Kunci | Bagian bergerak |
|---|---|---|---|
| 1 · P: siluet raksasa dari kapal kecil | geladak depan; Yamato | `geladak-perusak-42` + `meriam-5inci-dek-42` (di `titik.meriam`), `kapal-tempur-raksasa-41` (stok) | meriam |
| 2 · U: satu jejak berbalik | Johnston, kapal induk kecil | `kapal-perusak-biru-44`, `kapal-induk-pengawal-43` (stok) | kemudi, baling |
| 3 · L: peta | peta Samar | `peta-samar-44` | `utama`, `kita`, `lawan` |
| 4 · L: haluan menembus tiang air | geladak depan, Johnston | `geladak-perusak-42`, `kapal-perusak-biru-44` | meriam |
| 5 · L: sepuluh torpedo, haluan penjelajah pecah | dua tabung lima, torpedo, penjelajah putus | `tabung-torpedo-lima-42`, `torpedo-perusak-amerika-38`, `penjelajah-haluan-putus-44`, `haluan-penjelajah-lepas`; utuhnya `penjelajah-cerobong-gabung-condong-39` (stok) | tutup, lima torpedo; poros patahan di `titik.poros` |
| 6 · L: dihantam, berbelok lagi | Johnston rusak | `kapal-perusak-biru-44-rusak` | sama dengan yang utuh |
| 7 · S: armada berbalik, laut kosong, rakit | kapal musuh; **rakit penolong (baru)** | `kapal-tempur-pagoda-36`, `kapal-tempur-pagoda-dua-cerobong-40`, `kapal-perusak-42` (stok), `rakit-penolong-44` | delapan tempat duduk di `titik.duduk`, muka air di `titik.air` |
| 8 · E: siluet raksasa mengecil | Yamato | `kapal-tempur-raksasa-41` (stok) | - |

Tidak wajib lagi: `torpedo-perut-besar-43` dan `pemburu-gembung-induk-41` (stok); pesawat tidak disebut di naskah ini.

Tiang air, asap, dan jejak torpedo dibuat efek di adegan (`motion/kit/laut.js`), bukan aset.

**Cek:** kedip paling tinggi 0,02%, tekstur melar 0,0%. Pasangan difoto: geladak + Yamato di kejauhan.

**Belum pasti**
- Letak patahan haluan Kumano dan letak persis tiga lubang peluru di Johnston perkiraan.
- Letak kapal di peta dibuat jelas dibaca, bukan posisi sebenarnya.
- Naskah bilang "more than a hundred and eighty of his men"; sumber menulis 186 atau 187.
- Seragam pelaut belum ada di tokoh stok.
- Foto asli tidak bisa diunduh di sesi ini, jadi kemiripan dicek dari ukuran tertulis.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `kapal-perusak-biru-44`: ujung laras `m1l` 0, 10.47, 47.55; ujung laras `m2l` 0, 12.3, 38.37; ujung laras `m3l` 0, 11.14, -32.63; ujung laras `m4l` 0, 11.14, -42.39; ujung laras `m5l` 0, 8.79, -52.15
- `kapal-perusak-biru-44-rusak`: ujung laras `m1l` 0, 10.47, 47.55; ujung laras `m2l` 0, 12.3, 38.37; ujung laras `m3l` 0, 11.14, -32.63; ujung laras `m4l` 0, 11.14, -42.39; ujung laras `m5l` 0, 8.79, -52.15
- `meriam-5inci-dek-42`: ujung laras `laras` 0, 1.66, 4.83
- `torpedo-perusak-amerika-38`: poros: (0, 0, 0)
- `tabung-torpedo-lima-42`: duduk: (-0.42, 2.33, -1.12) (0.42, 2.33, -1.12)
- `geladak-perusak-42`: berdiri: (2.9, 8.5, 34.44) (-2.6, 8.94, 41.33); meriam: (0, 8.79, 38.11) (0, 10.74, 29.16)
- `penjelajah-haluan-putus-44`: ujung laras `m1l` 0, 15.46, 84.01; ujung laras `m2l` 0, 15.38, 71.98; ujung laras `m3l` 0, 17.89, 59.94; ujung laras `m4l` 0, 16.22, -63.95; ujung laras `m5l` 0, 12.97, -78
- `haluan-penjelajah-lepas`: poros: (0, 6.9, 89.64)
- `rakit-penolong-44`: duduk: (0, 0.42, -1.29 awak) (0.51, 0.42, -1.01 awak) (0.66, 0.42, 0 awak) (0.51, 0.42, 1.01 awak) (0, 0.42, 1.29 awak) (-0.51, 0.42, 1.01 awak) (-0.66, 0.42, 0 awak) (-0.51, 0.42, -1.01 awak); air: (0, 0.2, 0)
