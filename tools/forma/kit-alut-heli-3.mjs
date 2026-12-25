// Kit alutsista: helikopter, bagian 3 (perintis, pengintai/latih, dan angkut sedang).
import { tulis } from './alat-perang.mjs';
import {
  Lambung, panelLengkung, JX, JY, JZ, segi, ukur, pendaftar, gab, tumpul, JOK, JOK_ABU, ALU, LAYAR, LENSA, KUNING, BILAH,
  sayap, sirip, badan, prismaX, prismaY, prismaZ, kotak, silinder, bola, pipa, bubut, bubutY, bubutX, deret, lingkar, lengkung, DUA, CAT, M, hex, P,
  HITAM, BENING, KANVAS, KANVAS_TUA, KROM, BESI, SENJATA, LAMPU,
} from './kit-alut-heli-alat.mjs';
const ASET = {};
export const DATA = {};
const aset = pendaftar(ASET, DATA);
const PERINTIS = 'Helikopter perintis', INTAI = 'Helikopter pengintai dan latih', ANGKUT = 'Helikopter angkut pasukan';

/* ---------- Fl 282 ---------- badan 6,56, dua rotor 2 bilah saling silang Ø 11,96, tinggi 2,2. Ciri: dua tiang rotor condong keluar, kokpit terbuka di hidung kerangka pipa, tiga sirip ekor (tengah besar + dua oval), roda tiga.
   Perkiraan: di aslinya sumbu tiap rotor miring ±12°; di sini hanya tiangnya yang miring, bilahnya melengkung naik, supaya part tetap berputar di sumbu tegak. */
aset('heli-kincir-silang-42', { nama: 'Helikopter kincir silang 1942', kelompok: PERINTIS, acuan: 'Flettner Fl 282', tahun: 1942, ukuran: ukur({ D: 11.96, n: 4, a0: 25, badan: [-2.45, 4.1], T: 2.45, c: .07 }) }, { cat: '#7f8b82', cat2: '#66715f', garis: '#4a5249', kabin: '#4a4d49' }, K => {
  const lam = new Lambung([[-.75, .5, .55, 1.35, 2.6], [-.2, .56, .5, 1.62, 2.8], [.6, .54, .55, 1.62, 2.8], [1.6, .38, .72, 1.42, 2.5], [2.8, .2, .9, 1.25, 2.3], [3.7, .1, .98, 1.18, 2.2]]);
  const G2 = CAT('#5f6b55', .7);
  K.kulitUtama(lam, { loreng: [[G2, K.gumpal(4, [-.6, 3.6], [.6, 1.5], 3, .5)]], garis: { cincin: [0, .8, 1.9, 2.8], pintu: [JX(segi(.15, .75, .7, 1.25), [.2, 3], { r: .05 })] } });
  K.kisi('kisi', DUA.map(([s]) => [s * .545, .42, 1.1]), .02, .4, { n: 6 });
  // hidung kerangka pipa: lantai, panel, kursi terbuka, kemudi
  K.add('rangka_hidung', gab([...DUA.flatMap(([s]) => [pipa(lengkung([[s * .42, -.72, .62], [s * .38, -1.6, .55], [s * .2, -2.2, .62], [s * .04, -2.4, .8]], 3), .02), pipa(lengkung([[s * .44, -.72, 1.25], [s * .36, -1.3, 1.02], [s * .22, -1.95, 1.0], [s * .04, -2.4, .82]], 3), .018)]), ...[-1.05, -1.55, -2.0].map(y => pipa([[-.3, y, .58], [.3, y, .58]], .015))]), K.G);
  K.add('lantai_kokpit', prismaZ([[-.3, -.75], [.3, -.75], [.24, -1.75], [.1, -2.15], [-.1, -2.15], [-.24, -1.75]], .575, .6), ALU);
  K.kokpit({ satu: true, y: -1.08, z: .88, lantai: .6, panel: [-1.72, .86, 1.2, .4], gaya: 'jarum', kursi: 'polos' });
  K.add('kaca_angin', `${prismaX([[-1.98, 1.15], [-1.95, 1.15], [-1.78, 1.52], [-1.81, 1.52]], -.22, .22)}`, BENING);
  // dua tiang condong + rotor
  DUA.forEach(([s, n], i) => {
    K.add(`tiang_${n}`, `${pipa([[s * .1, 0, 1.45], [s * .34, 0, 2.12 + i * .16]], .05)} | add(${bubut([[0, 0], [.16, 0], [.08, .2], [0, .2]], 16)} | rot(0,${s * 18},0) | move${P(s * .16, 0, 1.55)})`, BESI);
    K.rotor(i ? 'rotorb' : 'rotor', [s * .34, 0, 2.14 + i * .16], 5.98, 2, { a0: i ? 115 : 25, lebar: .36, akar: .09, hub: 'goyang', kulai: -.03, k: .7, arah: s, ujungBahan: null, bahan: CAT('#5a5f58', .7) });
    K.roda(`roda_${n}`, s * .95, .55, .25, .13, { s, batang: [[[s * .45, .35, .62]], [[s * .45, .85, .66]]], r: .04, peredam: [[s * .92, .55, .3], [s * .5, .55, 1.2]] });
    K.add(`stabil_${n}`, sayap(s, [[.05, 3.2, .62, 1.12, .1, 0], [.98, 3.25, .5, 1.12, .1, 0]]), K.A);
    K.add(`sirip_oval_${n}`, sirip([[.8, 3.38, .34, s * 1.0, .1], [.95, 3.2, .62, s * 1.0, .09], [1.35, 3.18, .62, s * 1.0, .09], [1.55, 3.32, .32, s * 1.0, .1]]), G2);
  });
  K.add('sirip', sirip([[1.05, 3.1, .85, 0, .09], [1.95, 3.35, .72, 0, .08], [2.15, 3.55, .42, 0, .08]]), K.A);
  K.porosnya('kemudi', [0, 1.55, -3.95], ['y', -.4, .4]);
  K.add('r_kemudi_daun', sirip([[.98, 3.93, .32, 0, .06], [1.98, 3.95, .3, 0, .06]]), G2);
  K.rodaTegak('roda_hidung', 0, -1.85, .6, .16, .1, { roda: 1, s: 0, r: .03 });
  K.add('knalpot', pipa([[.5, .9, .75], [.62, 1.0, .72], [.64, 1.5, .7]], .045), BESI);
  K.pitot(.0001, -.6, .1, { satu: 1, t: .12 });
});

/* ---------- R-4 ---------- badan 10,2, rotor Ø 11,58 (3 bilah kain), tinggi 3,78. Ciri: kabin kaca kotak dua kursi, badan kerangka berlapis kain, ekor meruncing panjang, rotor ekor 3 bilah di ujung tiang, roda utama + roda ekor. */
aset('heli-latih-kain-44', { nama: 'Helikopter berlapis kain 1944', kelompok: PERINTIS, acuan: 'Sikorsky R-4B', tahun: 1944, ukuran: ukur({ D: 11.58, n: 3, a0: -75, badan: [-2.35, 8.35], T: 3.3 }) }, { cat: '#7a7a54', cat2: '#66663f', garis: '#525236', kabin: '#4a4a3a' }, K => {
  const lam = new Lambung([[-2.35, .42, .78, 1.25, 3], [-1.95, .56, .6, 1.65, 3.6], [-1.3, .62, .52, 2.08, 4], [-.4, .62, .5, 2.16, 4], [.4, .6, .52, 2.12, 3.8], [1.4, .46, .72, 1.98, 3.2], [3.2, .28, 1.0, 1.72, 2.8], [6.8, .1, 1.36, 1.56, 2.4]], { hidung: [.35, 1.0, 2.2, .3] });
  K.kulitUtama(lam, {
    ruang: [-2.2, -.12], dasar: .6, langit: 2.1, t: .03, bingkai: .034, bingkaiBahan: K.B,
    kaca: [JY([[.03, 1.12], [.47, 1.12], [.5, 1.95], [.03, 1.98]], [-2.6, -1.25], { dua: true, r: .03 }), JY([[.1, .8], [.4, .82], [.42, 1.02], [.1, 1.02]], [-2.6, -1.8], { dua: true, r: .03 }), JX([[-1.92, 1.1], [-1.42, 1.1], [-1.42, 1.94], [-1.7, 1.74], [-1.92, 1.5]], [.42, 5], { r: .03 }), JX(segi(-1.32, 1.1, -.42, 1.96), [.4, 5], { r: .04 }), JZ(segi(.05, -1.2, .48, -.5), [1.8, 4], { dua: true, r: .03 })],
    garis: { cincin: [.5, 1.4, 2.3, 3.2, 4.1, 5.0, 5.9], datar: [[1.5, .4, 6.4], [1.2, .4, 5.6]], pintu: [JX(segi(-1.38, .68, -.34, 2.02), [.3, 5])] },
  });
  K.lantai(.62, [-2.15, -.15], { tebalKulit: .03 }); K.sekat('sekat', -.14, { tebalKulit: .03, zBawah: .6, zAtas: 2.1 });
  K.kokpit({ x: .28, y: -.72, z: .94, lantai: .62, panel: [-1.62, 1.0, 1.28, .5], gaya: 'jarum', kursi: 'polos', konsol: false });
  K.tutup('punggung', new Lambung([[-.5, .2, 2.0, 2.3, 2.6], [0, .28, 2.0, 2.52, 2.6], [.7, .22, 2.0, 2.4, 2.6], [1.5, .1, 1.8, 2.1, 2.4]], { hidung: [.25, 2.15], seg: 20 }).loft());
  K.kisi('kisi', DUA.map(([s]) => [s * .6, .1, 1.5]), .02, .5, { n: 7 });
  DUA.forEach(([s, n]) => K.roda(`roda_${n}`, s * 1.35, -.55, .3, .16, { s, batang: [[[s * .55, -.95, .68]], [[s * .55, -.05, .7]]], r: .045, peredam: [[s * 1.3, -.55, .36], [s * .6, -.5, 1.4]] }));
  K.roda('roda_ekor', 0, 4.6, .16, .1, { batang: [[[0, 4.2, 1.15]]], r: .035, peredam: [[0, 4.6, .2], [0, 4.75, 1.2]] });
  K.add('ekor_tiang', pipa(lengkung([[0, 6.6, 1.46], [0, 7.2, 1.7], [0, 7.65, 2.0]], 3), .07), K.A);
  K.add('ekor_kotak', silinder(.09, .26, .06, 7.68, 2.02, 'x', 14), K.G);
  K.add('bumper', pipa(lengkung([[0, 6.6, 1.38], [0, 7.4, .95], [0, 8.1, .9]], 3), .02), HITAM);
  K.rotorEkor([.22, 7.68, 2.02], 1.2, 3, { s: 1, lebar: .16, a0: 15, bahan: CAT('#8a6a42', .7) });
  K.rotor('rotor', [0, 0, 3.05], 5.79, 3, { a0: -75, lebar: .34, tiang: 2.45, kulai: .04, akar: .1, bahan: CAT('#5d5d45', .8) });
  K.pitot(.2, -1.7, .3); K.sorot(0, -2.0, .62, .09); K.lampuNav(.62, -.2, 1.05); K.suar(0, 1.1, 2.26, .045);
  K.jenjang([[-.85, .6]], { p: .35 });
});

/* ---------- Bell 47 / H-13 ---------- badan 9,63 m, rotor Ø 10,69 (2 bilah + batang penyeimbang berpemberat), tinggi 2,83. Ciri: gelembung kaca utuh, ekor rangka besi terbuka, dua tangki bensin di atas mesin, tandu bertutup kanvas di kedua sisi. */
aset('heli-ambulans-gelembung-51', { nama: 'Helikopter ambulans gelembung kaca 1951', kelompok: PERINTIS, acuan: 'Bell H-13 Sioux', tahun: 1951, ukuran: ukur({ D: 10.69, n: 2, a0: 100, badan: [-2.2, 7.55], T: 2.95, W: 3.5 }) }, { cat: '#6f744c', garis: '#4b4f34', kabin: '#4a4c3c' }, K => {
  // gelembung
  const gel = new Lambung([[-2.15, .62, .66, 1.7, 2.1], [-1.6, .74, .56, 1.98, 2.15], [-1.0, .76, .54, 2.08, 2.3], [-.55, .72, .56, 2.02, 2.6]], { hidung: [1.0, 1.16, 2.1], n: 4 });
  K.lam = gel;
  K.temp('gelk', `${gel.loft()} | cut(${gel.loft(-.018, -2.12, -.4)})`);
  K.temp('gelbox', kotak(4, 6, 1, 0, -1.5, .28));
  K.add('gelembung', `_gelk | cut(_gelbox) | cut(${kotak(4, .2, 4, 0, -.55, 1.5)})`, BENING);
  K.add('dasar', '_gelk | intersect(_gelbox)', K.A);
  K.add('bingkai_belakang', `${gel.loft(.012, -.66, -.58)} | cut(${gel.loft(-.035, -.8, -.4)})`, K.A);
  K.add('bingkai_tengah', `${gel.loft(.006, -1.32, -1.28)} | cut(${gel.loft(-.012, -1.5, -1.1)})`, K.A);
  K.add('dinding_api', `${gel.loft(-.02, -.6, -.57)} | intersect(${kotak(4, 1, 1.0, 0, -.6, 1.0)})`, K.A);
  K.lantai(.7, [-2.0, -.62], { tebalKulit: .018 });
  K.kokpit({ x: .34, y: -.95, z: .89, lantai: .7, panel: [-1.72, .78, 1.2, .3], gaya: 'jarum', kursi: 'polos', konsol: false });
  // mesin 6 silinder tegak + tangki pelana + kipas
  K.add('mesin', `${kotak(.5, .52, .5, 0, .02, .98, .04)} | add(${silinder(.26, .3, 0, .0, 1.42, 'z', 20)})`, CAT('#6a6d6c', .5, .3));
  K.ulang('silinder_mesin', `${kotak(.3, .13, .16, 0, 0, 0, .02)} | add(${gab([-.1, 0, .1].map(q => kotak(.02, .15, .19, q, 0, 0)))})`, DUA.flatMap(([s]) => [-.17, .02, .21].map(y => [s * .4, y, 1.02])), BESI);
  K.add('kipas_rumah', bubutY([[0, -.02], [.34, -.02], [.34, .1], [.29, .1], [.27, .02], [0, .02]], 0, -.36, 1.12, 24), K.B);
  DUA.forEach(([s, n]) => {
    K.add(`tangki_${n}`, badan([[-.42, .12, .1, .1, 0], [-.3, .21, .2, .18, 0], [.32, .21, .2, .18, 0], [.44, .12, .1, .1, 0]], { seg: 20, n: 3 }) + ` | move${P(s * .38, .12, 1.72)}`, K.A);
    K.add(`tangki_tutup_${n}`, silinder(.05, .05, s * .38, .0, 1.93, 'z', 12), KROM);
    K.add(`knalpot_${n}`, pipa([[s * .5, .2, .9], [s * .62, .3, .8], [s * .62, .75, .74]], .035), BESI);
    // tandu bertutup kanvas di atas kaki ski
    const x = s * 1.42;
    K.add(`tandu_${n}`, gab(DUA.map(([q]) => pipa([[x + q * .25, -1.35, .82], [x + q * .25, .85, .82]], .02)).concat([-1.0, -.2, .55].map(y => pipa([[x - .25, y, .82], [x + .25, y, .82]], .014)))), ALU);
    K.add(`tandu_kain_${n}`, kotak(.47, 2.0, .025, x, -.25, .83, .008), KANVAS_TUA);
    K.add(`tandu_tutup_${n}`, `${badan([[-1.3, .1, .14, .02, 0, 2.4], [-1.05, .25, .34, .03, 0, 2.4], [-.5, .25, .28, .03, 0, 2.4], [.55, .24, .18, .03, 0, 2.4], [.72, .16, .1, .02, 0, 2.4]], { seg: 20, n: 3 })} | move${P(x, 0, .855)}`, KANVAS);
    K.add(`tandu_jendela_${n}`, `${kotak(.2, .03, .13, x, -1.29, .99, .01, [-38, 0, 0])}`, BENING);
    K.ulang(`tandu_tali_${n}`, `${kotak(.53, .04, .02)}`, [[x, -.62, 1.15], [x, .1, 1.09]], M('canvas', hex('#cfc8ae'), .95));
    K.add(`tandu_dudukan_${n}`, gab([-.75, .45].map(y => pipa([[s * .75, y, .5], [s * 1.1, y, .72], [x + s * .28, y, .8]], .02))), K.G);
  });
  // ekor rangka besi segitiga: dua batang atas + satu bawah, tegak & diagonal
  const A = u => [.3 * (1 - u) + .05 * u, .3 + u * 5.55, 1.62 + u * .12], B = u => [0, .3 + u * 5.55, .72 + u * .72], n = 9;
  K.add('rangka_atas', gab(DUA.map(([s]) => pipa([0, 1].map(u => { const q = A(u); return [s * q[0], q[1], q[2]]; }), .022))), K.G);
  K.add('rangka_bawah', pipa([B(0), B(1)], .024), K.G);
  K.add('rangka_silang', gab(deret(0, 1, n).flatMap((u, i) => { const a = A(u), b = B(u), c = i < n - 1 ? B(deret(0, 1, n)[i + 1]) : null, d = i < n - 1 ? A(deret(0, 1, n)[i + 1]) : null; return DUA.flatMap(([s]) => [pipa([[s * a[0], a[1], a[2]], b], .012), ...(c ? [pipa([[s * a[0], a[1], a[2]], c], .011)] : [])]).concat([pipa([[-a[0], a[1], a[2]], [a[0], a[1], a[2]]], .012)], d ? [pipa([[-a[0], a[1], a[2]], [d[0], d[1], d[2]]], .01)] : []); })), K.G);
  K.add('poros_ekor', silinder(.02, 5.4, 0, 3.2, 1.78, 'y', 10), ALU);
  K.add('stabil', gab(DUA.map(([s]) => sayap(s, [[.0, 4.6, .36, 1.5, .1, 0], [.75, 4.66, .28, 1.5, .1, 0]]))), K.A);
  K.add('ekor_kotak', silinder(.075, .24, .06, 5.92, 1.76, 'x', 14), BESI);
  K.add('bumper', pipa(lengkung([[0, 5.5, 1.4], [0, 6.2, .72], [0, 6.75, .95], [0, 6.85, 1.5]], 4), .018), KUNING);
  K.rotorEkor([.2, 5.92, 1.76], .865, 2, { s: 1, lebar: .13, a0: 65, bahan: CAT('#8a6a42', .7) });
  K.rotor('rotor', [0, 0, 2.72], 5.345, 2, { a0: 100, lebar: .28, akar: .08, hub: 'goyang', kulai: .03, k: .8, tiang: 1.5, bahan: CAT('#6d6a55', .8), rt: .04 });
  K.add('r_rotor_penyeimbang', `${pipa([[-1.05, 0, 2.62], [1.05, 0, 2.62]], .014)} | rot(0,0,10) | add(${gab([-1, 1].map(s => bola(.07, .1, .07, s * 1.05 * Math.cos(.1745), s * 1.05 * Math.sin(.1745), 2.62, 12)))})`, BESI);
  K.ski({ x: 1.12, y0: -2.1, y1: 1.05, kaki: [-.75, .45], zBadan: .56, xBadan: .45, r: .032, naik: .22, pijak: false });
  K.sorot(0, -1.55, .5, .08); K.suar(0, .2, 1.92, .04);
  K.titik.rebah = DUA.map(([s]) => [s * 1.42, .85, -.25, 0, 'pasien di tandu']);
});

/* ---------- keluarga hidung mesin: H-19, H-34, Mi-4 ---------- mesin bintang di hidung, kokpit tinggi di atasnya, kabin di bawah rotor.
   H-19: rotor 3 bilah Ø 16,15, badan 12,85, hidung gembung, ekor pipa tinggi terpisah, empat roda. H-34: 4 bilah Ø 17,07, badan 14,25, punggung landai menerus ke sirip, roda ekor. Mi-4: 4 bilah Ø 21, badan 16,8, gondola perut, pintu cangkang belakang, empat roda. */
function hidungMesin(K, o) {
  const lam = new Lambung(o.st, { hidung: o.hidung, n: 4, seg: 28 }), { yk, zk, xk } = o;   // yk = kursi pilot, zk = lantai kokpit
  const pintu = o.pintu;
  K.kulitUtama(lam, {
    ruang: [o.api, o.sekat], dasar: o.dasar - .05, langit: o.langit, bahan: K.A,
    kaca: [JY([[.05, zk + .42], [xk, zk + .4], [xk - .06, zk + 1.12], [.05, zk + 1.2]], [o.st[0][0], yk - .2], { dua: true, r: .04 }), JX([[yk - .72, zk + .36], [yk - .1, zk + .36], [yk - .1, zk + 1.14], [yk - .4, zk + 1.12]], [xk * .8, 5], { r: .04 }), JX(segi(yk, zk + .4, yk + .42, zk + 1.12), [xk * .8, 5], { r: .05 }), ...o.jendela.map(([y, z, r]) => JX(lingkar(12, r, (a, b) => [y + a, z + b]), [.4, 5], { r: 0 }))],
    bukaan: [JX(pintu, [.4, 5], { sisi: -1 })], loreng: o.loreng ? o.loreng(K) : [],
    garis: { cincin: o.cincin, pintu: [JX(segi(o.api - .1, zk - .3, yk - .8, zk + .2), [.2, 5], { r: .05 }), ...(o.hatch || []).map(q => JX(segi(...q), [.1, 5], { r: .04 }))] },
  });
  K.pintuGeser(pintu, pintu[1][0] - pintu[0][0] + .06, { sisi: [-1], jendela: o.kacaPintu ? [o.kacaPintu] : [] });
  // lantai kokpit di atas, kabin di bawah
  K.lantai(o.dasar, [o.api, o.sekat]);
  const zl = zk - (o.turun || 0);   // lantai kokpit diturunkan supaya kepala pilot muat di bawah atap; jendela tetap
  K.lantai(zl, [o.api, yk + .55], { nama: 'lantai_kokpit' });
  K.sekat('sekat_belakang', o.sekat - .02, { zBawah: o.dasar - .05, zAtas: o.langit });
  K.add('sekat_kokpit', `${lam.loft(-.041, yk + .53, yk + .56)} | intersect(${kotak(9, 9, zl - o.dasar + .5, 0, yk, (zl + o.dasar + .5) / 2)}) | cut(${kotak(.62, 1, 1.2, .0, yk + .5, zl + .55)})`, K.D);
  K.kokpit({ x: xk * .52, y: yk, z: zl + (o.turun ? .3 : .34), lantai: zl, panel: [yk - .72, zk + .3, zk + .66, xk * 1.5], gaya: 'jarum', kursi: 'polos', atas: [yk + .05, o.langit - .06] });
  const Y = deret(o.bangku[0], o.bangku[1], o.bangku[2]), xb = o.bangku[3];
  K.bangku('bangku', [...Y.map(y => [xb, y, o.dasar, -90]), ...Y.filter(y => y > pintu[1][0] || y < pintu[0][0] - .1).map(y => [-xb, y, o.dasar, 90])]);
  Y.forEach((y, i) => { K.duduk(K.rapat(xb, y, o.dasar), y, o.dasar + .45, -Math.PI / 2, `pasukan ${i + 1}`); });
  // jendela kipas hidung (jala udara) + knalpot
  o.jala.forEach(([y, z, w, h], i) => DUA.forEach(([s, n]) => K.ulang(`jala_${i}${n}`, kotak(.03, w, .022), deret(z - h / 2, z + h / 2, 6).map(q => [s * (lam.xs(y, q) + .0), y, q]), HITAM)));
  K.jenjang([[yk - .2, o.dasar + .55], [yk - .15, o.dasar + 1.0]].filter(q => q[1] < zk - .1), { p: .3 });
  K.wiper(lam, yk - 1.05, yk - .55, .22);
  K.suar(0, o.sekat + .4, lam.z(o.sekat + .4), .05);
  K.lampuNav(lam.x(.2, o.dasar + .3), .2, o.dasar + .3);
  return lam;
}
aset('heli-angkut-hidung-gembung-50', { nama: 'Helikopter angkut hidung gembung 1950', kelompok: ANGKUT, acuan: 'Sikorsky H-19 Chickasaw', tahun: 1950, ukuran: ukur({ D: 16.15, n: 3, a0: -75, badan: [-3.3, 10.9], T: 4.45 }) }, { cat: '#6c7049', cat2: '#5b5f3d', kabin: '#5a6048' }, K => {
  const lam = hidungMesin(K, {
    st: [[-3.35, .55, .8, 1.75, 2.4], [-2.9, .76, .52, 2.2, 2.6], [-2.3, .84, .42, 3.0, 3], [-1.6, .86, .42, 3.24, 3.4], [-.6, .86, .42, 3.26, 3.6], [1.3, .86, .42, 3.24, 3.6], [1.95, .7, .72, 3.14, 3], [2.7, .42, 1.68, 2.98, 2.4], [4.2, .3, 2.0, 2.82, 2.2], [8.4, .16, 2.3, 2.7, 2.1]],
    hidung: [.8, 1.3, 2.2], yk: -1.62, zk: 1.98, turun: .24, xk: .72, api: -2.15, sekat: 1.35, dasar: .6, langit: 3.18, pintu: [[-.75, .66], [.5, .66], [.5, 2.3], [-.75, 2.3]], kacaPintu: segi(-.4, 1.35, .15, 1.95), jendela: [[.95, 1.75, .22]], cincin: [-2.6, 1.5, 2.8, 4.2, 5.6, 7.0], bangku: [-.6, 1.05, 4, .52], jala: [[-2.85, 1.35, .34, .55]], hatch: [[-2.75, .7, -2.3, 1.7]],
  });
  K.tutup('punggung', new Lambung([[-.75, .32, 3.0, 3.3, 2.6], [0, .42, 3.0, 3.6, 2.8], [1.0, .36, 3.0, 3.46, 2.6], [2.2, .16, 2.8, 3.1, 2.4]], { hidung: [.3, 3.2] }).loft());
  K.add('sirip', sirip([[1.35, 7.6, .55, 0, .1], [2.3, 7.75, 1.15, 0, .12], [3.45, 8.35, .62, 0, .12]]), K.A);
  DUA.forEach(([s, n]) => {
    K.add(`stabil_${n}`, sayap(s, [[.1, 6.7, .7, 2.52, .1, 0], [1.25, 6.8, .55, 2.05, .1, 0]]), K.A);
    K.roda(`rodad_${n}`, s * .72, -2.55, .24, .15, { s, batang: [[[s * .55, -2.35, .62]]], r: .045, peredam: [[s * .72, -2.55, .3], [s * .74, -2.45, .9]] });
    K.roda(`roda_${n}`, s * 1.55, .75, .32, .2, { s, batang: [[[s * .82, .5, .62]], [[s * .82, 1.2, .62]]], r: .055, peredam: [[s * 1.5, .75, .4], [s * .86, .75, 1.5]] });
  });
  K.add('knalpot', pipa([[.8, -2.3, .75], [.95, -2.1, .7], [.96, -1.5, .68]], .075), BESI);
  K.add('ekor_kotak', silinder(.12, .3, .1, 8.6, 3.2, 'x', 14), K.G);
  K.rotorEkor([.3, 8.6, 3.2], 1.33, 2, { s: 1, lebar: .24, a0: 70 });
  K.rotor('rotor', [0, 0, 4.12], 8.075, 3, { a0: -75, lebar: .42, tiang: 3.5, kulai: .04 });
  K.kawat('antena_kawat', [[2.9, 2.5], [4.6, 2.5], [6.4, 2.52]]);
  K.add('derek', `${pipa([[-.88, -.12, 2.5], [-1.0, -.12, 2.78], [-1.4, -.12, 2.78]], .035)} | add(${silinder(.07, .22, -1.2, -.12, 2.68, 'y', 14)})`, K.G);
});
aset('heli-angkut-punggung-landai-54', { nama: 'Helikopter angkut punggung landai 1954', kelompok: ANGKUT, acuan: 'Sikorsky H-34 Choctaw', tahun: 1954, ukuran: ukur({ D: 17.07, n: 4, a0: 18, badan: [-3.6, 11.9], T: 4.85 }) }, { cat: '#6a6f4d', cat2: '#585c40', kabin: '#5a6048' }, K => {
  const lam = hidungMesin(K, {
    st: [[-3.6, .5, .85, 1.7, 2.3], [-3.2, .72, .58, 2.1, 2.5], [-2.5, .88, .42, 2.95, 3], [-1.8, .92, .4, 3.36, 3.4], [-.6, .92, .4, 3.4, 3.6], [1.6, .92, .4, 3.36, 3.6], [3.0, .8, .55, 3.02, 3.2], [5.0, .5, .95, 2.45, 2.7], [7.6, .28, 1.35, 1.98, 2.4], [9.4, .14, 1.62, 1.95, 2.2]],
    hidung: [.75, 1.25, 2.2], yk: -1.82, zk: 2.08, turun: .24, xk: .78, api: -2.4, sekat: 2.6, dasar: .58, langit: 3.28, pintu: [[-.7, .64], [.7, .64], [.7, 2.3], [-.7, 2.3]], kacaPintu: segi(-.35, 1.3, .35, 1.9), jendela: [[1.05, 1.65, .2], [1.85, 1.65, .2]], cincin: [-2.9, 1.2, 3.2, 4.6, 6.2, 7.8], bangku: [-.55, 2.2, 6, .56], jala: [[-3.0, 1.55, .3, .4]], hatch: [[-3.05, .75, -2.55, 1.9], [4.0, 1.2, 4.7, 1.9]],
  });
  K.tutup('punggung', new Lambung([[-.95, .34, 3.1, 3.42, 2.6], [-.1, .48, 3.1, 3.78, 2.8], [1.3, .42, 3.1, 3.62, 2.6], [3.0, .2, 2.7, 3.12, 2.4]], { hidung: [.35, 3.3] }).loft());
  K.add('sirip', sirip([[1.75, 7.7, 2.1, 0, .11], [2.4, 8.4, 1.6, 0, .12], [3.7, 9.6, .85, 0, .12], [3.82, 9.7, .65, 0, .1]]), K.A);
  DUA.forEach(([s, n]) => {
    K.add(`stabil_${n}`, sayap(s, [[.1, 8.5, .85, 1.85, .1, 0], [1.45, 8.65, .62, 1.85, .1, 0]]), K.A);
    K.roda(`roda_${n}`, s * 1.55, -1.45, .36, .24, { s, batang: [[[s * .85, -1.9, .6]], [[s * .85, -.95, .6]]], r: .06, peredam: [[s * 1.5, -1.45, .45], [s * .93, -1.45, 1.75]] });
    // pipa buang mesin bergerombol di sisi hidung
    if (s > 0) K.add('knalpot', `${pipa(lengkung([[.62, -3.05, 1.05], [.92, -2.95, 1.02], [1.0, -2.6, 1.0], [1.0, -2.0, .98]], 3), .09)}`, CAT('#4b4642', .6, .3));
  });
  K.roda('roda_ekor', 0, 7.2, .22, .15, { batang: [[[0, 6.6, 1.2]]], r: .05, peredam: [[0, 7.18, .28], [0, 7.4, 1.35]] });
  K.add('ekor_kotak', silinder(.13, .32, .1, 9.95, 3.5, 'x', 14), K.G);
  K.rotorEkor([.32, 9.95, 3.5], 1.42, 4, { s: 1, lebar: .2, a0: 25 });
  K.rotor('rotor', [0, 0, 4.32], 8.535, 4, { a0: 18, lebar: .42, tiang: 3.68, kulai: .04 });
  K.kawat('antena_kawat', [[4.2, 2.0], [5.8, 1.9], [7.4, 1.75]]);
});
aset('heli-angkut-hidung-mesin-53', { nama: 'Helikopter angkut hidung mesin 1953', kelompok: ANGKUT, acuan: 'Mi-4', tahun: 1953, ukuran: ukur({ D: 21, n: 4, a0: 18, badan: [-4.3, 13.9], T: 5.2 }) }, { cat: '#6f7d5c', cat2: '#5b6749', kabin: '#6d8286' }, K => {
  const biru = CAT('#8fa6ab', .65);
  const lam = hidungMesin(K, {
    st: [[-4.3, .62, 1.0, 1.95, 2.3], [-3.8, .88, .72, 2.45, 2.5], [-3.0, 1.0, .55, 3.2, 3], [-2.2, 1.04, .52, 3.6, 3.4], [-.8, 1.05, .52, 3.64, 3.6], [2.6, 1.05, .52, 3.6, 3.4], [3.9, .86, .9, 3.45, 2.8], [5.2, .55, 1.95, 3.25, 2.4], [7.0, .4, 2.3, 3.08, 2.2], [11.4, .22, 2.62, 3.02, 2.1]],
    hidung: [.9, 1.5, 2.2], yk: -2.2, zk: 2.3, turun: .19, xk: .84, api: -2.85, sekat: 2.7, dasar: .78, langit: 3.52, pintu: [[-1.0, .84], [.35, .84], [.35, 2.5], [-1.0, 2.5]], kacaPintu: segi(-.6, 1.6, -.1, 2.1), jendela: [[.85, 1.95, .2], [1.6, 1.95, .2], [2.3, 1.95, .2]], cincin: [-3.4, 2.9, 4.4, 6, 7.8, 9.6], bangku: [-.8, 2.3, 6, .64], jala: [[-3.6, 1.75, .34, .5]], hatch: [[-3.75, .95, -3.15, 2.1]],
    loreng: () => [[biru, [kotak(9, 40, 2, 0, 0, .02, 0, [1.2, 0, 0])]]],
  });
  K.add('pintu_cangkang', kotak(.02, 1.9, .02, 0, 3.6, .9), K.G);
  // gondola pengintai di perut
  K.tutup('gondola', new Lambung([[-1.7, .26, .38, .72, 2.4], [-1.2, .34, .26, .74, 2.6], [.2, .34, .26, .74, 2.6], [.9, .2, .42, .7, 2.4]], { seg: 20, hidung: [.3, .55, 2, .3] }).loft(), biru);
  K.add('gondola_kaca', gab(DUA.map(([s]) => kotak(.03, .7, .16, s * .335, -.6, .52, .005))), LENSA);
  K.tutup('punggung', new Lambung([[-1.1, .4, 3.3, 3.68, 2.6], [-.1, .55, 3.3, 4.05, 2.8], [1.6, .5, 3.3, 3.9, 2.6], [3.6, .22, 3.0, 3.45, 2.4]], { hidung: [.4, 3.55] }).loft());
  K.add('sirip', sirip([[2.7, 10.4, 1.7, 0, .12], [3.3, 10.8, 1.3, 0, .13], [4.35, 11.4, .8, 0, .12]]), K.A);
  DUA.forEach(([s, n]) => {
    K.add(`stabil_${n}`, sayap(s, [[.12, 9.2, .85, 2.85, .1, 0], [1.6, 9.35, .65, 2.85, .1, 0]]), K.A);
    K.roda(`rodad_${n}`, s * .78, -3.1, .28, .17, { s, batang: [[[s * .55, -2.85, .75]]], r: .05, peredam: [[s * .78, -3.1, .35], [s * .85, -3.0, 1.1]] });
    K.roda(`roda_${n}`, s * 1.85, 1.05, .43, .24, { s, batang: [[[s * .98, .7, .72]], [[s * .98, 1.6, .72]]], r: .065, peredam: [[s * 1.8, 1.05, .52], [s * 1.06, 1.05, 2.0]] });
    K.add(`knalpot_${n}`, pipa([[s * .95, -3.1, .95], [s * 1.12, -2.85, .9], [s * 1.12, -2.2, .88]], .08), BESI);
  });
  K.add('ekor_kotak', silinder(.15, .34, -.12, 11.95, 3.75, 'x', 14), K.G);
  K.rotorEkor([-.34, 11.95, 3.75], 1.8, 3, { s: -1, lebar: .28, a0: 75, bahan: CAT('#7d6646', .7) });
  K.add('bumper', pipa([[0, 10.6, 2.6], [0, 11.6, 1.95], [0, 12.1, 1.92]], .03), HITAM);
  K.rotor('rotor', [0, 0, 4.72], 10.5, 4, { a0: 18, arah: -1, lebar: .53, tiang: 3.95, kulai: .042 });
  K.kawat('antena_kawat', [[5.6, 2.7], [7.4, 2.75], [9.2, 2.85]]);
});

if (import.meta.url === `file://${process.argv[1]}`) tulis('kit-alut-heli-3.mjs', ASET);
