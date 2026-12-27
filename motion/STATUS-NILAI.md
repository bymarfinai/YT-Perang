# Status dan nilai episode motion 043–059

Dipisah dari `AGENTS.md` (26 Des 2026) karena berkas itu ikut terbaca juri, padahal juri harus menilai tanpa tahu nilai lama. **Juri jangan membuka berkas ini.** Episode 039–053 (kecuali 040) sudah di `main`. **Semua episode sebelum 053 ditutup user (26 Des), jangan direvisi lagi.** Kartu: `motion/KARTU-SKOR.md`.

| Ep | Nilai juri | Status |
|---|---|---|
| 043 | 9,5 (versi 1:15) | dipotong user sampai adegan 17 (51 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 044 | 9,3 (versi 21 adegan) | dipotong user sampai adegan 18 (59,9 dtk); lengan di adegan hutan sudah dibetulkan; sudah di `main` atas permintaan user |
| 045 | 9,2 (versi 16 adegan) | dipotong user sampai adegan 15 (66,5 dtk), berakhir menggantung; narator mendahului 0,4 dtk (dibiarkan user); sudah di `main` |
| 046 | 9,1 | **disetujui user**; lalu dipotong user sampai adegan 14 (68,6 dtk), berakhir menggantung; sudah digabung ke `main` |
| 047 | 9,3 (sebelum putaran 5) | dipotong user sampai adegan 22 (70,6 dtk), berakhir menggantung; sudah di `main` |
| 048 | 9,2 (sudut 46%) | dipotong user sampai adegan 18 (56,9 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 049 | 9,3 (versi 21 adegan) | dipotong user sampai adegan 20 (62,7 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 050 | 9,8 (versi 20 adegan) | dipotong user sampai adegan 14 (54,5 dtk), berakhir menggantung; sudah digabung ke `main` |
| 051 | 10,2 (versi 20 adegan) | user memilih versi 14 adegan (52,7 dtk), berakhir menggantung; narator sudah serempak; sudah di `main` |
| 052 | 8,8 | user: "udh cukup sih", jangan direvisi lagi; sudah digabung ke `main` atas permintaan user |
| 053 | 9,6 (versi 23 adegan, sudut 52%) | sekali jadi; dipotong sampai adegan 21 (67 dtk) dan digabung ke `main` atas permintaan user di sesinya |
| 054–059 | – | **ditahan user** (26 Des, "052-059 nnti dulu"); sesi 054–056 sempat dibuka, dihentikan di awal |

**Narator mendahului gambar 0,4 dtk** (ketemu 26 Des): 042, 043, 045, 048–053 memakai `at: 0`. 044, 046, dan 047 sudah benar. Pemeriksaannya `motion/tools/cek-vo.py`, sudah masuk `gerbang.sh`. 042, 045, dan 052 dibiarkan (ditutup user). 053 sudah benar.

**Sudah dirender ke MP4 (27 Des WIB, atas permintaan user):** 039, 041–053, 1080×1920 30 fps, suara sekitar −14 LUFS. Berkasnya dikirim ke user lewat chat dan tidak di-commit; kalau perlu lagi, render ulang dengan `motion/tools/render-mp4.py`. Narator 042, 045, dan 052 tetap mendahului gambar 0,4 dtk: user memilih "Biarkan saja" (26 Des), jangan ditanyakan atau diubah lagi. Semua sesi 043–052 diarsipkan 26 Des atas permintaan user; render dari `main`.

**Skill:** 044, 047, 050, 052, dan 053 tidak pernah memanggil skill motion-format atau membaca resep `sejarah-3d.md`; panduan lama tidak menyuruhnya. Sesi pembuat 039, 041, dan 042 memanggil skill-nya dan memakai template adegannya, tapi `sejarah-3d.md` baru dibaca 26 Des, sesudah ketiganya jadi. Sejak 26 Des wajib dan diperiksa `motion/tools/cek-resep.py`.

**054–059:** sesi 054–056 diarsipkan 26 Des atas permintaan user (belum ada isinya). Mulai lagi di sesi baru hanya kalau user meminta. Naskah, suara, dan aset yang disetujui tetap ada.

## Uji ukur alur juri baru: episode 055 dibuat ulang (belum dikerjakan)
Pertanyaannya: apakah nilai lembar kasar meramal nilai jadi, dan berapa ongkosnya. Diisi sesi 055 baru dari `juri.py banding <EP>` dan skill `/token`. Sebelum ada buktinya, juri penuh tetap ada.

| Tahap | Nilai | Sudut berani | Ongkos (token / biaya) | Catatan |
|---|---|---|---|---|
| Juri lembar kasar | – | – | – | – |
| Revisi lembar kasar (0–2) | – | – | – | – |
| Juri penuh | – | – | – | – |
| Revisi jadi (0–1) | – | – | – | – |

Beda per adegan dan korelasinya: belum ada.
