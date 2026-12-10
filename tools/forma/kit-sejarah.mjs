// Kit benda sejarah per episode seri Opa Jenderal (Forma), ukuran 1:1 dalam meter, TANPA lambang/nomor/merek.
// Frame Forma: x = lebar, y = panjang (DEPAN di -y), z = atas; di engine depan menghadap +z (motion/kit/forma.js).
// Badan statis di sini; bagian bergerak = node r_<id>_* (pivot lewat opsi `poros`), efek (api, asap, roket menyala) = Three.js.
// Pakai: node tools/forma/kit-sejarah.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu FORMA=… node tools/forma-build.mjs <kunci>
import fs from 'node:fs';
import { f, M, hex, pts2, P, multi } from './kit-kendaraan.mjs';
const OUT = 'assets/forma/src';
const lingkar = (r, n, a0 = 0) => Array.from({length: n}, (_, i) => { const a = a0 + i / n * 2 * Math.PI; return [r * Math.cos(a), r * Math.sin(a)]; });

/* ---------- 003 · THE GREAT PANJANDRUM (1943) ----------
   Dua roda Ø 3 m (ban baja bersirip + pelek kayu + 12 jari-jari kayu), drum baja muatan di tengah (Ø 1,4 m),
   poros sumbu x setinggi 1,54 m. Part: drum (+ poros), rodal, rodar (+ rodam di varian 3 roda); pivot otomatis = tengah bbox = poros.
   Di engine roda dijadikan anak drum (opsi anak {rodal: 'drum', …}) supaya berputar bersama, atau dilepas untuk adegan perakitan.
   Roket cordite + klem = Three.js (menyala, lepas satu-satu). Varian 3 roda: roda ketiga di tengah, drum terbelah dua. */
function panjandrum(tiga = false) {
  const L = [], R = 1.5, ZA = 1.54, XW = 1.0, TW = .32;
  const BAJA = M('iron', hex('#3c3b38'), .55, .55), KAYU = M('oak', hex('#8a6a46'), .8), DRUM = M('paint', hex('#5b6152'), .6, .3),
    BAND = M('trim', hex('#3f4240'), .5, .45), GELAP = M('black', [.05, .05, .05], .6);
  const roda = (id, x) => {
    // ban baja: cincin bersirip 36 (profil 2D di bidang roda, diekstrusi sepanjang sumbu)
    const luar = []; for (let k = 0; k < 36; k++) { const a0 = k / 36 * 2 * Math.PI, da = 2 * Math.PI / 36;
      [[R, 0], [R, .42], [R + .045, .5], [R + .045, .78], [R, .86]].forEach(([r, u]) => luar.push([r * Math.cos(a0 + u * da), r * Math.sin(a0 + u * da)])); }
    L.push(`r_roda${id}_ban = extrude2d(${pts2(luar)}, z0=${f(-TW / 2)}, z1=${f(TW / 2)}, holes=[${pts2(lingkar(R - .07, 72))}]) | rot(0,90,0) | move(${f(x)},0,${f(ZA)}) | ${BAJA}`);
    // pelek kayu (sedikit lebih sempit dari ban) + jari-jari: bintang 12 lengan, meruncing ke luar
    L.push(`r_roda${id}_pelek = extrude2d(${pts2(lingkar(R - .065, 72))}, z0=${f(-TW / 2 + .03)}, z1=${f(TW / 2 - .03)}, holes=[${pts2(lingkar(R - .2, 72))}]) | rot(0,90,0) | move(${f(x)},0,${f(ZA)}) | ${KAYU}`);
    const bintang = [], rh = .36, rt = R - .18, wh = .15, wt = .11;
    for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI + Math.PI / 12, dh = Math.asin(wh / 2 / rh), dt = Math.asin(wt / 2 / rt);
      bintang.push([rh * Math.cos(a - dh), rh * Math.sin(a - dh)], [rt * Math.cos(a - dt), rt * Math.sin(a - dt)], [rt * Math.cos(a + dt), rt * Math.sin(a + dt)], [rh * Math.cos(a + dh), rh * Math.sin(a + dh)]); }
    L.push(`r_roda${id}_jari = extrude2d(${pts2(bintang)}, z0=-0.06, z1=0.06) | rot(0,90,0) | move(${f(x)},0,${f(ZA)}) | ${KAYU}`);
    // naf baja + pelat flens + baut
    L.push(`r_roda${id}_naf = cyl(0.34,0.3,segs=28,axis=x) | add(cyl(0.42,0.05,segs=28,axis=x) | move(0.1,0,0)) | add(cyl(0.42,0.05,segs=28,axis=x) | move(-0.1,0,0)) | move(${f(x)},0,${f(ZA)}) | ${BAJA}`);
    const baut = lingkar(.36, 12).map(([y, z]) => [x + Math.sign(x || 1) * .14, y, ZA + z]);
    L.push(`r_roda${id}_baut = ${multi('cyl(0.028,0.05,segs=8,axis=x)', baut)} | ${GELAP}`);
    // pelat sambung jari-jari di pelek (12 klem baja)
    const klem = []; for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI + Math.PI / 12; klem.push([x, (R - .2) * Math.cos(a), ZA + (R - .2) * Math.sin(a)]); }
    L.push(`r_roda${id}_klem = ${multi('sphere(0.07,segs=12) | scale(2.6,1,1)', klem)} | ${BAJA}`);
  };
  roda('l', -XW); roda('r', XW); if (tiga) roda('m', 0);
  // drum muatan: silinder baja + sabuk + tutup cembung berkeling; poros menembus ke naf
  const RD = .7, X0 = -XW + TW / 2 + .04, X1 = XW - TW / 2 - .04;
  const drum = (id, a, b) => { const c = (a + b) / 2, h = b - a;
    L.push(`r_drum_badan${id} = cyl(${f(RD)},${f(h)},segs=48,axis=x) | bevel(outer_rim,0.05) | move(${f(c)},0,${f(ZA)}) | ${DRUM}`);
    const sab = [a + .12, b - .12].concat(h > 1.2 ? [c] : []);
    L.push(`r_drum_sabuk${id} = ${multi(`cyl(${f(RD + .025)},0.08,segs=48,axis=x)`, sab.map(xx => [xx, 0, ZA]))} | ${BAND}`);
    const kel = []; sab.forEach(xx => lingkar(RD + .03, 24).forEach(([y, z]) => kel.push([xx, y, ZA + z])));
    L.push(`r_drum_keling${id} = ${multi('sphere(0.018,segs=6)', kel)} | ${BAND}`); };
  if (tiga) { drum('a', X0, -TW / 2 - .04); drum('b', TW / 2 + .04, X1); } else drum('', X0, X1);
  L.push(`r_drum_poros = cyl(0.12,${f(2 * XW + .2)},segs=20,axis=x) | move(0,0,${f(ZA)}) | ${BAJA}`);
  // lubang isi & cincin angkat di drum
  L.push(`r_drum_tutup = cyl(0.16,0.06,segs=20) | move(${f(tiga ? -.55 : 0)},0,${f(ZA + RD + .01)}) | add(torus(0.08,0.018) | rot(90,0,0) | move(${f(tiga ? -.55 : 0)},0,${f(ZA + RD + .1)})) | ${BAND}`);
  return L;
}

/* ---------- 003 · TEMBOK ATLANTIK (penghalang tank beton, generik) ----------
   Tinggi 3 m, tebal atas 2,1 m (kaki 2,6 m), bibir menjorok ke arah laut (-x). Segmen 3,9 m dengan celah sambungan 3 cm,
   total ±16 m. Pondasi rendah. Bekas cetakan papan = tekstur beton di engine. */
function tembokAtlantik() {
  const L = [], BETON = M('concrete', hex('#a29d92'), .92), BETON2 = M('concrete', hex('#8d887e'), .95);
  const prof = [[-1.32, 0], [1.28, 0], [1.08, 2.92], [1.0, 3.0], [-.95, 3.0], [-1.16, 2.86], [-1.16, 2.62], [-1.06, 2.5]];
  const seg = `extrude2d(${pts2(prof)}, z0=-1.935, z1=1.935) | rot(90,0,0)`;
  L.push(`tembok = ${multi(seg, [-1.5, -.5, .5, 1.5].map(k => [0, k * 3.9, 0]))} | ${BETON}`);
  L.push(`kaki = box(3.2,15.9,0.3) | bevel(sharp,0.05) | move(0,0,-0.12) | ${BETON2}`);
  // lubang pembuangan air (pipa pendek) di kaki dinding darat
  L.push(`drain = ${multi('cyl(0.07,0.5,segs=12,axis=x)', [-5.5, -1.8, 1.9, 5.6].map(y => [1.22, y, .35]))} | mat("black", color=(0.05,0.05,0.05), roughness=0.8)`);
  return L;
}

/* ---------- 003 · PONDOK PANTAI (beach hut Inggris 1930–40-an, generik) ----------
   2,0 × 2,2 m, dinding papan 2,1 m di atas panggung 0,3 m, atap pelana felt, pintu dua daun di depan (-y), tangga.
   Warna dinding diganti per salinan lewat opsi warna {siding: '#…'} di engine. */
function pondokPantai() {
  const L = [], DIN = M('siding', hex('#d8d2c0'), .8), LIS = M('trim', hex('#efece2'), .6), ATAP = M('felt', hex('#3d3c3a'), .95),
    PINTU = M('door', hex('#b9b09a'), .75), KAKI = M('wood', hex('#5b4a38'), .9), GELAP = M('black', [.06, .06, .06], .7);
  const BW = 2.0, BD = 2.2, Z0 = .3, HD = 2.1, HR = .78;
  L.push(`dinding = box(${BW},${BD},${HD}) | move(0,0,${f(Z0 + HD / 2)}) | add(extrude2d(${pts2([[-BW / 2, 0], [BW / 2, 0], [0, HR]])}, z0=${f(-BD / 2)}, z1=${f(BD / 2)}) | rot(90,0,0) | move(0,0,${f(Z0 + HD)})) | ${DIN}`);
  const a = Math.atan2(HR, BW / 2), ang = a * 180 / Math.PI, e = .22, ZR = Z0 + HD + HR;
  [-1, 1].forEach(s => { const xe = s * (BW / 2 + e * Math.cos(a)), ze = Z0 + HD - e * Math.sin(a), pj = Math.hypot(xe, ZR - ze) + .04;
    const cx = xe / 2 + s * Math.sin(a) * .04, cz = (ZR + ze) / 2 + Math.cos(a) * .04;
    L.push(`atap${s < 0 ? 'l' : 'r'} = box(${f(pj)},${f(BD + .36)},0.07) | rot(0,${f(s * ang)},0) | move(${f(cx)},0,${f(cz)}) | ${ATAP}`); });
  L.push(`bubungan = cyl(0.06,${f(BD + .4)},segs=10,axis=y) | move(0,0,${f(Z0 + HD + HR + .07)}) | ${ATAP}`);
  // lis sudut, lis bawah, lis tepi atap depan
  L.push(`lis = ${multi(`box(0.09,0.09,${HD})`, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (BW / 2 + .02), b * (BD / 2 + .02), Z0 + HD / 2]))} | add(box(${f(BW + .1)},${f(BD + .1)},0.12) | move(0,0,${f(Z0 + .06)})) | ${LIS}`);
  const lt = Math.hypot(BW / 2, HR) + .05, Z0e = Z0;
  [-1, 1].forEach(s => L.push(`listepi${s < 0 ? 'l' : 'r'} = box(${f(lt)},0.06,0.14) | rot(0,${f(s * ang)},0) | move(${f(s * lt / 2 * Math.cos(ang * Math.PI / 180) * .96)},${f(-BD / 2 - .2)},${f(Z0 + HD + HR / 2 + .02)}) | ${LIS}`));
  // pintu dua daun + bingkai + gagang
  L.push(`pintu = ${multi('box(0.5,0.05,1.72) | bevel(sharp,0.01)', [[-.26, -BD / 2 - .025, Z0 + .92], [.26, -BD / 2 - .025, Z0 + .92]])} | ${PINTU}`);
  L.push(`bingkai = box(1.18,0.07,0.08) | move(0,${f(-BD / 2 - .03)},${f(Z0 + 1.82)}) | add(box(0.08,0.07,1.8) | move(-0.55,${f(-BD / 2 - .03)},${f(Z0 + .92)})) | add(box(0.08,0.07,1.8) | move(0.55,${f(-BD / 2 - .03)},${f(Z0 + .92)})) | ${LIS}`);
  L.push(`gagang = ${multi('sphere(0.03,segs=10)', [[-.05, -BD / 2 - .07, Z0 + .95], [.05, -BD / 2 - .07, Z0 + .95]])} | ${GELAP}`);
  // panggung + tangga
  L.push(`panggung = ${multi('box(0.14,0.14,0.32)', [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1]].map(([a, b]) => [a * .85, b * .95, .16]))} | add(box(1.1,0.45,0.08) | move(0,${f(-BD / 2 - .25)},0.16)) | ${KAKI}`);
  return L;
}

/* ---------- 003 · TRIBUN PENONTON (panggung kayu demo militer, generik) ----------
   Lebar 6 m, 3 undakan (dalam 0,8 m, naik 0,45 m), tiang + pagar belakang & samping. Depan (-y) menghadap pantai. */
function tribun() {
  const L = [], PAPAN = M('planks', hex('#8b7457'), .85), TIANG = M('wood', hex('#5e4c3a'), .9), BESI = M('iron', hex('#3a3936'), .6, .4);
  const W = 6, D = .8, RS = .45;
  const lantai = [], tegak = [];
  for (let i = 0; i < 3; i++) { lantai.push([0, i * D, (i + 1) * RS]); tegak.push([0, i * D - D / 2 + .02, (i + 1) * RS - RS / 2]); }
  L.push(`undakan = ${multi(`box(${W},${D},0.07)`, lantai)} | ${PAPAN}`);
  L.push(`tegak = ${multi(`box(${W},0.04,${RS})`, tegak)} | ${PAPAN}`);
  [0, 1, 2].forEach(i => L.push(`tiang${i} = ${multi(`box(0.1,0.1,${f((i + 1) * RS - .04)})`, [-W / 2 + .1, -W / 4, 0, W / 4, W / 2 - .1].map(x => [x, i * D + D / 2 - .08, ((i + 1) * RS - .04) / 2]))} | ${TIANG}`));
  // pagar: tiang + 2 rel di belakang dan samping
  const yb = 3 * D - D / 2 - .05, zb = 3 * RS;
  const pt = []; [-W / 2 + .05, -W / 6, W / 6, W / 2 - .05].forEach(x => pt.push([x, yb, zb + .5])); [0, 1].forEach(i => [-1, 1].forEach(s => pt.push([s * (W / 2 - .05), i * D, (i + 1) * RS + .5])));
  L.push(`tiangpagar = ${multi('box(0.08,0.08,1.0)', pt)} | ${TIANG}`);
  const rel = (a, b, r = .03) => `tube(${'[' + [a, b].map(p => P(...p)).join(',') + ']'}, r=${r})`;
  const rels = [];
  [.55, .95].forEach(h => { rels.push(rel([-W / 2 + .05, yb, zb + h], [W / 2 - .05, yb, zb + h]));
    [-1, 1].forEach(s => rels.push(rel([s * (W / 2 - .05), -D / 2 + .1, RS + h], [s * (W / 2 - .05), yb, zb + h]))); });
  rels.forEach((r, i) => L.push(`pagar${i} = ${r} | ${BESI}`));
  L.push(`tangga = box(1.4,0.36,0.22) | bevel(sharp,0.02) | move(0,${f(-D / 2 - .18)},0.11) | ${PAPAN}`);
  return L;
}

export const SEJARAH = { panjandrum: () => panjandrum(false), 'panjandrum-3': () => panjandrum(true), 'tembok-atlantik': tembokAtlantik, 'pondok-pantai': pondokPantai, tribun };

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  for (const [k, fn] of Object.entries(SEJARAH)) if (!only.length || only.includes(k))
    fs.writeFileSync(`${OUT}/${k}.forma`, `# Kit sejarah YT-Perang — "${k}" (dibuat oleh tools/forma/kit-sejarah.mjs; edit generatornya, bukan file ini)\n` + fn().join('\n') + '\n');
  console.log('✔', only.length || Object.keys(SEJARAH).length, 'aset →', OUT);
}
