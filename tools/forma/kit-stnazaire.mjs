// Kit 045 St Nazaire (28 Maret 1942).
// Frame Sculta: x = lebar, HALUAN = -y, z = atas. Di engine haluan menghadap +z. Lunas kapal z = 0, garis air z = 3.
//   kapal-tabrak-samaran-42   diturunkan dari stok kapal-perusak-empat-cerobong-20 (stok TIDAK diubah): dua cerobong miring dipotong serong, tanpa torpedo,
//                             meriam tengah, dan bom laut; pelat pelindung di geladak dan anjungan (letak dan ukuran pelat = perkiraan)
//   muatan-beton-42           tangki baja berisi 24 bom laut dicor beton, sisi depan (-y) terbuka untuk adegan belah; r_sumbu_ = pensil sumbu
//   ruang-kemudi-kapal-42     ruang kemudi: r_kemudi_ = roda, r_telegraf_ = tuas perintah mesin; dinding belakang (+y) terbuka untuk kamera
//   gerbang-dok-raksasa-42    gerbang geser dok kering, 51 x 10,6 x 16,5 m (ukuran perkiraan); sisi laut = +y
//   peluncur-motor-serbu-42   salinan stok peluncur-motor-pemburu-selam-41 supaya bisa diberi tekstur tanpa mengubah stoknya
// Pakai: node tools/forma/kit-stnazaire.mjs → forma-build → cek-kedip → tanam-tekstur
import fs from 'node:fs';
const SRC = 'assets/forma/src', KOP = k => `# Kit 045 — "${k}" (dibuat oleh tools/forma/kit-stnazaire.mjs; edit generatornya, bukan file ini)`;
const baca = k => fs.readFileSync(`${SRC}/${k}.forma`, 'utf8').split('\n').slice(1), // inst tanpa name= saling menimpa di berkas hasil (hanya yang terakhir ikut), jadi namanya ditambahkan di sini
  tulis = (k, L) => fs.writeFileSync(`${SRC}/${k}.forma`, [KOP(k), ...L.map(b => /^\w+ = inst\(/.test(b) && !b.includes('name=') ? b.replace(/\)$/, `, name="${b.split(' ')[0]}")`) : b)].join('\n') + '\n');
const M = (n, c, r = .7, m = .1) => `mat("${n}", color=(${c.join(',')}), roughness=${r}, metallic=${m})`;
const ABU = M('paint', [.40, .44, .46], .66, .1), TUA = M('paint', [.25, .28, .30], .7, .15), HITAM = M('black', [.10, .105, .115], .6, .3), KROM = M('chrome', [.62, .64, .66], .3, .85), KUNING = M('brass', [.70, .52, .22], .35, .8), KAYU = M('wood', [.42, .27, .15], .7, 0), BETON = M('concrete', [.56, .55, .51], .95, 0), BESI = M('iron', [.30, .27, .25], .75, .4), KARAT = M('rust', [.36, .20, .13], .9, .2), KACA = M('clearglass', [.35, .45, .55], .05, 0), CAT = M('paint', [.62, .60, .52], .7, 0);
const j = (...a) => a.join(' | '), tmb = (...a) => a.slice(1).reduce((s, q) => `${s} | add(${q})`, a[0]);

{ let L = baca('kapal-perusak-empat-cerobong-20').filter(b => !/^(cerobong\d|r_torpedo|r_m4_|m102tengah|bom_dalam|pelontar)/.test(b));
  const stack = (i, y, z, h, rx, ry) => { const R = 13, u = `cyl(1,${h + 3},segs=26) | scale(${rx},${ry},1) | move(0,0,${(h + 3) / 2})`, potong = `box(8,8,6) | rot(24,0,0) | move(0,0,${(h + 2.95).toFixed(2)})`, P = `rot(${-R},0,0) | move(0,${y},${z})`;
    return [`cerobongm${i} = ${u} | cut(${potong}) | cut(cyl(1,3.2,segs=26) | scale(${rx - .1},${ry - .1},1) | move(0,0,${(h - .1).toFixed(2)})) | ${P} | ${ABU}`,
      `cerobongm${i}_hitam = cyl(1,.9,segs=26) | scale(${rx + .035},${ry + .035},1) | move(0,0,${h * .72}) | ${P} | ${HITAM}`,
      `cerobongm${i}_gelang = cyl(1,.12,segs=26) | scale(${rx + .07},${ry + .07},1) | move(0,0,${h * .4}) | ${P} | ${TUA}`,
      `cerobongm${i}_pipa = tube([(0,${-ry - .12},0.3),(0,${-ry - .12},${h * .9})], r=0.08) | add(tube([(0.3,${ry + .02},0.3),(0.3,${ry + .02},${h * .7})], r=0.07)) | ${P} | ${TUA}`]; };
  L.push(...stack(1, -16.0, 7.2, 6.6, 1.25, 1.75), ...stack(2, -9.0, 6.9, 5.6, 1.05, 1.5));
  // pelat pelindung: dua baris di tiap sisi geladak, panel 3 m bercelah, penopang di belakangnya
  for (const [nm, x, ya, yb, za, zb] of [['luar', 3.35, -19.2, 28, 7.24, 5.74], ['dalam', 1.75, -5.2, 5, 6.85, 6.45]]) { const n = Math.floor((yb - ya) / 3.05), q = []; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const y = ya + 1.5 + i * 3.05, z = za + (zb - za) * i / n; q.push(`(${s * x},${y.toFixed(2)},${z.toFixed(2)})`); }
    L.push(`pelat_${nm} = inst(box(0.07,2.96,1.55) | bevel(sharp,0.02) | move(0,0,0.76) | ${TUA}, at=[${q.join(',')}])`, `pelat_${nm}_rusuk = inst(box(0.12,0.09,1.5) | move(0.09,1.2,0.75) | add(box(0.12,0.09,1.5) | move(0.09,-1.2,0.75)) | ${ABU}, at=[${q.filter(p => p.startsWith('(-')).join(',')}])`); }
  // anjungan berlapis baja, celah intip sempit
  for (const [i, z, h] of [[0, 10.42, .92], [1, 11.62, .62]]) L.push(`baja_anjungan${i} = box(5.5,.09,${h}) | move(0,-29.02,${z}) | add(box(.09,4.3,${h}) | move(2.75,-26.85,${z})) | add(box(.09,4.3,${h}) | move(-2.75,-26.85,${z})) | ${TUA}`);
  L.push(`baja_baut = inst(sphere(.035,segs=8) | ${ABU}, at=[${[-2.4, -1.2, 0, 1.2, 2.4].flatMap(x => [`(${x},-29.075,10.1)`, `(${x},-29.075,10.75)`]).join(',')}])`);
  // dudukan 20 mm tambahan
  const at = ['(-2.2,-12.4,8.0)', '(2.2,-12.4,8.0)', '(-2.2,-2.6,7.7)', '(2.2,-2.6,7.7)', '(0,9.2,8.3)'];
  L.push(`mimbar20 = inst(cyl(1.05,.14,segs=20) | add(cyl(.32,2.2,segs=14) | move(0,0,-1.1)) | ${ABU}, at=[${at.join(',')}])`, `mimbar20_dinding = inst(cyl(1.08,.8,segs=20) | cut(cyl(1.0,1,segs=20)) | move(0,0,.45) | ${TUA}, at=[${at.join(',')}])`,
    `ringan20s = inst(tube([(0,0,0),(0,0,1.0)], r=.09) | add(box(.18,.75,.22) | move(0,-.1,1.12)) | add(tube([(0,-.45,1.14),(0,-1.75,1.42)], r=.035)) | add(cyl(.17,.12,segs=16) | move(0,-.1,1.32)) | ${HITAM}, at=[${at.map(p => p.replace(/,([\d.]+)\)$/, (_, z) => `,${(+z + .06).toFixed(2)})`)).join(',')}])`,
    `ringan20s_perisai = inst(box(.95,.04,.75) | cut(box(.16,.2,.3) | move(0,0,.05)) | move(0,-.42,1.2) | ${ABU}, at=[${at.map(p => p.replace(/,([\d.]+)\)$/, (_, z) => `,${(+z + .06).toFixed(2)})`)).join(',')}])`);
  tulis('kapal-tabrak-samaran-42', L); }

{ // tangki 24 bom laut dalam beton: 6 kolom x 4 baris, muka drum menghadap -y
  const A = [], w = 3.6, h = 2.5, d = 1.5; for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) A.push([(-1.45 + c * .58).toFixed(3), (.42 + r * .56).toFixed(3)]);
  const at = (dy, f = () => 1) => A.filter(f).map(([x, z]) => `(${x},${dy},${z})`).join(',');
  tulis('muatan-beton-42', [
    `tangki = box(${w + .16},${d + .1},.08) | move(0,0,.04) | add(box(.08,${d + .1},${h}) | move(${w / 2 + .04},0,${h / 2})) | add(box(.08,${d + .1},${h}) | move(${-w / 2 - .04},0,${h / 2})) | add(box(${w + .16},.08,${h}) | move(0,${d / 2 + .01},${h / 2})) | ${KARAT}`,
    `tangki_rusuk = inst(box(.1,.1,${h + .04}) | move(0,0,${h / 2 + .02}) | ${BESI}, at=[(${w / 2 + .12},-.6,0),(${w / 2 + .12},0,0),(${w / 2 + .12},.6,0),(${-w / 2 - .12},-.6,0),(${-w / 2 - .12},0,0),(${-w / 2 - .12},.6,0)])`,
    `beton = box(${w},${d - .32},${h - .06}) | move(0,.13,${h / 2 + .05}) | ${BETON}`,
    `drum = inst(cyl(.235,.5,segs=26,axis=y) | ${M('paint', [.26, .29, .25], .6, .3)}, at=[${at(-.56)}])`,
    `drum_bibir = inst(torus(.235,.018,segs=26,rings=8) | rot(90,0,0) | ${BESI}, at=[${at(-.81)}])`,
    `drum_pita = inst(cyl(.241,.05,segs=26,axis=y) | ${M('paint', [.62, .20, .12], .6, .1)}, at=[${at(-.66)}])`,
    `drum_tutup = inst(cyl(.09,.05,segs=18,axis=y) | ${KUNING}, at=[${at(-.825)}])`,
    `r_sumbu_batang = inst(cyl(.016,.19,segs=12,axis=y) | ${KUNING}, at=[${at(-.94, (_, i) => i % 5 === 1)}])`,
    `r_sumbu_ujung = inst(cyl(.02,.05,segs=12,axis=y) | ${M('paint', [.75, .15, .1], .5, .1)}, at=[${at(-1.055, (_, i) => i % 5 === 1)}])`,
    `kabel = ${tmb(...[0, 1, 2, 3].map(r => `tube([(-1.45,-.87,${.52 + r * .56}),(-.6,-.90,${.47 + r * .56}),(.3,-.87,${.53 + r * .56}),(1.45,-.89,${.5 + r * .56})], r=.012)`))} | ${HITAM}`]); }

{ // ruang kemudi 5,2 x 4,2 x 2,35 m; depan = -y; kamera dari belakang
  const W = 5.2, H = 2.35, Y = -2.1; const L = [
    `lantai = box(${W},4.4,.06) | move(0,0,-.03) | ${M('paint', [.27, .17, .13], .8, 0)}`, `lantai_jeruji = inst(box(1.5,.05,.05) | move(0,0,.025) | ${KAYU}, at=[${Array.from({length: 9}, (_, i) => `(0,${(-1.02 + i * .12).toFixed(2)},0)`).join(',')}])`, `lantai_jeruji2 = inst(box(.05,1.05,.04) | move(0,-.54,.02) | ${KAYU}, at=[(-.7,0,0),(0,0,0),(.7,0,0)])`,
    `depan = box(${W},.1,${H}) | move(0,${Y},${H / 2}) | ${tmb('X', 'X').slice(0, 0)}${[-2, -1.0, 0, 1.0, 2].map(x => `cut(box(.78,.4,.42) | bevel(sharp,.04) | move(${x},${Y},1.55))`).join(' | ')} | ${CAT}`,
    `depan_bingkai = inst(box(.90,.04,.54) | cut(box(.78,.2,.42) | bevel(sharp,.04)) | ${ABU}, at=[${[-2, -1, 0, 1, 2].map(x => `(${x},${Y + .07},1.55)`).join(',')}])`,
    `baja = inst(box(.92,.05,.24) | bevel(sharp,.01) | ${TUA}, at=[${[-2, -1, 0, 1, 2].flatMap(x => [`(${x},${Y - .12},1.76)`, `(${x},${Y - .12},1.36)`]).join(',')}])`,
    `samping = box(.1,3.4,${H}) | cut(box(.4,.8,.42) | move(0,-.6,1.55)) | move(${W / 2},-.45,${H / 2 - H / 2}) | move(0,0,0) | ${CAT}`, 
    `atap = box(${W},3.6,.08) | move(0,-.35,${H + .04}) | ${CAT}`, `balok = inst(box(.1,3.5,.14) | ${CAT}, at=[(-1.7,-.35,${H - .07}),(-.55,-.35,${H - .07}),(.55,-.35,${H - .07}),(1.7,-.35,${H - .07})])`,
    `r_kemudi_roda = torus(.56,.032,segs=44,rings=12) | rot(90,0,0) | add(torus(.17,.03,segs=28,rings=10) | rot(90,0,0)) | move(0,-1.02,1.12) | ${KAYU}`,
    `r_kemudi_jari = ${tmb(...Array.from({length: 8}, (_, i) => `cyl(.02,1.52,segs=12) | rot(0,${i * 22.5},0)`))} | move(0,-1.02,1.12) | ${KAYU}`, `r_kemudi_naf = cyl(.085,.16,segs=22,axis=y) | add(torus(.56,.012,segs=44,rings=8) | rot(90,0,0) | move(0,.034,0)) | move(0,-1.02,1.12) | ${KUNING}`,
    `alas_kemudi = box(.34,.36,1.02) | bevel(sharp,.05) | move(0,-1.32,.51) | add(cyl(.15,.3,segs=20,axis=y) | move(0,-1.2,1.12)) | ${ABU}`,
    `kompas = cyl(.17,.95,segs=22) | move(-.95,-1.35,.475) | ${KAYU}`, `kompas_kepala = sphere(.2,segs=24) | move(-.95,-1.35,1.03) | add(torus(.19,.025,segs=26,rings=8) | move(-.95,-1.35,.95)) | ${KUNING}`, `kompas_kaca = cyl(.12,.03,segs=22) | rot(-35,0,0) | move(-.95,-1.21,1.14) | ${KACA}`, `kompas_bola = inst(sphere(.085,segs=18) | ${BESI}, at=[(-1.22,-1.35,1.02),(-.68,-1.35,1.02)])`,
    `telegraf = cyl(.09,.9,segs=18) | move(1.0,-1.35,.45) | add(cyl(.17,.04,segs=20) | move(1.0,-1.35,.02)) | add(cyl(.2,.16,segs=28,axis=y) | move(1.0,-1.35,1.05)) | ${KUNING}`, `telegraf_muka = cyl(.17,.02,segs=28,axis=y) | move(1.0,-1.265,1.05) | ${M('paint', [.86, .83, .74], .5, 0)}`, `r_telegraf_tuas = tube([(1.0,-1.235,1.05),(1.0,-1.22,1.36)], r=.014) | add(sphere(.032,segs=14) | move(1.0,-1.22,1.38)) | ${KROM}`,
    `pipa_suara = ${tmb(...[-1.55, 1.6].map(x => `tube([(${x},-1.98,${H}),(${x},-1.96,1.55),(${x},-1.80,1.38)], r=.03) | add(cone(.075,.03,.14,segs=18) | rot(140,0,0) | move(${x},-1.74,1.34))`))} | ${KUNING}`,
    `kabel = tube([(-2.5,-1.98,2.1),(-.4,-1.98,2.12),(.5,-1.98,2.1),(2.5,-1.98,2.13)], r=.022) | add(tube([(-2.5,-1.98,2.03),(2.5,-1.98,2.05)], r=.016)) | ${HITAM}`, `kotak = inst(box(.3,.12,.38) | bevel(sharp,.02) | ${ABU}, at=[(-2.45,-1.95,.95),(.52,-1.97,.8),(2.35,-1.95,.95)])`,
    `lampu = sphere(.06,segs=16) | move(0,-.6,${H - .2}) | ${M('skyglass', [.85, .22, .12], .4, 0)}`, `lampu_sarang = torus(.075,.01,segs=18,rings=6) | move(0,-.6,${H - .2}) | add(cyl(.05,.08,segs=14) | move(0,-.6,${H - .1})) | ${BESI}`,
    `baut = inst(sphere(.018,segs=8) | ${ABU}, at=[${Array.from({length: 22}, (_, i) => `(${(-2.5 + i * .238).toFixed(2)},${Y + .06},.22)`).join(',')}])`];
  const k = L.findIndex(b => b.startsWith('samping')); L[k] = `samping_ka = box(.1,3.4,${H}) | cut(box(.4,.8,.42) | move(0,-.55,.375)) | move(${W / 2},-.45,${H / 2}) | ${CAT}`; L.splice(k, 0, `samping_ki = box(.1,3.4,${H}) | cut(box(.4,.8,.42) | move(0,-.55,.375)) | move(${-W / 2},-.45,${H / 2}) | ${CAT}`);
  tulis('ruang-kemudi-kapal-42', L); }

{ // gerbang dok: kotak baja berusuk, sisi laut +y; z 0 = dasar, muka jalan z = 16.5
  const W = 51, D = 10.6, H = 16.2, rus = Array.from({length: 18}, (_, i) => (-24 + i * 48 / 17).toFixed(2)), bar = [2.2, 5, 7.8, 10.6, 13.4]; const L = [
    `badan = box(${W},${D},${H}) | move(0,0,${H / 2}) | ${M('paint', [.27, .29, .28], .75, .25)}`,
    `rusuk_tegak = inst(box(.28,.34,${H - .3}) | move(0,0,${H / 2}) | ${BESI}, at=[${rus.map(x => `(${x},${D / 2 + .17},0)`).join(',')},${rus.map(x => `(${x},${-D / 2 - .17},0)`).join(',')}])`,
    `rusuk_datar = inst(box(${W - .4},.24,.3) | ${BESI}, at=[${bar.flatMap(z => [`(0,${D / 2 + .12},${z})`, `(0,${-D / 2 - .12},${z})`]).join(',')}])`,
    `balok_kayu = inst(box(${W - .2},.5,.62) | bevel(sharp,.06) | ${KAYU}, at=[(0,${D / 2 + .56},9.2),(0,${D / 2 + .56},12.0)])`,
    `muka_jalan = box(${W},${D + .5},.3) | move(0,0,${H + .15}) | ${M('concrete', [.44, .43, .40], .95, 0)}`, `rel = inst(box(${W},.08,.10) | ${BESI}, at=[(0,-1.2,${H + .35}),(0,.3,${H + .35})])`,
    `pagar = inst(cyl(.035,1.1,segs=10) | move(0,0,.55) | ${ABU}, at=[${Array.from({length: 26}, (_, i) => (-25 + i * 2).toFixed(1)).flatMap(x => [`(${x},${D / 2 + .1},${H + .3})`, `(${x},${-D / 2 - .1},${H + .3})`]).join(',')}])`,
    `pagar_kawat = ${tmb(...[1, -1].flatMap(s => [.55, 1.08].map(z => `tube([(-25,${s * (D / 2 + .1)},${(H + .3 + z).toFixed(2)}),(25,${s * (D / 2 + .1)},${(H + .3 + z).toFixed(2)})], r=.022)`)))} | ${ABU}`,
    `katup = inst(cyl(.55,.16,segs=26,axis=y) | add(torus(.36,.05,segs=24,rings=8) | rot(90,0,0) | move(0,.14,0)) | ${KARAT}, at=[(-17.6,${D / 2 + .08},4),(-6.4,${D / 2 + .08},4),(6.4,${D / 2 + .08},4),(17.6,${D / 2 + .08},4)])`];
  tulis('gerbang-dok-raksasa-42', L); }
tulis('peluncur-motor-serbu-42', baca('peluncur-motor-pemburu-selam-41'));
