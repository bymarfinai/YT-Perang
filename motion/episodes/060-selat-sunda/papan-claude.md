# 060: papan versi Claude, 50 detik (Tahap 1, 31 Des 2026)

Dibuat dari nol; versi 060 lama tidak dibuka. Rencana per adegan, kamera, dan orang: `rencana.md`. Lanjutannya: `lanjut.md`.

- Permintaan user: "50 detik saja". Narator berhenti di "Flares." (140 kata, suara 47,5 detik, video sekitar 51 detik). Dua paragraf terakhir naskah tidak dipakai.
- Benda pengikat: peluru. Rak hampir kosong → peluru latihan → peluru terakhir → suar.
- Gambar pembuka (pengintai menatap gelap) dibalas gambar penutup (suar menerangi semua kapal yang mengurung).
- Gerak lambat satu kali: 35,0–36,7 detik, paling lambat 17%, normal lagi tepat di "and she's gone".
- Jumlah peluru yang tersisa tidak disebut angkanya, karena naskah tidak menyebutnya. Ikon peluru cuma gambaran.

## Jebakan yang ketemu di sini
- **Naskah disalin dari `narasi.txt`, jangan ditulis dari ingatan.** Kolom "Kalimat" di `rencana.md` sempat ditulis kira-kira, dan nomor kata `kt('=you', n)` ikut salah: adegan peta hilang dan gerak lambat mulai di "firing her", bukan "hit her". `cek-alur.py` tidak menangkapnya.
- `ukur-ruang.cjs` gagal kalau `mukaHidup` menyala (episode ini yang pertama memakainya). Sudah dibetulkan di alatnya.
- `raut: 'tegang'` terbaca seperti menyeringai, terutama waktu berkedip. Sudah diganti `stern` dan `worried`.
- Kamera `tungganLaras` tepat di ujung laras tidak melihat apinya: api keluar di belakang kamera. Taruh sekitar 16 m di depan moncong.
- Semburan torpedo dilihat dari depan haluan bertumpuk jadi satu. Dari samping depan baru terhitung empat.
- Efek sinar layar menyala kalau kamera menghadap searah bulan, lalu benda terang kecil (suar) meninggalkan garis titik-titik. Bukan bendanya yang salah: arah bulan di adegan itu digeser (`cahaya(..., paksa)`).
- Klip `oper_peluru_a`/`_b` itu rantai berjarak 1,6 m: satu peluru harus diteruskan lewat semua orang, bukan diulang dari orang pertama.
- Tangan berhenti beberapa cm sebelum bendanya padahal `raih` mengembalikan 0: ukur letak telapak di koordinat bendanya lewat `intip.sh --js`, dekatkan orangnya, lalu geser titiknya.
- Sesudah `ruang.json` berubah, `ukur-ruang.cjs` harus dijalankan UTUH (bukan `--adegan`), kalau tidak gerbang GAGAL.
