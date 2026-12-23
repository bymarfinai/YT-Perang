# YT-Perang: 3D Motion Shorts (Sejarah Perang)

> **Mulai di sini:** baca [`AGENTS.md`](AGENTS.md) (peta repo: branch utama, dua jalur produksi, alat yang dipakai, karakter wajib TOKOH_V2, status episode, aturan).

Short animasi vertikal 9:16 bergaya *faceless reel*: karakter kartun 2D di dunia 3D bergaya lukisan, garis tinta, caption kuning per kata, narasi ElevenLabs, musik mars, dan SFX.
Setiap episode adalah **satu file HTML** (Three.js) yang di-render **frame demi frame jadi MP4 1080×1920 30 fps**.

Target: **360 episode**. Progres ada di [`EPISODES.md`](EPISODES.md).

---

## 1. Setup sekali di laptop Windows

1. Install **Node.js LTS**: https://nodejs.org (centang semua opsi default).
2. Install **Git for Windows**: https://git-scm.com/download/win
3. Pastikan **Google Chrome** terpasang, supaya render pakai GPU dan jauh lebih cepat.
4. Buka **PowerShell**, lalu jalankan:
   ```powershell
   cd $HOME\Documents
   git clone https://github.com/bymarfinai/YT-Perang.git
   cd YT-Perang
   npm install
   npm run setup
   ```
   `npm install` juga otomatis mengunduh **ffmpeg**, jadi tidak perlu instal terpisah.

## 2. Render jadi MP4

```powershell
cd $HOME\Documents\YT-Perang
git pull                      # ambil episode terbaru
npm run render 001            # → output\001-czech-hedgehog.mp4
```

| Perintah | Fungsi |
|---|---|
| `npm run render 001` | Render satu episode (bisa pakai nomor, misal `1`, atau sebagian nama, misal `hedgehog`) |
| `npm run render -- 001 002 003` | Render beberapa episode sekaligus |
| `npm run render:all` | Render **semua** episode produksi berstatus `ready` yang belum punya MP4 (episode uji 800–999 dan yang ⛔ DITAHAN dilewati; render manual pakai nomor) |
| `npm run preview 001` | Render cepat resolusi rendah (540×960, 15 fps) untuk cek |
| `npm run render -- 001 --from 20 --to 30` | Render potongan detik 20–30 saja |
| `npm run render -- 001 --force` | Render ulang walau MP4 sudah ada |
| `npm run render -- 001 --headed` | Pakai jendela browser terlihat (kalau GPU tidak terdeteksi) |
| `npm run qa 001` | Bikin contact sheet frame di `qa\001-...\index.html` |
| `npm run status` | Rekap progres dan perbarui `EPISODES.md` |

**Langsung ke Google Drive:** kalau Google Drive for Desktop terpasang, arahkan output ke folder Drive:
```powershell
$env:OUTPUT_DIR = "G:\My Drive\YT-Perang"
npm run render:all
```

**Kecepatan:** di laptop dengan GPU, sekitar 3–8 menit per episode 67 detik. Kalau log menampilkan `⚠ Render pakai CPU`, berarti GPU tidak terpakai (bisa >1 jam). Coba tambahkan `--headed`.

Hasil MP4: H.264 + AAC 192 kbps, loudness dinormalisasi ke −14 LUFS (standar YouTube/IG/TikTok), dan `faststart` supaya siap upload.

## 3. Struktur repo

```
episodes/
  001-czech-hedgehog/
    episode.html   ← sumber episode (dunia, karakter, shot list, kamera, aksi, SFX)
    voice.mp3      ← narasi ElevenLabs
    words.json     ← timing per kata (ElevenLabs Scribe) → caption & sinkron kamera
    script.md      ← naskah, versi TTS, sumber fakta, caption & hashtag
    meta.json      ← judul, status, durasi, sumber, caption
engine/
  episode-template.html   ← template mesin terbaru (dipakai untuk episode baru)
  three.iife.min.js       ← Three.js r170 (di-inline saat build → file offline)
tools/                    ← build, render, qa, new-episode, status (Node.js)
docs/STYLE-GUIDE.md       ← design system lengkap
dist/    (dibuat otomatis) HTML final self-contained per episode
output/  (dibuat otomatis) MP4 hasil render
```

`dist/` dan `output/` tidak masuk git. Semuanya bisa dibuat ulang dari isi `episodes/`.

## 4. Alur produksi per episode

Status di `meta.json`: `idea` → `script` → `voiced` → `built` → `ready` → `rendered` → `posted`

1. `npm run new -- "Judul episode"` membuat folder `NNN-judul` dari template.
2. **Naskah** ditulis di `script.md` mengikuti beat formula di `docs/STYLE-GUIDE.md`, dengan fakta yang sudah dicek.
3. **Narasi:** ElevenLabs suara Tigor (`eleven_v4`). Simpan hasilnya sebagai `voice.mp3`, lalu transkripsi dengan Scribe dan simpan sebagai `words.json`.
4. **Visual:** edit `episode.html` (dunia/set, karakter, aset 3D detail, shot list `S`, momen `K`, `rig()`, `choreo()`, `SFX_EVENTS`).
5. `npm run qa NNN` untuk cek frame, lalu set status ke `ready`.
6. `npm run render NNN` atau `npm run render:all`, lalu upload dan set status ke `posted`.

Langkah 2–5 dikerjakan oleh Claude (skill `motion-shorts-3d`, proyek "Motion grafik") lalu di-push ke repo ini. Di laptop kamu cukup `git pull` lalu `npm run render:all`.

## 5. Catatan

- Narasi dan musik dibuat orisinal (musik mars disintesis WebAudio). Aset 3D generik, tanpa lambang atau insignia rezim. Konten bersifat edukatif.
- Halaman episode juga bisa dibuka langsung di browser (`dist\NNN-....html`) lalu ketuk untuk memutar.

## Episode tanpa VO dulu ("VO menyusul")

Kalau kredit ElevenLabs habis, animasi tetap bisa dibangun:

1. Tulis `tts.txt`, lalu `node tools/estimate-words.mjs episodes/NNN-.../tts.txt > episodes/NNN-.../words.json` (estimasi rata-rata meleset ±0,6 s).
2. Pasang `voice.mp3` hening sebagai placeholder dan set `meta.json`: `"status": "built", "vo_pending": true`.
3. Bangun animasi + `npm run qa:shots NNN` (cek frame tengah tiap shot, shot > 3,2 s ditandai).
4. Saat kredit ada: generate `tts.txt` dengan suara Tigor, **1 take**, ganti `voice.mp3`, transkrip Scribe → `words.json`,
   hapus `vo_pending`, jalankan `npm run qa:shots NNN` lagi, lalu set status `ready`. Semua shot ikut timing baru otomatis
   karena anchor memakai `A('kata', n)`.

`npm run render` menolak episode `vo_pending` kecuali `--preview`.
