# Eksperimen Baku (Blender headless) — kaki tokoh

Status: **tersambung ke engine di belakang `KAKI_BLENDER` (default mati)**, aset masih v2. Membandingkan kaki prosedural `chars3d.js` dengan kaki buatan Blender (satu mesh halus ber-rig).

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
- `kaki2.js` — script Psychoscript: kaki infantri dari rantai skin modifier + subdivision (paha r36 → lutut r25 → betis r27 → bot), sol bevel, detail kaku (kantong kargo, tutup, kancing, tambalan lutut), rangka 5 tulang `paha, lutut, betis, kaki, jari`. `lutut` = tulang bantu volume (bobot ±32 px di sekitar lutut, diputar setengah tekukan). Telapak bot kaku ke `kaki`/`jari`. Ekspor `kaki2.glb`.
  `ba --session kaki script tools/baku/kaki2.js --root $PWD/tools/baku --params "{\"out\":\"$PWD/tools/baku/\"}"`
- `kaki2.glb` — hasilnya (satuan px tokoh, Y atas, ujung kaki +Z; kantong di sisi -X = luar kaki kanan; kaki kiri dicerminkan).
- `kakiLib.js` — dipakai di halaman galeri: `__kakiPasang(C, arrayBuffer)` mengganti mesh kaki `C.legs` dengan glTF, `__kakiIkut(C, mode)` tiap frame: tulang mengikuti sendi tokoh (paha=th, betis=sh, kaki/jari=ft, lutut = slerp setengah). Bahan diambil dari tokoh (matcap) + garis tinta skinned (normal +3 px).
- `banding2.cjs` — render perbandingan close-up: `node banding2.cjs '[["jongkok",0.55,1.57,1]]' F kaki.glb kaki2.glb` (dari folder yang berisi kakiLib.js).

## Temuan
- Lebih baik dari prosedural: tekukan lutut mulus (tidak ada bola sendi/patahan), siluet paha→betis menyambung.
- v1 → v2: lutut tidak mengempis (tulang bantu), bot tinggi, detail kembali sebagai potongan kaku per tulang.
- Belum: sol masih seperti papan tipis, gelembung celana di atas bot kurang terbaca, garis tinta sol kasar, satu model hanya untuk satu jenis celana (celana pendek perlu model sendiri), tokoh bermantel (kaki garis) belum.

## Engine (TOKOH_V2 + KAKI_BLENDER, default mati)
- Nyalakan di story.js: `window.TOKOH_V2=1; window.KAKI_BLENDER=1;`. `tools/lib.mjs` lalu menanam `assets/kaki/kaki-panjang.glb` (dan `kaki-pendek.glb` kalau ada) ke HTML episode.
- `char3D` (story-template) memanggil `YTChars3D.kakiGLB(THREE, C, gltf, SkeletonUtils.clone)` setelah GLB siap: tokoh bercelana panjang → `kaki_panjang`, celana pendek → `kaki_pendek` (kalau asetnya belum ada, kaki prosedural tetap dipakai).
- Tulang mengikuti sendi di `updateMatrixWorld` akar glTF (anak terakhir `C.hip`), jadi tidak perlu panggilan per frame. Grup `th/sh/ft` tetap ada → penjaga tanah, tembus, IK tidak berubah.
- Material dipetakan dari nama: `Celana, CelanaGelap, Sepatu, Sol, Kancing` (+ untuk celana pendek: `Kulit, Kaus, Strip` diambil dari `L.celana`).
- Cek: `node tools/baku/cek-kaki.cjs <folder> [look] [glb]` (jongkok, joging, sprint, merangkak, tiarap; samping & serong; cetak titik terendah kaki). Pratinjau bisa diputar: `node tools/cozyclay/galeri-mocap.mjs && node tools/baku/pratinjau.mjs` → `dist/kaki-blender.html`.
