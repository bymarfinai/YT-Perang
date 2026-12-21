# Eksperimen Baku (Blender headless) — kaki tokoh

Status: **tersambung ke engine di belakang `KAKI_BLENDER` (default mati)**, aset v3 (`kaki-panjang.glb` + `kaki-pendek.glb`). Membandingkan kaki prosedural `chars3d.js` dengan kaki buatan Blender (satu mesh halus ber-rig).

Baku = Blender 5.3 headless untuk agen (https://github.com/anomalyco/baku, GPL-3.0). Kode Baku **tidak** ada di repo ini; yang di sini hanya script dan aset buatan kita.

## Pasang Baku (Linux, sekali per mesin)
Host `anoma.ly` harus diizinkan di jaringan environment. Lalu:
```bash
apt-get install -y zstd libx11-6 libxext6 libsm6 libice6 libgl1
curl -fsSL -o /tmp/baku-install.sh https://anoma.ly/release/baku/cli/stable/install && sh /tmp/baku-install.sh
export PATH=$HOME/.local/bin:$PATH && ba --session setup session.ping
```
Panduan lengkap: `~/.local/share/baku/current/skills/baku/SKILL.md`.

## Isi
- `kaki3.js` — **sumber aset sekarang.** Satu script membangun dua GLB: `kaki-panjang.glb` (infantri/gerilya, bot tinggi) dan `kaki-pendek.glb` (fbA, fbB, kiper, wasit: kulit + kaus kaki + sepatu bola + celana pendek).
  `ba --session kaki script tools/baku/kaki3.js --root <folder> --params "{\"out\":\"<folder>/\"}"` lalu salin kedua `.glb` ke `assets/kaki/` (`.blend` jangan di-commit).
  - Bot/sepatu berpatokan **pergelangan & telapak engine**: dasar sol 29,6 px di bawah pergelangan, kepala tulang `jari` = bola kaki engine (32,8 px ke depan) → lipatan jari & penjaga tanah cocok.
  - Bot = loft irisan melintang (x–z per jarak maju) → topologi rapi: sol menyatu dengan welt + alur sol (potongan lurus), lekuk lengkung di bawah, ujung & tumit membulat (kutub), bibir leher tebal. Tali (dan setrip + pul sepatu bola) = potongan kaku ke `kaki`.
  - Celana panjang: gelembung celana r 31–33 menggantung di atas leher bot (r 22). Celana pendek: panjang tungkai 195 px (= legLen pemain bola/kiper/wasit lewat `pinggul: 398` di `chars.js`; dulu 221,5 = kaki egrang), paha & betis atlet lebih tebal, kaus kaki dengan manset, dua setrip, pelindung tulang kering; celana pendek berkelim + setrip samping kaku ke `paha`.
- `closeup-kaki.cjs` — close-up pergelangan per pose (berdiri, jongkok, joging, sprint, merangkak) × 3 sudut, baris 0 = prosedural, 1 = glb, 2 = glb banding: `node tools/baku/closeup-kaki.cjs <folder> [look] [glb] [glb2]`.
- `kaki2.js` — script Psychoscript: kaki infantri dari rantai skin modifier + subdivision (paha r36 → lutut r25 → betis r27 → bot), sol bevel, detail kaku (kantong kargo, tutup, kancing, tambalan lutut), rangka 5 tulang `paha, lutut, betis, kaki, jari`. `lutut` = tulang bantu volume (bobot ±32 px di sekitar lutut, diputar setengah tekukan). Telapak bot kaku ke `kaki`/`jari`. Ekspor `kaki2.glb`.
  `ba --session kaki script tools/baku/kaki2.js --root $PWD/tools/baku --params "{\"out\":\"$PWD/tools/baku/\"}"`
- `kaki2.glb` — hasilnya (satuan px tokoh, Y atas, ujung kaki +Z; kantong di sisi -X = luar kaki kanan; kaki kiri dicerminkan).
- `kakiLib.js` — dipakai di halaman galeri: `__kakiPasang(C, arrayBuffer)` mengganti mesh kaki `C.legs` dengan glTF, `__kakiIkut(C, mode)` tiap frame: tulang mengikuti sendi tokoh (paha=th, betis=sh, kaki/jari=ft, lutut = slerp setengah). Bahan diambil dari tokoh (matcap) + garis tinta skinned (normal +3 px).
- `banding2.cjs` — render perbandingan close-up: `node banding2.cjs '[["jongkok",0.55,1.57,1]]' F kaki.glb kaki2.glb` (dari folder yang berisi kakiLib.js).

## Temuan
- v3 (Des 2026): sol tidak lagi papan; garis tinta sol halus; gelembung celana terbaca; versi celana pendek ada. Jongkok tidak lagi tembus tanah (−8,2 cm → −0,3 cm): penyebabnya `C.tanah` hanya membaca mesh kaki prosedural (yang disembunyikan), bukan bentuk bot.
- Pose jongkok di klip galeri berjinjit (tumit naik, ujung menekan) — sama pada kaki lama; itu dari klip, bukan aset.
- Lebih baik dari prosedural: tekukan lutut mulus (tidak ada bola sendi/patahan), siluet paha→betis menyambung.
- v1 → v2: lutut tidak mengempis (tulang bantu), bot tinggi, detail kembali sebagai potongan kaku per tulang.
- Belum: sol masih seperti papan tipis, gelembung celana di atas bot kurang terbaca, garis tinta sol kasar, satu model hanya untuk satu jenis celana (celana pendek perlu model sendiri), tokoh bermantel (kaki garis) belum.

## Engine (TOKOH_V2 + KAKI_BLENDER, default mati)
- Nyalakan di story.js: `window.TOKOH_V2=1; window.KAKI_BLENDER=1;`. `tools/lib.mjs` lalu menanam `assets/kaki/kaki-panjang.glb` (dan `kaki-pendek.glb` kalau ada) ke HTML episode.
- `char3D` (story-template) memanggil `YTChars3D.kakiGLB(THREE, C, gltf, SkeletonUtils.clone)` setelah GLB siap: tokoh bercelana panjang → `kaki_panjang`, celana pendek → `kaki_pendek` (kalau asetnya belum ada, kaki prosedural tetap dipakai).
- Tulang mengikuti sendi di `updateMatrixWorld` akar glTF (anak terakhir `C.hip`), jadi tidak perlu panggilan per frame. Grup `th/sh/ft` tetap ada → penjaga tanah, tembus, IK tidak berubah.
- Material dipetakan dari nama: `Celana, CelanaGelap, Sepatu, Sol, Kancing, Tali` (+ untuk celana pendek: `Kulit, Kaus, Strip` dari `L.celana`; `Celana` = `L.celana.warna[0]`).
- Penjaga tanah (`C.tanah`) ikut membaca mesh kaki glTF (posisi setelah skinning) dan toleransi sol tertanam 3 px (prosedural tetap 12 px).
- Kepala tulang `betis/kaki` ditempel ke sendi tokoh saat pose istirahat → tungkai glTF yang sedikit beda panjang dari legLen tetap pas.
- `L.pinggul` (TOKOH_V2) menetapkan tinggi panggul → panjang tungkai. Dipakai tokoh bola (398 → 195 px); episode tanpa TOKOH_V2 (mis. 029) tidak berubah.
- Cek: `node tools/baku/cek-kaki.cjs <folder> [look] [glb]` (jongkok, joging, sprint, merangkak, tiarap; samping & serong; cetak titik terendah kaki). Pratinjau bisa diputar: `node tools/cozyclay/galeri-mocap.mjs && node tools/baku/pratinjau.mjs` → `dist/kaki-blender.html`.
