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

## Uji ukur alur juri baru: episode 055 dibuat ulang (27 Des, berhenti di lembar kasar)
Pertanyaannya: apakah nilai lembar kasar meramal nilai jadi, dan berapa ongkosnya. Diisi sesi 055 (branch `claude/eps-055-alur-baru`, model Opus 5.5, putaran 4 Opus 5.6) dari `juri.py nilai --kasar` dan skill `/token` (angka token sesi kumulatif, termasuk agen juri; biaya = tarif API).

| Tahap | Nilai | Sudut berani | Ongkos (token / biaya) | Catatan |
|---|---|---|---|---|
| Lembar kasar (rencana, tentara, 19 adegan) | – | – | 20,2 jt / $7,44 | dari 11,6 jt ($4,82) sampai 31,8 jt ($12,26) |
| Juri lembar kasar 1 | 6,8 | 39% | 5,7 jt / $3,31 | sambil menulis `sfx.py`; wajib: adegan 2, 8, 15 tak terbaca, 9 rusak |
| Revisi lembar kasar 1 + juri 2 | 8,1 | 58% | 8,6 + 3,0 jt / ±$7,6 | `jalan` 9,53; wajib tersisa: adegan 16 |
| Revisi lembar kasar 2 + juri 3 | 8,1 | 42% | 6,6 + 5,3 jt / ±$4,8 | `jalan` 10,67; utas tangan → medali, api padam; sudut berani turun di bawah 50% |
| Revisi lembar kasar 3 + juri 4 (izin user, Opus 5.6) | 8,4 | 50% | 9,2 jt / $8,45 | `jalan` dari usul juri 9,45; 16 dari 30 butir tercapai; 8 adegan. Cerita 9,4, total 8,4 |
| Revisi lembar kasar 4 + juri 5 (izin user, Opus 5.6) | 9,3 | 37% | 8,6 jt / $6,38 | perkiraan 9,48, meleset 0,20; adegan 3, 8, 9, 10, 12, 14, 16, 19. Nilai cukup, tapi sudut berani di bawah syarat 50%, jadi belum lulus |
| Efek, suara, pratinjau (izin user: lanjut walau sudut berani 37%, Opus 5.6) | – | 37% | ±6,4 jt / ±$3,8 | gerbang: titik rusak 0, sisa temuan gerak dan tokoh dijelaskan di papan; adegan 11 dibetulkan (ledakan peti tadinya di luar layar) |
| Juri penuh | – | – | – | belum dijalankan: user minta pratinjau dulu |
| Revisi jadi (0–1) | – | – | – | – |

Total sampai berhenti: 64,4 jt token / $27,92 (sesi dimulai 11,6 jt / $4,82). Pelajaran: perkiraan `juri.py jalan` (9,5 dan 10,7) jauh di atas hasil (8,1 dua kali), karena ia menganggap tiap perbaikan menaikkan kedua juri ke 2; juri tetap menilai "kejadian kunci tak terlihat" (orang luka, kencing, api padam, patah dua, dapur) dan F–J di 1. Putaran keempat (usul juri, paling banyak 8 adegan) menaikkan F ke 2 dan membuat api padam, patah dua, kencing, serta 90 menit terbaca (A dan C 2 dari kedua juri), tapi perkiraannya masih 1,09 terlalu tinggi: yang meleset terutama D dan S di adegan 1, 16, 18, 19, serta H dan J. Medali adegan 19 (D 0) dibetulkan sesudah dinilai, jadi belum masuk angka itu. Total sampai sini 76,1 jt token / $39,31. Satu juri melapor konteksnya memuat AGENTS.md dan mengenali kedua video, jadi penilaiannya tidak sepenuhnya buta. Putaran kelima: 9,3 (lawan 039 9,6, lawan 041 8,9), tetapi sudut berani turun dari 50% ke 37%, karena beberapa sudut dinilai lebih biasa. Kedua juri mengaku mengenali kedua video dari AGENTS.md di konteksnya. Total 84,7 jt token / $45,69. Beda per adegan dan korelasinya dengan nilai jadi: belum ada (tidak sampai juri penuh).
