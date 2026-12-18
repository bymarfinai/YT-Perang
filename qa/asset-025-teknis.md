# QA teknis aset Episode 025

**Aset selesai diproduksi; Gerbang 1 visual diserahkan kepada Claude dan user.**

Uji menggunakan GLTFLoader r128, formaAktor dan formaDandani asli repo, tanpa renderer. Adapter kanvas Node hanya untuk tekstur prosedural. Bukan potret studio dan bukan persetujuan visual. Sculta 0.4.7 strict: 19/19. Semua sumber dihasilkan generator. 10 aset yang sebelumnya disetujui dipertahankan identik.

| Aset | Tapak setelah offset (m) | Mesh engine | Vertex | Part |
|---|---:|---:|---:|---|
| kapal-penjaga-pantai-islandia | 0.000 | 21 | 207096 | radar, lamps, prop |
| kapal-fregat-inggris | 0.000 | 22 | 215628 | aftradar, radar, lamps, prop |
| kapal-pukat-inggris | 0.000 | 21 | 193728 | radar, lamps, prop |
| alat-pemotong-jaring | -0.003 | 1 | 32940 | — |
| barang-jaring-pukat | 0.000 | 2 | 133056 | — |
| ikan-kod | 0.007 | 10 | 354300 | tail |
| fasad-islandia | 0.000 | 13 | 56136 | — |
| gudang-ikan-islandia | 0.000 | 12 | 104952 | — |
| gudang-ikan-inggris | 0.000 | 17 | 20116 | — |
| fasad-inggris-pesisir | 0.000 | 13 | 10440 | — |
| pesawat-patroli-maritim | 0.000 | 18 | 83544 | prop1, prop2, prop3, prop4, kaki, lamps, roda0, roda1, roda2 |
| menara-radar-kubah | 0.000 | 8 | 24616 | — |
| kapal-selam-soviet | 0.000 | 5 | 13932 | prop |
| barang-peti-ikan | 0.000 | 6 | 625776 | — |
| barang-pelampung | -0.004 | 3 | 32052 | — |
| barang-bolder | 0.000 | 2 | 2808 | — |
| barang-winch-kapal | 0.000 | 4 | 69576 | drum |
| barang-tali-gulung | 0.000 | 1 | 43476 | — |
| barang-pelampung-ring | -0.003 | 2 | 6480 | — |

- 19/19 dimuat; tidak ada vertex non-finite, part wajib hilang atau mismatch nilai pivot yang dikonfigurasi.
- 109 setup bidikan menghasilkan koordinat kamera finite; tidak ada render atau pengesahan sudut visual.
- Empat grup lampu (3 kapal dan pesawat) lulus perubahan intensitas emissive 0 → 1,6 secara numerik.
- Kapal selam: semua geometri diturunkan 0,20 m agar lunas menyentuh z=0; pivot prop dikoreksi.
- Jaring: GLB dan sumber asli dipertahankan; gunakan pos.y += 0,09 × skala agar pelampung tidak tembus lantai. Aset kecil memiliki toleransi tapak beberapa mm.
- Pivot diperiksa sebagai koordinat dan eksekusi rotasi, belum inspeksi visual.
- Tidak ada perubahan template, efek layar, episode lain atau motion-format.
