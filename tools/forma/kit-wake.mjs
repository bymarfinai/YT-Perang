#!/usr/bin/env node
// Kit episode 048 (Pulau Wake, Desember 1941). Alat: alat-cerita.mjs + kelas Kapal. Pakai: node tools/forma/kit-wake.mjs [kunci…]
// Kapal: haluan −y, lunas z = 0, garis air z = 2,9. Meriam pantai: laras −y, alas beton z = 0. Tanpa bendera, lambang, nomor, atau tulisan.
import { pabrikCerita, tulisCerita, gab, potong, luwes, hancur, acak, gunung, lembar, pipaH, SENJATA_GELAP, KUNINGAN, TEMBAGA, kotak, silinder, bola, pipa, deret, lingkar, CAT, M, hex, HITAM, KROM, BESI, f, Pesawat } from './alat-cerita.mjs';
import { Kapal, ALAT as A, menara, loftZ, deretan, dua, bubut, GELAP } from './kit-alut-laut.mjs';
import { ASET as LAUT3 } from './kit-alut-laut-3.mjs';
import { ASET as BALING2 } from './kit-alut-baling-2.mjs';
import { larasMG, cermin } from './kit-alut-baling.mjs';
import { bekasPutus } from './kit-johnston.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '048 Pulau Wake', LAUT = { keluarga: 'laut', px: 2048 };
const ABU = CAT('#62696b', .64), ABU_TUA = CAT('#474d50', .7), LINO = CAT('#5c4438', .85), MERAH = CAT('#6e2f29', .75);

/* ================= 1. KAPAL PERUSAK JEPANG ================= */
// 102,5 × 9,16 m, draf 2,9. Haluan pendek, geladak rendah berisi tabung torpedo, lalu anjungan; empat meriam 120 mm tunggal: haluan, antara dua cerobong, belakang cerobong, atap rumah belakang.
const kapalJepang = (K, { mutsuki = false } = {}) => {
  K.warna = { lam: ABU, atas: ABU, dek: LINO, bawah: MERAH, garis: GELAP };
  K.lambung({ L: 102.5, B: 9.16, D: 5.8, T: 2.9, dek: [[0, 8.2], [.07, 7.6], [.165, 7.25], [.165, 5.05], [.5, 4.7], [.9, 4.4], [1, 4.35]], haluan: mutsuki ? [[0, 9], [1.4, 3.4], [2.9, 2.7], [5.6, 1.7], [8.2, 0]] : [[0, 8], [1.2, 3], [2.9, 1.5], [8.2, 0]], buritan: [[0, 20], [1.2, 9], [2.3, 3], [2.9, 1.1], [4.35, 0]], masuk: .46, keluar: .42, tajam: [1.3, 1.95], tr: [[0, .08], [2.3, .3], [4.35, .58]], bundar: .05, bilga: 2, datar: .42 });
  const m = () => menara({ gaya: 'terbuka', w: 2.5, l: 2.7, t: 1.9, n: 1, kal: .1, pj: 4.3, cat: ABU });
  K.meriam('m1', m(), 0, .1); 
  // anjungan bertingkat dengan jendela kaca dan kubu terpal
  let z = K.blok('anjungan', .235, .315, 5.2, 2.3, { bulat: [1.8, .8], tingkap: [[1.35, 4]], pintu: 1 }); z = K.blok('anjungan2', .238, .3, 4.8, 2.1, { z, bulat: [1.8, .6], jend: { z: .75, h: .85, sisi: 1, tiang: .75 }, pagar: true });
  K.add('kubu_atas', `${silinder(2.0, 1.0, 0, K.y(.262), z + .5, 'z', 36)} | cut(${silinder(1.94, 1.2, 0, K.y(.262), z + .65, 'z', 36)})`, ABU); K.radar('pengarah', A.pengukur(2.5, ABU), [0, .262, z]); K.pasang('sorot', A.sorot(.4, ABU), [[0, .287, z]]);
  K.tiang('tiang', .315, 15.5, { z: 7.4, r: .17, kaki: 3, andang: [[10, 5.5], [12.6, 3.4]] });
  // cerobong bulat telur, berkerah putih tidak dipakai
  K.blok('rumah_ketel', .335, .52, 3.4, 1.0, { tempelan: false, tingkap: [] });
  [[.365, 1.15, 1.75], [.475, 1.05, 1.6]].forEach(([u, a, b], i) => K.cerobong('cerobong' + (i + 1), u, 7.0, a, b, { z: K.dz(u) + .9, condong: 1.1, topi: 1.0, pipa: 1, gelang: 2, bahan: ABU }));
  K.pasang('corong', [[`${pipa([[0, 0, 0], [0, 0, 1.6], [0, -.7, 2.1]], .42)}`, ABU], ['cyl(.4,.04,segs=20,axis=y) | rot(-35,0,0) | move(0,-.72,2.12)', HITAM]], dua([[1.75, .335], [1.75, .43], [1.75, .52]]));
  // meriam 2 di panggung antara cerobong, 3 di geladak belakang cerobong, 4 di atap rumah belakang
  K.add('panggung_m2', gab([silinder(1.9, 1.7, 0, K.y(.42), K.dz(.42) + .85, 'z', 32), silinder(2.35, .12, 0, K.y(.42), K.dz(.42) + 1.76, 'z', 40)]), ABU); K.meriam('m2', m(), 0, .42, { z: K.dz(.42) + 1.82 });
  let zb = K.blok('rumah_belakang', .72, .83, 3.8, 2.1, { bulat: [.8, .8], tingkap: [[1.25, 4]], pintu: 1, pagar: true }); K.meriam('m3', m(), 0, .695, { arah: 180 }); K.meriam('m4', m(), 0, .795, { z: zb, arah: 180 }); K.tiang('tiang2', .735, 11.5, { z: zb, r: .13, kaki: 0, andang: [[8.4, 3.6]] });
  // tabung torpedo: Kamikaze 3 × 2, Mutsuki 2 × 3
  (mutsuki ? [[.2, 3], [.58, 3]] : [[.2, 2], [.55, 2], [.63, 2]]).forEach(([u, n], i) => K.pasangPart('torpedo' + (i + 1), A.torpedoTabung(n, { cat: ABU, L: mutsuki ? 7.4 : 6.6, r: mutsuki ? .36 : .32 }), [0, u, K.dz(u), 90], ['y', -.6, .6]));
  K.pasang('mg', A.mitraliur(ABU, 1), dua([[2.0, .31, 7.4]])); K.pasang('rel', A.relBomDalam(ABU), [[-1.7, .96], [1.7, .96]]); K.pasang('pelontar', A.pelontarBom(ABU), dua([[2.9, .9]]));
  K.sekoci(dua([[3.6, .35], [3.6, .455]]), { L: 6, B: 1.7 });
  K.pagarTepi(.02, .16, { tinggi: .95 }); K.pagarTepi(.172, .975); K.tingkap(.045, .155, 8, 1.5, .15); K.tingkap(.3, .9, 26, 1.1, .15); K.jangkar(.055, 1.7, .7); K.perlengkapan({ palka: [[0, .145], [0, .87]], tangga: [[1.6, .168, 5.05, 7.25, -1]] }); K.lampuJalan(.25, 2.5, 12);
  K.tali('kawat', [[[0, .02, 8.6], [0, .315, 22]], [[0, .315, 22], [0, .735, 17.5]], [[0, .735, 17.5], [0, .97, 5]]]);
  [-1.5, 1.5].forEach((x, i) => K.propeler('prop' + (i + 1), x, .93, 1.25, 1.2, 3, { poros: 6, x0: x, z0: 1.9, naik: .6 })); K.kemudi('kemudi', 0, .965, .4, 2.3, 2.2, { t: .16 });
};
const kapal = (nama, acuan) => ({ nama, kelompok: KEL, acuan, tahun: 1941, ukuran: [9.16, 102.5, 0], kelas: Kapal, draf: 2.9, halus: 32, lukis: LAUT });
buat('perusak-kamikaze-41', kapal('Kapal perusak Hayate', 'Kelas Kamikaze (Hayate), Desember 1941'), K => kapalJepang(K));
buat('perusak-mutsuki-41', kapal('Kapal perusak Kisaragi', 'Kelas Mutsuki (Kisaragi), Desember 1941'), K => kapalJepang(K, { mutsuki: true }));
buat('perusak-mutsuki-41-hancur', kapal('Kisaragi kena bom', 'Kelas Mutsuki; letak ledakan di belakang anjungan (perkiraan)'), K => {
  kapalJepang(K, { mutsuki: true }); const y = K.y(.33);
  hancur(K, { kena: /^(lambung|lunas|garis_air|geladak|rumah_ketel|anjungan|pagar_tepi|sekoci)/, kecuali: /jendela|tingkap|pintu|gelang|topi/, pusat: [2.6, y, 5.6], r: 4.4, g: [1, 1.5, .8], arah: [.6, .1, 1], benih: 12, sobek: 18, warna: '#2a211b', pelat: '#50575a', hangus: 1.7 });
  K.isi = K.isi.filter(q => !/^(tali|kawat|tiang(_|$)|sorot)/.test(q.nama || ''));
  // tiang depan rebah ke kanan belakang
  K.add('tiang_rebah', gab([pipa([[1.2, K.y(.31), 7.6], [3.8, K.y(.36), 8.4], [7.4, K.y(.44), 6.4]], .16), pipa([[4.4, K.y(.4) + 1.6, 8.1], [6.6, K.y(.4) - 2.4, 7.0]], .09)]), ABU_TUA); K.titik.api = [[2.4, 5.4, -y, 0]];
});
/* Hayate patah dua di antara cerobong: dua badan terpisah supaya bisa tenggelam sendiri-sendiri */
const yP = (.42 - .5) * 102.5 + 4.6, gerigi = (benih, maju) => { const R = acak(benih); return loftZ(deret(-2.13, 24.7, 26).map(z => [z, [[-9.31, yP - 58], [8.87, yP - 58], ...deret(-9.31, 8.87, 15).reverse().map(x => [x, yP + maju + 1.5 * gunung(x / 2.3, z / 1.7, 3, benih) + (R() - .5) * 1.4])]])); };
const separuh = depan => K => {
  kapalJepang(K); K.temp('putus', gerigi(5, depan ? -.3 : 0)); K.isi.unshift(K.isi.pop()); const sisi = y => (depan ? y < yP - 1.2 : y > yP + 1), ada = q => { const N = [...String(q.bentuk).matchAll(/move\([-\d.]+,([-\d.]+),/g)].map(m => +m[1]); return N.length ? N[0] : 0; };
  K.isi = K.isi.flatMap(q => { if (q.temp) return [q]; if (!q.titik) { const id = (q.nama || '').match(/^r_([a-z]+\d*l?)_/)?.[1], P = id && K.poros[id]; if (P) return sisi(-P[2]) ? [q] : []; if (/^(cerobong1|anjungan|kubu_atas|tiang(_|$)|panggung_m2)/.test(q.nama)) return depan ? [q] : []; if (/^(cerobong2|rumah_belakang|tiang2)/.test(q.nama)) return depan ? [] : [q]; if (/^kawat|^tali/.test(q.nama) || (depan ? /^(prop|kemudi|poros|skeg)/ : /^(geladak_0|jangkar|tangga_ibu|lampu_k|pagar_tepi_kawat(_v[123])?$)/).test(q.nama)) return []; q.bentuk = `(${q.bentuk}) | ${depan ? 'intersect' : 'cut'}(_putus)`; q.boleh = 1; return [q]; } const i = q.titik.map((_, k) => k).filter(k => sisi(q.titik[k][1])); return i.length ? [{ ...q, titik: i.map(k => q.titik[k]), putar: q.putar && i.map(k => q.putar[k]), skala: q.skala && i.map(k => q.skala[k]) }] : []; });
  Object.keys(K.poros).forEach(id => { if (!sisi(-K.poros[id][2])) { delete K.poros[id]; delete K.gerak[id]; delete K.anak[id]; } });
  bekasPutus(K, depan ? yP - 1.2 : yP + 1, depan ? -1 : 1, depan ? 9 : 7, { n: 2, sisa: 1, gerigi }); K.titik.poros = [[0, 2.9, -(depan ? yP - 20 : yP + 25)]]; K.titik.api = [[0, 4.5, -(depan ? yP - 1.5 : yP + 1.5)]];
};
buat('perusak-kamikaze-41-haluan', kapal('Hayate patah: bagian depan', 'Kelas Kamikaze; letak patah perkiraan'), separuh(true));
buat('perusak-kamikaze-41-buritan', kapal('Hayate patah: bagian belakang', 'Kelas Kamikaze; letak patah perkiraan'), separuh(false));

/* ================= 2. MERIAM PANTAI 5 INCI ================= */
// Meriam 5"/51: laras 6,64 m, dudukan tiang terbuka, 360°. Sumbu laras z = 1,42. Pemutar (kanan) dan pembidik (kiri) masing-masing punya kursi, roda tangan, dan teleskop.
buat('meriam-pantai-5inci-41', { nama: 'Meriam pantai 5 inci', kelompok: KEL, acuan: 'Meriam kapal 5"/51 dipasang di pantai Wake, 1941', tahun: 1941, halus: 36, lukis: { ...LAUT, bagian: { alas_beton: { pola: 'plester' } } } }, K => {
  const CT = CAT('#5b6350', .66), CT2 = CAT('#474e3f', .7), zt = 1.42;
  K.add('alas_beton', silinder(2.15, .36, 0, 0, -.13, 'z', 56), M('stone', hex('#a59d8a'), .95)); K.add('alas_pelat', silinder(.86, .05, 0, 0, .07, 'z', 48), CT2); K.ulang('alas_baut', gab([silinder(.034, .04, 0, 0, .115, 'z', 6), silinder(.017, .05, 0, 0, .13, 'z', 12)]), lingkar(16, .76, (x, y) => [x, y, 0]), BESI);
  K.add('tiang', bubut([[0, .08], [.68, .08], [.66, .13], [.5, .22], [.42, .42], [.4, .66], [.46, .7], [.46, .76], [0, .76]], 48), CT); K.ulang('tiang_sirip', kotak(.035, .2, .42, 0, .52, .27, .01, [18, 0, 0]), deret(0, 7, 8).map(() => [0, 0, 0]), CT, deret(0, 7, 8).map(i => [0, 0, i * 45 + 22.5]));
  // --- bagian berputar ---
  K.poros.putar = [0, .76, 0]; K.gerak.putar = ['y', -3.14, 3.14]; const p = 'r_putar_';
  K.add(p + 'cincin', gab([bubut([[0, .765], [.54, .765], [.56, .79], [.56, .85], [.5, .89], [0, .89]], 48), ...lingkar(48, .565, (x, y, a) => kotak(.02, .03, .05, x, y, .82, 0, [0, 0, a]))]), CT2);
  [-1, 1].forEach(s => { K.add(p + 'pipi', `extrude2d([(-.4,.86),(.42,.86),(.34,1.12),(.16,1.36),(.14,1.56),(-.14,1.56),(-.16,1.36),(-.34,1.12)], z0=-.04, z1=.04) | rot(90,0,90) | move(${s * .36},0,0)`, CT); K.add(p + 'tutup_poros', gab([silinder(.13, .06, s * .42, 0, zt, 'x', 32), silinder(.06, .09, s * .44, 0, zt, 'x', 24)]), CT2); K.ulang(p + 'baut_poros', silinder(.011, .02, 0, 0, 0, 'x', 6), lingkar(8, .1, (a, b) => [s * .455, a, zt + b]), BESI); });
  // panggung samping, kursi, roda tangan
  [[-1, 'bidik'], [1, 'arah']].forEach(([s, id]) => {
    K.add(p + 'panggung', gab([kotak(.62, 1.5, .03, s * .86, .42, .3, .006), ...deret(-.25, 1.1, 10).map(y => kotak(.6, .02, .012, s * .86, y, .32)), pipa([[s * .5, .1, .8], [s * .72, .1, .5], [s * .8, .1, .3]], .03), pipa([[s * .5, .5, .8], [s * .72, .6, .5], [s * .8, .7, .3]], .03)]), CT2);
    K.add(p + 'kursi', gab([bubut([[0, 0], [.15, 0], [.18, .03], [.17, .05], [0, .035]], 32) + ` | move(${s * .92},.72,.86)`]), CAT('#6b4a30', .7)); K.add(p + 'kursi_tiang', gab([silinder(.025, .55, s * .92, .72, .58, 'z', 16), pipa([[s * .92, .74, .8], [s * .92, .96, .86], [s * .92, .98, 1.14]], .014), kotak(.3, .03, .13, s * .92, .985, 1.17, .012)]), CT2);
    K.poros['roda' + id] = [s * .74, 1.12, -.12]; K.anak['roda' + id] = 'putar'; K.gerak['roda' + id] = ['x', 0, 99]; const w = 'r_roda' + id + '_';
    K.add(w + 'roda', gab([`torus(.19,.014,segs=44,rings=10) | rot(0,90,0) | move(${s * .74},.12,1.12)`, ...[0, 60, 120].map(a => `${kotak(.016, .36, .026, 0, 0, 0, .004)} | rot(${a},0,0) | move(${s * .74},.12,1.12)`), silinder(.035, .07, s * .74, .12, 1.12, 'x', 20)]), SENJATA_GELAP); K.add(w + 'gagang', gab([silinder(.02, .13, s * .82, .29, 1.12, 'x', 18), silinder(.02, .13, s * .82, -.05, 1.12, 'x', 18)]), M('wood', hex('#8a5c34'), .6));
    K.add(p + 'gigi', gab([silinder(.02, .34, s * .57, .12, 1.12, 'x', 14), kotak(.13, .17, .17, s * .48, .12, 1.12, .03), silinder(.016, .3, s * .48, .12, .97, 'z', 12)]), CT2);
  });
  // --- buaian dan laras ---
  K.poros.laras = [0, zt, 0]; K.anak.laras = 'putar'; K.gerak.laras = ['x', -.35, .17]; const l = 'r_laras_';
  K.add(l + 'buaian', `${silinder(.265, 1.35, 0, -.1, zt, 'y', 40)} | add(${silinder(.29, .07, 0, -.74, zt, 'y', 40)}) | add(${silinder(.29, .07, 0, .54, zt, 'y', 40)}) | add(${silinder(.09, .74, 0, 0, zt, 'x', 24)}) | cut(${silinder(.216, 2, 0, -.1, zt, 'y', 40)})`, CT); K.add(l + 'rem', gab([silinder(.085, 1.5, 0, -.18, zt - .345, 'y', 28), silinder(.095, .06, 0, -.92, zt - .345, 'y', 28), silinder(.095, .06, 0, .56, zt - .345, 'y', 28), kotak(.1, .9, .1, 0, -.1, zt - .27, .02), ...[-1, 1].map(s => silinder(.045, 1.2, s * .13, -.15, zt + .275, 'y', 20))]), CT2);
  K.add(l + 'busur', `extrude2d([${[...deret(200, 300, 13).map(a => [.52, a]), ...deret(300, 200, 13).map(a => [.44, a])].map(([r, a]) => `(${f(r * Math.cos(a / 57.3))},${f(r * Math.sin(a / 57.3))})`).join(',')}], z0=-.02, z1=.02) | rot(90,0,90) | move(-.24,0,${zt})`, BESI);
  [-1, 1].forEach(s => { K.add(l + 'teleskop', gab([silinder(.03, .72, s * .6, .02, zt + .22, 'y', 24), silinder(.042, .1, s * .6, -.36, zt + .22, 'y', 24), silinder(.038, .07, s * .6, .4, zt + .22, 'y', 24), kotak(.32, .06, .04, s * .44, -.1, zt + .19, .01), kotak(.32, .06, .04, s * .44, .2, zt + .19, .01)]), SENJATA_GELAP); K.add(l + 'bantal_mata', bubut([[.022, 0], [.05, .01], [.055, .05], [.03, .05]], 24) + ` | rot(-90,0,0) | move(${s * .6},.44,${zt + .22})`, HITAM); K.add(l + 'lensa', silinder(.034, .006, s * .6, -.41, zt + .22, 'y', 24), M('glass', hex('#31505c'), .1, .3)); });
  // laras yang mundur waktu menembak: meruncing dari sungsang ke moncong, tepi moncong menebal sedikit
  K.poros.mundur = [0, zt, 0]; K.anak.mundur = 'laras'; K.gerak.mundur = ['pz', 0, -.32]; const g = 'r_mundur_', y1 = .95, y0 = y1 - 6.64;
  K.add(g + 'laras', `${bubut([[0, -y1], [.235, -y1], [.24, -y1 + .04], [.24, -.6], [.212, -.56], [.212, .82], [.195, 1.0], [.19, 1.9], [.168, 2.0], [.128, 5.2], [.12, 5.45], [.133, 5.52], [.133, 5.66], [.125, -y0], [0, -y0]], 48)} | rot(90,0,0) | cut(${silinder(.0635, 5, 0, y0 + 1.2, 0, 'y', 36)}) | cut(${silinder(.085, 1.6, 0, y1 - .5, 0, 'y', 36)}) | move(0,0,${zt})`, CT); K.add(g + 'gelang', gab([[.6, .245], [-1.0, .2], [-1.95, .195]].map(([y, r]) => `${silinder(r, .035, 0, y, zt, 'y', 44)} | cut(${silinder(r - .04, .2, 0, y, zt, 'y', 40)})`)), CT2); K.add(g + 'telinga', gab([kotak(.16, .16, .3, 0, .72, zt - .3, .03), kotak(.1, .12, .18, 0, .72, zt + .27, .02)]), CT2);
  // tutup sungsang berulir berayun ke kanan
  K.poros.sungsang = [.215, zt, -(y1 + .01)]; K.anak.sungsang = 'mundur'; K.gerak.sungsang = ['y', 0, 1.9]; const b = 'r_sungsang_';
  K.add(b + 'sumbat', `${silinder(.082, .3, 0, y1 - .12, zt, 'y', 36)} | cut(${gab([45, 165, 285].map(a => `${kotak(.05, .24, .04, 0, 0, .085)} | rot(0,${a},0) | move(0,${y1 - .16},${zt})`))})`, KROM); K.add(b + 'daun', gab([`${silinder(.17, .07, 0, y1 + .05, zt, 'y', 40)}`, kotak(.16, .06, .16, .15, y1 + .045, zt, .02), silinder(.03, .24, .225, y1 + .045, zt, 'z', 20), silinder(.05, .05, 0, y1 + .1, zt, 'y', 24)]), CT2); K.add(b + 'tuas', gab([pipa([[0, y1 + .12, zt], [-.12, y1 + .14, zt + .05], [-.3, y1 + .13, zt + .1]], .014), silinder(.022, .13, -.35, y1 + .13, zt + .118, 'x', 18)]), KROM);
  K.titik.berdiri = [[-1.5, .05, -2.0, 0, 'pengisi'], [1.5, .05, -2.1, 0, 'pembawa peluru'], [-.6, .05, -2.5, 0, 'pemegang tutup sungsang'], [0, .05, -3.2, 0, 'komandan meriam']]; K.titik.duduk = [[-.92, .9, -.72, 0, 'pembidik'], [.92, .9, -.72, 0, 'pemutar']]; K.titik.api = [[0, zt, -y0]]; K.titik.kamera = [[-2.4, 1.75, -1.7, -.4, 1.15, 0], [-1.6, 2.1, -3.2, .5, 1.4, 8]];
});
buat('peluru-meriam-5inci-51', { nama: 'Peluru dan kantong mesiu 5 inci', kelompok: KEL, acuan: 'Peluru 5 inci 23 kg dan kantong mesiu 5"/51', tahun: 1941, halus: 40, buka: [], lukis: { ...LAUT, px: 1024, bagian: { kantong: { pola: 'beludru' } } } }, K => {
  K.add('badan', bubut([[0, 0], [.055, 0], [.06, .008], [.0625, .03], [.0625, .27], [.06, .33], [.051, .4], [.036, .46], [.018, .505], [0, .515]], 44), CAT('#3f4447', .5, .35)); K.add('cincin', gab([.045, .062].map(z => `torus(.0625,.0035,segs=44,rings=8) | move(0,0,${z})`)), TEMBAGA); K.add('ujung', bubut([[0, .5], [.016, .5], [.012, .52], [0, .528]], 28), KUNINGAN);
  K.add('kantong', bubut([[0, 0], [.055, .004], [.066, .02], [.069, .1], [.066, .2], [.069, .3], [.067, .42], [.06, .5], [.04, .52], [0, .525]], 32) + ' | move(.24,0,0)', M('canvas', hex('#d2c7a5'), .95)); K.add('ikatan', gab([.12, .27, .41].map(z => `torus(.069,.005,segs=36,rings=8) | move(.24,0,${z})`).concat([0, 90, 180, 270].map(a => `${pipa([[.069, 0, .02], [.0715, 0, .27], [.061, 0, .5]], .004)} | rot(0,0,${a}) | move(.24,0,0)`))), M('rope', hex('#93815c'), .95)); K.add('tutup_kantong', silinder(.05, .008, .24, 0, -.002, 'z', 32), M('canvas', hex('#9c3a2c'), .95));
});

/* ================= 3. POS MERIAM DAN PANTAI ================= */
const pantai = (x, y) => { const d = y + 21 + 2.2 * gunung(x / 15, 2, 3, 4); return d < 0 ? Math.max(-2.4, d * .11) : d < 9 ? d * .2 : 1.8 + .9 * (1 - Math.exp(-(d - 9) / 6)) + .35 * gunung(x / 8, y / 8, 3, 6); };
const PG = 2.62, rataPos = (x, y) => { const d = Math.hypot(x, y), k = Math.max(0, Math.min(1, (7 - d) / 2.6)); return pantai(x, y) * (1 - k) + PG * k; };
const karung = (K, R, n, lapis, buka) => { const T = [], P = [], A0 = acak(61); for (let k = 0; k < lapis; k++) for (let i = 0; i < n; i++) { const a = (i + (k % 2) * .5) * 360 / n; if (buka(a % 360)) continue; const r = R - k * .05 + (A0() - .5) * .05; T.push([Math.cos(a / 57.3) * r, Math.sin(a / 57.3) * r, k * .165 + .07]); P.push([(A0() - .5) * 7, (A0() - .5) * 6, a + 90 + (A0() - .5) * 8]); } return [T, P]; };
buat('pos-meriam-pantai-41', { nama: 'Pos meriam: karung pasir dan jaring', kelompok: KEL, acuan: 'Pos meriam 5 inci pantai Wake (terbuka, berjaring kamuflase)', tahun: 1941, halus: 24, longgar: true, buka: ['jaring'], lukis: { besar: true, px: 2048, lumpur: .4, bagian: { karung: { pola: 'kain' }, tiang: { pola: 'kayu' }, r_jaring_kain: { pola: 'anyam', skala: .5 } } } }, K => {
  const kar = kotak(.62, .36, .17, 0, 0, 0, .08), buka = a => a > 68 && a < 112; [[3.75, 38, 6], [4.12, 42, 4]].forEach(([R, n, l], i) => { const [T, P] = karung(K, R, n, l, buka); K.ulang('karung' + i, kar, T, M('canvas', hex(i ? '#bba97e' : '#c6b48a'), .95), P); });
  K.ulang('karung_leher', gab([-.24, .24].map(y => kotak(.07, .1, .05, .33, y * .3, 0, .02))), karung(K, 3.75, 38, 6, buka)[0], M('canvas', hex('#9c8a62'), .95), karung(K, 3.75, 38, 6, buka)[1]);
  // peti peluru dan rak di dinding dalam
  const at = [[-2.75, 1.2, 0, 62], [-2.95, .3, 0, 80], [2.8, 1.1, 0, -60], [-2.78, 1.22, .36, 58]]; K.ulang('peti', gab([kotak(.72, .44, .3, 0, 0, .17, .01), kotak(.76, .48, .035, 0, 0, .335, .006), ...[-.25, .25].map(x => kotak(.06, .47, .33, x, 0, .17))]), at.map(q => q.slice(0, 3)), M('wood', hex('#8b7650'), .9), at.map(q => [0, 0, q[3]]));
  const PL = deret(-150, -205, 9).map(a => [Math.cos(a / 57.3) * 3.12, Math.sin(a / 57.3) * 3.12, .02]); K.ulang('peluru', bubut([[0, 0], [.06, 0], [.0625, .03], [.0625, .27], [.05, .4], [.03, .475], [0, .515]], 28), PL, CAT('#3f4447', .5, .35)); K.ulang('peluru_cincin', 'torus(.0625,.004,segs=28,rings=6) | move(0,0,.05)', PL, TEMBAGA);
  // tiang dan jaring: anyaman tali melengkung + kain hijau pasir; bisa disibak
  const TG = [[-4.3, -3.4], [4.3, -3.4], [-4.5, 3.9], [4.5, 3.9]]; K.ulang('tiang_kayu', silinder(.055, 3.5, 0, 0, 1.6, 'z', 14), TG.map(([x, y]) => [x, y, 0]), M('wood', hex('#8a7049'), .9), TG.map(([x, y]) => [y > 0 ? -5 : 4, x > 0 ? 4 : -4, 0])); K.ulang('pasak', silinder(.025, .5, 0, 0, .1, 'z', 10), TG.map(([x, y]) => [x * 1.55, y * 1.5, 0]), M('wood', hex('#7a6340'), .9)); K.add('tali_pancang', gab(TG.map(([x, y]) => pipaH([[x * 1.02, y * 1.02, 3.3], [x * 1.55, y * 1.5, .3]], .012))), M('rope', hex('#a29067'), .95));
  K.poros.jaring = [0, 3.3, -4]; K.gerak.jaring = ['x', 0, .5]; const hN = (u, v) => { const x = (u * 2 - 1), y = (v * 2 - 1); return [x * 4.45, .25 + y * 3.7, 3.32 - .62 * (1 - x * x) * (1 - y * y) - .22 * (1 - Math.abs(x * y)) + .06 * Math.sin(u * 23) * Math.sin(v * 19)]; };
  const nT = 25; K.add('r_jaring_tali', gab([...deret(0, 1, nT).map(u => pipaH(deret(0, 1, 14).map(v => hN(u, v)), .008, 4)), ...deret(0, 1, nT).map(v => pipaH(deret(0, 1, 14).map(u => hN(u, v)), .008, 4))]), M('rope', hex('#6e6748'), .95));
  const R = acak(71); [['#6d7447', 0], ['#8f8559', 1], ['#54603a', 2]].forEach(([w, i]) => { const L = deret(0, 1, 250).map(() => hN(R(), R())); K.ulang('r_jaring_kain' + i, `sheet([[(-.2,-.05,0),(-.07,-.06,-.03),(.08,-.05,.01),(.21,-.04,-.04)],[(-.19,.05,-.02),(-.06,.05,.01),(.07,.06,-.03),(.2,.05,0)]], t=.008)`, L, M('canvas', hex(w), .95), L.map(() => [(R() - .5) * 40, (R() - .5) * 40, R() * 360])); });
  K.titik.poros = [[0, 0, 0]]; K.titik.kamera = [[-1.5, 1.75, -2.6, 1, 1.3, 14]];
});
buat('pantai-wake', { nama: 'Pantai karang Wake', kelompok: KEL, acuan: 'Pantai atol Wake: pasir karang dan semak rendah (umum)', tahun: 1941, halus: 0, longgar: true, buka: [], lukis: { besar: true, px: 2048, lumpur: 0, bagian: { pasir: { pola: 'medan', skala: 4, warna2: '#a4977b' }, basah: { pola: 'medan', skala: 5, warna2: '#6b6350' }, karang: { pola: 'batu', skala: 1 }, daun: { pola: 'tajuk', skala: .5 } } } }, K => {
  const L = (y0, y1, nv, dz) => lembar(121, nv, (u, v) => { const x = (u - .5) * 170, y = y0 + (y1 - y0) * v; return [x, y, rataPos(x, y) + .05 * gunung(x / 1.6, y / 1.6, 2, 3) + dz]; }, .14);
  K.add('basah', L(-46, -14.5, 22, 0), M('soil', hex('#8b8068'), .55)); K.add('pasir', L(-16.5, 48, 56, .03), M('soil', hex('#cdbf9c'), .95));
  const R = acak(29), at = n => (a, b) => deret(0, 1, n).map(() => { const x = (R() - .5) * 160, y = a + (b - a) * R(); return [x, y, rataPos(x, y)]; }), jauh = T => T.filter(([x, y]) => Math.hypot(x, y) > 8), ap = T => T.map(() => [R() * 30, R() * 30, R() * 360]);
  [[.6, 46, -27, -10], [.3, 170, -28, 4], [.13, 420, -26, 44]].forEach(([r, n, a, b], i) => { const T = jauh(at(n)(a, b)); K.ulang('karang' + i, `icosphere(${r},subdiv=2) | deform("noise",amount=${f(r * .55)},scale=${f(1.9 / r)},octaves=2,seed=${4 + i}) | scale(1.35,1,.55)`, T, M('stone', hex(i ? '#b8ae98' : '#8f8878'), .95), ap(T)); });
  const T = jauh(at(330)(0, 46)); K.ulang('rumput', gab(deret(0, 300, 7).map((a, i) => `cone(.022,.003,${f(.42 + .1 * (i % 3))},segs=3) | rot(${16 + 6 * (i % 4)},0,${a}) | move(${f(.06 * Math.cos(a))},${f(.06 * Math.sin(a))},.18)`)), T, M('grass', hex('#8d9455'), .95), T.map(() => [0, 0, R() * 360]));
  const tn = (n, a, b, k0, k1) => jauh(at(n)(a, b)).filter(([x, y]) => y > 7 || Math.abs(x) > 38).map(([x, y, z]) => [+x.toFixed(2), +(z - .1).toFixed(2), +(-y).toFixed(2), Math.round(R() * 360), +(k0 + (k1 - k0) * R()).toFixed(2)]); K.titik.tanam = { 'semak-pasifik': [...tn(34, -2, 14, .6, 1), ...tn(80, 10, 46, .9, 1.7)] }; K.titik.meriam = [[0, PG + .12, 0, 0]]; K.titik.air = [[0, 0, 0]]; K.titik.kamera = [[-1.7, PG + 1.8, -3, 3, PG + .8, 30]];
});

/* ================= 4. PEMBURU WAKE ================= */
class F4F extends Pesawat { }
buat('pemburu-wake-41', { nama: 'Pemburu Wildcat di Wake', kelompok: KEL, acuan: 'Grumman F4F-3 Wildcat: empat senapan, sayap tetap, dua bom 100 pon', tahun: 1941, ukuran: [11.58, 8.76, 3.6], kelas: F4F, halus: 28, lukis: { keluarga: 'udara', px: 2048 } }, K => {
  BALING2['pemburu-gembung-induk-41'].buat(K); K.isi = K.isi.filter(q => !/^senapan/.test(q.nama || '')); const Z = 1.85; larasMG(K, 'senapan', cermin([2.35, -.95, Z + .1], [2.65, -.92, Z + .12]), .2, .02);
  const BOM = CAT('#575c45', .6), KUNING = CAT('#c29a3a', .6);
  [[-1, 'bomkiri'], [1, 'bomkanan']].forEach(([s, id]) => { const x = s * 2.0, y = -.1, z = Z - .28; K.poros[id] = [x, z, -y]; K.gerak[id] = ['py', 0, -3]; const a = `r_${id}_`;
    K.add(a + 'badan', bubut([[0, -.36], [.03, -.355], [.075, -.32], [.1, -.24], [.104, -.1], [.104, .16], [.085, .27], [.05, .37], [.035, .43], [0, .43]], 32) + ` | rot(-90,0,0) | move(${x},${y},${f(z)})`, BOM); K.add(a + 'hidung', bubut([[0, -.42], [.018, -.415], [.03, -.37], [.03, -.33], [0, -.33]], 20) + ` | rot(-90,0,0) | move(${x},${y},${f(z)})`, KUNINGAN); K.add(a + 'gelang', `torus(.1035,.004,segs=32,rings=6) | rot(90,0,0) | move(${x},${f(y - .16)},${f(z)})`, KUNING);
    K.add(a + 'sirip', gab([...[45, 135].map(q => `${kotak(.008, .16, .28, 0, 0, 0)} | rot(0,${q},0) | move(${x},${f(y + .42)},${f(z)})`), `extrude2d([(-.1,-.1),(.1,-.1),(.1,.1),(-.1,.1)], z0=-.06, z1=.06) | cut(extrude2d([(-.094,-.094),(.094,-.094),(.094,.094),(-.094,.094)], z0=-.1, z1=.1)) | rot(90,0,0) | move(${x},${f(y + .44)},${f(z)})`]), BOM); K.add('rak_bom', gab([kotak(.07, .5, .1, x, y, z + .15, .02), ...[-.16, .16].map(d => pipa([[x - .09, y + d, z + .06], [x, y + d, z + .13], [x + .09, y + d, z + .06]], .01))]), CAT('#8d9394', .6)); });
});

/* ================= 5. ATOL WAKE DARI UDARA ================= */
// Skala 1 : 10 (1 unit = 10 m). Utara = −y … dibalik ke kamera: x = timur, y = utara. Bentuk V terbuka ke barat laut: Wake di tengah, Wilkes di ujung barat, Peale di utara. Garis pantai perkiraan.
buat('atol-wake-udara', { nama: 'Pulau Wake dari udara', kelompok: KEL, acuan: 'Atol Wake (skala 1 : 10, garis pantai perkiraan)', tahun: 1941, halus: 0, longgar: true, buka: [], lukis: { besar: true, px: 2048, lumpur: 0, bagian: { darat: { pola: 'tajuk', skala: 14, warna2: '#6f7c45' }, pasir: { pola: 'medan', skala: 40, warna2: '#b9ab88' }, karang: { pola: 'medan', skala: 55, warna2: '#2f8d8c' }, laguna: { pola: 'medan', skala: 90, warna2: '#4fb3a6' }, buih: { pola: 'medan', skala: 12, warna2: '#cfdcd9' }, landasan: { pola: 'medan', skala: 20, warna2: '#c0b494' } } } }, K => {
  const SEL = [[340, -215], [290, -205], [210, -168], [120, -120], [20, -70], [-70, -18], [-120, 14]], WIL = [[-138, 26], [-180, 52], [-225, 74], [-268, 88]], UT = [[340, -215], [352, -150], [345, -70], [330, 10], [300, 70], [240, 118], [175, 152], [118, 180]], PEA = [[104, 190], [60, 214], [10, 226], [-45, 222], [-88, 208]];
  const susur = L => { const s = [0]; for (let i = 1; i < L.length; i++) s.push(s[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); return t => { const d = t * s.at(-1); let i = 1; while (i < s.length - 1 && s[i] < d) i++; const k = (d - s[i - 1]) / (s[i] - s[i - 1]), at = q => { const p0 = L[Math.max(0, q - 1)], p1 = L[Math.min(L.length - 1, q + 1)]; return [p1[0] - p0[0], p1[1] - p0[1]]; }, a = at(i - 1), b = at(i), tx = a[0] + (b[0] - a[0]) * k, ty = a[1] + (b[1] - a[1]) * k, m = Math.hypot(tx, ty), pr = k; return [L[i - 1][0] + (L[i][0] - L[i - 1][0]) * pr, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * pr, -ty / m, tx / m]; }; };
  const pita = (L, w, z, { n = 90, m = 13, tumpul = .06, kasar = .2, benih = 1, cembung = .6, geser = 0 } = {}) => { const S = susur(L); return lembar(n, m, (u, v) => { const [x, y, nx, ny] = S(u), t = Math.min(u, 1 - u) / tumpul, e = t < 1 ? Math.sqrt(Math.max(.0004, 1 - (1 - t) ** 2)) : 1, q = v * 2 - 1, r = w(u) * e * (1 + kasar * gunung(u * 26, q > 0 ? 3 : 8, 3, benih)), o = q * r + geser; return [x + nx * o, y + ny * o, z + cembung * (1 - q * q) * Math.min(1, e * 1.5) + (cembung ? .25 * gunung(x / 9, y / 9, 3, benih) : 0)]; }, .5); };
  const bagian = [['sel', SEL, u => 44 - 14 * u, 1], ['wil', WIL, u => 30 - 8 * u, 5], ['ut', UT, u => 36 - 8 * u + 14 * Math.exp(-(((u - .55) / .16) ** 2)), 9], ['pea', PEA, u => 27 + 7 * Math.sin(u * 3.14), 13]];
  // laguna: isi V di antara dua lengan; karang dangkal di sekeliling
  const Sa = susur([...SEL, ...WIL]), Sb = susur([...UT, ...PEA]); K.add('laguna', lembar(80, 40, (u, v) => { const a = Sa(.02 + .97 * u), b = Sb(.02 + .97 * u); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v, -1.6 + .2 * gunung(u * 9, v * 9, 3, 2)]; }, .5), M('paint', hex('#5cb5a6'), .35));
  K.add('karang', gab([pita([...SEL, ...WIL, [-300, 98]], () => 84, -2.6, { tumpul: .07, kasar: .16, benih: 21, cembung: .5, n: 120 }), pita([...UT, ...PEA, [-122, 196]], () => 80, -2.75, { tumpul: .07, kasar: .16, benih: 25, cembung: .5, n: 120 }), pita([[-296, 96], [-262, 150], [-190, 186], [-116, 200]], () => 34, -2.9, { tumpul: .1, kasar: .16, benih: 28, cembung: .5 })]), M('paint', hex('#2c8d88'), .3));
  bagian.forEach(([n, L, w, b]) => { K.add('pasir_' + n, pita(L, u => w(u) + 9, .1, { benih: b, cembung: 1.4 }), M('soil', hex('#e2d6b6'), .95)); K.add('darat_' + n, pita(L, u => w(u) - 3, .75, { benih: b + 1, cembung: 2.1, kasar: .3, m: 17 }), M('grass', hex('#7f8c50'), .95)); });
  // ombak pecah di tepi karang: pita putih putus-putus
  const R = acak(17), GB = [...deret(.02, .98, 60).map(t => [Sa(t), -1]), ...deret(.02, .98, 60).map(t => [Sb(t), 1])], sisi = GB.map(([[x, y, nx, ny]]) => { const p = [x + nx * 40, y + ny * 40], q = [x - nx * 40, y - ny * 40], d = ([a, c]) => Math.hypot(a - 60, c - 20); return d(p) > d(q) ? 1 : -1; });
  K.ulang('buih', `sheet([${deret(0, 1, 7).map(u => { const y = (u - .5) * 26, w = 2.6 * Math.sin(Math.PI * Math.min(.97, Math.max(.03, u))) + .2, o = 1.6 * Math.sin(u * 9); return `[(${f(o - w)},${f(y)},0),(${f(o + w)},${f(y)},0)]`; }).join(',')}], t=.3)`, GB.map(([[x, y, nx, ny]], i) => { const o = sisi[i] * (81 + 5 * (R() - .5)); return [x + nx * o, y + ny * o, -1.9]; }), M('paint', hex('#f2f5f1'), .6), GB.map(([[, , nx, ny]]) => [0, 0, Math.atan2(ny, nx) * 57.3 + (R() - .5) * 14]));
  // landasan, jalan, dan bangunan perkemahan (titik kecil)
  K.add('landasan', `${kotak(150, 6.5, .5, 0, 0, 0)} | rot(0,0,-27) | move(236,-181,3.6)`, M('soil', hex('#efe6cc'), .95)); [SEL, UT].forEach((L, i) => { const S = susur(L); K.add('jalan' + i, lembar(60, 2, (u, v) => { const [x, y, nx, ny] = S(.12 + .84 * u), o = (v - .5) * 1.8 + (i ? 4 : -10); return [x + nx * o, y + ny * o, 3.65]; }, .3), M('soil', hex('#eee4c8'), .95)); });
  const T = [...deret(0, 1, 16).map(() => [120 + 60 * R(), 160 + 14 * R() - 12, 3]), ...deret(0, 1, 14).map(() => [-60 + 50 * R(), -26 + 14 * R(), 3]), ...deret(0, 1, 9).map(() => [-20 + 50 * R(), 222 + 8 * R(), 3])]; K.ulang('bangunan', gab([kotak(3.2, 1.3, .9, 0, 0, .45), kotak(3.4, 1.0, .3, 0, 0, 1.0)]), T, CAT('#c9c4b2', .8), T.map(() => [0, 0, R() * 180]));
  K.titik.kamera = [[60, 760, 640, 30, 0, 20]]; K.titik.laut = [[0, -2.2, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-wake.mjs', ASET);
