# Status dan nilai episode motion 043–059

Dipisah dari `AGENTS.md` (26 Des 2026) karena berkas itu ikut terbaca juri, padahal juri harus menilai tanpa tahu nilai lama. **Juri jangan membuka berkas ini.** Episodenya ada di branch `claude/eps-0NN-*`, belum di `main` kecuali 043, 044, 046, dan 048–052. **Semua episode sebelum 053 ditutup user (26 Des), jangan direvisi lagi.** Kartu: `motion/KARTU-SKOR.md`.

| Ep | Nilai juri | Status |
|---|---|---|
| 043 | 9,5 (versi 1:15) | dipotong user sampai adegan 17 (51 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 044 | 9,3 (versi 21 adegan) | dipotong user sampai adegan 18 (59,9 dtk); lengan di adegan hutan sudah dibetulkan; sudah di `main` atas permintaan user, siap render |
| 045 | 9,2 (versi 16 adegan) | dipotong user sampai adegan 15 (66,5 dtk), berakhir menggantung; narator mendahului 0,4 dtk (dibiarkan user); sudah di `main` |
| 046 | 9,1 | **disetujui user**; lalu dipotong user sampai adegan 14 (68,6 dtk), berakhir menggantung; sudah digabung ke `main` |
| 047 | 9,3 (sebelum putaran 5) | dipotong user sampai adegan 22 (70,6 dtk), berakhir menggantung; sudah di `main` |
| 048 | 9,2 (sudut 46%) | dipotong user sampai adegan 18 (56,9 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 049 | 9,3 (versi 21 adegan) | dipotong user sampai adegan 20 (62,7 dtk), berakhir menggantung; narator sudah serempak; sudah digabung ke `main` |
| 050 | 9,8 (versi 20 adegan) | dipotong user sampai adegan 14 (54,5 dtk), berakhir menggantung; sudah digabung ke `main` |
| 051 | 10,2 (versi 20 adegan) | user memilih versi 14 adegan (52,7 dtk), berakhir menggantung; narator sudah serempak; sudah di `main` |
| 052 | 8,8 | user: "udh cukup sih", jangan direvisi lagi; sudah digabung ke `main` atas permintaan user |
| 053 | 9,6 (sudut 52%) | sekali jadi, dicek sesi induk; ditahan user |
| 054–059 | – | **ditahan user** (26 Des, "052-059 nnti dulu"); sesi 054–056 sempat dibuka, dihentikan di awal |

**Narator mendahului gambar 0,4 dtk** (ketemu 26 Des): 042, 043, 045, 048–053 memakai `at: 0`. 044, 046, dan 047 sudah benar. Pemeriksaannya `motion/tools/cek-vo.py`, sudah masuk `gerbang.sh`. 042, 045, dan 052 dibiarkan (ditutup user). 053 belum pasti: lihat `cek-vo.py`.

**Siap render (sudah di `main`):** 039, 041–052. Narator 042, 045, dan 052 tetap mendahului gambar 0,4 dtk: user memilih "Biarkan saja" (26 Des), jangan ditanyakan atau diubah lagi. Sesi 043, 046, 048–051 diarsipkan 26 Des atas permintaan user; render dari `main`.

**Skill:** 044, 047, 050, dan 052 tidak pernah memanggil skill motion-format atau membaca resep `sejarah-3d`; panduan lama tidak menyuruhnya. Sejak 26 Des wajib (`PRODUKSI-CEPAT.md` §2).
