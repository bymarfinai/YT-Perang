// Setelan tangan untuk keluarga RODA dan meriam gerak (roda.mjs, tank.mjs). Yang tidak tercantum di sini jadi otomatis sepenuhnya.
// lewat = tidak dibuatkan resep bongkar, isinya alasan.
import { isiRantai } from './tank.mjs';
import { Ukur } from './ukur.mjs';
import { isiPanserRoda, isiTruk, isiKereta } from './roda.mjs';
const L1 = 'rangka terbuka: mesinnya sudah kelihatan dari luar, tidak ada ruang di dalam', L2 = 'sepeda, tidak bermesin dan tidak punya ruang', L3 = 'alas atau rangka pipa terbuka: mesinnya sudah kelihatan, tidak ada badan tertutup', BAK = /^(lambung_bawah|hidung|badan_depan|geladak_mesin)(_b?\d+)*$/, BAK2 = /^(lambung_bawah|lambung|hidung|rumah_sopir|kabin_sopir)((_loreng)?(_?b?\d+)*)$/;
const PANSER = ['Mobil lapis baja lama', 'Kendaraan intai lapis baja', 'Panser Perang Dingin', 'Panser bermeriam', 'Kendaraan antiranjau', 'Mobil taktis lapis baja ringan', 'Panser angkut pasukan'];
const TRUK = ['Jip & mobil lapangan', 'Pikap & buggy bersenjata', 'Truk angkut lama', 'Truk angkut modern', 'Pengangkut berat & traktor', 'Kendaraan berat & penarik', 'Truk khusus', 'Meriam gerak di atas truk dan panser', 'Motor & sepeda lapangan', 'Zeni & jihandak', 'Kereta lapis baja'];
const RANTAI = ['Howitzer gerak beratap, roda rantai', 'Meriam gerak terbuka, roda rantai', 'Meriam gerak Perang Dunia II', 'Mortir gerak'];
export const KELOMPOK_RODA = [...PANSER, ...TRUK, ...RANTAI];
export const RODA = {
  'motor-kurir-amerika-42': { lewat: L1 }, 'motor-kurir-inggris-42': { lewat: L1 }, 'motor-lipat-payung-42': { lewat: L1 }, 'motor-sespan-jerman-41': { lewat: L1 }, 'motor-sespan-timur-57': { lewat: L1 }, 'motor-trail-militer': { lewat: L1 }, 'motor-roda-empat-08': { lewat: L1 },
  'sepeda-infanteri-jepang-41': { lewat: L2 }, 'sepeda-lipat-payung-42': { lewat: L2 }, 'gerobak-motor-amerika-57': { lewat: L3 }, 'mobil-lapangan-mungil-59': { lewat: L3 }, 'buggy-gurun-91': { lewat: L3 },
  'mobil-lapangan-austria-71': { lewat: 'bak terbuka: mesinnya di bawah lantai di antara dua kursi, dan ruang itu tidak ada di modelnya' },
  'howitzer-gerak-mimbar-42': { dasar: BAK, pasukan: false }, 'howitzer-gerak-kanada-43': { dasar: BAK, pasukan: false },
  'howitzer-gerak-ringan-43': { dasar: BAK2 },
  'meriam-gerak-amerika-45': { dasar: BAK2 }, 'meriam-gerak-amerika-42': { dasar: BAK2 }, 'howitzer-gerak-berat-43': { dasar: BAK2 }, 'howitzer-gerak-kotak-42': { dasar: BAK2 }, 'meriam-gerak-ringan-42': { dasar: BAK2 }, 'meriam-serbu-berat-44': { dasar: BAK2 },
  'meriam-gerak-raksasa-75': { b: 't' }, 'howitzer-gerak-israel-00': { b: 't' }, 'panser-mortir-05': { fn: isiPanserRoda }, 'panser-mortir-menara-17': { fn: isiPanserRoda }, 'mortir-beroda-timur-05': { fn: isiPanserRoda }, 'howitzer-beroda-jerman-14': { fn: isiPanserRoda }, 'howitzer-beroda-timur-09': { fn: isiPanserRoda }, 'meriam-beroda-afrika-87': { fn: isiPanserRoda }, 'meriam-panser-irak-89': { fn: isiPanserRoda },
  'mortir-truk-rusia-20': { fn: isiTruk }, 'mortir-jip-spanyol-10': { fn: isiTruk },
  'motor-setengah-rantai-41': { m: 'b4', dasar: /^badan(_b?\d+)*$/, mesinZ: .1, item: { f: { pakai: 'rodaban', urai: [0, 0, 1.2] } } },
  'panser-tempur-afrika-76': { b: 'b' }, 'panser-intai-prancis-51': { b: 't', mesinP: [0, 0, 0], tengah: true },
  'jip-jepang-36': { item: { mesin: { nama: 'Mesin kecil', info: 'Dua silinder, cukup didinginkan angin.' } } }, 'mobil-van-lapangan-soviet-65': { m: 'b4', besar: .7 },
  'gerbong-pasukan-lapis-baja-42': { fn: isiKereta, penuh: true }, 'gerbong-meriam-lapis-baja-42': { fn: isiKereta }, 'lokomotif-lapis-baja-42': { fn: isiKereta, ketel: 4 },
  'pikap-rudal-gurun-87': { jokBaru: true, barisJok: 1 }, 'jip-ambulans-amerika-85': { boks: 'ambulans', item: { usungan: { urai: [0, 3.0, -.3], urut: 3 }, petiobat: { urai: [0, 2.2, -.3], urut: 4 } } },
  'kendaraan-antiranjau-afrika-78': { belah: .12 },
  'jip-indonesia-20': { tanpa: /^radio$/ },
  'robot-jihandak-05': { lewat: 'robot jihandak setinggi lutut: badannya cuma kotak pipih, tidak ada ruang untuk isi' }, 'robot-angkut-roda-delapan-18': { fn: isiPanserRoda, robot: true },
};
/** meriam gerak beroda rantai: dirakit seperti tank, tetapi mesinnya sering di depan atau tengah. Letaknya dibaca dari kisi aset */
export function isiMeriamGerak(st, o = {}) { const u = new Ukur(st.kunci), K = u.S.filter(q => /kisi/.test(q.nm) && !/^r_/.test(q.nm)), H = u.kotak(u.S.filter(q => /^lambung|^badan|^hidung|^geladak/.test(q.nm))); let w = 0, z = 0; for (const q of K) { const l = (q.mx[0] - q.mn[0]) * (q.mx[2] - q.mn[2]) + 1e-3; w += l; z += l * (q.mn[2] + q.mx[2]) / 2; } const f = w ? (z / w - H.mn[2]) / H.u[2] : 0; return isiRantai(st, { b: f > .66 ? 'd' : f > .42 ? 't' : 'b', ...o }); }
// jenis mesin meriam gerak yang diketahui berbeda dari tebakan menurut zaman (bintang, datar, segaris, V); bentuk umum saja
for (const [m, daftar] of Object.entries({ bintang: 'howitzer-gerak-mimbar-42 howitzer-gerak-kanada-43 meriam-gerak-amerika-42 meriam-gerak-amerika-45', datar: 'howitzer-gerak-amerika-52 howitzer-gerak-amerika-53 howitzer-gerak-prancis-58 howitzer-gerak-prancis-62 howitzer-gerak-prancis-79', l6: 'howitzer-gerak-kotak-42 howitzer-gerak-ringan-43 meriam-gerak-ringan-42 meriam-gerak-swedia-67 howitzer-gerak-inggris-65 meriam-tanpa-tolak-enam-55', v8: 'howitzer-gerak-amerika-45 howitzer-gerak-berat-amerika-45 howitzer-gerak-laras-panjang-jerman-90', v12: 'howitzer-gerak-rusia-89 howitzer-gerak-rusia-15 howitzer-gerak-soviet-71 meriam-gerak-terbuka-75 mortir-gerak-raksasa-72 meriam-gerak-raksasa-75 meriam-gerak-korea-utara-78' })) for (const k of daftar.split(' ')) RODA[k] = { m, ...RODA[k] };
export const fungsiRoda = s => RODA[s.kunci]?.fn || (PANSER.includes(s.kelompok) ? isiPanserRoda : TRUK.includes(s.kelompok) ? isiTruk : isiMeriamGerak);
/** 12 contoh paling beragam untuk halaman bongkar-contoh (--pilihan roda) */
export const PILIHAN_RODA = ['jip-jerman-40', 'truk-angkut-42', 'panser-intai-prancis-51', 'panser-angkut-80', 'kendaraan-antiranjau-afrika-08', 'mobil-taktis-indonesia-14', 'howitzer-gerak-korea-99', 'meriam-beroda-ceko-81', 'truk-berat-82', 'truk-komando-95', 'traktor-meriam-38', 'lokomotif-lapis-baja-42'];
/** baris otomatis: semua aset kelompok di atas, kecuali yang sudah punya resep sendiri (punya) atau dilewati */
export const barisRoda = (STOK, punya = new Set()) => STOK.filter(s => KELOMPOK_RODA.includes(s.kelompok) && !punya.has(s.kunci) && !RODA[s.kunci]?.lewat).map(s => [s.kunci, fungsiRoda(s), RODA[s.kunci] || {}]);
