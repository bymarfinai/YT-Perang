# motion/ — versi "Sejarah 3D Sinematik" (skill motion-format)

Proyek video gaya **Sejarah 3D Sinematik** untuk seri *Opa Jenderal*, dibuat dengan skill **motion-format** (berlisensi, dibeli).
Repo ini publik, jadi **kode skill tidak disimpan di sini** — termasuk zip skill-nya (simpan zip milikmu sendiri, misalnya di Drive).
Adegan disimpan sebagai *resep perubahan* (`scene.ed`, format `diff -e`) terhadap template resep skill: isinya hanya baris buatan kita
dan nomor baris. `scene.html` dirakit ulang dari skill yang terpasang.

## Isi per episode (`episodes/NNN-nama/`)
| File | Isi |
|---|---|
| `scene.ed` + `resep.txt` | adegan (resep perubahan) + nama template & sidik jari versinya |
| `kata.js` | timing kata dari VO asli Tigor (`episodes/NNN/words.json`) |
| `naskah.md`, `gaya.md` | tabel adegan & lembar gaya |
| `sfx.mjs`, `assets/audio/sfx-NNN.mp3` | resep SFX dari synth seri (`engine/sfx.js`) + hasilnya |

VO tidak disalin: sumbernya tetap `episodes/NNN/voice.mp3`. Karakter seri diambil dari `engine/chars.js` + `engine/chars3d.js`.

## Alur (dari root repo)
```bash
unzip -o motion-format-v3.0.0.zip -d ~/.claude/skills/          # sekali per container, zip milikmu
motion/tools/siapkan.sh 007-pulau-run-manhattan                  # → output/mf/007-pulau-run-manhattan (dirakit)
python3 ~/.claude/skills/motion-format/scripts/mf.py potret output/mf/007-pulau-run-manhattan --t 1,5,9
python3 motion/tools/bangun-pub.py output/mf/007-pulau-run-manhattan output/pub/007.html   # pratinjau mandiri
motion/tools/simpan.sh 007-pulau-run-manhattan                    # simpan balik ke motion/ sebelum commit
```

## Status
| Episode | Status | Pratinjau |
|---|---|---|
| 007 Pulau Run ⇄ Manhattan | versi penuh + karakter seri (uji); SFX perlu dirapikan | artefak claude.ai (privat) |
| 001 Czech Hedgehog | versi penuh, aset di-upgrade; adegan `munchen` akan diganti | artefak claude.ai (privat) |
| 002 Ghost Army | versi penuh; aset & kamera perlu dikerjakan ulang | artefak claude.ai (privat) |

**Asisten lain (mis. ChatGPT)** yang menyiapkan bahan episode: baca [`PANDUAN-PAPAN-CERITA.md`](PANDUAN-PAPAN-CERITA.md) (papan cerita, naskah, aset, SFX; perakitan & render tetap di sesi Claude).

**Peta repo (branch, alat, status, karakter wajib TOKOH_V2): [`AGENTS.md`](../AGENTS.md) di root.** Lalu **mulai dari [`SERAH-TERIMA.md`](SERAH-TERIMA.md)**: aturan, pelajaran batch 1, alur kerja "aset dulu", pustaka aset, dan pekerjaan tertunda.
Kit buatan kita (boleh di-commit): `motion/kit/` (meja, tokoh, vegetasi, kendaraan). Chromium cloud untuk `mf.py`: `motion/tools/chrome-cloud.sh`.
