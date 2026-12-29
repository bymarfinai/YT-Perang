# 056: keadaan sesudah Tahap 2 (29 Des 2026)

Branch `claude/eps-056-dua-tahap`. Tahap 1, 2, dan revisi 1 selesai, **digabung ke `main` atas permintaan user (29 Des 2026)**. Jangan diubah kecuali user meminta. Container baru: PANDUAN §1, `motion/tools/siapkan.sh 056-kapal-pulau`, `python3 motion/tools/ep-urai.py 056-kapal-pulau`.

## Sudah
- Titik berhenti narator "Where's the island?" disetujui user (29 Des).
- 16 adegan berisi detail, 208 bunyi (`sfx.py`), gerbang: GAGAL 0, NEMBUS 0.
- Narator di atas efek: median 12,9 dB, 7 dari 139 kata di bawah 0 dB. `suara.sh` dijalankan dengan `PLAFON=.90`; masih 1 sampel di atas batas dari 4,5 juta.

## Revisi 1 (atas permintaan user: "Betulkan yang LEMAH")
- hook: terbang datar melihat langit, lalu menukik sampai tiga pulau memenuhi depan hidung pesawat.
- peta: tinta merah merembes dari utara, timur, dan barat; cuma laut selatan yang bersih.
- sendiri: mulai rapat berempat, kamera naik, laut menggelap di bawah awan, tinggal satu kapal kecil.
- cat: mulai dari lambung polos di kejauhan, menyusur maju sampai lambung bercat memenuhi layar; cat basahnya lebih pekat.
- Dua kesalahan yang tidak ditangkap gerbang: kedipan di 17,400 dtk dan kamera yang memakai laut frame sebelumnya (lihat `papan-claude.md`). Sesudahnya: 1.625 frame disisir, 0 kedipan; lompat = putar berurutan di semua adegan.
- Gerbang penuh: GAGAL 0, LEMAH 0. Pratinjaunya artefak terpisah ("revisi 1"); pratinjau pertama tidak ditimpa.

## Belum dicek
- Belum didengar telinga manusia; yang diukur hanya angkanya.
- Belum ditonton sebagai video utuh; yang dilihat potret diam (38 detik terpilih) dan cek gerak otomatis.
- MP4 belum dirender (hanya kalau diminta).
- `motion/kit/samar.js` disalin dari kode episode ini dan diuji angkanya di luar adegan; belum pernah dipakai di adegan lewat penanda kit.

## Gerak yang kurang
"Memanggul dahan sambil berjalan" (adegan 10, 12, 13) masih tambalan: klip `jalan` + tangan kanan menggenggam (`panggul()`). User tidak meminta dibuatkan.
