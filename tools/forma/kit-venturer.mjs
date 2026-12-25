// Kit 046 Venturer vs U-864 (9 Februari 1945).
// Frame Sculta: x = lebar, HALUAN/muka alat = -y, z = atas. Di engine haluan menghadap +z.
//   kapal-selam-pemburu-44   salinan stok kapal-selam-malta-kecil-40 (bentuk kelas U; kelas V asli sedikit lebih panjang) dengan cat abu gelap, supaya bisa bertekstur tanpa mengubah stok
//   kapal-selam-jauh-45      salinan stok kapal-selam-samudra-jauh-41; dipanjangkan 1,14x di adegan supaya mendekati 87,6 m
//   torpedo-selam-46         salinan torpedo-uap-jerman-34 tanpa dudukan gudang
//   pos-dengar-selam-43      meja hidrofon: r_roda = roda pemutar, r_jarum = penunjuk arah, r_meter = jarum kekuatan suara; operator duduk di sisi +y (engine -z)
//   panel-baterai-selam-43   panel voltmeter: r_jarum = jarum; deretan sel baterai di depannya; muka panel = +y (engine -z)
// Pakai: node tools/forma/kit-venturer.mjs → forma-build → cek-kedip → tanam-tekstur
import fs from 'node:fs';
const SRC = 'assets/forma/src', KOP = k => `# Kit 046 — "${k}" (dibuat oleh tools/forma/kit-venturer.mjs; edit generatornya, bukan file ini)`;
const baca = k => fs.readFileSync(`${SRC}/${k}.forma`, 'utf8').split('\n').slice(1);
const tulis = (k, L) => fs.writeFileSync(`${SRC}/${k}.forma`, [KOP(k), ...L.map(b => /^\w+ = inst\(/.test(b) && !b.includes('name=') ? b.replace(/\)$/, `, name="${b.split(' ')[0]}")`) : b)].join('\n') + '\n');
const M = (n, c, r = .7, m = .1) => `mat("${n}", color=(${c.join(',')}), roughness=${r}, metallic=${m})`;
const ABU = M('paint', [.40, .43, .42], .6, .15), TUA = M('paint', [.23, .26, .26], .65, .2), HITAM = M('black', [.10, .105, .115], .5, .3), KROM = M('chrome', [.62, .64, .66], .3, .85), KUN = M('brass', [.70, .52, .22], .35, .8), KAYU = M('wood', [.42, .27, .15], .7, 0), PUTIH = M('paint', [.86, .84, .76], .5, 0), MERAH = M('paint', [.72, .14, .09], .5, 0), KACA = M('clearglass', [.35, .45, .5], .05, 0), KARET = M('rubber', [.09, .085, .08], .9, 0);
const tmb = (...a) => a.slice(1).reduce((s, q) => `${s} | add(${q})`, a[0]);

tulis('kapal-selam-pemburu-44', baca('kapal-selam-malta-kecil-40').map(b => b.replace(/color=\(0\.2745,0\.3961,0\.4784\)/g, 'color=(0.33,0.38,0.40)')));
tulis('kapal-selam-jauh-45', baca('kapal-selam-samudra-jauh-41').map(b => b.replace(/color=\(0\.5451,0\.5922,0\.6118\)/g, 'color=(0.47,0.51,0.52)')));
tulis('torpedo-selam-46', baca('torpedo-uap-jerman-34').filter(b => !/^r_dudukan/.test(b)));

{ // meja hidrofon: badan 0,92 x 0,42 x 1,5 m; muka = +y
  const L = [`kaki = box(.92,.42,.70) | bevel(sharp,.02) | move(0,-.10,.35) | ${TUA}`, `alas = box(1.0,.56,.045) | bevel(sharp,.012) | move(0,0,.735) | ${KAYU}`,
    `badan = box(.92,.30,.76) | bevel(sharp,.03) | move(0,-.14,1.14) | ${ABU}`, `muka = box(.84,.02,.68) | bevel(sharp,.008) | move(0,.015,1.14) | ${HITAM}`,
    `piring = cyl(.205,.022,segs=52,axis=y) | move(-.17,.035,1.24) | ${PUTIH}`, `piring_bibir = torus(.21,.016,segs=52,rings=10) | rot(90,0,0) | move(-.17,.045,1.24) | ${KUN}`,
    `garis_besar = inst(box(.010,.008,.042) | move(0,0,.172) | ${HITAM}, at=[${Array(12).fill('(-.17,.047,1.24)').join(',')}], rot=[${Array.from({length: 12}, (_, i) => `(0,${i * 30},0)`).join(',')}])`,
    `garis_kecil = inst(box(.004,.008,.022) | move(0,0,.180) | ${HITAM}, at=[${Array(24).fill('(-.17,.047,1.24)').join(',')}], rot=[${Array.from({length: 36}, (_, i) => i).filter(i => i % 3).map(i => `(0,${i * 10},0)`).join(',')}])`,
    `r_jarum_batang = box(.013,.008,.165) | move(0,0,.075) | add(box(.032,.008,.04) | move(0,0,-.03)) | move(-.17,.056,1.24) | ${MERAH}`, `r_jarum_naf = cyl(.02,.016,segs=20,axis=y) | move(-.17,.060,1.24) | ${KUN}`,
    `meter = cyl(.085,.02,segs=34,axis=y) | move(.25,.035,1.35) | ${PUTIH}`, `meter_bibir = torus(.087,.011,segs=34,rings=8) | rot(90,0,0) | move(.25,.044,1.35) | ${KROM}`, `r_meter_jarum = box(.006,.006,.066) | move(0,0,.03) | move(.25,.052,1.325) | ${HITAM}`,
    `kenop = inst(cyl(.027,.045,segs=20,axis=y) | add(box(.006,.05,.022) | move(0,.002,.02)) | ${KROM}, at=[(.14,.045,1.19),(.25,.045,1.19),(.36,.045,1.19),(.14,.045,1.08),(.36,.045,1.08)])`, `lampu = inst(sphere(.013,segs=14) | ${M('skyglass', [.95, .62, .20], .4, 0)}, at=[(.19,.035,1.44),(.31,.035,1.44)])`,
    `r_roda_gelang = torus(.115,.014,segs=40,rings=10) | rot(90,0,0) | move(.25,.13,.93) | ${HITAM}`, `r_roda_jari = ${tmb(...[0, 60, 120].map(a => `cyl(.009,.225,segs=10) | rot(0,${a},0)`))} | add(cyl(.026,.05,segs=20,axis=y)) | move(.25,.13,.93) | ${KROM}`, `r_roda_pegangan = cyl(.013,.07,segs=14,axis=y) | move(.25,.165,1.045) | ${KAYU}`, `poros_roda = cyl(.014,.13,segs=14,axis=y) | move(.25,.07,.93) | ${KROM}`,
    `sekrup = inst(cyl(.009,.012,segs=10,axis=y) | ${KROM}, at=[(-.40,.028,.82),(.40,.028,.82),(-.40,.028,1.46),(.40,.028,1.46),(0,.028,.82),(0,.028,1.46)])`, `kisi = inst(box(.012,.31,.10) | ${TUA}, at=[(-.30,-.14,1.525),(-.22,-.14,1.525),(-.14,-.14,1.525),(-.06,-.14,1.525),(.02,-.14,1.525),(.10,-.14,1.525)])`,
    `kabel = tube([(.40,.02,.86),(.47,.10,.80),(.49,.16,.78),(.44,.20,.77),(.30,.215,.772)], r=.009) | ${KARET}`, `buku = box(.24,.17,.018) | move(-.30,.17,.767) | ${M('paint', [.36, .16, .12], .8, 0)}`, `buku_kertas = box(.225,.155,.012) | move(-.30,.172,.782) | ${PUTIH}`, `pensil = cyl(.0045,.15,segs=8,axis=x) | rot(0,0,24) | move(-.30,.17,.793) | ${KUN}`,
    `kursi = cyl(.17,.06,segs=30) | move(.02,.62,.46) | ${M('leather', [.30, .16, .09], .7, 0)}`, `kursi_kaki = cyl(.03,.43,segs=16) | move(.02,.62,.215) | add(cyl(.16,.03,segs=26) | move(.02,.62,.015)) | ${TUA}`];
  tulis('pos-dengar-selam-43', L); }

{ // panel voltmeter + deretan sel; muka = +y
  const sel = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) sel.push([(-1.15 + c * .46).toFixed(2), (.55 + r * .50).toFixed(2)]); const at = z => sel.map(([x, y]) => `(${x},${y},${z})`).join(',');
  const L = [`dinding = box(3.4,.08,2.5) | move(0,-.16,1.25) | ${ABU}`, `papan = box(2.3,.08,1.45) | bevel(sharp,.03) | move(0,-.08,1.52) | ${HITAM}`,
    `piring = cyl(.40,.03,segs=64,axis=y) | move(0,-.03,1.62) | ${PUTIH}`, `bibir = torus(.41,.035,segs=64,rings=12) | rot(90,0,0) | move(0,-.01,1.62) | ${KUN}`,
    `skala = inst(box(.018,.012,.075) | move(0,0,.33) | ${HITAM}, at=[${Array(7).fill('(0,-.012,1.52)').join(',')}], rot=[${Array.from({length: 7}, (_, i) => `(0,${-54 + i * 18},0)`).join(',')}])`, `skala_kecil = inst(box(.008,.012,.04) | move(0,0,.345) | ${HITAM}, at=[${Array(18).fill('(0,-.012,1.52)').join(',')}], rot=[${Array.from({length: 31}, (_, i) => i).filter(i => i % 5 && i < 23).map(i => `(0,${-54 + i * 3.6},0)`).join(',')}])`,
    `skala_merah = inst(box(.030,.010,.045) | move(0,0,.285) | ${MERAH}, at=[${Array(9).fill('(0,-.012,1.52)').join(',')}], rot=[${Array.from({length: 9}, (_, i) => `(0,${20 + i * 4.3},0)`).join(',')}])`,
    `r_jarum_batang = box(.018,.012,.33) | move(0,0,.13) | move(0,.006,1.52) | ${HITAM}`, `r_jarum_naf = cyl(.045,.03,segs=28,axis=y) | move(0,.008,1.52) | ${KUN}`,
    ...[-.78, .78].flatMap((x, i) => [`kecil${i} = cyl(.17,.03,segs=40,axis=y) | move(${x},-.03,1.82) | ${PUTIH}`, `kecil${i}_bibir = torus(.175,.018,segs=40,rings=10) | rot(90,0,0) | move(${x},-.015,1.82) | ${KROM}`, `kecil${i}_jarum = box(.010,.010,.14) | move(0,0,.05) | rot(0,${i ? 28 : -20},0) | move(${x},-.008,1.80) | ${HITAM}`]),
    `saklar = inst(box(.16,.05,.30) | bevel(sharp,.01) | ${TUA}, at=[(-.92,-.02,1.28),(-.66,-.02,1.28),(.66,-.02,1.28),(.92,-.02,1.28)])`, `saklar_pisau = inst(box(.022,.10,.24) | move(-.04,0,0) | add(box(.022,.10,.24) | move(.04,0,0)) | ${KUN}, at=[(-.92,.045,1.30),(-.66,.045,1.30),(.66,.045,1.30),(.92,.045,1.30)])`, `saklar_gagang = inst(cyl(.022,.17,segs=16,axis=x) | ${KAYU}, at=[(-.92,.10,1.43),(-.66,.10,1.43),(.66,.10,1.43),(.92,.10,1.43)])`,
    `baut = inst(cyl(.018,.02,segs=12,axis=y) | ${KROM}, at=[(-1.08,-.03,.87),(1.08,-.03,.87),(-1.08,-.03,2.17),(1.08,-.03,2.17),(0,-.03,2.17),(0,-.03,.87)])`,
    `sel = inst(box(.40,.44,.62) | bevel(sharp,.02) | move(0,0,.31) | ${KARET}, at=[${at(0)}])`, `sel_tutup = inst(box(.37,.41,.03) | bevel(sharp,.008) | ${M('paint', [.30, .22, .15], .7, 0)}, at=[${at(.632)}])`, `kutub = inst(cyl(.032,.09,segs=18) | move(-.10,0,0) | add(cyl(.032,.09,segs=18) | move(.10,0,0)) | ${KUN}, at=[${at(.69)}])`, `sumbat = inst(cyl(.045,.03,segs=20) | ${MERAH}, at=[${at(.66)}])`,
    `batang = inst(box(.30,.05,.018) | ${KROM}, at=[${[0, 1, 2].flatMap(r => [0, 1, 2, 3, 4].map(c => `(${(-.92 + c * .46).toFixed(2)},${(.55 + r * .5).toFixed(2)},.735)`)).join(',')}])`,
    `lantai = box(3.4,2.4,.05) | move(0,.98,-.025) | ${TUA}`, `kabel = ${tmb(...[-1.25, 1.25].map(x => `tube([(${x},.55,.74),(${x * 1.06},.20,.9),(${x * 1.06},-.02,1.0),(${x * .84},-.02,1.15)], r=.028)`))} | ${KARET}`, `pipa = ${tmb(...[2.33, 2.43].map(z => `cyl(.035,3.4,segs=16,axis=x) | move(0,-.06,${z})`))} | ${M('paint', [.52, .20, .14], .6, .1)}`];
  tulis('panel-baterai-selam-43', L); }
