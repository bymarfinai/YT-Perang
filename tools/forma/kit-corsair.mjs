#!/usr/bin/env node
// Kit episode 072 (Hudner dan Brown, Korea Utara, 4 Desember 1950): pesawat bersayap camar yang patah di salju, yang mendarat perut, kokpitnya, dan kapak kecil.
// Bentuk dari stok pemburu-sayap-camar-43 (stoknya tidak diubah). Pakai: node tools/forma/kit-corsair.mjs [kunci…]
// Hidung −y, z atas, meter; permukaan salju di z = 0. Tanpa lambang, nomor, atau tulisan.
import { pabrikCerita, tulisCerita, hancur, acak, gunung, lembar, kotak, silinder, bola, pipa, deret, CAT, M, hex, HITAM, BESI, f } from './alat-cerita.mjs';
import { ASET as BALING2 } from './kit-alut-baling-2.mjs';
import { badan, luwes, pipaH, kump, gab, dasarPemburu, panel, jamGerak, kotakGas, rodaTrim, radio, bidikPantul, KUSUT } from './alat-kokpit.mjs';
import { gerakan, bidangRobek, pecahKeping, pelatRobek, selubungKusut, rentangLoft } from './alat-bangkai.mjs';
export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA), KEL = '072 Hudner dan Brown', STOK = 'pemburu-sayap-camar-43';
const Z = 2.42, SALJU = M('plaster', hex('#eef2f5'), .95), PRIMER = CAT('#6d7650', .75), PELAT = CAT('#8d9294', .5, .6), PIPA_BAJA = CAT('#55595a', .55, .5), BIRU_TUA = CAT('#26303c', .7);

/* ---------- penampang badan stok ---------- [y, setengah lebar, atas, bawah, z] */
const BADAN = [[-2.2, .63, .63, .65, Z], [-1.2, .62, .62, .68, Z], [.2, .56, .58, .66, Z], [1.4, .48, .6, .6, Z], [2.3, .42, .62, .54, Z], [3.6, .29, .44, .38, Z + .04], [5.1, .12, .24, .18, Z + .1]];
const cincin = (y, d = 0) => { const i = Math.max(0, BADAN.findIndex((q, k) => k < BADAN.length - 1 && y <= BADAN[k + 1][0])), a = BADAN[i], b = BADAN[i + 1], q = a.map((v, k) => v + (b[k] - v) * (y - a[0]) / (b[0] - a[0])); return s => { const c = Math.cos(s * Math.PI / 180), t = Math.sin(s * Math.PI / 180); return [(q[1] + d) * c, y, q[4] + ((t > 0 ? q[2] : q[3]) + d) * t]; }; };

/** bilah baling-baling tertekuk: sudut a, panjang pj, tekuk ke belakang, puntir */
export const bilah = (a, pj, tekuk, puntir, kp) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return deret(0, 1, 13).map(t => { const r = .15 + (pj - .15) * t, w = [.09, .17, .185, .18, .15, .07][Math.min(5, Math.floor(t * 5.99))] * (t > .93 ? .75 : 1), pi = (62 - 46 * t + puntir * t * t) * Math.PI / 180, y = -3.44 + tekuk * t ** 2.4, rr = r - Math.abs(tekuk) * .35 * t ** 3; return [-1, 0, 1].map(k => { const u = k * w * Math.cos(pi), v = -k * w * Math.sin(pi); return [s * rr + c * u, y + v, Z + c * rr - s * u]; }); }); };
/* ================= 1. PATAH DI SALJU ================= */
// Pesawat Jesse Brown: jatuh roda terlipat di lereng. Mesin lepas dan melintir ke samping, badan penyok di kokpit (kakinya terjepit di situ), ekor tertekuk, ujung sayap kiri lepas.
// Yang pasti: hidung patah, berasap, badan penyok di dekat papan alat. Letak tepat patahan ekor dan sayap perkiraan.
// Part: r_kanopi (pz 0..−0,55 = terbuka), r_salju (gundukan yang terdorong; sembunyikan kalau medan adegan sudah punya gundukan sendiri).
buat('pemburu-sayap-camar-patah-50', { nama: 'Pesawat sayap camar patah di salju', kelompok: KEL, acuan: 'F4U-4 Corsair Jesse Brown, Chosin 1950 (dari pesawat stok F4U-1A; letak patahan perkiraan)', tahun: 1950, halus: 30, lukis: { keluarga: 'udara', px: 2048, bagian: { salju: { pola: 'polos' }, bilah: { pola: 'polos' }, badan_garis: { pola: 'polos' }, badan_panel: { pola: 'polos' }, jelaga1_badan_garis: { pola: 'polos' }, kanopi: { aus: -2 } } } }, K => {
  BALING2[STOK].buat(K);
  K.isi = K.isi.filter(q => q.temp || !/^(kaki_|r_f[lr]_|r_rc_|sumur|antena|kait|r_baling_bilah|r_baling_ujung|mesin_sirip)/.test(q.nama));
  const yM = -1.62, yE = 3.12, xS = -2.72;
  K.temp('robek_mesin', bidangRobek('y', yM, -1, { benih: 3, gerigi: .13, lebar: 1.6, z0: 1.2, z1: 3.7 })); K.temp('robek_ekor', bidangRobek('y', yE, 1, { benih: 5, gerigi: .05, lebar: 3, z0: 1.2, z1: 4.6 })); K.temp('robek_sayap', bidangRobek('x', xS, -1, { benih: 8, gerigi: .16, lebar: 3, z0: .8, z1: 3.4, n: 31 }));
  K.temp('rongga', badan([[-2.32, .595, .595, .615, Z, 2.05], [-1.28, .585, .585, .645, Z, 2.05]], { n: 2.05, seg: 40 }));
  K.isi.unshift(...K.isi.splice(-4));

  /* rincian di tempat patah, masih di letak asal */
  const tambah = (kp, nama, bentuk, bahan) => { K.add(nama, bentuk, bahan); K.isi.at(-1).kp = kp; };
  // dinding api di badan: pelat, dudukan mesin yang patah, tangki minyak, selang putus
  tambah('badan', 'dinding_api', silinder(.6, .035, 0, -1.27, Z, 'y', 40), PELAT); tambah('badan', 'dinding_api_rusuk', kump([...[-.3, 0, .3].map(x => kotak(.035, .04, 1.05 - Math.abs(x) * .6, x, -1.3, Z, .006)), kotak(1.05, .035, .035, 0, -1.31, Z + .12, .006)]), PRIMER);
  tambah('badan', 'tangki_minyak', `${silinder(.2, .5, 0, -1.47, Z + .3, 'x', 28)} | add(${bola(.05, .2, .2, .25, -1.47, Z + .3, 20)}) | add(${bola(.05, .2, .2, -.25, -1.47, Z + .3, 20)})`, CAT('#7f8583', .45, .5));
  tambah('badan', 'dudukan_patah', kump([[.42, .34, .1, -.2], [-.42, .34, -.18, .1], [.44, -.36, .16, -.1], [-.44, -.36, -.1, -.22]].map(([x, z, a, b]) => pipaH([[x, -1.27, Z + z], [x * .95, -1.5, Z + z * .92], [x * .9 + a * .6, -1.72, Z + z * .8 + b * .5], [x * .85 + a, -1.86, Z + z * .7 + b]], .024, 10))), PIPA_BAJA);
  const R = acak(72); tambah('badan', 'selang', kump(deret(0, 6, 7).map(i => { const x = -.4 + .13 * i, z = Z - .1 - .35 * R(); return luwes([[x, -1.28, z], [x + .06 * (R() - .5), -1.46, z + .05], [x + .14 * (R() - .5), -1.66, z - .12 - .15 * R()], [x + .2 * (R() - .5), -1.76, z - .32 - .2 * R()]], .008 + .007 * R(), .05); })), HITAM);
  tambah('badan', 'pelat_robek_badan', pelatRobek(cincin(-1.52), [0, -1, 0], [0, -1.52, Z], { n: 19, panjang: .3, buka: .8, benih: 4, boleh: .85 }), PELAT);
  // belakang mesin: karter bantu, cincin dudukan, tabung bengkok
  tambah('mesin', 'karter_belakang', kump([silinder(.36, .5, 0, -2.36, Z, 'y', 32), silinder(.26, .3, 0, -2.0, Z, 'y', 28), silinder(.1, .3, .2, -1.95, Z + .12, 'y', 20), silinder(.085, .26, -.18, -1.96, Z - .15, 'y', 20), silinder(.07, .3, -.05, -1.94, Z + .24, 'y', 18), kotak(.24, .16, .2, .02, -1.93, Z - .32, .02)]), CAT('#4b4e4e', .5, .5));
  tambah('mesin', 'cincin_dudukan', `torus(.46,.026,segs=44,rings=10) | rot(90,0,0) | move(0,-2.12,${Z})`, PIPA_BAJA); tambah('mesin', 'dudukan_mesin', kump([[45, .1], [135, -.16], [225, .2], [315, -.12]].map(([a, b]) => { const c = Math.cos(a / 57.3) * .46, s = Math.sin(a / 57.3) * .46; return pipaH([[c, -2.12, Z + s], [c * .98 + b * .3, -1.86, Z + s * .96], [c * .9 + b, -1.66, Z + s * .85 - b * .6]], .024, 10); })), PIPA_BAJA);
  tambah('mesin', 'pipa_buang', kump(deret(200, 340, 6).map(a => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return pipaH([[c * .3, -2.5, Z + s * .3], [c * .47, -2.25, Z + s * .47], [c * .5, -1.95, Z + s * .5]], .036, 12); })), CAT('#6b4a38', .7, .4));
  tambah('mesin', 'pelat_robek_mesin', pelatRobek(cincin(-1.7), [0, 1, 0], [0, -1.7, Z], { n: 17, panjang: .24, buka: .7, benih: 9, boleh: .8 }), PELAT);
  // baling-baling: tiga bilah tertekuk ke belakang, satu ujungnya patah
  const BL = [[28, 2.0, 1.15, 30], [148, 2.0, .95, -20], [268, 1.35, .35, 15]]; BL.forEach(([a, p, t, u], i) => { const B = bilah(a, p, t, u); tambah('mesin', 'bilah', `sheet([${B.map(b => `[${b.map(q => `(${q.map(f).join(',')})`).join(',')}]`).join(',')}], t=.034)`, CAT('#1f2123', .55, .3)); if (i < 2) tambah('mesin', 'bilah_ujung', `sheet([${B.slice(-2).map(b => `[${b.map(q => `(${q.map(f).join(',')})`).join(',')}]`).join(',')}], t=.038)`, CAT('#d8b12f', .6)); }); 
  // bekas patah sayap kiri: tiang penyangga, rusuk, pelat robek di kedua sisi
  const sy = [-.98, 1.35], zs = 1.6, sayapC = (x, lebar) => a => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3), y = sy[0] + (sy[1] - sy[0]) * (.5 + .5 * c); return [x, y, zs + s * .14 * lebar * Math.sqrt(Math.max(.08, 1 - ((y - .0) / 1.45) ** 2))]; };
  tambah('badan', 'tiang_sayap', kump([[-.35, .2], [.55, .13]].map(([y, h]) => kotak(.62, .035, h, xS - .1, y, zs, .004, [0, 4, 6]))), PRIMER); tambah('badan', 'rusuk_sayap', kotak(.02, 1.9, .16, xS + .22, .1, zs, .004), PRIMER);
  tambah('sayap', 'tiang_sayap_lepas', kump([[-.35, .2], [.55, .13]].map(([y, h]) => kotak(.5, .035, h, xS - .1, y, zs + .02, .004, [0, -6, -5]))), PRIMER);
  tambah('badan', 'pelat_robek_sayap', pelatRobek(sayapC(xS + .02, 1), [-1, 0, 0], [xS, .18, zs], { n: 14, panjang: .22, buka: .8, benih: 12, boleh: .8 }), PELAT); tambah('sayap', 'pelat_robek_lepas', pelatRobek(sayapC(xS - .04, 1), [1, 0, 0], [xS, .18, zs], { n: 14, panjang: .2, buka: .7, benih: 13, boleh: .75 }), PELAT);

  /* gerak tiap keping: seluruhnya turun 1,42 m ke salju */
  const H = -1.42, G = { badan: gerakan([0, 0, Z], [1.5, 3, 0], [0, 0, H]), mesin: gerakan([0, -1.7, Z], [9, -14, 31], [.42, -.62, H - .4]), ekor: gerakan([0, yE, Z - .2], [-6, 3, -13], [-.05, .06, H + .0]), sayap: gerakan([xS, .2, 1.6], [4, -13, 24], [-.75, .55, -1.3]) };
  const sayapKiri = q => /^(sayap_l_|r_aill_)/.test(q.nama), letakX = q => rentangLoft(q.bentuk);
  pecahKeping(K, {
    badan: { gerak: G.badan, pilih: (q, p) => {
      if (/^(mesin_|r_baling|stabilo|r_elev|sirip|r_kemudi)/.test(q.nama)) return false; if (p) return !(p[0] < xS - .02);
      if (sayapKiri(q)) { const [a, b] = letakX(q); return b < xS - .15 ? false : a > xS - .18 ? true : ' | cut(_robek_sayap)'; }
      if (/^badan(_perut)?$/.test(q.nama)) return ' | cut(_rongga) | cut(_robek_mesin) | cut(_robek_ekor)'; if (/^badan_garis/.test(q.nama)) return ' | cut(_robek_mesin)';
      if (/^badan_panel[34]/.test(q.nama)) { const y = -rentangLoft(q.bentuk)[0]; return y < yE; } if (/^(badan_panel5|lampu_l|pitot)/.test(q.nama)) return false; return true; } },
    mesin: { gerak: G.mesin, pilih: (q, p) => (/^(mesin_|r_baling)/.test(q.nama) ? true : /^badan(_perut)?$/.test(q.nama) ? ' | cut(_rongga) | intersect(_robek_mesin)' : false) },
    ekor: { gerak: G.ekor, pilih: (q, p) => (/^(stabilo|r_elev|sirip|r_kemudi)/.test(q.nama) ? true : /^badan$/.test(q.nama) ? ' | intersect(_robek_ekor)' : /^badan_panel[345]/.test(q.nama) ? -rentangLoft(q.bentuk)[0] > yE : false) },
    sayap: { gerak: G.sayap, pilih: (q, p) => { if (p) return p[0] < xS - .02 && !/^mulut|^kisi/.test(q.nama); if (/^(lampu_l|pitot)/.test(q.nama)) return true; if (!sayapKiri(q)) return false; const [a, b] = letakX(q); return b < xS - .15 ? true : a > xS - .18 ? false : ' | intersect(_robek_sayap)'; } },
  }, { tetap: /^r_kanopi_/ });
  // kulit kusut di tekukan ekor
  const cA = cincin(2.86, .014), cB = cincin(3.4, .014); K.add('kulit_kusut', selubungKusut(a => G.badan.titik(cA(a)), a => G.ekor.titik(cB(a)), { n: 9, kerut: .03, benih: 6 }), CAT('#2c3b4d', .7, .1));
  // penyok dan sobek di sisi kokpit, tempat kaki terjepit; jelaga di sekitar dinding api
  const T = p => G.badan.titik(p); hancur(K, { kena: /^badan_badan|^badan_garis|^badan_perut/, pusat: T([.56, .55, Z + .02]), r: .26, g: [.7, 1.5, 1], hangus: 1.08, benih: 14, arah: [1, 0, .1], sobek: 11, isi: true, warna: '#273342', pelat: '#7d8385' });
const NOL = T([0, -1.62, Z + .45]), hangus = (kena, k, benih, warna) => hancur(K, { kena, pusat: NOL, r: .34, g: [1.5, 1, 1], hangus: k, benih, sobek: 0, isi: false, warna });
  hangus(/^badan_badan$|^badan_perut_badan/, 3.3, 15, '#232c38'); hangus(/^badan_badan$|^badan_perut_badan|^jelaga2_badan/, 2.3, 17, '#17181a');
  // salju terdorong: gundukan di depan sayap dan hidung, alur seret di belakang
  const tinggi = (x, y) => { const d = Math.hypot(x / 7.9, (y - .6) / 7), tepi = Math.max(0, 1 - Math.max(0, d - .72) / .28), depan = Math.exp(-(((y + 1.55 + .1 * Math.abs(x)) / .55) ** 2)) * (.2 + .16 * Math.exp(-((x / 3.2) ** 2))) * (Math.abs(x) < 6.4 ? 1 : .3), hid = .3 * Math.exp(-(((x - 1.1) / 1.5) ** 2) - (((y + 4.15) / .55) ** 2)), alur = -.1 * Math.exp(-((x / .75) ** 2)) * (y > 1 ? 1 : 0) + .13 * (Math.exp(-(((x - 1.05) / .3) ** 2)) + Math.exp(-(((x + 1.05) / .3) ** 2))) * (y > .6 ? 1 : 0), acakan = .07 * gunung(x * .8 + 7, y * .8, 4, 72) + .035 * gunung(x * 2.7, y * 2.7, 3, 5); return tepi * (depan + hid + alur + acakan + .1 + .24 * Math.exp(-((x / .75) ** 4)) * (y > -1.3 && y < 3.4 ? 1 : .15)) - .16 * (1 - tepi); };
  K.add('r_salju_gundukan', lembar(76, 70, (u, v) => { const a = 2 * u - 1, b = 2 * v - 1, x = 7.8 * a * Math.sqrt(1 - b * b / 2), y = .6 + 6.9 * b * Math.sqrt(1 - a * a / 2); return [x, y, tinggi(x, y)]; }, .05), SALJU); K.poros.salju = [0, 0, 0];
  const Q = acak(73), GP = deret(0, 1, 46).map(() => { const x = (Q() - .5) * 9, y = -2.2 - 2.6 * Q(); return [x, y, tinggi(x, y) + .03]; }).filter(([x, y]) => (x / 7.8) ** 2 + ((y - .6) / 6.9) ** 2 < .72); [0, 1, 2].forEach(k => K.ulang('r_salju_bongkah', `icosphere(${[.07, .11, .17][k]},subdiv=2) | deform("noise",amount=${[.03, .05, .07][k]},scale=${[14, 9, 6][k]},octaves=2,seed=${k + 3}) | scale(1,1,.75)`, GP.filter((_, i) => i % 3 === k), SALJU));
  // serpihan pelat di salju
  const SP = deret(0, 1, 15).map(() => { const x = (Q() - .35) * 6, y = -3.6 + 2.2 * Q(); return [x, y, tinggi(x, y) + .05]; }); K.add('serpihan', kump(SP.map(([x, y, z], i) => `sheet([[(0,0,0),(${f(.12 + .2 * Q())},.02,.03)],[(.03,${f(.1 + .2 * Q())},${f(.06 * Q())}),(${f(.1 + .2 * Q())},${f(.14 + .16 * Q())},.05)]], t=.008) | rot(${f(Q() * 50 - 25)},${f(Q() * 40 - 20)},${f(Q() * 360)}) | move(${f(x)},${f(y)},${f(z)})`)), PELAT);
  // titik adegan
  const e = p => { const [x, y, z] = T(p); return [x, z, -y].map(v => +v.toFixed(2)); }; K.poros = Object.fromEntries(Object.entries(K.poros).filter(([k]) => /^(kanopi|salju)$/.test(k))); K.gerak = { kanopi: K.gerak.kanopi }; K.anak = {};
  K.titik = { duduk: (K.titik.duduk || []).slice(0, 1).map(([x, y, z, ...s]) => [...e([x, -z, y]), ...s]), asap: [e([0, -1.6, Z + .5])], api: [e([.1, -1.5, Z + .2])], berdiri: [[1.35, .1, -.55, -1.57, 'penolong di sisi kanan kokpit'], [1.5, .2, 1.1, -1.9, 'penolong kedua']] };
});
/* ================= 2. MENDARAT PERUT DI SALJU ================= */
// Pesawat Tom Hudner: sengaja didaratkan dengan perut, roda terlipat. Utuh, tapi semua bilah tertekuk ke belakang dan perut mesin penyok.
// Part: r_kanopi (pz 0..−0,55 = terbuka), r_salju (gundukan; sembunyikan kalau medan adegan sudah punya).
buat('pemburu-sayap-camar-perut-50', { nama: 'Pesawat sayap camar mendarat perut', kelompok: KEL, acuan: 'F4U-4 Corsair Tom Hudner, Chosin 1950 (dari pesawat stok F4U-1A)', tahun: 1950, halus: 30, lukis: { keluarga: 'udara', px: 2048, bagian: { salju: { pola: 'polos' }, bilah: { pola: 'polos' }, badan_garis: { pola: 'polos' }, badan_panel: { pola: 'polos' }, kanopi: { aus: -2 } } } }, K => {
  BALING2[STOK].buat(K); K.isi = K.isi.filter(q => q.temp || !/^(kaki_|r_f[lr]_|r_rc_|sumur|kait|r_baling_bilah|r_baling_ujung|mesin_sirip)/.test(q.nama));
  [[12, 2.02, .8, 24], [132, 2.02, 1.02, -16], [252, 1.92, .9, 20]].forEach(([a, p, t, u]) => { const B = bilah(a, p, t, u), b2 = L => `[${L.map(b => `[${b.map(q => `(${q.map(f).join(',')})`).join(',')}]`).join(',')}]`; K.add('bilah', `sheet(${b2(B)}, t=.034)`, CAT('#1f2123', .55, .3)); K.add('bilah_ujung', `sheet(${b2(B.slice(-2))}, t=.038)`, CAT('#d8b12f', .6)); });
  hancur(K, { kena: /^mesin_(cowling|badan|kulit)/, pusat: [.1, -2.95, Z - .69], r: .2, g: [1.9, 1.3, .6], hangus: 1.25, benih: 24, arah: [0, 0, -1], sobek: 9, isi: false, warna: '#2b3440', pelat: '#8d9294' });
  const G = gerakan([0, 0, Z], [2.2, 0, 0], [0, 0, -1.5]); pecahKeping(K, { u: { gerak: G, pilih: () => true } }, { tetap: /^r_kanopi_/ });
  K.isi.forEach(q => { if (q.nama) q.nama = q.nama.replace(/_u$/, ''); });
  // salju: alur seret panjang di belakang, gundukan di depan hidung dan siku sayap
  const tinggi = (x, y) => { const tepi = Math.max(0, 1 - Math.max(0, Math.hypot(x / 7.4, (y - 1.4) / 8.4) - .74) / .26), siku = Math.exp(-(((Math.abs(x) - 2.1) / .75) ** 2)) * Math.exp(-(((y + 1.45) / .5) ** 2)) * .34, hid = .42 * Math.exp(-((x / 1.05) ** 2) - (((y + 3.95) / .6) ** 2)), alur = (y > 1.2 ? 1 : 0) * (-.14 * Math.exp(-((x / .6) ** 2)) + .16 * (Math.exp(-(((x - .95) / .28) ** 2)) + Math.exp(-(((x + .95) / .28) ** 2))) - .1 * Math.exp(-(((Math.abs(x) - 2.1) / .4) ** 2)) + .08 * Math.exp(-(((Math.abs(x) - 2.75) / .22) ** 2))); return tepi * (.1 + siku + hid + alur + .07 * gunung(x * .8 + 3, y * .8, 4, 81) + .035 * gunung(x * 2.7, y * 2.7, 3, 9)) - .16 * (1 - tepi); };
  K.add('r_salju_gundukan', lembar(76, 84, (u, v) => { const a = 2 * u - 1, b = 2 * v - 1, x = 7.3 * a * Math.sqrt(1 - b * b / 2), y = 1.4 + 8.3 * b * Math.sqrt(1 - a * a / 2); return [x, y, tinggi(x, y)]; }, .05), SALJU); K.poros.salju = [0, 0, 0];
  const Q = acak(74), GP = deret(0, 1, 40).map((_, i) => { const x = i % 2 ? (Q() - .5) * 2.6 : (Q() > .5 ? 1 : -1) * (2.1 + (Q() - .5) * 1.4), y = i % 2 ? -3.4 - 1.1 * Q() : -1.3 - .9 * Q(); return [x, y, tinggi(x, y) + .03]; }); [0, 1, 2].forEach(k => K.ulang('r_salju_bongkah', `icosphere(${[.07, .11, .17][k]},subdiv=2) | deform("noise",amount=${[.03, .05, .07][k]},scale=${[14, 9, 6][k]},octaves=2,seed=${k + 3}) | scale(1,1,.75)`, GP.filter((_, i) => i % 3 === k), SALJU));
  const e = p => { const [x, y, z] = G.titik(p); return [x, z, -y].map(v => +v.toFixed(2)); }; K.poros = Object.fromEntries(Object.entries(K.poros).filter(([k]) => /^(kanopi|salju)$/.test(k))); K.gerak = { kanopi: K.gerak.kanopi }; K.anak = {};
  K.titik = { duduk: (K.titik.duduk || []).slice(0, 1).map(([x, y, z, ...s]) => [...e([x, -z, y]), ...s]), berdiri: [[1.4, .1, -1.6, -1.57, 'turun dari kokpit']] };
});

/* ================= 3. KOKPIT ================= */
// Hidung panjang menutup pandangan ke depan; sayap menekuk ke bawah di kiri kanan. Jarum ketinggian dan bensin bisa digerakkan.
buat('kokpit-pemburu-camar-50', { nama: 'Kokpit pemburu sayap camar', kelompok: KEL, acuan: 'Kokpit F4U-4 Corsair (letak jam perkiraan)', tahun: 1950, halus: 32, buka: ['luar'], lukis: { keluarga: 'udara', px: 2048, lepas: 'kanopi|tongkat|pedal|bensin|tinggi|gas', bagian: { tudung: { aus: -2 }, ...Object.fromEntries('panel panel_tepi panel_bawah panel_bawah_tepi panel_sakelar panel_bawah_sakelar bidik gas1_gagang gas2_gagang gas3_gagang gas_kotak tudung_tepi konsol_atas konsol_kenop radio_a'.split(' ').map(k => [k, { pola: 'polos' }])) } } }, K => {
  const BIRU = CAT('#26303e', .62), DLM = CAT('#5c6852', .72), TUA = CAT('#2e3a36', .7);
  dasarPemburu(K, { st: [[-.95, .48, .82, 1, .75], [-.5, .485, .86, 1, .75], [.1, .485, .88, 1, .75], [.65, .465, .86, 1, .75], [1.0, .44, .84, 1, .78]], dalam: DLM, tua: TUA, luar: BIRU, gading: [-.7, -.3, .1, .5, .85],
    depan: { A: [.17, -.9, 1.05], B: [.13, -.42, 1.47], y: -.36, w: .455, h: .49 }, kanopi: [[-.345, .455, .488, 1.01, .82], [0, .465, .535, 1.01, .82], [.4, .46, .53, 1.01, .82], [.72, .44, .47, 1.01, .84]], rel: [2, 60, 120, 178],
    punggung: [[.75, .44, .47], [1.2, .4, .45], [1.9, .31, .36], [2.8, .2, .24], [3.4, .12, .16]], hidung: [[-4.62, .5, .5, .5, .48], [-4.5, .63, .63, .63, .48], [-3.6, .66, .66, .66, .48], [-2.5, .62, .62, .68, .48], [-1.6, .58, .6, .68, .47], [-.94, .5, .56, .68, .47]], sayap: [[.4, -2.5, 2.72, .3, .17], [1.2, -2.47, 2.68, -.05, .17], [2.1, -2.41, 2.6, -.37, .16], [2.6, -2.36, 2.48, -.32, .155], [4.6, -2.1, 1.95, .02, .12]] });
  K.add('sayap_garis', gab([-1, 1].map(s => pipaH([[s * 2.62, -2.33, -.12], [s * 2.62, -1.6, -.07], [s * 2.62, -.6, -.2], [s * 2.62, .05, -.31]], .006, 5))), KUSUT);
  const y = -.62; panel(K, 'panel', { y, tepi: [[-.38, .5], [.38, .5], [.44, .62], [.44, .86], [.29, .975], [-.29, .975], [-.44, .86], [-.44, .62]], jam: [[.12, .88, .052, -40], [0, .885, .056, 0], [-.12, .88, .052, 95], [.12, .755, .052, 10], [0, .755, .056, -95], [-.12, .755, .052, 45], [-.36, .72, .04, 60], [.36, .72, .04, 15], [.36, .82, .042, -70], [-.27, .69, .042, 120], [.07, .635, .04, 80], [-.04, .635, .04, 5], [-.15, .635, .04, -60], [.18, .635, .04, 33], [.29, .635, .038, -20], [-.36, .63, .036, 30]], sakelar: deret(-.3, .3, 11).map(x => [x, .54]) });
  jamGerak(K, 'tinggi', [.25, y + .006, .845], .057, { jenis: 'tinggi' }); jamGerak(K, 'bensin', [-.26, y + .006, .845], .057, { jenis: 'bensin' });
  panel(K, 'panel_bawah', { y: -.57, tepi: [[-.15, .3], [.15, .3], [.15, .48], [-.15, .48]], jam: [[-.08, .42, .034, 20], [0, .42, .034, -20], [.08, .42, .034, 70]], sakelar: deret(-.12, .12, 7).map(x => [x, .34]) });
  bidikPantul(K, [0, -.68, 1.085]); kotakGas(K, 'gas', [.39, -.2, .82], { l: .26 }); rodaTrim(K, 'trim', [.335, .1, .72], .07); rodaTrim(K, 'trim2', [.335, .28, .72], .055); radio(K, 'a', [-.39, .15, .85], [.1, .24, .1], '1');
});

/* ================= 4. KAPAK KECIL ================= */
// 38 cm, titik asal di genggaman (13 cm dari ujung gagang); kepala ke z atas, mata ke −y.
buat('kapak-kecil-darurat', { nama: 'Kapak kecil darurat', kelompok: KEL, acuan: 'Kapak darurat kabin, bentuk umum', tahun: 1945, halus: 40, lukis: { px: 1024 } }, K => {
  const S = 10, k = b => `(${b}) | scale(${1 / S})`, KAYU = M('wood', hex('#a5794a'), .6), BAJA = CAT('#5a5f61', .45, .7);
  const st = [[-1.3, .12, .2, -.13], [-1.24, .15, .25, -.13], [-1.05, .14, .23, -.08], [-.75, .118, .17, .02], [-.2, .115, .16, .09], [.45, .11, .152, .08], [1.1, .108, .152, .03], [1.7, .105, .16, .02], [2.45, .1, .17, .02]];
  K.add('gagang', k(`loft([${st.map(([z, a, b, y]) => `(${z},[${deret(0, 345, 24).map(q => `(${f(a * Math.cos(q / 57.2958))},${f(y + b * Math.sin(q / 57.2958))})`).join(',')}])`).join(',')}])`), KAYU);
  // kepala: penampang samping di bidang (y, z), ditebalkan di x lalu dipipihkan ke arah mata
  const sisi = [[.34, 1.93, 2.33, .15], [.12, 1.9, 2.36, .17], [-.2, 1.9, 2.36, .165], [-.5, 1.84, 2.38, .115], [-.85, 1.72, 2.44, .065], [-1.12, 1.6, 2.5, .012]];
  K.add('kepala', k(`loft([${sisi.map(([y, a, b, t]) => `(${f(-y)},[(${t},${a}),(${t},${b}),(${-t},${b}),(${-t},${a})])`).sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1))).join(',')}]) | rot(90,0,0) | cut(loft([(1.5,[${deret(0, 345, 24).map(q => `(${f(.1 * Math.cos(q / 57.2958))},${f(.02 + .15 * Math.sin(q / 57.2958))})`).join(',')}]),(2.7,[${deret(0, 345, 24).map(q => `(${f(.1 * Math.cos(q / 57.2958))},${f(.02 + .15 * Math.sin(q / 57.2958))})`).join(',')}])]))`), BAJA);
  const mata = [[-.86, 1.717, 2.443, .066], [-1.122, 1.597, 2.503, .014]]; K.add('mata', k(`loft([${mata.map(([y, a, b, t]) => `(${f(-y)},[(${t},${a}),(${t},${b}),(${-t},${b}),(${-t},${a})])`).join(',')}]) | rot(90,0,0)`), CAT('#aeb3b4', .28, .8));
  K.add('punggung_palu', k(kotak(.3, .16, .4, 0, .41, 2.13, .05)), BAJA); K.add('baji', k(kotak(.03, .22, .03, 0, .02, 2.45)), CAT('#7d8283', .4, .7));
  K.titik.pegang = [[0, 0, 0]];
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-corsair.mjs', ASET);
