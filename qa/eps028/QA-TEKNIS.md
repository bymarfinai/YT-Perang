# QA teknis P11 / 028

6/6 GLB dimuat melalui GLTFLoader r128 dan formaAktor/formaDandani asli. Adapter canvas Node hanya untuk tekstur, tanpa renderer. Build strict 6/6 (satu kesalahan material rumah pada build pertama sudah diperbaiki; tiga model direbuild). 41 setup bidikan dan rotasi dieksekusi numerik, bukan render.

| Aset | Tapak (m) | Mesh | Vertex | Part |
|---|---:|---:|---:|---|
| kapal-selam-turtle | 0.0000 | 10 | 280440 | rudder, prop |
| kapal-layar-inggris-abad18 | 0.0000 | 14 | 133980 | lamps |
| fasad-kolonial-new-york | 0.0000 | 14 | 17304 | — |
| perabot-meja-kerja-kayu | 0.0000 | 4 | 10524 | — |
| perabot-lemari-kayu | 0.0000 | 9 | 11856 | daun0, daun1 |
| barang-sepeda-statis | 0.0000 | 11 | 26412 | pedal, roda |

Tidak ada vertex non-finite, part wajib hilang, mismatch pivot konfigurasi, atau tapak di luar toleransi ±.02 m. Grup lampu kapal lulus perubahan intensitas 0 → 1.6. Semua preview geometri F/R/T/ISO diperiksa; bukan potret studio. Pemeriksaan visual Gerbang 1 diserahkan kepada reviewer.
