# Eksperimen Baku (Blender headless) — kaki tokoh

Status: **eksperimen, belum dipakai engine.** Membandingkan kaki prosedural `chars3d.js` dengan kaki buatan Blender (satu mesh halus ber-rig).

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
