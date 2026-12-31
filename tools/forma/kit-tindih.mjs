#!/usr/bin/env node
// Kit episode 065 (dua B-17 yang menempel, 31 Desember 1944): pesawat atas, pesawat bawah, dan bangkai di ladang.
// Bentuk dari stok pengebom-benteng-43 (stoknya tidak diubah). Pakai: node tools/forma/kit-tindih.mjs [kunci…]. Hidung −y, z atas, meter. Tanpa lambang dan nomor.
//
// MEMASANG BERTUMPUK: dua berkas terpisah supaya kedelapan baling-baling tetap berputar lurus di porosnya. Pesawat bawah di (0, 0, 0);
// pesawat atas jadi anaknya di TINDIH.di = [0, 2.45, 3.1] (engine), rotation.y = TINDIH.putar. Di letak itu menara atas pesawat bawah masuk ke lubang
// perut pesawat atas, dan bola perut pesawat atas masuk ke lubang punggung pesawat bawah. Goyang dan miringkan induknya saja.
import { pabrikCerita, tulisCerita, hancur, acak, gunung, lembar, kotak, silinder, pipa, deret, CAT, M, hex, HITAM, f, P } from './alat-cerita.mjs';
import { DATA as BENTENG } from './kit-alut-baling-6.mjs';
import { luwes, pipaH, kump } from './alat-kokpit.mjs';
import { gerakan, bidangRobek, pecahKeping, pelatRobek, bacaStok } from './alat-bangkai.mjs';
import { bilah } from './kit-corsair.mjs';
export const DATA = {}, ASET = {};
export const TINDIH = { di: [0, 2.45, 3.1], putar: -5 * Math.PI / 180 };
const buat = pabrikCerita(ASET, DATA), KEL = '065 Dua B-17', STOK = 'pengebom-benteng-43', Z = 2.8;
const PELAT = CAT('#8f9692', .5, .55), GORES = '#7b7f76', ZAITUN = CAT('#565c41', .8), TANAH = M('plaster', hex('#5b4a35'), .98);
/** sikap terbang: roda, sumur roda, dan bom dibuang; pintu ruang bom tertutup dan mati (lubangnya ikut memotong) */
const terbang = (K, buang) => { bacaStok(K, STOK, { buang: new RegExp(`^(kaki_|r_f[lr]_|r_rc_|sumur_|bom\\d|antena|r_pintubom[lr]_rusuk${buang ? '|' + buang : ''})`), data: BENTENG[STOK] }); for (const o of ['poros', 'gerak', 'anak']) for (const k of Object.keys(K[o])) if (/^(f[lr]$|rc|roda$|pintubom)/.test(k)) delete K[o][k]; K.isi.forEach(q => { if (/^r_pintubom/.test(q.nama)) q.nama = q.nama.slice(2); }); };
/** lipatan pelat di sekeliling lubang: lembar kusut yang mencuat, r = jari-jari, arah +1 ke atas, −1 ke bawah */
const lipatan = ([x, y, z], [rx, ry], arah, benih, n = 18) => { const R = acak(benih * 7); return kump(deret(0, 1, n).map((_, i) => { const a = i / n * 6.283 + R() * .25, w = .3 + .22 * R(), l = .16 + .26 * R(), T = [-1, 0, 1].map(k => a + k * w / 2 / ((rx + ry) / 2)), t = (b, q, h) => P(x + Math.cos(b) * rx * q, y + Math.sin(b) * ry * q, z - .55 * (Math.cos(b) * rx * q) ** 2 * arah * .8 + h * arah); return `sheet([${[[1.04, -.05], [.96, .06 * R() + .02], [.9 + .1 * R(), l * .6], [.98 + .2 * R(), l]].map(([q, h], j) => `[${T.map((b, m) => t(a + (b - a) * (1 - j * .16), q, h + (m === 1 ? .03 : 0) * j)).join(',')}]`).join(',')}], t=.012)`; })); };

/* ================= 1. PESAWAT ATAS ================= */
// Glenn Rojohn. Lubang di perut (ruang bom, y ≈ 0,85) tempat menara pesawat bawah menancap; bola perutnya sendiri terjepit. baling1–4 dimatikan satu per satu di adegan.
buat('pengebom-tindih-atas-44', { nama: 'Pengebom tertindih, pesawat atas', kelompok: KEL, acuan: 'B-17G Glenn Rojohn (dari stok pengebom-benteng-43; letak lubang perkiraan)', tahun: 1944, halus: 28, buka: ['bukaa'], lukis: { keluarga: 'udara', px: 2048, bagian: { lipatan: { pola: 'polos' } } } }, K => {
  terbang(K, 'badan_panel3|r_bukaa_badan_panel3|r_kubah2_laras');
  hancur(K, { kena: /^(badan_perut|badan|r_bukaa_badan|pintubom[lr]_kulit)$/, pusat: [-.07, .82, 1.66], r: .66, g: [1, 1.45, .8], hangus: 1.22, benih: 41, arah: [0, 0, -1], sobek: 0, warna: GORES });
  K.add('lipatan_perut', lipatan([-.07, .82, 1.6], [.68, .95], -1, 3), PELAT);
  // sekitar bola perut: kulit terlipat ke dalam
  K.add('lipatan_bola', lipatan([0, 3.55, 1.66], [.68, .72], -1, 5, 14), PELAT);
  K.add('kabel_perut', kump([[-.5, .3], [.4, .2], [.2, 1.5], [-.35, 1.6]].map(([x, y], i) => luwes([[x, y, 1.85], [x * .9, y + .05, 1.6], [x * .8 + .05 * i, y + .15, 1.42]], .012, .06))), HITAM);
  K.titik.dudukan = [[-.07, 1.6, -.82, 'menara pesawat bawah masuk di sini']]; K.titik.mesin = [[6.7, 2.7, 4.5], [3.2, 2.45, 5.3], [-3.2, 2.45, 5.3], [-6.7, 2.7, 4.5]];
});
/* ================= 2. PESAWAT BAWAH ================= */
// William McNab. Punggungnya bolong di ruang radio (y ≈ 0,45), kaca kokpit penyok; menara atasnya utuh menancap ke perut pesawat atas. Terbakar.
buat('pengebom-tindih-bawah-44', { nama: 'Pengebom tertindih, pesawat bawah', kelompok: KEL, acuan: 'B-17G William McNab (dari stok pengebom-benteng-43; letak lubang perkiraan)', tahun: 1944, halus: 28, buka: ['bukaa'], lukis: { keluarga: 'udara', px: 2048, bagian: { lipatan: { pola: 'polos' }, kanopi_ringsek: { pola: 'polos' } } } }, K => {
  terbang(K, 'badan_panel3|r_bukaa_badan_panel3|kanopi_0_');
  hancur(K, { kena: /^(badan|r_bukaa_badan)$/, pusat: [.31, .44, 3.9], r: .64, g: [1, 1.3, .8], hangus: 1.22, benih: 43, arah: [.2, 0, 1], sobek: 0, warna: GORES });
  K.add('lipatan_punggung', lipatan([.31, .44, 3.93], [.66, .85], 1, 9), PELAT);
  // rumah kaca kokpit tertekan: rangka lebih pendek dan bengkok, sebagian kaca hilang
  const st = [[-4.55, .62, 1.13], [-4.1, .8, 1.36], [-3.4, .84, 1.27], [-2.85, .72, 1.24], [-2.5, .42, 1.2]], R = acak(17), tt = ([y, w, h], a) => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return [w * Math.sign(c) * Math.abs(c) ** .7, y + .06 * Math.sin(a / 23), Z + .82 + (h - .82) * Math.abs(s) ** .7 + .05 * Math.sin(a / 17 + y * 5)]; };
  K.add('kanopi_ringsek', kump([...st.map(q => pipaH(deret(0, 180, 19).map(a => tt(q, a)), .028, 7)), ...[28, 60, 90, 120, 152].map(a => pipaH(st.map(q => tt(q, a)), .024, 7))]), ZAITUN);
  const kc = []; deret(0, 3, 4).forEach(i => [[2, 28], [28, 60], [60, 90], [90, 120], [120, 152], [152, 178]].forEach(([a, b], j) => { if (R() < .38) return; kc.push(`sheet([${[st[i], st[i + 1]].map(q => `[${deret(a, b, 4).map(w => P(...tt(q, w))).join(',')}]`).join(',')}], t=.008)`); void j; })); K.add('kanopi_ringsek_kaca', kump(kc), M('clearglass', hex('#cfe0e4'), .1));
  K.titik.api = [[.3, 3.7, -.6, 'punggung bolong'], [-3.2, 3.0, 1.2, 'mesin dalam kanan']]; K.titik.keluar = [[-1.2, 2.5, -7.6, 'pintu belakang, awak melompat']];
});

/* ================= 3. BANGKAI DI LADANG ================= */
// Pesawat atas sesudah jatuh: badan depan rebah di perutnya, ekor patah di belakang sayap, ujung sayap kanan lepas, bilah tertekuk. Tanah z = 0.
// Yang pasti: hidung sampai belakang kokpit tetap utuh dan dua pilotnya selamat. Letak patahan perkiraan. r_tanah = gundukan, sembunyikan kalau medan adegan sudah punya.
buat('bangkai-pengebom-benteng-ladang-44', { nama: 'Bangkai pengebom benteng di ladang', kelompok: KEL, acuan: 'B-17G Glenn Rojohn di ladang dekat Wilhelmshaven (dari stok pengebom-benteng-43; letak patahan perkiraan)', tahun: 1944, halus: 28, lukis: { keluarga: 'udara', px: 2048, bagian: { tanah: { pola: 'polos' }, bilah: { pola: 'polos' }, pelat_robek: { pola: 'polos' } } } }, K => {
  terbang(K, 'r_kubah2|kubah2|r_kubahdagu|kubahdagu|r_mgekor_laras|turbo_|r_baling\\d_(bilah|ujung)|mesin\\d_sirip');
  const yE = 2.95; K.temp('robek_ekor', bidangRobek('y', yE, 1, { benih: 21, gerigi: .16, lebar: 3, z0: .6, z1: 5.4 })); K.temp('robek_depan', bidangRobek('y', yE - .12, 1, { benih: 22, gerigi: .16, lebar: 3, z0: .6, z1: 5.4 })); K.isi.unshift(...K.isi.splice(-2));
  const tambah = (kp, n, b, m) => { K.add(n, b, m); K.isi.at(-1).kp = kp; }, R = acak(65), cin = (y, d = 0) => a => [(1.16 + d) * Math.cos(a / 57.3), y, Z + (1.2 + d) * Math.sin(a / 57.3)];
  [['depan', -1, yE - .12], ['ekor', 1, yE]].forEach(([kp, s, y]) => {
    tambah(kp, 'gading_patah', kump([.35, .95, 1.55].map(q => pipaH(deret(-85, 265, 30).map(cin(y + s * q, -.05 - (s > 0 ? q * .012 : 0))), .032, 6))), CAT('#4a5644', .72));
    tambah(kp, 'pelat_robek', pelatRobek(cin(y + s * .08), [0, -s, 0], [0, y, Z], { n: 24, panjang: .42, buka: .8, benih: 30 + s, boleh: .82 }), PELAT);
    tambah(kp, 'kabel_putus', kump(Array.from({ length: 9 }, () => { const a = R() * 6.28, x = .98 * Math.cos(a), z = Z + 1.0 * Math.sin(a); return luwes([[x, y + s * .7, z], [x * .97, y, z - .04], [x * .9, y - s * (.3 + .3 * R()), z - .3 - .35 * R()]], .013, .09, 5); })), HITAM); });
  const xs = -8.3, sy = x => a => [x, .35 + 1.72 * Math.cos(a / 57.3), 2.87 + .2 * Math.sin(a / 57.3)];
  tambah('depan', 'pelat_robek_sayap', pelatRobek(sy(xs + .12), [-1, 0, 0], [xs, .35, 2.87], { n: 16, panjang: .3, buka: .8, benih: 35, boleh: .8 }), PELAT); tambah('sayap', 'pelat_robek_ujung', pelatRobek(sy(xs), [1, 0, 0], [xs, .35, 2.87], { n: 16, panjang: .26, buka: .7, benih: 38, boleh: .8 }), PELAT);
  tambah('depan', 'tiang_sayap', kump([[-.55, .3], [.6, .24]].map(([y, h]) => kotak(.9, .05, h, xs - .15, y, 2.86, .006, [0, 7, 5]))), CAT('#6d7650', .75));
  // bilah tertekuk; mesin luar kiri kehilangan satu bilah
  [[-6.7, -4.55, 1], [-3.2, -5.3, 0], [3.2, -5.3, 2], [6.7, -4.55, 1]].forEach(([x, y, k], m) => { const z = Z - .58 + Math.abs(x) * .078; [0, 120, 240].forEach((a, i) => { if (m === 0 && i === 1) return; const A = a + 25 + m * 31, kebawah = Math.cos(A / 57.3) < .25, B = bilah(A, kebawah ? 1.7 : 1.77, kebawah ? .95 : .25 + .3 * R(), 18 * (R() - .5)).map(b => b.map(([p, q, r]) => [p + x, q + 3.44 + y, r - 2.42 + z])), b2 = L => `[${L.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}]`; tambah('depan', 'bilah', `sheet(${b2(B)}, t=.034)`, CAT('#1f2123', .55, .3)); tambah('depan', 'bilah_ujung', `sheet(${b2(B.slice(-2))}, t=.038)`, CAT('#d8b12f', .6)); }); void k; });
  const G = { depan: gerakan([0, -1, Z], [1.2, -2.2, 0], [0, 0, -1.72]), ekor: gerakan([0, yE, 1.6], [-7.5, 5, 13], [-.35, .95, -1.62]), sayap: gerakan([xs, .3, 2.87], [3, 11, -21], [-1.0, 1.1, -2.45]) };
  const EKOR = /^(mgekor|r_mgekor|stabilo|r_elev|sirip|r_kemudi|pinggang|r_bukaa_pinggang|r_mgsamping|r_bukaa_pintu_awak)/, UJUNG = /^(sayap_l_(atas|bawah)_[2-4]|r_aill_|lampu_l)/, BELAH = /^(badan|badan_perut|r_bukaa_badan|lantai|geladak)$/, letak = q => (/^(r_bukaa_)?badan_panel/.test(q.nama) ? -parseFloat(q.bentuk.slice(7)) : null), garis = q => /^(r_bukaa_)?badan_garis/.test(q.nama);
  pecahKeping(K, {
    depan: { gerak: G.depan, pilih: q => (EKOR.test(q.nama) || UJUNG.test(q.nama) ? false : /^geladak$/.test(q.nama) ? true : BELAH.test(q.nama) || (garis(q) && !/_1$/.test(q.nama)) ? ' | cut(_robek_depan)' : garis(q) && /garis1_1/.test(q.nama) ? ' | cut(_robek_depan)' : letak(q) !== null ? letak(q) < yE - .1 : true) },
    ekor: { gerak: G.ekor, pilih: q => (EKOR.test(q.nama) ? true : /^geladak$/.test(q.nama) ? false : BELAH.test(q.nama) || garis(q) ? ' | intersect(_robek_ekor)' : letak(q) !== null ? letak(q) > yE + .1 : false) },
    sayap: { gerak: G.sayap, pilih: q => UJUNG.test(q.nama) },
  });
  K.poros = {}; K.gerak = {}; K.anak = {};
  // jelaga di pangkal sayap kanan
  hancur(K, { kena: /^sayap_l_atas_(1_)?depan$/, pusat: G.depan.titik([-2.45, -.5, 2.72]), r: .42, g: [1.4, 1.2, .6], hangus: 2.2, benih: 53, arah: [0, 0, 1], sobek: 10, warna: '#1b1a18' });
  const tinggi = (x, y) => { const tepi = Math.max(0, 1 - Math.max(0, Math.hypot(x / 12.5, (y - 1) / 12) - .72) / .28), hid = .55 * Math.exp(-((x / 1.7) ** 2) - (((y + 7.2) / .9) ** 2)), mesin = [3.2, 6.7].reduce((s, m) => s + .34 * Math.exp(-(((Math.abs(x) - m) / .95) ** 2) - (((y + (m > 5 ? 5.0 : 5.8)) / .7) ** 2)), 0), alur = (y > 3.4 ? 1 : 0) * (-.12 * Math.exp(-((x / 1.0) ** 2)) + .2 * (Math.exp(-(((x - 1.6) / .5) ** 2)) + Math.exp(-(((x + 1.7) / .5) ** 2)))); return tepi * (.05 + hid + mesin + alur + .13 * gunung(x * .6, y * .6, 4, 65) + .06 * gunung(x * 2.2, y * 2.2, 3, 6)) - .2 * (1 - tepi); };
  K.add('r_tanah_gundukan', lembar(96, 92, (u, v) => { const a = 2 * u - 1, b = 2 * v - 1, x = 12.4 * a * Math.sqrt(1 - b * b / 2), y = 1 + 11.9 * b * Math.sqrt(1 - a * a / 2); return [x, y, tinggi(x, y)]; }, .06), TANAH); K.poros.tanah = [0, 0, 0];
  const GP = deret(0, 1, 60).map((_, i) => { const x = i % 3 ? (R() - .5) * 15 : (R() - .5) * 3, y = i % 3 ? -5 - 1.6 * R() : -6.6 - 1.4 * R(); return [x, y, tinggi(x, y) + .05]; }); [0, 1, 2].forEach(k => K.ulang('r_tanah_bongkah', `icosphere(${[.09, .15, .24][k]},subdiv=2) | deform("noise",amount=${[.05, .08, .12][k]},scale=${[11, 7, 4.5][k]},octaves=2,seed=${k + 3}) | scale(1,1,.7)`, GP.filter((_, i) => i % 3 === k), TANAH));
  const SP = deret(0, 1, 34).map(() => { const x = (R() - .5) * 12, y = 2 + 4.5 * R(); return [x, y, tinggi(x, y) + .06]; }); K.add('serpihan', kump(SP.map(([x, y, z], i) => `sheet([[(0,0,0),(${f(.2 + .4 * R())},.04,.05)],[(.05,${f(.2 + .3 * R())},${f(.1 * R())}),(${f(.2 + .4 * R())},${f(.25 + .3 * R())},.09)]], t=.01) | rot(${f(R() * 50 - 25)},${f(R() * 40 - 20)},${f(R() * 360)}) | move${P(x, y, z)}`)), ZAITUN);
  K.titik = { asap: [[-2.6, 1.3, .6], [0, 1.6, -3.2]], duduk_tanah: [[3.1, 0, 5.4, 'dua pilot duduk bersebelahan'], [3.8, 0, 5.4]], berdiri: [[2.4, .05, -3.6, -1.57, 'dekat patahan']] };
});
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-tindih.mjs', ASET);
