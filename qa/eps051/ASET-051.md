# Aset 051: Penjara Amiens (26 Des 2026)
Generator: `tools/forma/kit-amiens.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1 · jendela berjeruji | `sel-penjara-44` | `pintu` |
| 2 · lorong, jam | `lorong-penjara-44` | `jarumjam`, `jarummenit` |
| 3 · dari udara | `penjara-amiens-44`, `pemburu-pengebom-kayu-43` (stok) | `gerbang1`–`2`; `r_salju` bisa disembunyikan |
| 4 · bom di tembok | `penjara-amiens-44` ganti ke `-jebol` di balik asap | - |
| 5 · pintu sel terlepas | `lorong-penjara-44` | `lepas`, `pintu1`–`10` |
| 6 · dari kokpit | `kokpit-pemburu-kayu-43` | `tongkat`, `gas1`–`4`, `baling1`–`2`; `r_luar` |
| 7–8 · celah, jejak di salju | `penjara-amiens-44-jebol`, `tembok-penjara-jebol-44` | - |
| 9 · lubang, salju turun | `tembok-penjara-jebol-44` | - |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Ukuran penjara, tinggi bangunan, dan letak lubang perkiraan.
- Letak jam di kokpit perkiraan.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: tawanan sipil Prancis, penjaga penjara, penerbang Inggris. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `penjara-amiens-44`: gerbang: (0, 0, 50)
- `penjara-amiens-44-jebol`: lubang: (18, 0, -48) (62, 0, -14) (48, 6, -6); gerbang: (0, 0, 50)
- `tembok-penjara-jebol-44`: lari: (0, 0.5, -1.6) (0, 0.4, 1.2)
- `sel-penjara-44`: duduk: (0.75, 0.48, 0.5 ranjang) (0.62, 0.46, -1 bangku); berdiri: (0, 0, 1.65 di jendela) (-0.95, 0, -0.3 menulis di dinding)
- `lorong-penjara-44`: berdiri: (0.1, 0, 3.7 penjaga di troli) (-1.2, 0, 8 antre) (1.2, 0, 4 antre) (-1.2, 0, 0 antre) (1.2, 0, -4 antre) (-1.2, 0, -8 antre)
- `kokpit-pemburu-kayu-43`: duduk: (0.29, 0.54, -0.12 pilot) (-0.28, 0.52, -0.46 navigator); pegang: (0.29, 0.72, 0.2) (0.55, 0.96, 0.28)
