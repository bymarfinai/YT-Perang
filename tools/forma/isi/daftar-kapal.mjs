// Setelan tangan untuk keluarga KAPAL (kapal.mjs). lewat = tidak dibuatkan resep bongkar, isinya alasan.
import { isiSelamUmum, isiKapalUmum } from './kapal.mjs';
export const KAPAL = {
  'kapal-terbang-rendah-rudal-87': { tanpa: /^(mesin|mkemudi)$/ },
  'perahu-karet-serbu-85': { lewat: 'perahu karet terbuka, tidak ada ruang tertutup' }, 'kayak-lipat-komando-54': { lewat: 'kayak kain terbuka, tidak ada mesin' },
  'kapal-pendarat-infantri-titian-43': { kendaraan: false }, 'tongkang-jembatan-pantai-25': { kendaraan: false }, 'tongkang-dermaga-delapan-kaki-25': { kendaraan: false },
  'kapal-meriam-sungai-13': { zaman: 'uap' }, 'fregat-konvoi-sungai-42': { zaman: 'uap' }, 'korvet-konvoi-40': { zaman: 'uap' }, 'penyapu-ranjau-menyamar-pulau-42': { zaman: 'uap' },
  'kapal-induk-perintis-tiga-cerobong-22': { sel: .17 },
  'kapal-rumah-sakit-dermaga-22': { kendaraan: false },
  'kapal-cepat-trimaran-21': { vmin: .004 },
  'kapal-slup-satu-tiang-40': { lbmin: 1 }, 'kapal-selam-engkol-tangan-63': { tanpa: /^(motor|baterai|elektronik)$/, dayung: true }, /* Hunley diputar tangan */
  'dermaga-apung-empat-kaki-44': { lewat: 'ponton dermaga: kotak apung kosong, bukan kapal' },
  'drone-selam-kecil-01': { alas: true }, 'drone-selam-tiang-kamera-23': { bukan: /^kereta/ }, 'drone-selam-pari-24': { alas: true, lebar: .3, R: .62 },
};
// jenis tenaga yang diketahui berbeda dari tebakan menurut tahun dan panjang
for (const [zaman, daftar] of Object.entries({ gas: 'kapal-perusak-cerobong-berpasangan-62 fregat-kotak-rudal-70 kapal-perusak-dua-bola-radar-75 kapal-perusak-kotak-besar-75 kapal-perusak-telinga-kelinci-72 penjelajah-antiselam-cerobong-besar-73 fregat-kotak-panjang-77 fregat-kubah-putih-dua-cerobong-75', ketel: 'kapal-perusak-antikapal-80 kapal-perusak-dua-tiang-cerobong-geser-80 kapal-induk-ski-90 kapal-induk-ski-19 kapal-induk-pulau-raksasa-13 kapal-induk-katapel-24 kapal-serbu-besar-89 kapal-induk-pulau-besar-82' })) for (const k of daftar.split(' ')) KAPAL[k] = { zaman, ...KAPAL[k] };
export const selam = st => /^(kapal|drone)-selam|^torpedo-(berawak|tunggang)|^kendaraan-penyelam|^batiskaf/.test(st.kunci);
export const fungsiKapal = (st, o = KAPAL[st.kunci] || {}) => o.fungsi || (selam(st) ? isiSelamUmum : isiKapalUmum);
/** 'Ruang dalam kapal' (12 aset) sengaja tidak masuk: isinya memang sudah pemandangan bagian dalam */
export const KELOMPOK_KAPAL = ['Kapal dayung dan layar kuno', 'Kapal layar meriam dan kapal besi', 'Kapal perang 1900–1918', 'Kapal tempur dan penjelajah', 'Penjelajah dan perusak Perang Dingin', 'Kapal perusak modern', 'Fregat dan korvet Perang Dingin', 'Fregat modern', 'Korvet dan kapal pesisir modern', 'Kapal cepat modern', 'Kapal cepat dan patroli Perang Dingin', 'Kapal patroli dan pembantu modern', 'Kapal serbu dan pendarat modern', 'Kapal bantalan udara dan perahu serbu', 'Kapal selam Perang Dingin', 'Kapal selam modern', 'Kapal tanpa awak', 'Kapal induk', 'Kapal perusak dan pengawal', 'Kapal selam lama', 'Kapal pendarat dan pembantu', 'Kapal induk Perang Dingin', 'Kapal induk modern', 'Kapal cepat dan patroli'];
/** 8 contoh paling beragam untuk halaman bongkar-contoh (--pilihan kapal) */
export const PILIHAN_KAPAL = ['kapal-tempur-raksasa-41', 'kapal-induk-hanggar-38', 'kapal-selam-balistik-punggung-tinggi-84', 'fregat-nusantara-besar-25', 'kapal-pendarat-dermaga-07', 'kapal-torpedo-kayu-43', 'fregat-layar-97', 'kapal-dayung-tiga-tingkat-48'];
/** baris otomatis: semua aset kelompok di atas, kecuali yang sudah punya resep sendiri (punya) atau dilewati */
export const barisKapal = (STOK, punya = new Set()) => STOK.filter(s => KELOMPOK_KAPAL.includes(s.kelompok) && !punya.has(s.kunci) && !KAPAL[s.kunci]?.lewat).map(s => [s.kunci, fungsiKapal(s), KAPAL[s.kunci] || {}]);
