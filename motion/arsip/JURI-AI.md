# Juri AI (arsip, TIDAK BERLAKU)

Dikeluarkan user dari alur pada 27 Des 2026: user sendiri yang menilai pratinjau, dan gerbang sudah menunjukkan yang gagal dan yang lemah. Alatnya (`juri.py`, `lembar-juri.cjs`) masih ada, dipakai hanya kalau user memintanya. Isi di bawah dipindah dari `motion/PANDUAN.md` §12 apa adanya.

**Hitungannya** (`juri.py`): 70% rata-rata adegan ditimbang durasi + 30% video. Juri selalu pelit (039 sendirian cuma 7,1), jadi episode dinilai **bersama patokannya** tanpa juri tahu yang mana: satu lawan 039, satu lawan 041. Nilai = 9 + selisih dari patokan, dirata-rata dua juri; diambil yang terendah dari **total** dan **cerita** (A, C, E saja).

**Lulus** = 9,0 ke atas, dan: tidak ada adegan yang menurut kedua juri A = 0 atau D = 0; paling sedikit setengah adegan S = 2; syarat mutlak tangan dan tembus (§7) terpenuhi.

**Menjalankan juri**
```bash
node motion/tools/lembar-juri.cjs <EP>             # sendirian, sekitar 2 menit; lihat bisu-*.jpg dulu, jangan sampai ada yang hitam
python3 motion/tools/juri.py siap <EP>   # mencetak dua perintah juri, salin apa adanya
python3 motion/tools/juri.py nilai <EP> --simpan
```
- Juri = dua agen baru tanpa konteks (alat Agent, `general-purpose`), sekaligus. Jangan memberi tahu mana patokannya, jangan menambah penjelasan. **Juri tidak pernah diberi** `POLA-9.md`, folder `juri/`, `pola-user.json`, `STATUS-NILAI.md`, atau riwayat resep.
- Nilai pertama yang dipakai; ulang hanya sesudah adegannya berubah. `juri.py` menolak putaran di atas batas (§3). `--izin-user` hanya kalau user sendiri yang meminta lanjut.
- Catatan juri tersimpan di `motion/episodes/<EP>/juri/` (di-commit) dan dirangkum ke `POLA-9.md`. Kata-kata user tentang sebuah episode ditambahkan di `motion/pola-user.json`, lalu `python3 motion/tools/pola-9.py`.

**Lembar kasar tidak dinilai juri** (§3): lembarnya dikirim ke user, dan juri penuh tetap satu kali.

**Revisi bukan merombak dari awal.** Hanya adegan lemah yang dipilih yang diubah:
```bash
python3 motion/tools/juri.py jalan <EP>                          # semua kelemahan, dari kenaikan terbesar
python3 motion/tools/juri.py jalan <EP> --pilih "16:CS,18:E,8:A"
```
- Revisi baru boleh mulai kalau perkiraannya **≥ 9,3** dan **paling banyak 8 adegan**. Perkiraannya dari usul juri (`ubah`, `jadi`), jadi kerjakan persis yang diusulkan, dan janjinya dicek di penilaian berikutnya.
- Yang besar dulu: adegan bernilai 0, sudut berani 50%, kejadian lemah, adegan mirip. Bukan yang murah.
- Tidak ada pilihan masuk akal yang sampai 9,3: jangan revisi, lapor ke user.

**Yang sudah bagus dikunci** (user, 27 Des; dipaksa `juri.py`)
- Adegan dengan rata-rata dua juri ≥ 9 tidak disentuh. Dibuka hanya dengan `--buka "11=tembus|rusak|user"`.
- Di adegan yang direvisi, butir di daftar **JAGA** (sudah 2 dari kedua juri) tidak ikut berubah, terutama sudut kameranya.
- Simpan dan commit versi yang dinilai sebelum merevisi. `siap` membandingkan gambarnya: adegan terkunci yang berubah = berhenti.
- **MUNDUR** (butir yang dijaga lalu turun di kedua juri): kembalikan bagian itu saja, wajib dipilih di putaran berikutnya.

