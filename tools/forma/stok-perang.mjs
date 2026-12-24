// Daftar stok aset perang (non-karakter): nama, kelompok, poros part, dan batas gerak yang sudah dilihat.
// Dipakai halaman gudang (tools/forma/gudang-aset.mjs) dan boleh disalin ke opsi formaAktor saat merakit adegan:
//   const s = STOK.find(x => x.kunci === 'jip-40'); formaAktor(s.kunci, { halus: s.halus, kotor: s.kotor, poros: s.poros, anak: s.anak })
// gerak: { idPart: [sumbu, dari, sampai] }; sumbu x|y|z = rotasi (radian), px|py|pz = geser (meter). 'roda' = putar semua roda; ['lepas'] = part disembunyikan selama bergerak (palang gerbang).
// orang: [x, z, y mulai, arah] = tentara pembanding di halaman gudang berdiri di dalam benda, bukan di sampingnya.
// buka: part yang disembunyikan untuk tampilan potong; titik: tempat duduk/berdiri/kamera di dalam (koordinat engine). isi: kunci berkas interior → formaAktor(s.kunci, { …, isi: s.isi }).
import fs from 'node:fs';
import * as KD from './kit-kendaraan-perang.mjs';
import * as MD from './kit-medan-perang.mjs';
import * as KP from './kit-kamp-perang.mjs';

const gabung = n => Object.assign({}, KD[n], MD[n], KP[n]), POROS = gabung('PERANG_POROS'), ANAK = gabung('PERANG_ANAK'), TITIK = gabung('TITIK'), BUKA = gabung('BUKA'), ISI = gabung('ISI');
const adaGlb = k => fs.existsSync(new URL(`../../assets/forma/${k}.glb`, import.meta.url));
const isiDari = k => [ISI[k], k + '-isi', k + '-dalam'].find(i => typeof i === 'string' && adaGlb(i) && !DAFTAR['Parit & rintangan'][i]);
const TANK = { menara: ['y', -.7, .7], laras: ['x', -.28, .04] };
const RODA = 'roda';
// Gaya duduk per kursi (YTGerakLapis.duduk): nama di DUDUK, atau { lantai, maju, … } dalam meter. Jok yang tidak disebut = 'kursi' (lantai ±42 cm di bawah jok).
// Masuk ke titik.duduk[i][5]; di adegan: GL.duduk(R, titik[5] || 'kursi', titik[1]).
const setir = (dy, dz, r) => [r + .02, dy + .03, dz - .07], rendah = { lantai: .33, maju: .42 }, sel = 'selonjor';
const GAYA = {
  'tank-sedang-44': { sopir: { lantai: .2, maju: .45, dongak: .15, buka: .12, lutut: [.12, 1, .2] }, 'penembak depan': 'lesehan' },
  'tank-miring-43': { sopir: sel, 'penembak depan': sel }, 'tank-ringan-42': { sopir: sel, 'penembak depan': sel }, 'panser-roda': { sopir: sel, 'pembantu sopir': sel },
  'tank-berat-43': { sopir: { lantai: .08, maju: .57, buka: .13, dongak: .5, lutut: [.15, 1, 0] }, 'penembak depan': { lantai: .08, maju: .57, buka: .13, dongak: .5, lutut: [.15, 1, 0] } },
  'tank-parit-17': { sopir: { lantai: .4, maju: .2 }, 'penembak kanan': rendah, 'penembak kiri': rendah, mekanik: { lantai: .32, maju: .1 } },
  'setengah-rantai': { sopir: { lantai: .29, maju: .33, tangan: setir(.38, .33, .21) }, 'pembantu sopir': { lantai: .29, maju: .33 } },
  'jip-40': { sopir: { lantai: .28, maju: .25, tangan: setir(.36, .33, .2) }, 'penumpang depan': { lantai: .28, maju: .25 }, 'penumpang belakang': { lantai: .3, maju: .4 } },
  'truk-militer-kanvas': { sopir: { tangan: setir(.34, .345, .19) } }, 'ambulans-lapangan': { sopir: { tangan: setir(.325, .41, .19) } },
  'motor-gandeng': { pengemudi: 'motor', pembonceng: 'bonceng', 'penumpang sespan': { lantai: .19, maju: .36, buka: .1, lutut: [.1, 1, .3] } },
};
const gayakan = (k, T) => GAYA[k] && T.duduk ? { ...T, duduk: T.duduk.map(d => GAYA[k][d[4]] ? [d[0], d[1], d[2], d[3] ?? 0, d[4], GAYA[k][d[4]]] : d) } : T;
const tali = x => 1.95 - .13 * (1 - (x / 2.1) ** 2);   // tinggi tali jemuran di titik x
const KAIN = Object.fromEntries([-1.6, -.86, -.12, .56, 1, 1.55].map((x, i) => ['kain' + i, [x, tali(x), 0]]));

const DAFTAR = {
  'Kendaraan tempur': {
    'tank-sedang-44': ['Tank sedang 1944', { gerak: { palkak: ['x', 0, -1.5], palkas: ['x', 0, -1.5], ...TANK, [RODA]: 1 } }],
    'tank-miring-43': ['Tank lapis miring 1943', { gerak: { palkak: ['x', 0, -1.5], palkas: ['x', 0, -1.4], ...TANK, [RODA]: 1 } }],
    'tank-berat-43': ['Tank berat 1943', { gerak: { palkak: ['x', 0, -1.5], palkas: ['x', 0, -1.5], ...TANK, [RODA]: 1 } }],
    'tank-ringan-42': ['Tank ringan 1942', { gerak: { palkak: ['x', 0, -1.5], ...TANK, [RODA]: 1 } }],
    'tank-parit-17': ['Tank parit 1917', { gerak: { palkak: ['x', 0, -1.5], pintul: ['y', 0, 1.9], pintur: ['y', 0, -1.9], meriaml: ['y', 0, -.6], meriamr: ['y', 0, .6], [RODA]: 1 } }],
    'panser-roda': ['Panser roda enam', { gerak: { palkas: ['x', 0, -1.5], palkad: ['x', 0, -1.5], ...TANK, [RODA]: 1 } }],
    'setengah-rantai': ['Setengah rantai', { gerak: { pintu: ['y', 0, -1.6], [RODA]: 1 } }],
    'tank-bangkai': ['Bangkai tank', {}],
  },
  'Angkutan': {
    'jip-40': ['Jip', { gerak: { kaca: ['x', 0, 1.6], [RODA]: 1 } }],
    'truk-militer-kanvas': ['Truk kanvas', { gerak: { pintul: ['y', 0, 1.1], pintur: ['y', 0, -1.1], bak: ['x', 0, -1.5], [RODA]: 1 } }],
    'ambulans-lapangan': ['Ambulans lapangan', { gerak: { pintul: ['y', 0, 1.8], pintur: ['y', 0, -1.8], [RODA]: 1 } }],
    'motor-gandeng': ['Motor gandeng', { gerak: { setang: ['y', -.32, .32], [RODA]: 1 } }],
    'kapal-pendarat': ['Kapal pendarat', { gerak: { palka: ['x', 0, -1.3], pintu: ['x', 0, 1.95], prop: ['z', 0, 25] } }],
    'heli-angkut-68': ['Helikopter angkut', { gerak: { rotor: ['y', 0, 60], ekor: ['x', 0, 90], pintul: ['pz', 0, .95], pintur: ['pz', 0, .95], mgl: ['y', -.45, .45], mgr: ['y', -.45, .45] } }],
    'truk-bangkai': ['Bangkai truk', {}],
  },
  'Meriam & senjata': {
    'meriam-kuno-roda': ['Meriam kuno beroda', { poros: { laras: [0, 1.03, .06] }, gerak: { laras: ['x', -.15, .04] } }],
    'meriam-benteng-kuno': ['Meriam benteng kuno', { poros: { laras: [0, .82, .3] }, gerak: { laras: ['x', -.12, .04] } }],
    'meriam-antitank': ['Meriam antitank', { poros: { laras: [0, .72, .18] }, gerak: { laras: ['x', -.2, .03] } }],
    'howitzer-berat': ['Howitzer berat', { poros: { laras: [0, 1.18, .18] }, gerak: { laras: ['x', -.2, .3] } }],
    'mortir': ['Mortir', { poros: { laras: [0, .12, -.42] }, gerak: { laras: ['x', -.05, .05] } }],
    'senapan-mesin-air': ['Senapan mesin berat', { poros: { laras: [0, .555, -.05] }, gerak: { laras: ['y', -.22, .22] } }],
    'peluncur-roket-ganda': ['Peluncur roket ganda', { poros: { rak: [0, .97, -.42] }, gerak: { rak: ['x', -.2, .35] } }],
    'peluru-meriam-tumpuk': ['Tumpukan peluru', {}],
    'bola-meriam-tumpuk': ['Bola meriam & mesiu', {}],
    'peti-senjata': ['Peti senapan', { poros: { tutup: [0, .352, -.262] }, gerak: { tutup: ['x', 0, 1.885] } }],
    'peti-granat': ['Peti granat', { poros: { tutup: [0, .202, -.192] }, gerak: { tutup: ['x', 0, 1.885] } }],
    'ranjau-darat': ['Ranjau darat', { gerak: { ranjau: ['py', 0, .25] } }],
    'rak-senapan': ['Rak senapan', {}],
  },
  'Parit & rintangan': {
    'parit-lurus': ['Parit lurus', { halus: 45, orang: [0, -.2, 1.5, 0] }],
    'parit-belok': ['Parit belok luar', { halus: 45 }],
    'parit-belok-dalam': ['Parit belok dalam', { halus: 45 }],
    'parit-gua': ['Parit dengan lubang lindung', { halus: 45, orang: [-1, -.2, 1.5, 0] }],
    'pos-karung-pasir': ['Pos karung pasir', { halus: 45, poros: { senapan: [0, .885, .58] }, gerak: { senapan: ['y', -.35, .35] } }],
    'tembok-karung-lurus': ['Tembok karung pasir', { halus: 45 }],
    'kawat-berduri-gulung': ['Kawat berduri gulung', {}],
    'kawat-berduri-tiang': ['Kawat berduri tiang', {}],
    'landak-baja': ['Landak baja', {}],
    'gigi-naga': ['Gigi naga beton', {}],
    'kawah-ledakan': ['Kawah ledakan', { halus: 45 }],
    'pos-penjagaan-portal': ['Pos jaga & portal', { poros: { palang: [-.55, 1.05, .35], pintu: [-2.61, 1.09, .7] }, gerak: { palang: ['z', 0, 1.3] } }],
    'menara-jaga-kayu': ['Menara jaga kayu', { poros: { gerbang: [.55, 4.3, -1.34], senapan: [.58, 4.935, .98] }, gerak: { gerbang: ['y', 0, 1.36], senapan: ['y', -.5, .5] } }],
    'bunker-beton-kecil': ['Bunker beton', { halus: 45, poros: { pintu: [-.1, .92, -2.36], senapan: [0, 1.26, 1.12] }, gerak: { pintu: ['y', 0, -.66], senapan: ['y', -.1, .1] } }],
  },
  'Kamp': {
    'tenda-komando': ['Tenda komando', {}],
    'tenda-prajurit': ['Tenda prajurit', {}],
    'tenda-bundar-kuno': ['Tenda kerucut kuno', {}],
    'jaring-kamuflase': ['Jaring kamuflase', {}],
    'tandu-lapangan': ['Tandu', {}],
    'ranjang-lapangan': ['Ranjang lapangan', {}],
    'dapur-lapangan': ['Dapur lapangan', { poros: { roda0: [-.86, .5, -.1], roda1: [.86, .5, -.1], pintu: [.065, 1, .785], tutup: [0, 1.475, -.075] }, gerak: { tutup: ['x', 0, 1.78], pintu: ['y', 0, 1.2] } }],
    'api-unggun-kamp': ['Api unggun', {}],
    'meja-peta-lapangan': ['Meja peta', {}],
    'radio-lapangan': ['Radio lapangan', { poros: { antena: [-.2, .89, -.09] }, gerak: { antena: ['z', -.1, .1] } }],
    'tumpukan-ransum': ['Tumpukan ransum', {}],
    'jemuran-seragam': ['Jemuran seragam', { poros: KAIN, gerak: Object.fromEntries(Object.keys(KAIN).map((k, i) => [k, ['x', -.1 - i * .02, .22 + i * .02]])) }],
    'kursi-lipat-lapangan': ['Kursi lipat', {}],
    'pos-medis-perlengkapan': ['Perlengkapan medis', { poros: { tutup: [-.36, 1.04, -.3] }, gerak: { tutup: ['x', 0, 1.8] } }],
    'lampu-sorot-lapangan': ['Lampu sorot', { poros: { garpu: [0, 0, 0], kepala: [0, 1.45, 0], lampu: [0, 1.45, 0] }, anak: { kepala: 'garpu', lampu: 'kepala' }, gerak: { garpu: ['y', -.6, .6], kepala: ['x', .05, -.5] } }],
  },
  'Reruntuhan & alam': {
    'tembok-roboh-bata': ['Tembok bata roboh', {}],
    'rumah-hancur-eropa': ['Rumah hancur Eropa', {}],
    'rumah-kampung-terbakar': ['Rumah kampung terbakar', {}],
    'puing-tumpuk': ['Tumpukan puing', {}],
    'pohon-hangus': ['Pohon hangus', {}],
    'tunggul-pecah': ['Tunggul pecah', {}],
    'pagar-kayu-rusak': ['Pagar kayu rusak', {}],
    'jembatan-kayu-darurat': ['Jembatan darurat', {}],
    'jembatan-hancur': ['Jembatan hancur', {}],
  },
  'Kuno & Nusantara': {
    'benteng-pagar-kayu': ['Pagar benteng kayu', {}],
    'gerbang-benteng-kayu': ['Gerbang benteng kayu', { poros: { daun0: [-1.5, 0, 0], daun1: [1.5, 0, 0], lonceng: [-.72, 4.93, .2] }, gerak: { lonceng: ['x', -.25, .25], palang: ['lepas'], daun0: ['y', 0, 1.35], daun1: ['y', 0, -1.35] } }],
    'menara-bambu': ['Menara bambu', { poros: { kentongan: [-.62, 5.3, .9] }, gerak: { kentongan: ['x', -.15, .15] } }],
    'gardu-ronda': ['Gardu ronda', { poros: { kentongan: [.62, 2.35, 1.12] }, gerak: { kentongan: ['x', -.15, .15] } }],
    'rintangan-bambu-runcing': ['Rintangan bambu runcing', {}],
    'benteng-batu-kolonial': ['Dinding benteng batu', { poros: { meriam: [0, 1.26, .19] }, gerak: { meriam: ['x', -.05, .05] } }],
    'gerobak-perbekalan': ['Gerobak perbekalan', { poros: { rem: [.8, .72, -.3] }, gerak: { [RODA]: 1, rem: ['x', 0, .4] } }],
    'panji-polos': ['Panji polos', { poros: { panji: [0, 4.2, .62] }, gerak: { panji: ['x', -.2, .2] } }],
  },
};

const halusBawaan = { 'Kendaraan tempur': 14, Angkutan: 14, 'Meriam & senjata': 30, 'Parit & rintangan': 30 };
export const STOK = Object.entries(DAFTAR).flatMap(([kelompok, isi]) => Object.entries(isi).map(([kunci, [nama, o]]) => ({
  kunci, nama, kelompok,
  halus: o.halus ?? halusBawaan[kelompok] ?? 35,
  kotor: o.kotor ?? .9,
  poros: { ...POROS[kunci], ...o.poros },
  anak: { ...ANAK[kunci], ...o.anak },
  gerak: o.gerak ?? {},
  orang: o.orang,
  isi: isiDari(kunci),
  buka: BUKA[kunci] ?? [],
  titik: gayakan(kunci, TITIK[kunci] ?? {}),
})));
