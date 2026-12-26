# Aset 043: USS Johnston (26 Des 2026)
Generator: `tools/forma/kit-johnston.mjs`, peta `tools/forma/kit-peta-cerita.mjs`. Lembar gambar: `lembar.jpg`. **Menunggu penilaian user.**

| Baris naskah | Benda | Kunci | Bagian bergerak |
|---|---|---|---|
| P: dari geladak kapal kecil, siluet raksasa | geladak depan ukuran dekat; Yamato | `geladak-perusak-42`, `meriam-5inci-dek-42` (dipasang di `titik.meriam`), `kapal-tempur-raksasa-41` (stok) | meriam putar dan angguk |
| U: berbelok menembus asap | Johnston utuh | `kapal-perusak-biru-44` | meriam, tabung, kemudi, baling |
| L: peta titik kecil lawan barisan besar | peta Samar: 4 + 8 + 11 lawan 6 + 7 | `peta-samar-44` | `utama` (Johnston, kayu), `kita`, `lawan` |
| L: sepuluh torpedo, haluan penjelajah lepas | tabung lima (dua buah), torpedo, penjelajah putus, haluannya | `tabung-torpedo-lima-42`, `torpedo-perusak-amerika-38`, `penjelajah-haluan-putus-44`, `haluan-penjelajah-lepas`; utuhnya `penjelajah-cerobong-gabung-condong-39` (stok) | tutup, lima torpedo meluncur, roda bidik; titik poros patahan ada di `titik.poros` |
| L: tiga peluru, listrik padam | Johnston rusak | `kapal-perusak-biru-44-rusak` | sama |
| L: pesawat menukik tanpa bom | pesawat torpedo, pemburu | `torpedo-perut-besar-43`, `pemburu-gembung-induk-41` (stok) | dari stok |
| S: armada berbalik, kapal kecil miring | kapal musuh, kapal induk kecil | `kapal-tempur-pagoda-36`, `kapal-tempur-pagoda-dua-cerobong-40`, `kapal-perusak-42`, `kapal-induk-pengawal-43` (stok) | dari stok |
| E: siluet raksasa mengecil | Yamato | `kapal-tempur-raksasa-41` (stok) | - |

Tiang air, asap, dan jejak torpedo dibuat efek di adegan (`motion/kit/laut.js`), bukan aset.

**Cek:** kedip paling tinggi 0,02%, tekstur melar 0,0%. Pasangan difoto: geladak + Yamato di kejauhan.

**Belum pasti**
- Letak patahan haluan Kumano dan letak persis tiga lubang peluru di Johnston perkiraan.
- Letak kapal di peta dibuat jelas dibaca, bukan posisi sebenarnya.
- Naskah bilang "more than a hundred and eighty of his men"; sumber menulis 186 atau 187.
- Seragam pelaut belum ada di tokoh stok.
- Foto asli tidak bisa diunduh di sesi ini, jadi kemiripan dicek dari ukuran tertulis.
- Kapal dan pesawat stok yang bertekstur masih di `claude/tekstur-gelombang-2`; gabungkan dulu.
