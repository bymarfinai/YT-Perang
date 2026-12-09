---
name: reel-papan-skor
description: "Bikin reel vertikal 3D ±33 detik format \"papan skor\" untuk YT-Perang: meniru 1:1 gaya reel promo @segmentzerostories (instagram.com/p/DgqJv0dOwSl). Ciri khasnya: satu set hidup, papan LED yang angkanya berganti di setiap angka narasi, kamera yang terus bergerak dengan ±10 shot, caption putih/kuning 1–3 kata, transisi 'dunia jadi render mentah' di kalimat twist, dan CTA kotak komentar kata kunci. Pakai saat user minta reel/short 'gaya papan skor', 'gaya 3D Shorts Express', 'gaya reel promo segmentzero', atau fakta perang yang penuh angka dalam format ±30 detik. Dipakai bersama skill motion-shorts-3d (engine, aset, karakter 3D, QA)."
---

# Reel Papan Skor (1:1 dengan reel promo @segmentzerostories)

Referensi: reel promo "3D Shorts Express" @segmentzerostories (33,5 dtk, dibedah frame demi frame 9 Des 2026). Angka ukuran ada di `references/analisis-referensi.md`. Blueprint per detik dan kerangka `story.js` ada di `references/blueprint.md`.

**Yang ditiru 1:1:** struktur 10 beat dan durasinya, tata bahasa kamera, papan skor sebagai perangkat cerita, caption, transisi tanda tangan, campuran audio, dan pola CTA.
**Yang TIDAK ditiru:** maskot mereka (topi pilot + kacamata, syal kuning, mantel teal), nama "3D Shorts Express" / "Coded Shorts Studio", angka klaim pendapatan mereka, UI aplikasi mereka, dan lagu Epidemic Sound mereka. Host kita **Opa Jenderal**. Isi cerita harus orisinal dan faktual (sumber dicatat, seperti episode biasa).

## 1. Mulai
1. Muat skill **motion-shorts-3d** juga: engine, aset, karakter 3D (STANDAR 819), audio, dan QA tetap dari sana.
2. Kerjakan dulu sebagai **episode uji `8xx`** (`npm run new -- "Judul"`, lalu ganti nomor folder ke 8xx). Format ini sengaja melanggar skor STANDAR 001 (shot lebih panjang, Opa tampil ±70 %, papan teks > 4). Jadi `npm run ready` akan gagal di gerbang 1 sampai user menyetujui format ini. Sampai saat itu, render final pakai `--skip-gate` (tercatat di `meta.gate_skipped`) **hanya setelah user setuju**.
3. Pilih topik yang **punya 5–6 angka konkret** (ukuran, jumlah orang, waktu, biaya, jarak) plus satu twist. Contoh cocok: Meriam Gustav, Habakkuk, Ekranoplan, Dazzle. Topik tanpa angka tidak cocok untuk format ini.

## 2. Tujuh ciri yang wajib ada (cek satu per satu sebelum menyerahkan)
1. **Satu set utama yang hidup**, golden hour (langit ungu-biru, horizon oranye, key light hangat dari belakang-samping, kabut tipis di kejauhan). Kerumunan berjalan, kendaraan, uap/asap, properti kecil (tong, troli, pagar). Tidak ada frame kosong.
2. **Papan skor = benda utama.** `makeBoard()`: papan hijau, bingkai emas, bohlam marquee, angka LED dot-matrix. Setiap angka di narasi mengganti isi papan (kosongkan .14 dtk, lalu angka diketik per karakter). Papan tampil di ±6 dari 10 shot, dari sudut berbeda-beda.
3. **±10 shot, rata-rata ±3,3 dtk (1,2–4,4), kamera tidak pernah diam:** push-in, drift, crane naik ke top-down, dutch tilt rendah, kamera di lantai, follow. Cut hanya saat ide berganti. Momen dalam satu shot dibawa oleh perubahan di dunia (papan, ekspresi, gestur), bukan cut.
4. **Opa = reaksi.** Tampil di ±8 dari 10 shot. Ekspresi berganti tiap frasa (smug setengah merem → shock mata bulat → tertawa mata tertutup). Gestur di kata penekanan (lambaian tangan, angkat topi/baret, menunjuk papan). Di akhir hook Opa **melesat ke lensa** dengan wajah kaget.
5. **Caption `CAPSTYLE`:** HURUF KAPITAL, 1–3 kata, putih untuk kata biasa, kuning #ffd21f untuk angka, kata kunci, dan akhir kalimat punchline (±40–50 % potongan). Fade .12 dtk tanpa pop, di 75 % tinggi frame (61 % saat kotak komentar tampil).
6. **Satu transisi tanda tangan `CLAY`** tepat di kata twist: dunia berubah jadi render tanah liat tanpa tekstur (garis tinta tetap), kamera terus bergerak, lalu pita cahaya diagonal menyapu warna kembali di frasa berikutnya. Hanya **sekali** per video.
7. **CTA kata kunci:** penutup "Komentar OPA …", Opa pergi/naik kendaraan, kamera diam melepasnya, `makeCommentBox()` mengetik kata kuncinya + catatan kecil di bawahnya.

## 3. Naskah (±80 kata, ±2,4 kata/dtk, 10 beat)
Gaya bicara santai, percaya diri, kalimat pendek, ada jeda "..." sebelum twist. Tempo **lebih lambat** dari episode biasa (3–3,7 kata/dtk): tulis lebih sedikit kata, jangan suruh TTS bicara lambat. Rumus beat ada di `references/blueprint.md` §1. Wajib:
- Hook = pertanyaan ke penonton + perintah singkat ("…? Lihat ini!").
- Setiap beat 2–5 memuat **satu angka** yang tampil di papan.
- Twist pendek berbentuk "Dan … semuanya X." atau "Ini bukan X. Ini Y."
- Penutup = CTA kata kunci + ajakan ("Komentar OPA, dan ikut naik!").
Fakta dicek di web dan sumbernya dicatat di `script.md` / `meta.json`.

## 4. Alat engine (opt-in, tidak mengubah episode lama)
Semua ada di `engine/story-template.html` (sejak 9 Des 2026, sudah diuji render):
- `const CAPSTYLE={keys:[A('empat'),'ton',…]}` di `//@@STORY`. Opsi: `top`, `size`, `base`, `key`, `chunk`, `maxCh`, `gap`, `fade`, `upper`, `stroke`. `keys` berisi angka (waktu dari `A()` = kemunculan itu saja) atau string (semua kemunculan kata itu). Pindah posisi saat CTA: di UPDATE `capEl.style.top=t>=T_CTA?'61%':'75%'`.
- `const B=makeBoard({w:4,h:2.6,post:3.2})` di `//@@SET` → `B.position/rotation`, `B.states=[{t,head,big,sub},…]`, lalu `B.upd(t)` di UPDATE. `big` = angka LED (maks ±8 karakter), `head` = judul kecil tetap, `sub` = satuan/keterangan.
- `const CLAY=[{t0:A('kode'),sw:A('kata_berikut'),t1:A('kata_berikut')+.7}]` di `//@@STORY`. Opsi `in` (durasi masuk, default .35) dan `col` (warna tanah liat, default #cdbfa6).
- `const CB=makeCommentBox()` di SET, lalu `CB.upd(t,T_CTA,'OPA','Komentar OPA, nanti Opa balas')` di UPDATE.
Kode contoh lengkap: `references/blueprint.md` §3.

## 5. Audio
- VO Tigor (ElevenLabs, **1 take**, beri tahu biaya kredit sebelum generate). Setelah itu Scribe → `words.json`.
- Musik `MUSIC_MODE='comic'` (ceria, memantul), di-duck di bawah VO. **Break musik** ±0,6 dtk di kata twist (CLAY), lalu masuk lagi saat sapuan cahaya.
- SFX: papan dikosongkan = `S.click`, angka diketik = `S.type`/`S.tick` per 2–3 karakter, bohlam = denting kecil, Opa melesat ke lensa = `S.whoosh`, CLAY = `S.whoosh` + `S.zap` pelan, sapuan cahaya = `S.whoosh` terang, kerumunan = bed `crowd`, kendaraan = `S.train`/`S.steam`/`engineProp` sesuai set.
- Target loudness tetap −14 LUFS (render sudah menormalisasi).

## 6. QA khusus format ini (di samping QA motion-shorts-3d)
- Contact sheet tiap 0,5 dtk, lalu cocokkan dengan blueprint: 10 beat, angka papan **tepat** di kata angkanya, papan terbaca (tidak terpotong, tidak buram: `r.noBokeh=1` di shot yang menonjolkan papan).
- Caption: hitung potongan kuning (40–50 %), tidak ada potongan > 3 kata, caption tidak menutupi angka papan atau wajah Opa.
- CLAY: tepat sekali, mulai di kata twist, sapuan selesai sebelum beat berikutnya, kamera tetap bergerak selama transisi.
- Gerbang 2–4 (`Narasi → Layar`, qa-clip, qa-tembus) **tetap wajib lulus**. Gerbang 1 (skor 001) dikecualikan hanya untuk format ini dan hanya setelah user setuju.
- Kirim pratinjau HTML ke user, bandingkan berdampingan dengan referensi (`ffmpeg … hstack`) kalau user minta.

## 7. Kalau ragu
Tanya: "Di detik ini, apakah reel referensi akan menampilkan papan yang berubah, Opa yang bereaksi, atau kamera yang bergerak?" Kalau ketiganya tidak ada, shot itu mati. Perbaiki sebelum lanjut.
