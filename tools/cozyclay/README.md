# tools/cozyclay — gerak tokoh dari CozyClay

[CozyClay](https://github.com/HaD0Yun/CozyClay) (AGPL-3.0) dipakai sebagai **alat panggang gerak**. Kodenya tidak disimpan di repo ini.
Yang disimpan hanya spec gerak kita (`assets/gerak/src/*.json`) dan hasil panggangnya (`assets/gerak/*.json`, berupa data sudut sendi).

## Alur

```bash
git clone --depth 1 https://github.com/HaD0Yun/CozyClay /home/user/had0yun/cozyclay   # sekali per container
COZYCLAY_DIR=/home/user/had0yun/cozyclay node tools/cozyclay/bake.mjs opa-masuk-tunjuk  # spec → compile + QA CozyClay → retarget
node tools/cozyclay/banding.mjs opa-masuk-tunjuk                                       # dist/gerak-banding-*.html (lama | CozyClay)
```

- `bake.mjs` berhenti kalau QA CozyClay (POP/SLIDE/FLOAT/REACH/…) belum bersih. Ikuti `hint` yang dicetak, lalu ubah spec.
- Retarget: posisi 65 tulang X Bot diubah jadi sudut Euler rig `engine/chars3d.js`. Cek FK ulang dengan selisih arah ruas ≤ 5°.
  Akar diskalakan dengan rasio panjang kaki (Opa 0,53 m vs X Bot 0,89 m), jadi telapak tidak meluncur.
- Arah jalan harus tetap dalam ±0,62 rad dari kamera, karena wajah berupa gambar dan engine membatasi arah hadap. Di luar batas itu telapak akan meluncur.
- Spec: `spec` = `cozyclay.motion-spec.v1`. Jalankan `node describe` CozyClay untuk melihat kanal (`hand_r`, `elbow_r`, `armw_r`, …).
  `tangan` = bentuk tangan per frame (`handL`/`handR` engine; `handL` = tangan kanan tokoh = kiri layar).
- Di engine: `YTChars3D.clip(data)` → `K = f(t)`, lalu `C.pose({..., clip: K})`. Tanpa `clip`, episode lama tidak berubah (gerbang 001 tetap 4/4).
