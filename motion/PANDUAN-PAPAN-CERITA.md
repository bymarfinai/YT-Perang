# Panduan papan cerita episode (untuk asisten lain, mis. ChatGPT)

Panduan ini untuk asisten yang **menyiapkan bahan episode** versi 3D seri *Opa Jenderal* (folder `motion/`).
Aturan episode perang (024 ke atas) ada di `motion/PANDUAN.md`; kalau berbeda dengan berkas ini, PANDUAN yang benar. Baca bagian §2, §5–§11, dan `tools/forma/PANDUAN-ASET.md` (cara bikin aset).

## 1. Pembagian kerja

Kerangka render (renderer, cahaya, efek layar) dan alat potret/render berasal dari alat berlisensi milik pemilik repo.
Alat itu **tidak ada di repo dan tidak boleh dibagikan**. Akibatnya:

| Asisten lain (kamu) | Claude (sesi pemilik repo) |
|---|---|
| naskah per adegan, lembar gaya, **papan cerita**, daftar aset, resep SFX | menulis kode adegan dari papan cerita |
| aset baru (Forma/Sculta, `tools/forma/`) | merakit, memotret, merender, pratinjau |
| waktu kata (`kata-ep.py`) + render SFX (`sfx.mjs`) | Gerbang 1–3 bersama pemilik repo |

Jangan menulis atau mengubah: `scene.ed`, `resep.txt`, `ep.src`, `scene.html`, `motion/kit/*.js`, `motion/tools/*`.
Kalau butuh dunia atau mesin gerak baru, tulis sebagai **permintaan** di `papan.md` bagian "Kebutuhan baru".

## 2. Yang diserahkan per episode

Folder `motion/episodes/NNN-nama/`, di branch milikmu sendiri yang dibuat dari `main` terbaru (mis. `chatgpt/epsNNN-motion`; lihat `AGENTS.md` di root). Contoh lengkap: `motion/episodes/016-chicken-tax/`.

| File | Isi |
|---|---|
| `naskah.md` | tabel `# · adegan (yang terlihat) · kalimat VO · ±detik`, persis pola 016 |
| `gaya.md` | lembar gaya episode: konsep, palet per dunia (hex), aset, kamera, cahaya, tanda tangan gerak, beda dari episode sebelumnya (pola 016) |
| `papan.md` | papan cerita per adegan, format §3 (file utama) |
| `glb.txt` | daftar kunci aset Forma yang dipakai, satu per baris (harus ada di `assets/forma/` atau sedang kamu bangun) |
| `gabung.txt` | bila perlu: ejaan lisan digabung, mis. `Si Ai Ei => CIA` |
| `sfx.mjs` | resep SFX: `export default kt => ({END, B, EV, BEDS})`, efek dari `engine/sfx.js` (pola 016) |
| `assets/audio/sfx-NNN.mp3` | hasil render resep SFX (lihat §5) |

VO tidak disalin: sumbernya `episodes/NNN-nama/voice.mp3` + `words.json`.
**Catatan 024–038:** `voice.mp3` masih hening dan `words.json` masih waktu perkiraan dari `narasi.txt` (`meta.json` → `vo_pending: true`).
Tetap tulis kata pemicu dari `words.json`; setelah VO asli dibuat, waktunya ikut bergeser sendiri karena semua waktu ditulis lewat `kt('kata')`.

## 3. Format `papan.md`

Satu blok per adegan. Waktu **selalu** ditulis sebagai kata pemicu dari `words.json` (`kt('kata')`, `kt('kata', n)` = kemunculan ke-n),
bukan detik mati, karena kode adegan mengikuti suara.

```markdown
## 3 · protes · mulai kt('peternak') − 0,2
- VO: "Peternak Jerman dan Prancis protes, lalu Eropa menaikkan tarif ayam Amerika."
- Tempat: dunia ladang (LING.ladang) + rumah-ladang · siang
- Kamera: ¾ agak tinggi dari kiri depan, mendekat pelan dari spanduk ke peternak tengah (geser); akhir: peternak + 2 ayam utuh di frame
- Aset: rumah-ladang ×1 (latar kanan), ayam ×6 (part kepala mematuk di kt('protes')), barang-spanduk ×3
- Gerak: peternak mengangkat spanduk di kt('protes'); ayam mematuk tiap ±1 dtk
- Tokoh: Opa tidak tampil · 3 peternak (siluet jauh / tokoh seri berpose protes)
- Label: 'peternak' → menunjuk peternak tengah, kt('peternak') + 0,2 sampai akhir adegan
- Judul layar: PETERNAK PROTES, kt('protes') − 0,1
- SFX: kerumunan sepanjang adegan, kokok ayam setelah kt('protes')
- Sambungan: spanduk merah memenuhi layar → potong ke spanduk yang sama di peta meja adegan 4
```

Kosakata kamera yang sudah ada di mesin seri (pakai nama ini supaya mudah diterjemahkan):
`mejaLebar` (meja Opa lebar), `mejaPeta` (turun ke peta di meja), `mejaDekat` (dekat satu benda di meja),
`geser` (kamera bergerak lurus dari A ke B), `orbit` (memutari benda), `ikut` (mengikuti benda bergerak), `tetap` (diam, jarang dipakai).

Dunia prosedural yang sudah ada: `LING.hutan`, `LING.laut`, `LING.ladang`, `LING.gurun`, `LING.danau`, `LING.strato` (langit stratosfer), `LING.pelabuhan`.
Ruangan dan bangunan: aset Forma (`ruang-*`, `fasad-*`, `gedung-*`, lihat `assets/forma/` dan lembar uji di `motion/pustaka/`).

Di akhir `papan.md` tambahkan:
- **Daftar aset**: kunci → adegan pemakai; tandai `BARU` untuk yang belum ada.
- **Kebutuhan baru**: dunia, efek (api, air, asap khusus), atau gerak yang belum ada di mesin, dijelaskan dengan kalimat bergambar.
- **Fakta & sumber**: tiap angka/tanggal yang tampil di layar + sumbernya.

## 4. Aturan isi (dari pengalaman seri)

**Konsep Opa di meja perang**
- Opa tampil kira-kira 15–35% durasi, selalu berjalan masuk dan keluar (tidak muncul tiba-tiba).
- Episode Opa di meja peta: tokoh sejarah **bernama** tampil sebagai pion. Episode perang jalur B: mukanya boleh tampil (user, 27 Des 2026). Orang generik (prajurit tanpa tanda, warga,
  pejabat tanpa nama, delegasi) boleh dan sebaiknya tampil sebagai tokoh kartun seri yang melakukan aksi naskah.
- Topik kelam (korban sipil, teror): tanpa Opa, tanpa reka adegan kekerasan.

**Visual**
- Tanpa logo, merek, bendera negara, lambang, atau nomor. Kendaraan dan seragam generik. Merek hanya boleh disebut di VO/subtitle.
- Satu benda fisik utama per adegan, dan benda itu harus terlihat **utuh** minimal sekali dari sudut serong ¾ agak tinggi.
- Benda panjang (kapal, kereta, roket) jangan diambil dari samping lurus.
- Tidak ada dinding rumput atau benda menutupi lensa; matahari dari samping/belakang, tidak di dalam frame.
- Teks di layar (judul, label) = fakta di naskah. Jangan mengarang angka.
- Tiap adegan menyambung ke adegan berikutnya lewat benda, arah gerak, atau kamera; tulis sambungannya.
- Episode yang berdekatan jangan kembar: bedakan palet, lokasi, atau tanda tangan gerak, lalu tulis bedanya di `gaya.md`.

**Pertempuran dan pergerakan pasukan**
- Jangan dihindari sampai adegannya kosong. Cara seri: pion dan panah di **peta meja Opa** (serbuan dari beberapa arah, mundur, kepung),
  plus siluet jauh di dunia realistis. Yang dilarang hanya kekerasan grafis.

**Dunia, bukan lembar aset**
- Tiap adegan luar ruang butuh lingkungan utuh: jalan, trotoar, pohon, bangunan latar, warga/siluet jauh, benda kecil di tanah.
  Satu gedung di lantai kosong terbaca sebagai foto katalog, bukan adegan.
- Kabut tipis; langit dan cahaya harus beda per waktu (fajar, siang, senja).
- Variasikan bidikan: lebar, sedang, dekat, rendah, tinggi; satu aset jangan jadi pusat lebih dari dua adegan.
- Judul besar di layar secukupnya (±5–7 per episode untuk momen kunci), bukan di setiap adegan.

**Pelajaran dari banding 026 (GPT vs Claude, detik yang sama)** — lembar: `output/lembar/banding-026-gpt-vs-claude.jpg`,
contoh papan versi Claude: `motion/episodes/026-serangan-umum-1-maret/papan-claude.md`. Berlaku untuk semua episode:
1. **Dunia dulu, aset belakangan.** Tulis di papan tata letaknya: arah jalan, deret bangunan kiri/kanan, pohon, lampu, latar jauh
   (gunung/kota samar). Draf 026 GPT: satu gedung di lantai kosong + kabut tebal di 9 dari 15 adegan.
2. **Tiap adegan dunia punya orang yang melakukan kata kerja naskah.** "menyerbu" → pasukan berlari; "kaget" → serdadu terlonjak;
   "mengetik klaim" → pejabat di mesin tik; "ramai" → warga berdatangan. Draf GPT: tidak ada orang selain Opa.
3. **Kata kerja → gerak benda yang terlihat.** Tulis geraknya, bukan suasananya: panah tumbuh + pion bergeser (serbuan),
   pion diangkat ke kotak (ditangkap), tumpukan selebaran ambruk (runtuh), pintu toko terbuka + lampu nyala (buka),
   denyut cahaya melompat antar suar menara (pemancar ke pemancar), cincin bunyi dari corong (sirene).
4. **Judul besar maks. 6–7.** Draf GPT memasang judul di 15/15 adegan; sisanya cukup subtitle + label bertitik.
5. **Ganti jarak & sudut tiap adegan.** Rendah di jalan, derek tinggi, dekat benda, dari belakang tokoh, peta dari atas.
   Draf GPT hampir semua ¾ tinggi jarak sedang; tugu jadi subjek 4 adegan.
6. **Opa di meja peta untuk penjelasan strategi** (Desember, bukti, serbuan, penutup), dengan benda di meja yang bereaksi.
7. **Teks di benda harus bahasa adegan.** Kertas mesin tik dan peti masih berbahasa Inggris; tulis teks pengganti di papan.
8. **Kelemahan versi Claude yang juga dicatat (sudah diperbaiki, jadikan pola):**
   - Aula perundingan sepi → isi 8+ orang: delegasi duduk, dua orang berdiri berjabat tangan, wartawan/fotografer di pinggir,
     kartu naskah di meja. Kamera setinggi mata, dekat.
   - Pemancar terlalu jauh → 3 bidikan pendek mengikuti denyut sinyal dari menara ke menara (rendah ke atas → dekat → dari belakang).
   - Menara sirene terbaca lampu jalan → aset wajib punya ciri fungsi yang jelas (4 corong pengeras, platform, tangga).
   - Teks di benda (kertas mesin tik, peti) harus bahasa adegan (Indonesia), bukan teks Inggris bawaan aset.

**Pelajaran 039 (disetujui user, 25 Des 2026)**
- Prajurit memakai tentara stok kita. Tulis di papan: pasukan, jumlah, gerak, dan ekspresi tiap orang; daftar pasukan di `docs/GERAK-3D.md`.
- Tangan dari dekat: tulis apa yang dipegang dan posisi jempol serta jari.
- Ledakan di `sfx.mjs` dibuat berlapis (`boom` + `flak` + `bigGun` + `rumble`), tembakan `gun` beruntun, yang terbesar di jeda kalimat VO. Penguatan akhirnya (`sfx-heboh.sh`) dikerjakan di sesi Claude.

**Pelajaran 041 (disetujui user, 26 Des 2026)**
- Tulis di papan arah gerak tiap benda dari masuk sampai keluar layar. Pesawat dan bom tidak boleh berhenti di udara.
- Tulis apa yang tertinggal: bangkai, lubang, dan kerusakan di satu adegan masih ada di adegan berikutnya.
- Satu kalimat VO = satu kata kerja yang kelihatan dilakukan, dan penonton ada di tempat kejadian.
- Tiap bunyi menempel ke kejadian yang terlihat: tulis benda apa yang berbunyi dan di kata mana.
- **Ending berhenti di kalimat puncak dan boleh sengaja menggantung** (user, 26 Des). Tulis di papan pertanyaan pembuka, kalimat puncaknya, dan gambar terakhirnya. Naskah terasa belum selesai: tandai `GANTUNG`, jangan menambah naskah tanpa izin user. Aturan lengkap: `motion/PANDUAN.md` §11.
- **Jangan sepi.** Tiap adegan punya baris "siapa sedang apa": jumlah orang, tugas masing-masing, dan apa yang digambarkannya. Tidak ada orang yang hanya berdiri. Kalau sengaja sepi, tulis alasannya. Patokan jumlah: `motion/PANDUAN.md` §7.
- Adegan luar ruang: tulis keadaan langit (cerah, berawan, senja) dan laut (tenang, berombak).

**Jumlah**
- 10–15 adegan per episode, 3–6 detik per adegan. Momen penting (angka besar, ledakan, pengungkapan) diberi waktu lebih lama.

## 5. Alat yang boleh kamu jalankan

Dari root repo (semua murni buatan repo ini):

```bash
python3 motion/tools/kata-ep.py NNN-nama
```
Menulis `output/mf/NNN-nama/kata.js` dari `words.json` (+0,4 dtk). Cek kata pemicu di `papan.md` dan `sfx.mjs` benar-benar ada.

```bash
node motion/tools/sfx.mjs NNN-nama /tmp/sfx.wav
```
Render resep SFX. Kalau ada kata pemicu yang salah, alat ini berhenti dan menyebut katanya.

```bash
ffmpeg -y -i /tmp/sfx.wav -codec:a libmp3lame -b:a 128k motion/episodes/NNN-nama/assets/audio/sfx-NNN.mp3
```

Aset baru: ikuti `tools/forma/PANDUAN-ASET.md` (termasuk §3a kendaraan) dan cek pakai lembar uji.

## 6. Checklist sebelum serah

- [ ] tiap adegan punya kata pemicu yang ada di `words.json`
- [ ] tiap adegan: tempat, kamera (kalimat + nama kosakata), aset, gerak, tokoh, label, judul, SFX, sambungan
- [ ] semua kunci di `glb.txt` ada di `assets/forma/` (atau ditandai `BARU` dan sedang dibangun)
- [ ] Opa 15–35% durasi, masuk dan keluar berjalan; tanpa Opa bila topik kelam
- [ ] tanpa logo/bendera/lambang/nomor; angka di layar ada di naskah + sumber
- [ ] tiap adegan punya "siapa sedang apa"; adegan sepi ada alasannya
- [ ] ending berhenti di kalimat puncak, gambar terakhir ditulis
- [ ] `sfx.mjs` lolos `node motion/tools/sfx.mjs`, mp3 tersimpan
- [ ] tidak menyentuh `scene.ed`, `resep.txt`, `motion/kit/`, `motion/tools/`
