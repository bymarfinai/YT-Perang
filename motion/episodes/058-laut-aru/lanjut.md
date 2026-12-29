# 058: keadaan sesudah Tahap 2 (29 Des 2026)

Branch `claude/eps-058-dua-tahap`. Tahap 1 dan 2 selesai; **menunggu penilaian user** atas pratinjau privat: https://claude.ai/artifact/Kn1JakJo5D49q3jh483GYn
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 058-laut-aru`, `python3 motion/tools/ep-urai.py 058-laut-aru`, lalu lanjut di `output/mf/058-laut-aru/ep.src`. Suara: `PLAFON=.90 motion/tools/suara.sh 058-laut-aru`.

## Keadaan
- 52,2 dtk, 18 adegan, narator berhenti di "...aim everything at her". Gerak lambat sekali: 43,3–45,3 dtk, paling lambat 17%.
- Gerbang: GAGAL 0. LEMAH 3: orang terlalu kecil di `tiga` (6% tinggi layar), `bidik` (2%), `macan` (3%). Ketiganya gambar dari jauh yang memang direncanakan; user yang memutuskan.
- Suara: narator di atas efek median 12,7 dB, 8 dari 132 kata di bawah 0 dB, tidak pecah. Yang paling pelan empat kata "you" (1,9 · 7,0 · 9,6 · 10,3 dtk), sekitar -10 dB: ucapannya sendiri sangat pelan, sudah dibantu, tetap perlu didengar user.
- Dua temuan KAKU terakhir yang tercatat sebelum gerbang (peringatan saja): juru mudi di `hook` 6,9 cm dalam 2,4 dtk, prajurit di `siapa` 1,4 cm dalam 1,4 dtk.

## Belum
- MP4 belum dirender; menunggu pratinjau disetujui.
- Gerak yang kurang, dipakai yang terdekat atas izin user: mengisi peluru 40 mm (adegan 5), berpegangan waktu kapal miring (adegan 13 dan 15). Tangan prajurit yang menutup dahi di `suar` dibuang; kagetnya lewat muka dan kepala.
- Katalog sengaja tidak dibuat ulang di branch ini: container ini hanya punya 2 cabang, jadi 127 bahan dari cabang lain akan hilang dari daftar. Buat ulang (`node katalog/katalog.cjs`) sesudah digabung, di container yang semua cabangnya sudah diambil; `suar_menyala` baru masuk daftar saat itu.
