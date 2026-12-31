# 069: lanjutan (Tahap 2 selesai 31 Des 2026, menunggu user menilai pratinjau)

Branch `claude/exciting-goldberg-mvaomm`. Dibuat dari nol; 069 yang lama tidak dibuka.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 069-jadotville`, `python3 motion/tools/ep-urai.py 069-jadotville`.

## Sudah jadi
- Narator Kokoro 47,6 detik (148 kata), berhenti di "…until our last bullet is spent." Video 51,1 detik, 16 adegan, gerak lambat satu kali (36,6–38,7).
- Semua adegan sudah ditulis, dua putaran betulkan sudah terpakai. **NEMBUS 0** (cara ketat).
- Ukuran badan: semua orang **1,76 m = 100%**. Titik berdiri dari `ukur-ruang.cjs` ada di `ruang-hasil.json`; di parit utama papan pijakannya dinaikkan dari .60 ke .86 (`YP`) supaya laras lewat di atas karung.

- Kelemahan Tahap 1 sudah dibetulkan: pengepung kelihatan sebagai orang, jemaat misa bergerak dan kaget, penembak ditemani pengisi sabuk, langit jet biru, radio kelihatan utuh, kawah menetap di penutup.
- Suara: `sfx.py`, dirakit dengan `PLAFON=.78 motion/tools/suara.sh 069-jadotville`. Narator 12,4 dB di atas efek (median, patokan 14), 6 dari 148 kata di bawah 0, tidak ada yang pecah.
- Gerbang lulus: GAGAL 0. Dua temuan bom yang disengaja dijelaskan di `gerbang-wajar.json`.

## LEMAH, user yang memutuskan
- 5 peta: isi adegannya cuma berubah 2%, yang bergerak hampir hanya kamera.
- 8 lari: gambarnya mirip adegan 7 (54%, batas 47%).
- 14 jembatan: awal dan akhirnya mirip (12%, batas 13%); truk berhenti mendadak di 40,4 dan 42,0.
- Kaki agak meluncur waktu lari (sekitar 1 m/dtk, adegan 8) dan waktu mendarat dari truk (adegan 6); telapak melayang sesaat di 6, 10, 12.

## Belum
- MP4 belum dirender, belum digabung ke `main`.

## Gerak yang kurang (adegan memakai gerak terdekat)
| KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
|---|---|---|---|---|---|
| menembak senapan mesin berkaki tiga | `mesin` (idle + pegang) | duduk atau jongkok di belakang senapan, bahu bergetar | dua tangan di gagang belakang | senapan mesin berpendingin air | adegan 11, pos karung pasir |
| mengganti sabuk peluru dan menarik kokang (P6.1) | tidak ditampilkan | condong ke samping senapan | kiri memasukkan sabuk, kanan menarik kokang | sabuk peluru, tuas kokang | adegan 11 |
| berdiri berdoa memegang topi di dada, lalu menoleh kaget | `topi` (idle + pegang) | berat badan berpindah pelan, kepala menunduk lalu terangkat | dua tangan di dada | baret | adegan 7, lapangan misa |
| mengambil peluru dari peti | `ambil` (idle + raih) | membungkuk ke peti | bergantian mengeruk dan mengangkat | peluru di peti setinggi pinggang | adegan 3, 4 |
