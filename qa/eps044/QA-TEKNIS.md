# 044 — cek teknis (25 Des 2026)
- 4 aset baru: kompilasi strict lulus, `cek-kedip` 0,00%, `cek-melar` 0,0%, `cek-balik` tanpa jaring terbalik.
- Pemeran stok: 13 orang (Murphy, 5 anak buah, 4 lawan, 3 kru film) + barisan jauh ±250 orang dari `motion/kit/barisan.js`.
- SFX: 232 efek, semua kata pemicu ketemu, tanpa efek tak dikenal. Belum didengarkan manusia. `cek-campur.py` menunggu VO.
- 19 adegan, 69,3 detik. Sapuan potret tiap 1,15 dtk (`potret.jpg`, dibuat sebelum label "him" di adegan 8 dipindah): nol galat halaman, nol kotak hitam pekat (dipindai otomatis per blok 48 px).
- Dilihat dari dekat dengan kamera bebas, masing-masing di satu atau dua detik contoh: kepalan di gagang senapan mesin (20,5 dan 42,8 dtk), gagang telepon di telinga (24,6), senapan di tangan (49,6 dan 53,0). Tidak diperiksa di setiap frame.

## Cacat yang ditemukan dan dibetulkan (contoh: `sebelum-sesudah.jpg`)
| Adegan | Cacat | Perbaikan |
|---|---|---|
| semua | shader salju gagal dikompilasi: semua kendaraan hilang, serpihan hitam di langit | baris baru di potongan shader; bobot tulang barisan dinormalkan |
| tanya | kotak hitam di tepi kiri: 3 piksel tanah bernormal nol (bump map + MSAA), melebar oleh bloom | penjaga normal di semua material ber-bump/normal map |
| telepon | gagang telepon tenggelam di dalam kepala | posisi dari ukuran permukaan kepala |
| atas, kenalan | kabel telepon memakai posisi lama sesudah lompat waktu, terlihat sebagai batang hitam | matriks gagang diperbarui sebelum kabel |
| semua bidikan senapan mesin | kepalan di bawah gagang | titik genggam dinaikkan dan digeser keluar |
| dekat | semburan tanah seperti daun artichoke | butiran diregang searah gerak |
| tolong, kaki, film | asap berupa cakram terpisah | butir lebih banyak, lebih lebar, lebih tipis |
| datang, takut | barisan jauh hijau polos (warna tekstur salah baca) dan terlalu dekat kamera | koordinat tekstur dinormalkan, jarak minimum dinaikkan |
| film | kamera film tidak pernah masuk gambar, lampu terlalu silau | panggung digeser, mundur lebih jauh, lampu diturunkan |
| maju | satu orang terbenam sepinggang di lubang | posisi digeser ke bibir lubang |
| kaki | berdiri di kisi mesin yang tampak bolong | ditutup pelat |

## Berbeda dari sumber atau belum terbukti
- Naskah asli dipakai utuh. Tiga kalimat bersumber lemah: "full of ammunition", "closer and closer to himself", "they were killing my friends". Lihat `qa/FAKTA-042-048.md`.
- Jenis tank lawan tidak disebut sumber yang ditemukan; bentuk di gambar pilihan kita.
- Pemasangan senapan mesin di bibir belakang menara, desa di kejauhan, bentuk hutan, susunan lokasi film, dan peti berhelm adalah rekaan gambar.
- Senapan anak buah dan lawan sama-sama `senapan-tripo` (bentuk stok), bukan model yang tepat untuk masing-masing pihak.

## Masih lemah
- Belum ada narator; waktu kata perkiraan.
- Orang di barisan jauh tidak berwajah dan helmnya bersudut kalau gambar diperbesar.
- Sentakan saat kakinya kena singkat dan halus.
- Api di adegan 2 sangat terang, menutup sebagian palka.
- Semburan ledakan masih agak seperti kapas pada detik pertama.
- Berat halaman ±40 MB; kelancaran di HP sungguhan belum diuji.
