// Kit 043 USS Johnston (pertempuran lepas pantai Samar, Oktober 1944).
// Aset diturunkan dari sumber stok alutsista (kit-alut-laut-*); aset stoknya sendiri TIDAK diubah.
// Frame Sculta: x = lebar, HALUAN = -y, z = atas, lunas z = 0. Sisi KIRI kapal = +x. Di engine haluan menghadap +z.
//   penjelajah-haluan-lepas-44   dari penjelajah kelas Mogami/Kumano; ±22 m haluan jadi part r_haluan_* yang bisa lepas, tepi potongan bergerigi + ruang dalam
//   kapal-perusak-luka-44        dari kapal perusak kelas Fletcher; lubang peluru (perkiraan), tiang + radar jadi part r_tiang_* yang bisa roboh
//   menara-raksasa-utuh-41       satu menara meriam 46 cm lengkap dengan batang putar di bawah geladak, dibelah supaya isinya terlihat (susunan disederhanakan)
//   pemburu-gembung-terbang-41, torpedo-perut-terbang-43   salinan stok tanpa roda (sedang terbang)
//   tempur-dua-cerobong-44       salinan stok pagoda dua cerobong, supaya bisa ditanam tekstur
// Pakai: node tools/forma/kit-samar.mjs → forma-build → cek-kedip → BESAR=1 tanam-tekstur
import fs from 'node:fs';
const SRC = 'assets/forma/src', f = n => +n.toFixed(3);
const KOP = kunci => `# Kit 043 — "${kunci}" (dibuat oleh tools/forma/kit-samar.mjs dari sumber kit-alut-laut-*; edit generatornya, bukan file ini)`;
const baca = kunci => fs.readFileSync(`${SRC}/${kunci}.forma`, 'utf8').split('\n').slice(1).filter(Boolean);
const tulis = (kunci, L) => fs.writeFileSync(`${SRC}/${kunci}.forma`, [KOP(kunci), ...L].join('\n') + '\n');
const HANGUS = 'mat("black", color=(0.07,0.065,0.06), roughness=0.95, metallic=0.05)';
const BESI = 'mat("iron", color=(0.27,0.23,0.2), roughness=0.85, metallic=0.4)';
const acak = benih => { let s = benih; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const teks = l => `[${l.map(p => `(${f(p[0])},${f(p[1])})`).join(',')}]`;
const pisah = b => { const i = b.indexOf(' = '); return [b.slice(0, i), b.slice(i + 3)]; };

/* ---------- penjelajah: haluan lepas di y ≈ -78 ---------- */
function penjelajah() {
  const POT = -78, r = acak(43), gigi = [];
  for (let i = 0; i <= 18; i++) gigi.push([POT + (i % 2 ? 1 : -1) * (.35 + r() * .9) + (r() - .5) * .8, -1 + i]);
  const depan = `extrude2d(${teks([[-110, -1], ...gigi, [-110, 17]])}, z0=-12, z1=12) | rot(90,0,90)`;
  const K = [`_depan = ${depan}`]; const belah = (nama, isi, mat) => { K.push(`_${nama}u = ${isi}`, `${nama} = _${nama}u | cut(_depan) | cut(_rongga)${mat}`, `r_haluan_${nama} = _${nama}u | intersect(_depan) | cut(_rongga)${mat}`); };
  const isi = baca('penjelajah-cerobong-gabung-condong-39'), D = Object.fromEntries(isi.map(pisah)), urai = s => { const i = s.lastIndexOf(' | mat('); return [s.slice(0, i), s.slice(i)]; };
  const [lu, luM] = urai(D.lunas), [ga, gaM] = urai(D.garis_air);
  const slab = (a, b, z0, z1) => `box(24,${f(b - a)},${f(z1 - z0)}) | move(0,${f((a + b) / 2)},${f((z0 + z1) / 2)})`;
  const sudah = new Set(['_atas', 'lunas', 'garis_air', '_langit', '_kulit', 'lambung', 'geladak_0']);
  K.push(`_atas = ${D._atas}`, `_langit = ${D._langit}`, `_kulit = ${D._kulit}`, `_lu = ${lu}`, `_ga = ${ga}`);
  K.push(`_ronggaA = _kulit | scale(0.9,1,1) | intersect(${slab(-87, -72.5, 7.4, 12.5)})`, `_ronggaB = _lu | scale(0.86,1,1) | intersect(${slab(-87, -72.5, 1.4, 6.6)})`, `_ronggaC = _ga | scale(0.88,1,1) | intersect(${slab(-87, -72.5, 6, 8)})`, `_rongga = _ronggaA | add(_ronggaB) | add(_ronggaC)`);
  belah('lambung', '_kulit', urai(D.lambung)[1]); belah('lunas', '_lu', luM); belah('garis_air', '_ga', gaM);
  { const [g, m] = urai(D.geladak_0); K.push(`_gd = ${g}`, `geladak_0 = _gd | cut(_depan)${m}`, `r_haluan_geladak = _gd | intersect(_depan)${m}`); }
  // sekat hangus, geladak dalam, dan rusuk di kedua sisi potongan
  K.push(`robek_sekat = _rongga | intersect(${slab(-73.4, -72.6, 1, 13)}) | ${HANGUS}`, `r_haluan_sekat = _rongga | intersect(${slab(-86.9, -86.1, 1, 13)}) | ${HANGUS}`);
  const lt = [3.6, 6.4, 9.2, 11.4]; const lantai = (a, b, q) => { const g = acak(q); return lt.map(z => { const u = g() * 1.6; return slab(a < POT ? a : a - u, a < POT ? b + u : b, z, z + .16); }); };
  const gab = L => `(${L[0]})${L.slice(1).map(x => ` | add(${x})`).join('')}`.replace(/^\((.*?)\)( \| add|$)/, '$1$2');
  K.push(`robek_lantai = ${gab(lantai(-78.2, -73.3, 5))} | intersect(_rongga) | ${BESI}`, `r_haluan_lantai = ${gab(lantai(-86.2, -79, 9))} | intersect(_rongga) | ${BESI}`);
  K.push(`_selA = _rongga | cut(_rongga | scale(0.9,1,1))`, `robek_rusuk = ${gab([-77, -75.6, -74.2].map(y => slab(y - .12, y + .12, 1, 13)))} | intersect(_selA) | ${BESI}`, `r_haluan_rusuk = ${gab([-85, -83.4, -81.8, -80.4].map(y => slab(y - .12, y + .12, 1, 13)))} | intersect(_selA) | ${BESI}`);
  for (const b of isi) { const [n, s] = pisah(b); if (sudah.has(n)) continue;
    const at = s.match(/ at=\[(.*?)\](?=, rot=|, name=)/), rot = s.match(/ rot=\[(.*?)\](?=, name=)/);
    if (/^(pagar_tepi_tiang|tingkap|ulup|jangkar|bolder|kapstan|rantai|palka|lampu)/.test(n) && at) { const T = at[1].split(/(?<=\)),(?=\()/), R = rot && rot[1].split(/(?<=\)),(?=\()/), y = t => +t.slice(1, -1).split(',')[1]; const pilih = (cek, nama) => { const ix = T.map((_, i) => i).filter(i => cek(y(T[i]))); if (!ix.length) return; let o = s.replace(at[0], ` at=[${ix.map(i => T[i]).join(',')}]`); if (rot) o = o.replace(rot[0], ` rot=[${ix.map(i => R[i]).join(',')}]`); o = o.replace(/name="[^"]*"/, `name="${nama}"`); K.push(`${nama} = ${o}`); };
      pilih(q => q < POT - 1.2, `r_haluan_${n}`); pilih(q => q > POT + 1.2, n); continue; }
    if (/^pagar_tepi_kawat/.test(n)) { const m = s.match(/^tube\(\[(.*?)\], (r=[\d.]+)\)(.*)$/), T = m[1].split(/(?<=\)),(?=\()/), y = t => +t.slice(1, -1).split(',')[1]; const A = T.filter(t => y(t) < POT), B = T.filter(t => y(t) > POT); if (A.length > 1) K.push(`r_haluan_${n} = tube([${A}], ${m[2]})${m[3]}`); K.push(`${n} = tube([${B}], ${m[2]})${m[3]}`); continue; }
    K.push(b); }
  tulis('penjelajah-haluan-lepas-44', K);
}

/* ---------- perusak yang kena tembak ---------- */
function perusak() {
  const isi = baca('kapal-perusak-42'), K = [], r = acak(557);
  // [y, z, jari-jari, x kulit, bagian yang dilubangi]; + = kiri kapal
  const iris = b => [...b.matchAll(/\(([\d.]+),\[((?:\([^)]*\),?)+)\]\)/g)].map(m => ({ z: +m[1], p: [...m[2].matchAll(/\(([-\d.]+),([-\d.]+)\)/g)].map(q => [+q[1], +q[2]]).filter(q => q[0] > 0).sort((u, v) => u[1] - v[1]) }));
  const D = Object.fromEntries(isi.map(pisah)), A = iris(D._atas).sort((a, b) => a.z - b.z), lebar = (c, y) => { const i = Math.max(1, c.p.findIndex(q => q[1] >= y)), [x0, y0] = c.p[i - 1], [x1, y1] = c.p[i]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0); };
  const kulit = (y, z) => { const i = Math.max(1, A.findIndex(c => c.z >= z)), a = A[i - 1], b = A[i], t = (z - a.z) / (b.z - a.z || 1); return lebar(a, y) * (1 - t) + lebar(b, y) * t; };
  const LB = [['lambung', 3, 5.75, 1.15, 1], ['lambung', 14.5, 5.9, .95, 1], ['lambung', -24, 6.6, .85, 1], ['lambung', 8, 5.8, 1.05, -1], ['lambung', -15, 6.2, .8, -1], ['rumah2', -19.5, 11.5, .75, 1], ['rumah2', -17.2, 11.4, .7, -1], ['tengah', 14, 8.5, .75, 1], ['tengah', 2.2, 8.3, .7, -1], ['rumah', -26, 8.9, .8, 1], ['belakang', 30, 8.4, .8, 1], ['belakang', 27, 8.3, .7, -1]];
  const rumahX = { rumah: 3.8, rumah2: 3, tengah: 2.3, belakang: 2.7 }, potong = {}; let pelat = [], sel = [];
  LB.forEach(([nama, y, z, R, s], i) => { const T = k => { const q = acak(100 + i * 7); return Array.from({ length: 13 }, (_, j) => { const a = j / 13 * 6.2832, g = R * k * (j % 2 ? .76 + q() * .16 : .98 + q() * .2); return [y + Math.cos(a) * g, z + Math.sin(a) * g * .9]; }); };
    const x = nama === 'lambung' ? kulit(y, z) : rumahX[nama], d = Math.min(1.6, x * .7), xa = s > 0 ? x - d : -x - 1, xb = s > 0 ? x + 1 : -x + d; (potong[nama] = potong[nama] || []).push(`_lb${i}`);
    K.push(`_lb${i} = extrude2d(${teks(T(1))}, z0=${f(xa)}, z1=${f(xb)}) | rot(90,0,90)`);
    const a2 = s > 0 ? x - d + .02 : -x + .05, b2 = s > 0 ? x - .05 : -x + d - .02; sel.push(`extrude2d(${teks(T(.985))}, z0=${f(a2)}, z1=${f(b2)}) | cut(extrude2d(${teks(T(.9))}, z0=${f(s > 0 ? a2 + .12 : a2 - .5)}, z1=${f(s > 0 ? b2 + .5 : b2 - .12)})) | rot(90,0,90)`);
    const P = T(1); P.forEach((p, j) => { const q = P[(j + 1) % 13], c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = [c[0] - y, c[1] - z], L = Math.hypot(...u), l = .16 + r() * .42, arah = r() < .5 ? 1 : -.7; const xk = w => nama === 'lambung' ? kulit(w[0], w[1]) : x; const tt = (w, k, sm) => `(${f(s * (xk(w) + .01 + k * l * .8 * (arah > 0 ? 1 : -1)))},${f(c[0] + (w[0] - c[0]) * sm + u[0] / L * k * l * arah * .5)},${f(c[1] + (w[1] - c[1]) * sm + u[1] / L * k * l * arah * .5)})`; const sisi = w => `[${tt(w, 0, 1)},${tt(w, .6, .7)},${tt(w, 1, .12)}]`; pelat.push(`sheet([${sisi(p)},${sisi(q)}], 0.035)`); }); });
  for (const b of isi) { const [n, s] = pisah(b);
    if (n === 'lambung') { K.push(b.replace('_kulit |', `_kulit${potong.lambung.map(l => ` | cut(${l})`).join('')} |`)); continue; }
    if (potong[n]) { const i = s.lastIndexOf(' | mat('); K.push(`${n} = ${s.slice(0, i)}${potong[n].map(l => ` | cut(${l})`).join('')}${s.slice(i)}`); continue; }
    if (/^(tiang|tiang_kaki|tiang_andang\d|tiang_tetes|tiang_lampu)$/.test(n) || /^r_radar/.test(n)) { K.push(`r_tiang_${n.replace('r_', '').replace('tiang_', '') || 'x'} = ${s.replace(/name="[^"]*"/, `name="r_tiang_${n}"`)}`); continue; }
    if (/^kawat/.test(n)) { K.push(`r_kawat_${n} = ${s}`); continue; }
    if (/^rumah2_(tingkap|tkbingkai|kotakalat|kisiangin)|^tengah_(tingkap|tkbingkai|kotakalat|kisiangin|pintu)|^rumah_(kotakalat|tingkap|tkbingkai|kisiangin)|^belakang_(kotakalat|tingkap|tkbingkai|kisiangin|pintu)|^tingkap/.test(n)) { const at = s.match(/ at=\[(.*?)\](?=, rot=|, name=)/), rot = s.match(/ rot=\[(.*?)\](?=, name=)/); if (at) { const T = at[1].split(/(?<=\)),(?=\()/), R = rot && rot[1].split(/(?<=\)),(?=\()/); const ok = T.map((t, i) => i).filter(i => { const [x, y, z] = T[i].slice(1, -1).split(',').map(Number); return !LB.some(([, a, c, R0, s0]) => Math.sign(x) === s0 && Math.hypot(y - a, z - c) < R0 + .75); }); let o = s.replace(at[0], ` at=[${ok.map(i => T[i]).join(',')}]`); if (rot) o = o.replace(rot[0], ` rot=[${ok.map(i => R[i]).join(',')}]`); K.push(`${n} = ${o}`); continue; } }
    K.push(b); }
  K.push(...sel.map((s, i) => `robek_dalam${i} = ${s} | ${HANGUS}`)); for (let i = 0; i < pelat.length; i += 26) K.push(`robek_pelat${i / 26} = ${pelat[i]}${pelat.slice(i + 1, i + 26).map(p => ` | add(${p})`).join('')} | ${BESI}`);
  tulis('kapal-perusak-luka-44', K);
}

/* ---------- satu menara utuh dengan batangnya ---------- */
function menara() {
  const isi = baca('kapal-tempur-raksasa-41'), K = [], T = 19, CAT = 'mat("paint", color=(0.4353,0.4627,0.4627), roughness=0.62, metallic=0.1)', DLM = 'mat("paint", color=(0.62,0.6,0.52), roughness=0.7, metallic=0.1)', KUN = 'mat("brass", color=(0.62,0.46,0.2), roughness=0.4, metallic=0.7)';
  for (const b of isi) { const [n, s] = pisah(b); if (/^r_m1l?_/.test(n)) K.push(`${n} = ${s.replace('move(0,-57.071,17.4)', `move(0,0,${T})`)}`); }
  // batang putar: tiga tingkat mengecil ke bawah; irisan 110° dibuang di sisi +x
  const baji = `extrude2d([(0,0),(14,-13),(18,0),(14,13)], z0=-2, z1=${T - 1.35})`; K.push(`_baji = ${baji}`);
  const cin = (R, z0, z1, d = .26) => `revolve([(${f(R - d)},${z0}),(${R},${z0}),(${R},${z1}),(${f(R - d)},${z1})], segs=56)`;
  K.push(`batang = ${cin(6.5, 14.2, 18.98)} | add(${cin(5.4, 8.4, 14.4)}) | add(${cin(4.1, 0.2, 8.6)}) | cut(_baji) | ${CAT}`);
  K.push(`bantalan = revolve([(5.9,17.7),(7.15,17.7),(7.15,18.55),(5.9,18.55)], segs=56) | ${BESI}`);
  K.push(`lantai = ${[[6.3, 14.2], [6.3, 17.2], [5.2, 11.2], [5.2, 8.4], [3.9, 4.6], [3.9, .2]].map(([R, z]) => `cyl(${R},.22,segs=48) | move(0,0,${f(z + .11)})`).map((x, i) => i ? ` | add(${x})` : x).join('')} | ${DLM}`);
  // peluru setinggi ±2 m berdiri melingkar di dua lantai, kantong mesiu di bawah, tiga alat pengangkat di tengah
  const pel = 'revolve([(0,0),(.23,0),(.23,1.15),(.2,1.45),(.11,1.78),(0,1.96)], segs=14)'; const ring = (R, z, n) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832 + .1; return `(${f(Math.cos(a) * R)},${f(Math.sin(a) * R)},${z})`; });
  K.push(`peluru = inst(${pel} | mat("iron", color=(0.33,0.29,0.24), roughness=0.5, metallic=0.5), at=[${[...ring(4.55, 11.42, 34), ...ring(4.55, 8.62, 34), ...ring(3.75, 11.42, 24), ...ring(3.75, 8.62, 24)].join(',')}], name="peluru")`);
  K.push(`cincin_peluru = inst(cyl(.24,.09,segs=14) | move(0,0,.2) | ${KUN}, at=[${[...ring(4.55, 11.42, 34), ...ring(4.55, 8.62, 34)].join(',')}], name="cincin_peluru")`);
  K.push(`mesiu = inst(cyl(.24,.62,segs=12,axis=z) | move(0,0,.31) | mat("canvas", color=(0.76,0.68,0.5), roughness=0.95, metallic=0), at=[${[...ring(3.3, .44, 26), ...ring(3.3, 4.84, 26), ...ring(3.3, 1.08, 26), ...ring(2.7, .44, 20), ...ring(2.7, 4.84, 20)].join(',')}], name="mesiu")`);
  K.push(`angkat = ${[-1.15, 0, 1.15].map((y, i) => `box(.85,.8,17) | bevel(sharp,.05) | move(-.3,${y},8.9)`).map((x, i) => i ? ` | add(${x})` : x).join('')} | ${BESI}`);
  K.push(`poros = cyl(.5,17,segs=20) | move(-1.4,0,8.9) | ${CAT}`);
  tulis('menara-raksasa-utuh-41', K);
}
/* ---------- pesawat kapal induk dalam keadaan terbang: roda, kaki, dan kait dilipat (dibuang) ---------- */
const terbang = (asal, kunci) => tulis(kunci, baca(asal).filter(b => !/^(kaki_|r_fl_|r_fr_|r_rc_|pintu_f|kait)/.test(b)));
terbang('pemburu-gembung-induk-41', 'pemburu-gembung-terbang-41'); terbang('torpedo-perut-besar-43', 'torpedo-perut-terbang-43');
penjelajah(); perusak(); menara(); tulis('tempur-dua-cerobong-44', baca('kapal-tempur-pagoda-dua-cerobong-40'));
