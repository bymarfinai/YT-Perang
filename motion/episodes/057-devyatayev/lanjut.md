# 057: keadaan sesudah Tahap 2 dan revisi 1 (29 Des 2026)

Branch `claude/eps-057-dua-tahap`, belum digabung ke `main`. Pratinjau sudah dikirim ke user, menunggu jawabannya. Revisi hanya kalau user meminta (PANDUAN §15). Container baru: PANDUAN §1, `motion/tools/siapkan.sh 057-devyatayev`, `python3 motion/tools/ep-urai.py 057-devyatayev`.

- 18 adegan, 52,4 dtk, badan 1,68 m untuk semua orang. NEMBUS 0, gerbang GAGAL 0.
- Titik berhenti "And she comes up." **disetujui user (29 Des 2026)**.
- **Suara narator dipotong hanya di `output/`**. `siapkan.sh` menyalin ulang aslinya, jadi sesudahnya potong lagi: `ffmpeg -y -i episodes/057-devyatayev/voice.mp3 -af "afade=t=out:st=49.05:d=0.25,atrim=0:49.35" -b:a 192k output/mf/057-devyatayev/assets/audio/vo.mp3`, lalu `motion/tools/suara.sh 057-devyatayev`.

## Revisi 1 (atas permintaan user, "Betulkan yang LEMAH"): LEMAH 0
- 2: penjaga terakhir lewat di depan kaca. 10: penjaga di jendela lalu pergi. 11: sendok turun, badan condong, salju tertiup. 13: tangan orang belakang naik dari dada ke mulut. 15: kamera 55–58 m, jejak roda lebih gelap.

## Gerak yang belum ada di library (masih pengganti)
- memungut lalu memakai helm (9), mendorong setir bertiga (16), duduk menyendok sup (3, 10, 11).
