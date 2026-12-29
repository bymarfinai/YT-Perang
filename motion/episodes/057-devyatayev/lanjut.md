# 057: keadaan sesudah Tahap 1 (29 Des 2026)

Branch `claude/eps-057-dua-tahap`, belum digabung ke `main`. Lanjut dari **Tahap 2** (`motion/PANDUAN.md` §3 langkah 10). Container baru: PANDUAN §1, `motion/tools/siapkan.sh 057-devyatayev`, `python3 motion/tools/ep-urai.py 057-devyatayev`.

## Sudah
- 18 adegan, 52,4 dtk, semua bentuk kasarnya jadi dan sudah dipotret awal dan akhirnya.
- Ukuran badan: **1,68 m untuk semua orang (100%)**; `ukur-ruang` 11 dari 11 muat. NEMBUS 0 (`cek-tembus.cjs`).
- Putaran betulkan: 2 dari 2 (gambar), ditambah 1 koreksi kecil khusus nembus.

## Sudah diputuskan user
- Titik berhenti "And she comes up." (49,3 dtk) **disetujui user (29 Des 2026)**. Sisa naskah (pelarian dan akhirnya) tidak dipakai.

## Menunggu keputusan user
- Tiga gerak yang belum ada di library, sekarang memakai pengganti:
  | Gerak | Adegan | Pengganti sekarang |
  |---|---|---|
  | memungut lalu memakai helm | 9 | `tripo:idle` + `turun`/`tekuk` + `raih` ke tepi helm |
  | mendorong setir ke depan bertiga | 16 | `tripo:idle` + `raih` ke setir |
  | duduk menyendok sup | 3, 10, 11 | `tripo:sit` + `raih` naik-turun |

## Belum (Tahap 2)
- **Suara narator belum dipotong.** Teksnya sudah (`window.KATA` disaring di KEPALA), tetapi `vo.mp3` masih berisi kalimat berikutnya mulai 50,04 dtk. Potong salinan di `output/mf/057-devyatayev/assets/audio/vo.mp3` (waktu suara 49,2 dtk, redup 0,2 dtk) sebelum pratinjau; `episodes/057-devyatayev/voice.mp3` jangan diubah. `siapkan.sh` menyalin ulang aslinya, jadi potong lagi sesudah itu.
- Efek suara, musik, dan gerbang penuh belum dijalankan. `resep.json` belum ada, jadi rencana belum dicocokkan otomatis dengan kode.
- Adegan yang masih lemah di lembar:
  - 1 hook: salju yang dilempar kecil, tidak sampai ke lensa; dua tawanan lain tidak masuk layar.
  - 3 makan: cuma satu penjaga yang kelihatan, dua lainnya di luar layar; belum ada sendok di tangannya.
  - 4 kaca: pucat karena kabut; deretan jarumnya tidak kelihatan, cuma bagian atas panel.
  - 6 roket: api di ekornya tidak kelihatan, tertutup badan roket dan asap.
  - 7 amati: piringan baling-baling yang berputar nyaris tidak kelihatan di akhir; Devyatayev diam 5,7 dtk.
  - 8 bayangan: sekopnya tidak terbaca di bayangan, jadi pukulannya kurang jelas.
  - 11 mesin: ruang makannya pucat dilihat dari luar; sendok belum ada.
  - 14 ujung: ujung landasan tidak punya penanda.
  - 17 angkat: sudah ada celah tipis di awal; rodanya harus menekan salju dulu.
  - 18 naik: sekopnya keluar layar di detik terakhir, padahal itu balasan gambar pembuka.
- `cek-tembus` masih mencatat SELIP di 13 dan 16 (orang duduk di pesawat yang melaju, bukan kaki yang selip sungguhan) dan KAKU di 7, 11, 13.
