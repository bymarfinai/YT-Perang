# qa/: catatan QA yang dikurasi

Satu folder per episode: `qa/eps<NNN>/`. Isi bakunya:

| File | Isi |
|---|---|
| `ASET-<NNN>.md` | referensi foto, ciri yang terlihat vs perkiraan, inventaris aset |
| `QA-TEKNIS.md` | hasil strict Sculta, source reproducible, loader asli |
| `PREVIEW.md` | gambar preview aset (dari `qa/forma/`) dengan tautan GLB/sumber |
| `REVISI.md` | catatan review/revisi aset episode itu |
| `BUILD.md`, subfolder gambar | bila perlu |

Folder lain:
- `qa/forma/`: render preview per aset dari `tools/forma-build.mjs`. Yang sudah di-commit tetap dilacak; render baru tidak otomatis ikut (lihat `.gitignore`).
- Hasil otomatis alat QA engine A (`qa/<NNN-slug>/`, `qa/props/`, `qa/motion.json`) tidak di-commit.

Beberapa folder lama memakai nama sendiri (mis. `eps024/ASET-LENGKAP.md`); dibiarkan supaya tautan tidak putus.
