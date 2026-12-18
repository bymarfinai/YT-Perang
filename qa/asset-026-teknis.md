# QA teknis — P10 / 026

10/10 GLB dimuat dengan GLTFLoader r128 dan formaAktor/formaDandani asli; adapter kanvas Node hanya untuk tekstur. Tanpa renderer atau pencahayaan buatan. Build Sculta strict 10/10, termasuk tiga rebuild revisi. Seluruh 70 setup bidikan dan rotasi dieksekusi numerik (bukan render).

| Aset | Tapak (m) | Mesh | Vertex | Part |
|---|---:|---:|---:|---|
| tugu-pal-putih | 0.0000 | 5 | 49044 | — |
| gedung-hotel-toegoe | 0.0000 | 20 | 48946 | — |
| gedung-kantor-pos-yogya | 0.0000 | 18 | 54532 | — |
| fasad-toko-malioboro | 0.0000 | 37 | 33820 | daun0, daun1, daun2, daun3 |
| rumah-limasan-jawa | 0.0000 | 13 | 10476 | — |
| perabot-radio-perjuangan | 0.0000 | 16 | 26604 | knob0, knob1, knob2, lamps |
| barang-kunci-morse | 0.0000 | 6 | 3084 | key |
| menara-sirene-kota | 0.0000 | 6 | 6804 | — |
| lampu-jalan-kolonial | 0.0000 | 4 | 9360 | lamps |
| kendaraan-sepeda-onthel | 0.0000 | 12 | 49932 | belakang, depan |

Tidak ada vertex non-finite, part wajib hilang, mismatch koordinat pivot konfigurasi atau tapak di luar ±.02 m. Lampu diuji perubahan emissive 0 → 1,6. Hias terbangkitkan secara teknis, belum diverifikasi visual. Preview compiler empat sudut F/R/T/ISO (atau ISO belakang saat otomatis). Semua preview diperiksa; bukan potret studio 9:16. Persetujuan Gerbang 1 tetap menunggu reviewer.
