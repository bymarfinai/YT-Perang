# motion/: versi "Sejarah 3D Sinematik"

Proyek video seri *Opa Jenderal* bergaya **Sejarah 3D Sinematik**, dibuat dengan skill **motion-format** (berlisensi, milik user).
Repo ini publik, jadi **kode skill dan zip-nya tidak disimpan di sini**. Adegan disimpan sebagai *resep perubahan* (`scene.ed`, format `diff -e`) terhadap template skill, lalu dirakit ulang dari skill yang terpasang.

**Membuat atau merevisi episode: baca [`PANDUAN.md`](PANDUAN.md), satu-satunya panduan.** Peta repo: [`AGENTS.md`](../AGENTS.md).

| Berkas atau folder | Isi |
|---|---|
| `PANDUAN.md` | semua aturan: urutan kerja, adegan, sudut, orang, suara, ending, kartu skor, juri, pengecekan |
| `STATUS-NILAI.md` | keadaan dan nilai semua episode (juri tidak boleh membukanya) |
| `SUDUT.md` | sudut kamera khas yang sudah dipakai |
| `POLA-9.md`, `PUSTAKA-GERAK.md` | dibuat otomatis oleh alat, jangan disunting |
| `PANDUAN-PAPAN-CERITA.md` | untuk asisten lain (mis. ChatGPT) yang menyiapkan bahan episode |
| `episodes/`, `kit/`, `resep/`, `pustaka/`, `tools/` | resep adegan, kit bersama, resep kamera dan suasana, daftar aset, alat |
| `arsip/` | panduan lama sebelum disatukan 27 Des 2026; tidak berlaku, hanya rujukan catatan episode lama |

## Isi per episode (`episodes/NNN-nama/`)
| File | Isi |
|---|---|
| `scene.ed` + `resep.txt` | adegan (resep perubahan) + nama template dan sidik jari versinya |
| `rencana.md`, `papan-claude.md` | rencana adegan dan papan cerita |
| `tentara.json`, `glb.txt` | orang dan geraknya; aset yang dipakai |
| `sfx.py` (001–039: `sfx.mjs`) | resep efek suara |
| `juri/`, `skor*.json`, `jalan.json`, `tembus.json` | catatan juri, nilai, rencana revisi, catatan tembus |

Naskah, suara narator, dan waktu per kata ada di `episodes/NNN/` di akar repo; kalau ada `LEMBAR.md`, semuanya ditunjuk dari `LEMBAR.md` di folder itu.
