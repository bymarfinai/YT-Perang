# 055 · "Snuffy" Smith: 37 DETIK SISANYA

34 detik pertama **disetujui user (27 Des 2026)** ("pratinjau ok"). Sekarang lanjut dari "So he picks up the boxes," sampai akhir naskah.
Aturannya `motion/PANDUAN.md`; catatan khusus di `LEMBAR.md` tetap berlaku, kecuali yang ditulis di sini.
Pratinjau yang disetujui: https://claude.ai/artifact/SH2RRaR3k3aFvujfGhYRrU (privat). Jangan ditimpa; pratinjau baru = artefak baru.

## Cara menyambung: satu episode, satu berkas adegan
- Dikerjakan di episode yang sama (`055-snuffy-smith`), supaya hasil akhirnya satu video utuh sekitar 73 detik. Branch `claude/eps-055-lanjutan`, dimulai dari `claude/eps-055-dua-tahap` (belum digabung ke `main`).
- Narator penuh sudah ada dan 89 kata pertamanya persis sama waktunya dengan yang disetujui. Langkah pertama: jadikan `voice-penuh.mp3`, `words-penuh.json`, dan `narasi-penuh.txt` sebagai `voice.mp3`, `words.json`, dan `narasi.txt`. Jangan membuat narator baru.
- **Sepuluh adegan pertama dikunci**: gambar, gerak, dan waktunya tidak diubah. Satu-satunya yang berubah: adegan 10 (peluru meletus) dulu punya ekor diam sekitar 3,5 detik sesudah "off."; sekarang dipotong supaya "So he picks up" (30,8 di suara, +0,4 di layar) langsung masuk adegan baru. Sesudah narator diganti, potret beberapa detik adegan lama dan bandingkan supaya yakin tidak berubah.
- Dunia, tokoh, api, dan fungsi bantu di `scene.ed` dipakai lagi. Baca `motion/episodes/055-snuffy-smith/lanjut.md` dulu, terutama bagian pelajaran teknis dan gerak yang sudah dipakai.
- Gerbang cukup untuk adegan baru lewat `--adegan`, lalu sekali penuh di akhir Tahap 2.

## Potongan ini
| Detik suara | Naskah |
|---|---|
| 30,8–36,9 | So he picks up the boxes, and he throws them out through the holes in the side. |
| 37,8–45,4 | And the fighters keep coming. So he shoots, he runs back to the fire, and he does it all over again. For almost ninety minutes. |
| 46,2–52,6 | At the end he's got nothing left, so he's beating it with his hands. And, yeah, at one point, he pees on it. |
| 53,1–62,5 | And it goes out. They make it to England, they touch down, and the plane breaks in half. Everyone still on board is alive. The three who jumped are never found. |
| 63,4–69,0 | When they came to give him the Medal of Honor, he was in the kitchen, being punished for showing up late. |

- **Gerak lambat ADA di potongan ini**: jeda narator 31,9–34,6, sesudah "boxes,". Ikuti PANDUAN §9; pesan alat `GERAK LAMBAT: TIDAK ADA` tidak boleh diabaikan lagi.
- Papan awal, aset, dan fakta: `docs/NASKAH-053-059.md` bagian 055 (baris 5–9) dan `qa/eps055/ASET-055.md`. Papannya cuma bahan, pilih ulang menurut PANDUAN §5.
- "Pees on it": dari belakang, siluet, asap. Tidak ada yang diperlihatkan.
- Ending ikut PANDUAN §11: dapur, tanpa medali berlambang, tanpa bendera.
- Jangan membuka atau menyalin branch 055 yang lama (daftarnya di `LEMBAR.md`).

## Ongkos sebagai patokan
34 detik pertama: Tahap 1 $9,28, Tahap 2 $5,37. Catat ongkos potongan ini sebagai baris sendiri di `motion/STATUS-NILAI.md`.
