# Aset 057: Mencuri pesawat pengebom (26 Des 2026)
Generator: `tools/forma/kit-peenemunde.mjs`. Lembar gambar: `lembar.jpg`. **Disetujui user 26 Des 2026.** Pratinjau adegannya tetap harus disetujui dulu.

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| 1 · landasan | `pengebom-hidung-kaca-40` (stok) | - |
| 2 · ruang makan | `ruang-makan-penjaga-45` | `jam`, `menit`, `pintu` |
| 3 · dari udara | `menara-uji-roket-45`, `roket-v2` (stok, letaknya `titik.roket`) | `lantai1`–`4` |
| 4 · barisan di salju | - | - |
| 5–6 · tangan di kemudi | `kokpit-pengebom-hidung-kaca-45` | `setir`, `setirroda`, `trim`, `gas1`–`4`; `r_luar` |
| 7–9 · terbang, mendarat, kosong | pengebom stok | - |

Asap, api, ledakan, air, pohon, dan tanah tidak dibuat di sini: pakai kit alam dan kit efek.

**Cek:** kedip dan tekstur melar lolos (kedip paling tinggi 0,08%, melar 0,0%).

**Belum pasti**
- Bentuk menara uji dan susunan ruang makan perkiraan.
- Kokpitnya disederhanakan dan lorongnya dilapangkan supaya beberapa orang muat.
- Kemiripan belum dibandingkan dengan foto asli.
- Seragam yang mungkin belum ada di tokoh stok: tawanan Soviet, penjaga Jerman berseragam musim dingin. Cek dulu sebelum merakit adegan.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan), senapan dan meriam di posisi nol.

- `kokpit-pengebom-hidung-kaca-45`: duduk: (0.34, 0.7, 1.05 pilot); pegang: (0.14, 0.95, 1.48) (0.46, 0.95, 1.48) (0.66, 1.04, 1.5); berdiri: (-0.12, 0.33, 1.35 ikut mendorong setir) (0.1, 0.33, 0.75 ikut mendorong setir) (-0.3, 0.33, 0.85 ikut mendorong setir) (-0.2, 0.32, 0.1 merunduk) (0.28, 0.32, -0.36 merunduk) (-0.2, 0.32, -0.82 merunduk) (0.28, 0.32, -1.28 merunduk) (-0.2, 0.32, -1.74 merunduk) (0.28, 0.32, -2.2 merunduk); setir: (0.3, 0.95, 1.55)
- `ruang-makan-penjaga-45`: duduk: 16 titik (lihat DATA); berdiri: (0.6, 0, -1.35 pembagi sup) (-3.3, 0, -1.4 di pintu)
- `menara-uji-roket-45`: roket: (0, 1.19, 0); berdiri: (-1.6, 0, 3 mekanik) (2.4, 0, 2.2 mekanik)
