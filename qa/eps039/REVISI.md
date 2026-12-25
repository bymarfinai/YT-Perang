# 039 — revisi (25 Des 2026, permintaan user)
| Keluhan | Penyebab | Perbaikan | Bukti |
|---|---|---|---|
| Tangan menembus kertas, tampak bolong | jaring kulit terbalik (volume negatif): yang terlihat sisi dalam tangan | `pahat-tangan.py` dibetulkan dan sekarang berhenti sendiri kalau volumenya negatif | 0 segitiga tangan memotong kertas di 5 detik adegan menulis dan 2 adegan surat |
| Proporsi tangan dan kertas | tangan terlalu besar, menutupi tulisan | ukuran 0,76; pose baru: jempol di depan kertas, jari di belakang; kamera surat mundur | gambar `tangan.jpg` |
| Dua tangan bersentuhan di baris terakhir | tangan kiri diam di jalur tangan penulis | tangan kiri minggir sebelum baris terakhir | jarak terdekat 5,6 mm |
| Masih ada yang hitam | bayangan kertas/lengan pekat di tanah, pita hitam di bawah meja peta, lubang terlalu gelap, peneduh teks | cahaya isi naik di 3 suasana, kamera peta digeser, peneduh teks 0,74 → 0,40 khusus episode ini | potret ulang |
| SFX kekecilan, bom dan tembakan kurang heboh | tenaga bom hampir semua di nada rendah yang tidak keluar di speaker HP | lapisan letupan nada tengah, rentetan tembakan, `motion/tools/sfx-heboh.sh` | bagian keras naik ±9 dB; di nada bicara narator tetap di atas efek pada 171 dari 176 kata |
| Aset belum semuanya terbaru | `barang-peti` lama, polos, bertulisan bawaan | 5 buah diganti `peti-senjata` bertekstur, tutup rapat | potret `kandang`, `bekal`, `baterai` tanpa error |

Status: user menilai hasilnya "udh bagus" (25 Des 2026).
