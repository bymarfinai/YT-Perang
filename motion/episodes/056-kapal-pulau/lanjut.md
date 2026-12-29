# 056: lanjut dari sini (Tahap 2)

Branch `claude/eps-056-dua-tahap`. Baca `motion/PANDUAN.md`, berkas ini, dan `rencana.md`. Container baru: jalankan PANDUAN §1 dan `motion/tools/siapkan.sh 056-kapal-pulau`.

## Tunggu dulu dari user
1. Titik berhenti narator: "Where's the island?" (sekarang) atau "…to hide next to" (buang adegan 15 dan 16).
2. Lembar potret Tahap 1.
3. Gerak yang kurang (di bawah): dibuatkan, atau tambalan sekarang cukup.

## Sudah jadi
- 16 adegan lengkap dengan tempat, kamera, orang, waktu dari `kt()`, dan kejadian kuncinya; tulisan layar, label, judul nama kapal.
- Ukuran badan 100% untuk semua orang (tinggi 1,72 m), `ukur-ruang` 19/19 MUAT, `cek-alur` lolos.
- `cek-tembus` cara ketat: NEMBUS 0. Pemeriksaan pertama untuk semua adegan (4 temuan, semuanya teropong), sesudah dibetulkan hanya `langit`, `mana`, `tebang` yang diperiksa ulang.

## Belum
- Semua bunyi (`sfx.py` belum ada) dan semua langkah Tahap 2 di PANDUAN §3.
- `gerbang.sh` belum pernah dijalankan; gambar dekat tangan (`--tangan 48`) belum dilihat.
- KAKU: `ungkap` (2,75), `gelap` (41,0, disengaja: membeku), `mana` (51,3 dan 54,1). Beri gerak kecil di `ungkap` dan `mana`.
- MELAYANG 10 cm: pembawa dahan di `tebang` (33,5).
- `tebang`: kejadian "dahan dipotong" baru terasa sebagai pohon rebah; pembawa dahan masih kecil di tepi bingkai.
- `terang`: detik pertama hanya laras gelap; buka sedikit lebih jauh.
- `pindah`: tegakLurus dipakai dua kali (juga di `sendiri`), beri pembeda di detailnya.

## Adegan yang menunggu gerak
| KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
|---|---|---|---|---|---|
| memanggul dahan sambil berjalan | 10, 12, 13 | jalan pelan, badan condong menahan beban | kanan menggenggam batang di bahu, kiri menahan | dahan berdaun 2,5 m | pasir, geladak |

Sementara ditambal: klip `jalan` + tangan kanan menggenggam (`panggul()` di `scene.ed`). Adegannya tetap jalan.
