# 063: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Dibuat dari nol; versi 063 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator berhenti di "Then one of your engines catches fire." (kata ke-131), menggantung. Titik berhenti ini pilihan Claude; user menyuruh lanjut tanpa mengubahnya. Naskah lengkap: `docs/NASKAH-063-070.md`.
- Benda pengikat: pengukur "HIS FUEL" yang menyusut sampai kosong tepat di "engines". Tanpa angka, karena tidak ada di naskah.
- Pembuka (bensin menyembur dari perut jet Aman, jet Pardo mendekat dari belakang) dibalas penutup dari tempat yang sama: kait tersambung, mesin Pardo terbakar.
- Warna: biru siang = masih terbang, sore emas = mesin mati dan didorong.

## Jebakan yang ketemu di sini
- Titik kamera `rel()` di jalur udara adalah titik dunia. Kalau maksudnya ruang jet, bungkus dengan `L(AMN, …)`; tanpa itu kamera jatuh ke tanah.
- Benda yang dipindah induk (kokpit dipakai Pardo lalu Aman) harus dipindah di `BIDIK`, bukan di `dunia`: resep kamera membaca letaknya lebih dulu.
- `lempar('kaca', …)`: ukuran serpihan diatur `s`, bukan `skala` (itu untuk selongsong). Dekat kamera pakai sekitar .012.
- Senapan pasukan stok perlu `senapan-tripo` di `glb.txt`; tanpa itu tangannya kosong dan hanya muncul peringatan.
- `kt('=do')` menangkap "do" yang pertama; kata yang berulang wajib diberi nomor.
- `ukur-ruang.cjs` dulu gagal untuk episode ber-`mukaHidup`; sudah dibetulkan di alatnya.

## Tahap 2 (31 Des 2026)
- Suara: narator 12,1 dB di atas efek (median; patokan sekitar 14), 3 dari 131 kata di bawah efek, tidak pecah. Bunyi baru `jet`, `kokpit_jet`, `turbin_mati`, `besi_ke_kaca` di `racikan.py`, belum dinilai user.
- Kokang senapan di adegan 3 dipindah ke sela kata; bunyi yang bareng kata "here," menutup narator.
- Cek KAKU menghitung kepala dan tangan relatif ke badan, jadi badan yang condong (`condong`) tidak terhitung. Di adegan 16 kepala Pardo mundur 17 cm tapi tetap tercatat 1,3 cm.
- Kaca depan dari luar: kamera rendah menutup mata oleh rangka kaca, kamera samping penuh menutup kait. Yang dipakai: serong .55 dengan jarak .95.
- Hutan, awan, ledakan antipesawat, jejak, dan nyala nosel dipanen ke `motion/kit/udara.js`.

## Revisi 1 (31 Des 2026, user: "betulin yg lemah")
- 4: kamera pindah dari mata pilot ke balik bahu Pardo; helmnya di layar, ekor jet Aman menggantung di atasnya.
- 5: sesudah judul, kamera menukik sampai kanopi Pardo memenuhi layar. Jet hijau di atas hutan hijau dari jauh terbaca sama oleh alat dan mata.
- 8: lingkaran jangkauan bensin. Awalnya menyentuh tanker, lalu menyusut dan berhenti tepat di silang. Jari-jari lingkaran ini gambaran, bukan angka dari sumber.
- 16: tangan kiri Pardo terangkat melindungi muka (`lindung`), tetap berwaktu gerak lambat.
- Suara tidak diubah.
