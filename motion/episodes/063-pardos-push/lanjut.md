# 063 Pardo's Push: selesai dengan revisi 1, digabung ke `main` (1 Jan 2027, permintaan user)

Branch `claude/zealous-ritchie-g0mdx5`. 50 detik, 18 adegan. Pratinjau 1 (privat): https://claude.ai/artifact/DP1Zm3qqvuVoUaN5YsmXWj. Revisi hanya kalau user meminta.
Container baru: PANDUAN §1, `motion/tools/siapkan.sh 063-pardos-push`, `python3 motion/tools/ep-urai.py 063-pardos-push`.

## Sudah jadi
- 18 adegan bentuk kasar di `scene.ed`; suara Kokoro `am_michael` (46,6 dtk) dan waktu per kata.
- Ukur ruang 15/15 muat, NEMBUS 0, 19 tangan yang kelihatan semuanya menyentuh bendanya. Gerak lambat 42,3–44,5 dtk, paling lambat 17%, normal lagi tepat di ledakan mesin.

## Ukuran
- Semua orang: badan 100%, `tinggi: 1.68`. Kokpit rinci `setir {z -.042, y .14}`, versi jet luar `setir {z 4.647, y 1.75}`, kursi belakang `jagaB {z 2.915, y 1.79}`.
- Di jet luar bagian `konsol*`, `kursi_tuas*`, `kursi_bak*` disembunyikan (menembus badan). Asetnya tidak diubah.
- Kait menempel di kaca: jet Pardo di `TEMPEL` (0, −2,865, −13,50) dari jet Aman. Kalau angka ini diubah, kait lepas dari kaca.

## Tahap 2
- Pratinjau 1: GAGAL 0, LEMAH 5. **Revisi 1** (https://claude.ai/artifact/FDq8dEd7Sae6kofCy1365e) membetulkan kelimanya atas permintaan user: GAGAL 0, LEMAH 0. Rincian di `papan-claude.md`.
- Lembar gerak dilihat untuk adegan 9, 12, 13, 14, 17, 18; yang lain dilihat lewat potret.
- Belum: MP4 (hanya kalau diminta), didengar telinga manusia.

## Gerak yang kurang
Tidak ada. Duduk menyetir, menoleh, memegang tongkat dan tuas, dan membidik semuanya dari library.

## Dipanen
`motion/kit/udara.js` (hutan dari udara, awan, ledakan antipesawat, jejak, nyala nosel) dan empat bunyi di `motion/kit/racikan.py`. Belum dinilai user. Episode ini sendiri tetap memakai kode aslinya di `scene.ed`.
