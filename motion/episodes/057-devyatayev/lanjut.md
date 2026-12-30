# 057: keadaan terakhir (30 Des 2026)

Versi yang dipakai: **14 adegan, 43,4 dtk**, berhenti menggantung di "They run out of runway." atas permintaan user ("ini sampai adegan 14 aja lalu simpen di main"). Digabung ke `main` dari `claude/eps-057-dua-tahap`. Revisi hanya kalau user meminta (PANDUAN §15). Container baru: PANDUAN §1, `motion/tools/siapkan.sh 057-devyatayev`, `python3 motion/tools/ep-urai.py 057-devyatayev`.

- Badan 1,68 m untuk semua orang.
- **Suara narator dipotong lewat `potong-vo.txt`**, dikerjakan otomatis oleh `siapkan.sh` dan `ep-rakit.py` (`motion/tools/vo-ep.py`). `episodes/057-devyatayev/voice.mp3` tetap utuh.
- Penutup adegan 14 dibuat baru: pesawat direm (detik 2,6 adegan), merayap, berhenti dengan hidung di atas air, hidungnya mengangguk, lalu memudar.

## Versi 18 adegan (52,4 dtk, sampai "And she comes up.")
Ada di commit `790c281` (gambar, bunyi, rencana, `ruang.json`). Kode gambar adegan 15-18 masih ada di `scene.ed` tapi tidak tampil (`SAMPAI`); bunyinya sudah dikeluarkan dari `sfx.py`.

## Gerak yang belum ada di library (masih pengganti)
- memungut lalu memakai helm (9), duduk menyendok sup (3, 10, 11).
