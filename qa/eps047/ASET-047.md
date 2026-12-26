# Aset 047: Tank KV di Raseiniai (26 Des 2026)
Generator: `tools/forma/kit-raseiniai.mjs`, peta `tools/forma/kit-peta-cerita.mjs`. Lembar gambar: `lembar.jpg`. **Menunggu penilaian user.**

Tanknya **KV-1, bukan KV-2**: buktinya lebih kuat, tapi belum pasti (lihat `qa/FAKTA-042-048.md`).

| Baris naskah | Benda | Kunci | Bagian bergerak |
|---|---|---|---|
| P: dari celah intip, meriam berjejer | ruang dalam; jalan; meriam antitank | `ruang-tank-kv-41` (kamera di `titik.kamera`), `jalan-hutan-lituania` (letak meriam `titik.meriam`), `meriam-antitank-jerman-38` (stok) | tuas kemudi, pedal, jarum, senapan mesin |
| U: kilatan di baja, tidak tembus | tank penuh bekas tembakan | `tank-kv-penyok-41` | menara, laras, 16 roda, palka |
| L: peta, tank utuh dari serong | peta; tank utuh | `peta-lituania-41` (`rute1-7`, `lanjut1-7`, `pin`), `tank-berat-41` (stok) | garis muncul satu per satu |
| L: empat meriam terjungkal | meriam antitank hancur | `meriam-antitank-38-hancur` | - |
| L: meriam besar didorong, tembakan | meriam 88 di roda; hancurnya | `meriam-88-ditarik-41` (tempat pendorong di `titik.berdiri`), `meriam-88-hancur-41`; posisi tembak `meriam-antiudara-88` (stok, warna pasir) | roda, menara, laras |
| L: siluet merayap, ledakan malam | peledak; rantai putus | `peledak-zeni-41`, `tank-kv-tembus-41` | laras bergerak lagi |
| S: tank kecil berputar, dua lubang di menara | tank kecil; tank tembus | `tank-ringan-berpaku-35` (stok), `tank-kv-tembus-41`, granat `granat-tongkat-24` (stok), ruang dalam | menara; lubang di `titik.granat` |
| E: tank diam, gundukan tanah | jalan, makam | `jalan-hutan-lituania`, `gundukan-makam-41` | - |

Pohon: `cemara-lituania`, `birch-lituania`, `semak-lituania`; letaknya di `titik.tanam` jalan hutan.

**Cek:** kedip paling tinggi 0,38% (ruang dalam tank), lainnya di bawah 0,02%; tekstur melar 0,0%. Pasangan difoto: tentara di samping meriam 88 dan tank, tank di jalan hutan.

**Belum pasti**
- Letak bekas tembakan, dua lubang, dan rantai yang putus perkiraan.
- Isi ruang dalam disusun menurut tata letak umum KV-1.
- Seragam awak tank Soviet belum ada di tokoh stok.
- Foto asli tidak bisa diunduh di sesi ini, jadi kemiripan dicek dari ukuran tertulis, bukan dibandingkan dengan foto.
- Benda stok yang bertekstur masih di `claude/tekstur-gelombang-2`; gabungkan dulu.
