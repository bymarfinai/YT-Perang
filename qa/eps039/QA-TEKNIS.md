# 039 — cek teknis (25 Des 2026)
- Kompilasi strict 4/4 lulus; `cek-kedip` 0,00–0,01%; `cek-melar` 0,0% untuk keempat aset merpati.
- `uji-gerak.cjs` untuk 10 gerak yang dipakai: 10/10 lulus (diuji pada satu tentara galeri, bukan tiap orang).
- Potret di semua 19 adegan: tanpa error halaman. Pratinjau di browser: tanpa error.
- 027 dipotret ulang sesudah perubahan `motion/kit/forma.js`: tanpa error, tampilannya wajar. Episode lain belum dicek ulang.
- **Kotak hitam pada senapan (sudah dibetulkan):** `senapan-tripo.glb` menyimpan data berselang-seling dengan normal bilangan bulat; `formaDandani` membacanya salah. Sekarang lewat `formaPolos()`.
- Belum diuji di HP. Berkas pratinjau ±49 MB (3 berkas), jadi muat pertama bisa lama.
- **VO asli:** Vincent - Cinematic Documentary (`qFd2mgmhi6tfhHlbdHsN`), `eleven_v4`, 1 take, 67,2 dtk, 997 kredit. Waktu kata dari `motion/tools/sejajar-vo.py`: 183/183 kata cocok dengan naskah.
- 25 potret di 19 adegan sesudah VO terpasang: tanpa error. Volume efek 0,6 supaya tidak menutupi narator.
- Diukur dengan alat, belum didengarkan manusia: nada dan pengucapan narator menunggu user.
