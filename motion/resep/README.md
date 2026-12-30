# Resep kamera dan suasana (27 Des 2026)

**Status: disetujui user (27 Des 2026).** Jangan ubah angka resep yang ada tanpa izin user; resep baru boleh ditambah (catat asalnya). Lembar pratinjau: `kamera.jpg` (21 resep) dan `suasana.jpg` (25 resep). Buat ulang dengan `motion/resep/pratinjau.sh`.

| Berkas | Isi |
|---|---|
| `motion/kit/resep-kamera.js` | 21 sudut khas dari BIDIKAN episode 039–053 yang disetujui, jadi fungsi `RK.<nama>({a, b, …})` yang mengembalikan `t → {p, s, fov, goyang, bebas, miring}` untuk `bidikanDari`. Cek angka: `node motion/kit/resep-kamera.js uji` |
| `motion/kit/resep-suasana.js` | 25 suasana: baris PALET yang disalin dari episode asal, laut (tampak, tinggi ombak), kit yang perlu dipasang, salju/api/asap, dan `bunyi`. `RS.pasang()` lalu `EP.pal = n => 'malam-laut'` |
| `motion/kit/racikan.py`, `pratinjau-suara.py` + `.html` | 89 bunyi per kejadian hasil panen 043–055 (`tembok_runtuh(C, t)`, `detak(C, a, z)`, …); halaman untuk mendengar dan menilai semua 158 bunyi |
| `motion/kit/suasana.py` | bunyi latar per resep: `latar(C, 'malam-laut', a, z)`, plus bunyi hasil panen 043–053 (dengung torpedo, bilah heli, tank jalan, lonceng baja, …) |
| `motion/kit/cuaca.js`, `cuaca.py`, `uji-cuaca.src` | kit cuaca 30 Des 2026, **belum dinilai user**: 5 resep suasana tambahan (`gerimis-pagi hujan-deras badai-petir badai-laut badai-pasir`), 11 bunyi, dan panggung ujinya (`cp` ke `output/mf/uji-cuaca/ep.src`, lalu `intip.sh uji-cuaca "1.5,4.5,…"`) |
| `contoh-kamera.md` | kode BIDIKAN asli per resep (angka lokal, pembungkus koordinat episode), untuk menyalin rasa aslinya |
| `asal.json` | tiap adegan 039–053 (nomor = kunci `skor.json`) → resep kamera dan suasana yang dipakai. Katalog memakainya untuk nilai rata-rata per resep |
| `uji-resep.src`, `pratinjau.sh` | panggung uji lembar pratinjau (kapal perusak, pemburu, pengebom, torpedo stok) |

## Aturan pakai
- Cari dulu: `node katalog/katalog.cjs cari --jenis kamera <kata>` / `--jenis suasana <kata>`. Hasilnya menunjukkan dipakai di adegan mana, nilai juri S dan E, nilai user, dan nilai gabungan.
- Satu resep kamera paling banyak **3 adegan per episode**; setengah adegan tetap harus S = 2 (`motion/PANDUAN.md §6`). Resep memberi letak kamera; yang mengagetkan tetap benda ceritanya.
- Efek layar (bloom, grain, vignette, tilt-shift) tidak diatur resep dan tidak boleh diubah tanpa izin user.
- Tulis nama resep di kolom "Resep kamera" dan "Resep suasana" `rencana.md` (`-` kalau buatan sendiri).
- Sudut atau suasana baru yang bagus di episode baru: tambahkan sebagai resep, catat di `asal.json`, jalankan `node katalog/katalog.cjs`.

## Nilai
Gabungan = (2 × nilai user + S juri) / 3. Nilai user: 2 untuk episode contoh (039, 041, 042) dan adegan yang disukai user (052: 1–6, 8, 9, 13–15, 18–20, 23); 0,5 untuk adegan lain di episode yang dipilih user sebagian (052); 1 untuk yang lain. 042 dinilai "keren banget". 055 (dinilai user 4) belum di `main`, jadi belum dipetakan; kalau nanti digabung, catat dengan nilai rendah.

## Yang masih lemah (lihat lembar)
- Kamera: `hidungKaca`, `lewatCelah`, `balikKaca` di panggung uji kurang terbaca karena panggungnya tidak punya hidung kaca rinci, celah, atau alat ukur. Di episode, titik celah atau kaca harus ditaruh pada benda yang benar-benar punya celah atau kaca. `cerminKokpit` butuh cermin pantul dari episode (052).
- Suasana: resep darat dan ruangan (padang, salju, kokpit, ruang batu, …) di lembar hanya menunjukkan warna, cahaya, dan kabutnya di atas panggung laut. Isinya (tanah, salju, dinding) datang dari kit yang disebut di `kit` resepnya.
- Pemetaan kamera di `asal.json` hasil penilaian dari teks rencana/papan dan kode, bukan otomatis. Beberapa longgar (dicatat di `contoh-kamera.md`).
