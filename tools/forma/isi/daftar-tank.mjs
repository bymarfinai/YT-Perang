// Setelan tangan untuk keluarga RANTAI (isiRantai di tank.mjs). Yang tidak tercantum di sini jadi otomatis sepenuhnya.
// lewat = tidak dibuatkan resep bongkar, isinya alasan. Pilihan lain: lihat kepala isiRantai (sifat, dasar, berongga, mesinDi, belah, …).
import { isiRantai } from './tank.mjs';
/** kelompok stok yang semua anggotanya memakai isiRantai */
export const KELOMPOK = ['Tank Perang Dunia I', 'Tank antarperang', 'Tank Perang Dunia II', 'Penghancur tank dan meriam serbu', 'Tank Perang Dingin', 'Tank modern', 'Tank generasi terbaru', 'Kendaraan tempur infanteri', 'Pengangkut pasukan berantai', 'Kendaraan teknik dan robot rantai'];
/** 12 yang paling beragam untuk halaman contoh (bongkar-contoh.mjs --pilihan tank) */
export const PILIHAN = ['tank-ringan-menara-17', 'tank-kotak-18', 'tank-lima-menara-35', 'tank-miring-menara-besar-44', 'tank-sedang-rantai-lebar-44', 'penghancur-tank-miring-44', 'tank-menara-ayun-52', 'tank-bundar-dada-tebal-89', 'tank-mesin-depan-79', 'tank-tanpa-menara-67', 'kendaraan-tempur-kucing-18', 'tank-kapsul-awak-15'];
export const TANK = {
  'peledak-kendali-kabel-42': { lewat: 'robot mungil tanpa ruang awak; badannya hanya setinggi lutut' },
  'robot-gendong-rantai-19': { lewat: 'robot gendong: dek terbuka di antara dua kotak rantai, tidak punya ruang dalam' },
  'tank-kasemat-belakang-18': { belah: -.5, dasar: /^(lambung|rumah)$/ },
  'meriam-serbu-laras-panjang-44': { berongga: true, panggung: [1.12, -.6, 2.7] },
  'tank-pengintai-mungil-33': { m: 'b4' },
  'tank-seng-gelombang-41': { mesinDi: 'd' },
  'meriam-terjun-terbuka-51': { mesinDi: 'd', tinggi: .55, batas: .35 },
  'tank-cepat-37': { tanpa: /^tangkir$/ },
};
/** baris daftar untuk semua anggota keluarga di stok, kecuali yang dilewati atau sudah punya baris sendiri (punya: Set kunci) */
export const barisTank = (STOK, punya = new Set()) => STOK.filter(s => KELOMPOK.includes(s.kelompok) && !punya.has(s.kunci) && !TANK[s.kunci]?.lewat).map(s => [s.kunci, isiRantai, TANK[s.kunci]]);
