// Setelan tangan untuk keluarga HELIKOPTER (heli.mjs). lewat = tidak dibuatkan resep bongkar, isinya alasan.
import { isiHeliUmum } from './heli.mjs';
export const KELOMPOK_HELI = ['Helikopter perintis', 'Helikopter pengintai dan latih', 'Helikopter laut', 'Helikopter angkut pasukan', 'Helikopter angkut berat', 'Helikopter serang', 'Rotor miring dan generasi baru'], TAMBAHAN_HELI = ['drone-heli-kapal-25'];
export const HELI = {
  'heli-layang-kapal-selam-42': { lewat: 'layang-layang rotor tanpa mesin dan tanpa badan: hanya rangka pipa dan kursi' },
  'heli-penyelamat-hidung-turbin-61': { y: 1.45 },
  'drone-heli-kapal-25': { tanpa: /^pemadam/ },
  'heli-angkut-dua-bilah-70': { tanpa: /^pemadam/ },
};
export const fungsiHeli = (st, o = HELI[st.kunci] || {}) => o.fungsi || isiHeliUmum;
/** 4 contoh paling beragam untuk halaman bongkar-contoh (--pilihan heli) */
export const PILIHAN_HELI = ['heli-latih-kain-44', 'heli-angkut-serbaguna-79', 'heli-angkut-rotor-ganda-06', 'heli-rotor-miring-07'];
/** baris otomatis: semua aset kelompok di atas, kecuali yang sudah punya resep sendiri (punya) atau dilewati */
export const barisHeli = (STOK, punya = new Set()) => STOK.filter(s => (KELOMPOK_HELI.includes(s.kelompok) || TAMBAHAN_HELI.includes(s.kunci)) && !punya.has(s.kunci) && !HELI[s.kunci]?.lewat).map(s => [s.kunci, fungsiHeli(s), HELI[s.kunci] || {}]);
