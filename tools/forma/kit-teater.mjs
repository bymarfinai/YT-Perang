// Kit teater: Rialto Theatre, 812 S Broadway, Los Angeles (marquee 1930-an, kondisi Februari 1942) untuk episode 024.
// Asal: generator draf GPT (branch chatgpt/eps024-h101-qa, qa/eps024/generate_rialto_v2.py, Sculta 0.4.7), diporting ke kit
// pustaka + ditambah: loket karcis, jendela bermunting, cornice + dentil + frieze, dinding samping (pintu darurat + kanopi,
// tangga darurat, kisi ventilasi, jendela tinggi), panggung belakang menjulang (stage house) + pintu bongkar muat, atap (skylight, palka, tangga).
// Rekonstruksi dari foto, BUKAN ukuran terukur: sisi, belakang, atap, dimensi & warna diperkirakan.
// Frame: x = lebar, y = kedalaman (DEPAN di y = -13, marquee sampai y ≈ -16.5), z = atas. Di engine depan = +z, tapak y = 0.
// Lampu: semua node r_lamps_* (material skyglass) → g.userData.parts.lamps (nyalakan lewat bioskopNyala di motion/kit/forma.js).
// Tulisan reader board, poster, nomor 812 = FORMA_HIAS['bioskop-rialto'] di motion/kit/forma.js.
// Sculta = Forma versi baru (npm forma-3d → sculta-3d 0.4.7, sintaks sama). Kompilasi:
//   FORMA="npx sculta-3d" atau FORMA=/path/sculta node tools/forma-build.mjs bioskop-rialto
// Pakai: node tools/forma/kit-teater.mjs → assets/forma/src/bioskop-rialto.forma
import fs from 'node:fs';
const OUT = 'assets/forma/src';
fs.mkdirSync(OUT, { recursive: true });
const { sin, cos, PI, atan2, hypot } = Math;
const L = ['# Kit teater YT-Perang — Rialto Theatre 812 S Broadway, perkiraan dari foto 1930-an/1942 (dibuat oleh tools/forma/kit-teater.mjs; edit generatornya, bukan file ini)',
  '# depan -Y, meter; dimensi & sisi tersembunyi diperkirakan'];
const C = { plaster: [.68, .64, .54], stone: [.81, .75, .63], brick: [.43, .26, .18], concrete: [.35, .34, .31], paint: [.63, .10, .07], trim: [.08, .33, .33],
  brass: [.76, .55, .25], glass: [.10, .16, .20], skyglass: [1, .84, .40], iron: [.19, .20, .18], black: [.08, .08, .07], door: [.20, .13, .08],
  cream: [.94, .85, .66], orange: [.86, .30, .10] };
let i = 0; const counts = {};
const f = x => { const v = +(+x).toFixed(5); return String(Object.is(v, -0) ? 0 : v); };
const t = a => '(' + a.map(f).join(',') + ')';
function part(n, s, m) {
  i++; counts[n] = (counts[n] || 0) + 1;
  const name = ['cream', 'orange'].includes(m) ? 'paint' : m;
  L.push(`${n}_${String(i).padStart(4, '0')} = ${s} | mat("${name}", color=${t(C[m])}, roughness=${['skyglass', 'glass', 'brass'].includes(m) ? .2 : .82}, metallic=${m === 'brass' ? .6 : 0})`);
}
const box = (n, m, x, y, z, w, d, h, b = 0) => part(n, 'box' + t([w, d, h]) + (b ? ` | bevel(sharp,${b})` : '') + ' | move' + t([x, y, z]), m);
const poly = (n, m, pts, y, d) => part(n, 'extrude2d([' + pts.map(t).join(',') + `],${f(-d / 2)},${f(d / 2)}) | rot(90,0,0) | move` + t([0, y, 0]), m);
const cyl = (n, m, x, y, z, r, h, axis = 'z') => part(n, `cyl(${f(r)},${f(h)},axis=${axis}) | move` + t([x, y, z]), m);
// batang lurus di bidang XZ (y tetap) dari a ke b
function rod(n, m, a, b, y, w = .035) {
  const [x, z] = a, [X, Z] = b, le = hypot(X - x, Z - z); if (le < .001) return;
  part(n, 'box' + t([le + w, w, w]) + ' | rot' + t([0, -atan2(Z - z, X - x) * 180 / PI, 0]) + ' | move' + t([(x + X) / 2, y, (z + Z) / 2]), m);
}
const chain = (n, m, pts, y, w = .035) => { for (let k = 0; k + 1 < pts.length; k++) rod(n, m, pts[k], pts[k + 1], y, w); };
// batang lurus di bidang XY (z tetap) — lis datar mengikuti denah
function rodXY(n, m, a, b, z, w = .06, h = .06) { const [x, y] = a, [X, Y] = b, le = hypot(X - x, Y - y); if (le < .001) return;
  part(n, 'box' + t([le + w, w, h]) + ' | rot' + t([0, 0, atan2(Y - y, X - x) * 180 / PI]) + ' | move' + t([(x + X) / 2, (y + Y) / 2, z]), m); }
const chain3 = (pts, z) => { for (let k = 0; k + 1 < pts.length; k++) rodXY('crown_edge', 'brass', pts[k], pts[k + 1], z, .07, .08); };
const arc = (x, z, r, a = 0, b = 360, k = 24) => Array.from({ length: k + 1 }, (_, j) => [x + r * cos((a + (b - a) * j / k) * PI / 180), z + r * sin((a + (b - a) * j / k) * PI / 180)]);

/* ================= bagian dari draf GPT (dipertahankan) ================= */
// fasad rendah lebar dengan bukaan dipotong (pintu masuk, jendela atas, oculus)
L.push('_facade = box(19.2,.48,9.2) | move(0,-12.76,4.6)');
for (const x of [-7.6, -4.6, 0, 4.6, 7.6]) { const w = x ? 2.4 : 4.4; L.push(`_facade = _facade | cut(box(${w},.9,3.2), at=[${t([x, -12.76, 1.8])}])`); }
for (const x of [-6.7, 6.7]) L.push(`_facade = _facade | cut(box(1.25,.9,1.55), at=[${t([x, -12.76, 6.2])}])`);
for (const x of [-2.85, 2.85]) L.push(`_facade = _facade | cut(cyl(.48,.95,axis=y), at=[${t([x, -12.76, 7.0])}])`);
part('facade', '_facade', 'plaster');
for (const x of [-9.4, 9.4]) box('sidewall', 'brick', x, 0, 4.6, .4, 25.5, 9.2);
box('rearwall', 'brick', 0, 12.8, 4.6, 19.2, .4, 9.2);
box('floor', 'concrete', 0, 0, .12, 19.2, 26, .24);
box('roof', 'concrete', 0, 0, 9.05, 19.2, 26, .24, .025);
for (const x of [-9.42, 9.42]) box('parapet', 'brick', x, 0, 9.40, .36, 26, .55, .025);
for (const y of [-12.82, 12.82]) { box('parapet', y < 0 ? 'plaster' : 'brick', 0, y, 9.40, 19.2, .36, .55, .025); box('coping', 'stone', 0, y, 9.70, 19.32, .52, .13, .025); }
// pilaster bergalur + kapital + gulungan
for (const x of [-7.55, -5.85, 5.85, 7.55]) {
  box('pilaster', 'stone', x, -13.08, 7.33, .32, .18, 3.52, .02);
  for (const dx of [-.10, -.05, 0, .05, .10]) box('flute', 'stone', x + dx, -13.20, 7.30, .025, .035, 3.08, .004);
  for (const [z, w, h] of [[5.65, .46, .14], [5.78, .4, .12], [8.85, .48, .15], [9.00, .55, .12], [9.12, .60, .11]]) box('capital', 'stone', x, -13.14, z, w, .30, h, .015);
  for (const dx of [-.13, .13]) chain('capital_scroll', 'stone', arc(x + dx, 8.67, .10, 0, 360, 12), -13.31, .035);
}
// jendela atas + kusen, medali, oculus berlekuk
for (const x of [-6.7, 6.7]) {
  box('upper_window', 'glass', x, -12.82, 6.2, 1.22, .06, 1.52);
  for (const dx of [-.64, .64]) box('upper_jamb', 'stone', x + dx, -13.12, 6.2, .13, .23, 1.68, .014);
  for (const z of [5.39, 7.01]) box('upper_lintel', 'stone', x, -13.12, z, 1.42, .25, .13, .015);
  cyl('medallion', 'plaster', x, -13.18, 8.15, .56, .13, 'y');
  chain('medallion_rim', 'stone', arc(x, 8.15, .56, 0, 360, 32), -13.30, .065);
}
for (const x of [-2.85, 2.85]) {
  cyl('oculus_glass', 'glass', x, -12.83, 7, .47, .06, 'y');
  chain('oculus_rim', 'stone', arc(x, 7, .52, 0, 360, 36), -13.11, .11);
  const pts = []; for (let j = 0; j < 73; j++) { const a = 2 * PI * j / 72, r = .63 + .08 * cos(8 * a); pts.push([x + r * cos(a), 7 + r * sin(a)]); }
  chain('oculus_lobed', 'stone', pts, -13.20, .075);
}
// etalase masuk: kaca, tiang & rel kuningan, pelat tendang, pegangan, bingkai poster
for (const x of [-7.6, -4.6, 0, 4.6, 7.6]) {
  const w = x ? 2.4 : 4.4, n = x ? 3 : 5;
  box('entryglass', 'glass', x, -12.45, 1.8, w - .12, .055, 3.05);
  for (let j = 0; j < n; j++) box('entrypost', 'brass', x - w / 2 + .05 + (w - .1) * j / (n - 1), -12.57, 1.8, .08, .18, 3.18, .008);
  for (const z of [.25, 2.6, 3.38]) box('entryrail', 'brass', x, -12.57, z, w, .17, .08, .008);
}
for (const x of [-1.6, -.55, .55, 1.6]) { box('kickplate', 'brass', x, -12.69, .45, .88, .08, .34, .012); cyl('handle', 'brass', x + .24, -12.77, 1.44, .025, .30); }
for (const x of [-7.6, 7.6]) {
  box('posterback', 'cream', x, -12.93, 1.65, 1.25, .08, 2.1, .02);
  for (const dx of [-.67, .67]) box('posterframe', 'brass', x + dx, -13.04, 1.65, .08, .16, 2.23, .009);
  for (const z of [.54, 2.76]) box('posterframe', 'brass', x, -13.04, z, 1.42, .16, .08, .009);
}
// marquee selebar fasad, ujung membulat di denah, profil bertingkat
function outline(w, depth, r) {
  const x = w / 2, y = -13, pts = [[-x, y], [-x, y - depth + r]];
  for (let j = 0; j < 9; j++) { const a = PI + PI / 2 * j / 8; pts.push([-x + r + r * cos(a), y - depth + r + r * sin(a)]); }
  for (let j = 0; j < 9; j++) { const a = 1.5 * PI + PI / 2 * j / 8; pts.push([x - r + r * cos(a), y - depth + r + r * sin(a)]); }
  pts.push([x, y - depth + r], [x, y]); return pts;
}
for (const [name, m, w, d, r, z, h] of [['canopy', 'iron', 19.1, 3.3, .65, 3.48, .22], ['marquee', 'trim', 19.2, 3.4, .70, 4.25, 1.43], ['crown', 'trim', 19.26, 3.45, .72, 5.03, .14]]) {
  const p0 = outline(w, d, r), pts = p0.filter((p, k) => k === 0 || hypot(p[0] - p0[k - 1][0], p[1] - p0[k - 1][1]) > 1e-5);
  part(name, 'extrude2d([' + pts.map(t).join(',') + `],${f(z - h / 2)},${f(z + h / 2)})`, m);
}
// lis kuningan tipis di tepi mahkota marquee (atasnya cat, bukan lempeng kuningan)
{ const p0 = outline(19.3, 3.5, .74), pts = p0.filter((p, k) => k === 0 || hypot(p[0] - p0[k - 1][0], p[1] - p0[k - 1][1]) > 1e-5); chain3(pts, 4.93); }
// reader board lebar + rel huruf, panel kipas berlampu
box('reader', 'cream', 0, -16.45, 4.25, 17.65, .11, 1.02, .025);
for (const z of [3.80, 4.06, 4.32, 4.58, 4.75]) box('readerrail', 'iron', 0, -16.53, z, 17.65, .045, .035);
for (const x of [-8.0, -5.65, 5.65, 8.0]) {
  poly('fanpanel', 'paint', arc(x, 5.11, 1.07, 0, 180, 20).concat([[x + 1.07, 5.11]]), -16.40, .17);
  for (const r of [.35, .60, .84, 1.02]) chain('r_lamps_fan', 'skyglass', arc(x, 5.11, r, 0, 180, 16), -16.52, .024);
  for (let j = 0; j < 9; j++) { const a = PI * j / 8; rod('r_lamps_ray', 'skyglass', [x + .18 * cos(a), 5.11 + .18 * sin(a)], [x + 1.02 * cos(a), 5.11 + 1.02 * sin(a)], -16.53, .028); }
}
// mahkota bergerigi di atas RIALTO
{
  const pts = [[-4.5, 5.10], [-4.35, 5.64]];
  for (let j = 0; j < 25; j++) { const x = -4.35 + 8.7 * j / 24; pts.push([x, 6.27 - .022 * x * x + (j % 2 ? .17 : 0)]); }
  pts.push([4.5, 5.10]);
  poly('central_crown', 'paint', pts, -16.38, .20);
  chain('crowntrim', 'brass', pts.slice(1, -1), -16.51, .105);
  chain('r_lamps_crown', 'skyglass', pts.slice(1, -1).map(([x, z]) => [x, z - .13]), -16.57, .042);
}
for (const z of [3.62, 4.94]) { const pts = []; for (let x = -30; x <= 30; x++) pts.push([x * .29, z + (x % 2 ? .09 : -.09)]); chain('r_lamps_zigzag', 'skyglass', pts, -16.57, .034); }
// huruf saluran RIALTO (kuningan + lampu)
const HURUF = { R: [[[0, 0], [0, 1], [.65, 1], [.82, .84], [.82, .62], [.65, .52], [0, .52]], [[.40, .52], [.84, 0]]], I: [[[.1, 1], [.75, 1]], [[.425, 1], [.425, 0]], [[.1, 0], [.75, 0]]],
  A: [[[0, 0], [.42, 1], [.84, 0]], [[.16, .38], [.68, .38]]], L: [[[0, 1], [0, 0], [.82, 0]]], T: [[[0, 1], [.84, 1]], [[.42, 1], [.42, 0]]],
  O: [Array.from({ length: 25 }, (_, j) => [.42 + .42 * cos(2 * PI * j / 24), .50 + .50 * sin(2 * PI * j / 24)])] };
[...'RIALTO'].forEach((ch, k) => { const x = -3.38 + k * 1.14;
  for (const s of HURUF[ch]) { const pts = s.map(([a, b]) => [x + a * .96, 5.30 + b * .79]); chain('letter_channel', 'brass', pts, -16.54, .13); chain('r_lamps_letter', 'skyglass', pts, -16.63, .064); } });
for (let j = 0; j < 85; j++) cyl('r_lamps_bulb', 'skyglass', -8.4 + j * .20, -16.30, 3.34, .037, .05);
for (const x of [-9.15, 9.15]) { box('corner_sign', 'paint', x, -15.48, 4.63, .54, .70, 2.64, .12); box('corner_trim', 'brass', x, -15.85, 4.63, .48, .06, 2.49, .027); }
// atap & sisi (draf GPT): penopang, talang, ventilasi, cerobong, pintu servis, anak tangga
for (const x of [-9.47, 9.47]) {
  for (const y of [-9, -3, 3, 9]) box('buttress', 'brick', x, y, 4.65, .22, .44, 8.88, .02);
  for (const y of [-10, 10]) cyl('downpipe', 'iron', x + (x > 0 ? .17 : -.17), y, 4.65, .065, 9.0);
}
for (const [x, y] of [[-5, 4], [5, 4], [-5, -5], [5, -5]]) {
  box('vent_base', 'concrete', x, y, 9.4, .88, 1.05, .35, .035); box('vent_hood', 'iron', x, y, 9.65, 1.14, 1.28, .18, .055);
  for (let j = 0; j < 5; j++) box('vent_louvre', 'black', x + (j - 2) * .14, y - .55, 9.44, .075, .05, .17);
}
for (const x of [-5.8, 5.8]) {
  box('service_door', 'iron', x, 13.04, 1.38, 1.4, .13, 2.55, .025);
  for (let j = 0; j < 3; j++) box('service_step', 'stone', x, 13.22 + j * .28, .09 * (3 - j), 1.85, .34, .18 * (3 - j), .012);
}
for (let j = 0; j < 3; j++) box('entrance_step', 'stone', 0, -13.02 - j * .28, .09 * (3 - j), 9.0, .34, .18 * (3 - j), .012);

/* ================= tambahan pustaka (Des 2026) ================= */
// loket karcis berdiri bebas di bawah kanopi: kaca 3 sisi, bingkai kuningan, atap kubah kecil, celah loket
{
  const y0 = -14.15;
  box('booth_base', 'stone', 0, y0, .45, 1.5, 1.2, .9, .03);
  box('booth_glass', 'glass', 0, y0 - .58, 1.55, 1.3, .04, 1.25); for (const x of [-.73, .73]) box('booth_glass', 'glass', x, y0, 1.55, .04, 1.0, 1.25);
  for (const [x, y] of [[-.74, y0 - .59], [.74, y0 - .59], [-.74, y0 + .59], [.74, y0 + .59]]) box('booth_post', 'brass', x, y, 1.55, .07, .07, 1.3, .006);
  for (const z of [.93, 2.2]) box('booth_rail', 'brass', 0, y0, z, 1.56, 1.26, .07, .006);
  box('booth_back', 'door', 0, y0 + .58, 1.55, 1.4, .06, 1.25);
  box('booth_slot', 'brass', 0, y0 - .63, 1.05, .5, .08, .05, .006);
  box('booth_roof', 'trim', 0, y0, 2.32, 1.66, 1.36, .14, .04);
  part('booth_dome', `sphere(.62) | scale(1.1,.95,.55) | move(0,${f(y0)},2.39)`, 'brass');
  cyl('booth_finial', 'brass', 0, y0, 2.82, .05, .22);
}
// munting jendela atas (2 × 3 kotak)
for (const x of [-6.7, 6.7]) {
  box('upper_muntin', 'iron', x, -12.86, 6.2, .04, .05, 1.52);
  for (const z of [5.71, 6.69]) box('upper_muntin', 'iron', x, -12.86, z, 1.22, .05, .04);
  box('upper_sill', 'stone', x, -13.14, 5.37, 1.5, .32, .08, .012);
}
// cornice atas fasad: lis menonjol + deret dentil + frieze bertingkap di antara pilaster dalam
box('cornice', 'stone', 0, -13.12, 8.78, 19.36, .42, .16, .02);
box('cornice', 'stone', 0, -13.06, 8.62, 19.26, .3, .1, .012);
for (let k = 0; k <= 62; k++) box('dentil', 'stone', -9.3 + k * .3, -13.16, 8.5, .14, .16, .14);
box('frieze', 'stone', 0, -13.05, 8.08, 10.9, .1, .62, .01);
for (const z of [7.74, 8.42]) box('frieze_mould', 'stone', 0, -13.11, z, 11.1, .12, .06, .01);
for (const x of [-4.2, -1.4, 1.4, 4.2]) { box('frieze_panel', 'plaster', x, -13.11, 8.08, 2.2, .04, .4, .008); }
chain('frieze_oval', 'stone', arc(0, 8.08, .26, 0, 360, 24).map(([x, z]) => [x * 1.6 - 0 * .6, z]), -13.13, .05);
// alas fasad (plinth batu) + dua lampu dinding di pilaster luar
box('plinth', 'stone', 0, -13.06, .3, 19.3, .14, .6, .01);
for (const x of [-9.15, 9.15]) { box('pier', 'stone', x, -13.04, 2.0, .7, .2, 4.0, .015); }
// dinding samping: pintu darurat + kanopi + anak tangga, jendela tinggi bermunting, kisi ventilasi, tanda lantai
for (const sx of [-1, 1]) {
  const xo = sx * 9.62;
  for (const y of [-6, 6]) {
    box('exit_door', 'iron', xo, y, 1.25, .08, 1.5, 2.4, .02);
    box('exit_frame', 'stone', xo + sx * .02, y, 2.55, .1, 1.8, .16, .01);
    for (const dy of [-.8, .8]) box('exit_frame', 'stone', xo + sx * .02, y + dy, 1.28, .1, .14, 2.56, .01);
    box('exit_canopy', 'iron', xo + sx * .5, y, 2.82, 1.0, 2.0, .08, .01);
    for (const dy of [-.9, .9]) rod('exit_brace', 'iron', [xo + sx * .98, 2.78], [xo + sx * .05, 2.2], y + dy, .04);
    box('exit_step', 'concrete', xo + sx * .45, y, .1, .9, 1.9, .2, .01);
  }
  for (const y of [-11.2, -6, 0, 6, 11.2]) {
    box('side_window', 'glass', xo - sx * .06, y, 7.2, .05, 1.0, 1.3);
    box('side_muntin', 'iron', xo, y, 7.2, .05, .04, 1.3); box('side_muntin', 'iron', xo, y, 7.2, .05, 1.0, .04);
    box('side_sill', 'stone', xo + sx * .04, y, 6.5, .16, 1.2, .08, .01);
    box('side_lintel', 'stone', xo + sx * .04, y, 7.93, .16, 1.24, .14, .01);
  }
  for (const y of [-3, 3]) { box('side_vent', 'iron', xo, y + (y > 0 ? 1.5 : -1.5), 4.6, .06, 1.1, .7, .01);
    for (let j = 0; j < 5; j++) box('side_vent_louvre', 'black', xo + sx * .03, y + (y > 0 ? 1.5 : -1.5), 4.35 + j * .13, .05, 1.0, .05); }
  box('side_band', 'stone', xo - sx * .04, 0, 8.4, .1, 25.4, .14, .01);
}
// tangga darurat besi di sisi kanan (2 bordes + tangga miring + tangga turun)
{
  const xo = 10.3;
  for (const [z, y0, y1] of [[3.1, -10.5, -1.5], [6.0, -10.5, -1.5]]) {
    box('fe_deck', 'iron', xo, (y0 + y1) / 2, z, 1.2, y1 - y0, .06, .005);
    for (const zz of [z + .5, z + .95]) box('fe_rail', 'iron', xo + .58, (y0 + y1) / 2, zz, .04, y1 - y0, .04);
    for (let y = y0; y <= y1 + .01; y += 1.5) box('fe_post', 'iron', xo + .58, y, z + .48, .04, .04, .96);
    for (const y of [y0 + .4, y1 - .4]) rod('fe_bracket', 'iron', [xo + .55, z - .05], [9.65, z - .9], y, .05);
  }
  // tangga miring antar bordes (anak tangga + pipi)
  for (let j = 0; j < 14; j++) box('fe_tread', 'iron', xo - .1, -2.0 - j * .36, 3.15 + j * .2, .8, .22, .03);
  for (const dx of [-.5, .3]) part('fe_stringer', `box(.04,${f(hypot(14 * .36, 14 * .2) + .3)},.12) | rot(${f(-atan2(14 * .2, 14 * .36) * 180 / PI)},0,0) | move(${f(xo + dx)},-4.52,4.55)`, 'iron');
  // tangga turun (berhenti 2,4 m di atas tanah)
  for (const dx of [-.25, .25]) box('fe_ladder', 'iron', xo - .1 + dx, -10.9, 1.85, .04, .04, 2.4);
  for (let j = 0; j < 7; j++) box('fe_rung', 'iron', xo - .1, -10.9, .85 + j * .33, .5, .03, .03);
}
// panggung belakang menjulang (stage house) + lis, pintu bongkar muat, tangga baja
{
  const y0 = 8.4, y1 = 13.0, zt = 12.6;
  box('stagehouse', 'brick', 0, (y0 + y1) / 2, (9.2 + zt) / 2, 16.4, y1 - y0, zt - 9.2);
  box('stage_coping', 'stone', 0, (y0 + y1) / 2, zt + .07, 16.6, y1 - y0 + .2, .14, .02);
  for (const x of [-8.1, 8.1]) for (const y of [y0 + .1, y1 - .1]) box('stage_pier', 'brick', x, y, (9.2 + zt) / 2, .4, .4, zt - 9.2, .015);
  box('stage_vent', 'iron', 0, (y0 + y1) / 2, zt + .5, 2.2, 1.6, .7, .04);
  box('stage_vent_cap', 'iron', 0, (y0 + y1) / 2, zt + .95, 2.6, 2.0, .12, .03);
  box('load_door', 'iron', 0, 13.04, 2.4, 3.6, .12, 4.6, .02);
  for (let j = 1; j < 6; j++) box('load_rib', 'black', 0, 13.11, .4 + j * .75, 3.5, .04, .05);
  box('load_lintel', 'concrete', 0, 13.08, 4.85, 4.1, .24, .3, .015);
  box('load_dock', 'concrete', 0, 13.7, .55, 4.4, 1.2, 1.1, .02);
  for (const x of [-3.6, 3.6]) for (const z of [3.2, 6.6]) {   // jendela kecil belakang
    box('rear_window', 'glass', x, 13.03, z, .9, .05, 1.1);
    box('rear_sill', 'stone', x, 13.09, z - .62, 1.05, .14, .07, .01);
  }
  for (let j = 0; j < 22; j++) box('roof_ladder_rung', 'iron', 8.8, 13.12, 1.2 + j * .5, .45, .04, .03);
  for (const dx of [-.22, .22]) box('roof_ladder', 'iron', 8.8 + dx, 13.12, 6.6, .04, .05, 10.8);
}
// atap auditorium: skylight bergaris, palka, lapis aspal bergaris
for (const y of [-8, -1.5]) {
  box('skylight_curb', 'concrete', 0, y, 9.32, 3.0, 2.0, .3, .02);
  for (const s of [-1, 1]) part('skylight_glass', `box(1.52,2.0,.04) | rot(0,${f(s * 28)},0) | move(${f(s * .68)},${f(y)},9.82)`, 'glass');
  box('skylight_ridge', 'iron', 0, y, 10.17, .08, 2.06, .08);
  for (let j = 0; j < 4; j++) for (const s of [-1, 1]) part('skylight_bar', `box(1.55,.04,.05) | rot(0,${f(s * 28)},0) | move(${f(s * .68)},${f(y - .85 + j * .57)},9.86)`, 'iron');
}
box('roof_hatch', 'iron', -6.5, 6.2, 9.45, 1.0, 1.0, .5, .03);
for (let j = 0; j < 7; j++) box('roof_seam', 'black', 0, -11 + j * 3.2, 9.18, 18.6, .05, .02);

fs.writeFileSync(`${OUT}/bioskop-rialto.forma`, L.join('\n') + '\n');
console.log(`${i} bagian, ${L.length} baris → ${OUT}/bioskop-rialto.forma`);
