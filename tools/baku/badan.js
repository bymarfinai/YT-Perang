// Opa Jenderal v3: BADAN DASAR (satu mesh halus ber-rig, tanpa pakaian) lalu PAKAIAN yang dipasang di atasnya.
//   ba --session badan script tools/baku/badan.js --root <folder> --params "{\"out\":\"<folder>/\"}"   → opa-badan.glb (+ .blend)
// Satuan px tokoh, Blender: z atas (tanah = 0), -y depan, kanan tokoh = -x. Skala & kepala sama dengan engine (kepala telur 168×190).
// Proporsi (dibanding 3D v2): bahu sedikit lebih lebar dari kepala (±104 vs ±67), dada bidang + perut sedikit berisi, lengan sampai tengah paha,
// panggul z 352 → tungkai 2×159 px (= Opa lama 162, bukan 182,5).
await ba.session.reset({});
const OUT = params.out;
const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), cl = (x, a, b) => Math.max(a, Math.min(b, x));
const mat = (n, c) => { const m = D.materials.get(n) || D.materials.new(n); m.diffuse_color = c; return m; };
const aktif = o => { bpy.ops.object.select_all({action: 'DESELECT'}); o.select_set(true); C.view_layer.objects.active = o; };
const terap = (o, nama) => { aktif(o); bpy.ops.object.modifier_apply({modifier: nama}); };
const HIP = 352, KNEE = 191, ANK = 32, SHZ = 540, NECK = 600, HEADC = 686, LX = 44, AX = 104;   // tinggi sendi
const Z0 = ANK - 26 * 1.14, BOLA = 26 * 1.26;                                         // dasar sol & bola kaki: sama dengan engine

// ---------- 1. badan dasar: rantai skin bercabang (batang → lengan, tungkai) ----------
const V = [], E = [], R = [];
const v = (p, r) => { V.push(p); R.push(r); return V.length - 1; }, e = (a, b) => E.push([a, b]);
const pg = v([0, 2, HIP], [84, 62]), p1 = v([0, -4, 398], [88, 68]), p2 = v([0, -6, 444], [92, 72]), d1 = v([0, -3, 497], [98, 66]), d2 = v([0, 0, 532], [92, 58]),   // dada bidang, perut sedikit berisi
  l1 = v([0, 2, 562], [38, 36]), l2 = v([0, 2, NECK], [32, 32]);
e(pg, p1); e(p1, p2); e(p2, d1); e(d1, d2); e(d2, l1); e(l1, l2);
for (const s of [-1, 1]) {
  const b0 = v([s * 70, 0, SHZ + 2], [35, 32]), b1 = v([s * AX, 0, SHZ - 10], [26, 26]), b2 = v([s * (AX + 12), -2, 420], [20, 21]), b3 = v([s * (AX + 16), -4, 318], [16, 16]),
    b4 = v([s * (AX + 16.5), -5, 302], [13.5, 13.5]);   // lengan berakhir di pergelangan: TANGAN = tangan engine (sarung, jari menggenggam) dipasang di tulang Hand
  e(d2, b0); e(b0, b1); e(b1, b2); e(b2, b3); e(b3, b4);
  const t0 = v([s * LX, 0, HIP - 12], [39, 39]), t1 = v([s * LX, -2, 268], [33, 33]), t2 = v([s * LX, -4, KNEE], [24, 25]), t3 = v([s * LX, 5, 140], [26, 29]),
    t4 = v([s * LX, 1, 72], [18, 18]), t5 = v([s * LX, 0, ANK], [15, 15]), f1 = v([s * LX, 12, 12], [15, 12]), f2 = v([s * LX, -28, 10], [18, 9]), f3 = v([s * LX, -60, 8], [15, 7]);
  e(pg, t0); e(t0, t1); e(t1, t2); e(t2, t3); e(t3, t4); e(t4, t5); e(t5, f1); e(t5, f2); e(f1, f2); e(f2, f3);
}
const bm = D.meshes.new('BadanM'); bm.from_pydata(V, E, []); bm.update();
const badan = D.objects.new('Badan', bm); C.scene.collection.objects.link(badan);
const sk = badan.modifiers.new('Skin', 'SKIN'); sk.use_smooth_shade = true; sk.branch_smoothing = .8;
bm.skin_vertices[0].data.forEach((x, i) => { x.radius = R[i]; }); bm.skin_vertices[0].data[pg].use_root = true;
badan.modifiers.new('Sub', 'SUBSURF').levels = 2; terap(badan, 'Skin'); terap(badan, 'Sub');
const mKulit = mat('Kulit', [0.96, 0.95, 0.92, 1]); bm.materials.append(mKulit); bm.shade_smooth();
// kepala telur (sama dengan engine) + telinga
bpy.ops.mesh.primitive_uv_sphere_add({radius: 1, segments: 40, ring_count: 24, location: [0, 0, HEADC]}); const kep = C.active_object; kep.name = 'Kepala'; kep.scale = [84, 80, 95];
bpy.ops.object.transform_apply({scale: true}); kep.data.materials.append(mKulit); kep.data.shade_smooth();
const telinga = []; for (const s of [-1, 1]) { bpy.ops.mesh.primitive_uv_sphere_add({radius: 1, segments: 16, ring_count: 10, location: [s * 83, 4, HEADC - 6]}); const o = C.active_object; o.scale = [9, 12, 19];
  bpy.ops.object.transform_apply({scale: true}); o.data.materials.append(mKulit); o.data.shade_smooth(); telinga.push(o); }
aktif(kep); bpy.ops.object.join({}, {active_object: kep, selected_objects: [kep, ...telinga]});

// ---------- 2. rangka standar (nama Indonesia, .L = kiri tokoh = +x) ----------
const ad = D.armatures.new('RigM'), ar = D.objects.new('Rig', ad); C.scene.collection.objects.link(ar);
aktif(ar); bpy.ops.object.mode_set({mode: 'EDIT'});
const mk = (n, h, t, par, con) => { const b = ad.edit_bones.new(n); b.head = h; b.tail = t; if (par) { b.parent = ad.edit_bones.get(par); b.use_connect = !!con; } };
mk('pinggul', [0, 0, HIP], [0, 0, 398]); mk('perut', [0, 0, 398], [0, 0, 470], 'pinggul', true); mk('dada', [0, 0, 470], [0, 0, SHZ + 8], 'perut', true);
mk('leher', [0, 0, SHZ + 8], [0, 0, NECK], 'dada', true); mk('kepala', [0, 0, NECK], [0, 0, 780], 'leher', true);
for (const [s, k] of [[-1, 'R'], [1, 'L']]) {
  mk('selangka.' + k, [s * 14, 0, SHZ + 6], [s * AX, 0, SHZ - 10], 'dada', false); mk('lenganAtas.' + k, [s * AX, 0, SHZ - 10], [s * (AX + 12), -2, 420], 'selangka.' + k, true);
  mk('lenganBawah.' + k, [s * (AX + 12), -2, 420], [s * (AX + 16), -4, 318], 'lenganAtas.' + k, true); mk('tangan.' + k, [s * (AX + 16), -4, 318], [s * (AX + 17), -9, 258], 'lenganBawah.' + k, true);
  mk('paha.' + k, [s * LX, 0, HIP], [s * LX, -4, KNEE], 'pinggul', false); mk('betis.' + k, [s * LX, -4, KNEE], [s * LX, 0, ANK], 'paha.' + k, true);
  mk('kaki.' + k, [s * LX, 0, ANK], [s * LX, -BOLA, Z0], 'betis.' + k, true); mk('jari.' + k, [s * LX, -BOLA, Z0], [s * LX, -BOLA - 36, Z0], 'kaki.' + k, true);
}
bpy.ops.object.mode_set({mode: 'OBJECT'});
const TUL = Array.from(ad.bones).map(b => b.name);
const ikat = (o, auto) => { bpy.ops.object.select_all({action: 'DESELECT'}); o.select_set(true); ar.select_set(true); C.view_layer.objects.active = ar;
  bpy.ops.object.parent_set({type: auto ? 'ARMATURE_AUTO' : 'ARMATURE_NAME'}); const G = {}; for (const n of TUL) G[n] = o.vertex_groups.get(n) || o.vertex_groups.new({name: n}); return G; };
const tulis = (G, i, w) => { for (const n of TUL) G[n].add([i], w[n] || 0, 'REPLACE'); };
ikat(badan, true);
const kaku = (o, bone) => { const G = ikat(o, false); for (const x of o.data.vertices) tulis(G, x.index, {[bone]: 1}); };
kaku(kep, 'kepala');
const dominan = (o, vx) => { let n = null, w = 0; for (const g of vx.groups) if (g.weight > w) { w = g.weight; n = o.vertex_groups[g.group].name; } return n; };

// ---------- 3. pakaian: salinan badan (bobot ikut) → buang bagian lain → digembungkan di sepanjang normal ----------
const salin = (nama, simpan, tebal, m) => { const o = badan.copy(); o.data = badan.data.copy(); o.name = nama; o.data.name = nama + 'M'; C.scene.collection.objects.link(o);
  const me = o.data; for (const x of me.vertices) x.select = !simpan(x, dominan(o, x));
  aktif(o); bpy.ops.object.mode_set({mode: 'EDIT'}); bpy.ops.mesh.select_mode({type: 'VERT'}); bpy.ops.mesh.delete({type: 'VERT'}); bpy.ops.object.mode_set({mode: 'OBJECT'});
  me.update(); for (const x of me.vertices) { const d = tebal(x.co); x.co.x += x.normal.x * d; x.co.y += x.normal.y * d; x.co.z += x.normal.z * d; }
  me.materials.clear(); me.materials.append(m); const so = o.modifiers.new('Tebal', 'SOLIDIFY'); so.thickness = 1.6; so.offset = -1; terap(o, 'Tebal'); return o; };
const mCelana = mat('Celana', [0.16, 0.23, 0.39, 1]), mMantel = mat('Mantel', [0.2, 0.29, 0.48, 1]), mEmas = mat('Emas', [0.89, 0.75, 0.33, 1]), mMerah = mat('Merah', [0.75, 0.19, 0.18, 1]);
const mSyal = mat('Syal', [0.97, 0.96, 0.93, 1]), mSabuk = mat('Sabuk', [0.12, 0.1, 0.11, 1]), mSepatu = mat('Sepatu', [0.16, 0.14, 0.15, 1]), mSol = mat('Sol', [0.06, 0.05, 0.05, 1]);
const KAKI = /^(pinggul|paha|betis)/, ATAS = /^(perut|dada|selangka|lenganAtas|lenganBawah)/;
const celana = salin('Celana', (x, d) => x.co.z > 40 && x.co.z < 410 && (KAKI.test(d) || (d === 'perut' && x.co.z < 410)) && !(Math.abs(x.co.x) > 84 && x.co.z > 250),
  c => 5 + 7 * sm((150 - c.z) / 110), mCelana);                               // celana melebar ke bawah, menutup leher bot
{ const me = celana.data; me.materials.append(mMerah);                          // setrip merah jenderal di sisi luar celana
  for (const f of me.polygons) { const c = f.center, sx = Math.sign(c.x) || 1, a = Math.atan2(c.y, sx * c.x - LX); if (c.z > 50 && c.z < 380 && Math.abs(a) < .16) f.material_index = 1; } }
const mantel = salin('Mantel', (x, d) => (ATAS.test(d) || (d === 'pinggul' && x.co.z > 340)) && !(Math.abs(x.co.x) > 84 && x.co.z < 326) && x.co.z < 574,
  c => 8 + 3 * sm((c.z - 380) / 120), mMantel);
// rok mantel: kerucut dari pinggang ke atas lutut, melebar; bobot = pinggul di atas, makin ke bawah ikut paha di sisinya
bpy.ops.mesh.primitive_cone_add({vertices: 48, radius1: 1, radius2: 1, depth: 1, end_fill_type: 'NOTHING', location: [0, 0, 0]}); const rok = C.active_object; rok.name = 'Rok';
for (const x of rok.data.vertices) { const atas = x.co.z > 0, z = atas ? 392 : 232, rx = atas ? 100 : 120, ry = atas ? 82 : 96, a = Math.atan2(x.co.y, x.co.x); x.co.x = Math.cos(a) * rx; x.co.y = Math.sin(a) * ry - 5; x.co.z = z; }
aktif(rok); bpy.ops.object.mode_set({mode: 'EDIT'}); bpy.ops.mesh.select_all({action: 'SELECT'}); bpy.ops.mesh.subdivide({number_cuts: 5}); bpy.ops.mesh.select_all({action: 'DESELECT'}); bpy.ops.object.mode_set({mode: 'OBJECT'});
// belahan depan mantel (di bawah sabuk): celana terlihat saat melangkah, rok tidak lagi tabung tertutup
for (const x of rok.data.vertices) x.select = false; for (const x of rok.data.edges) x.select = false;
for (const f of rok.data.polygons) f.select = Math.abs(Math.atan2(f.center.x, -(f.center.y + 5))) < .075 && f.center.z < 380;
bpy.ops.object.mode_set({mode: 'EDIT'}); bpy.ops.mesh.select_mode({type: 'FACE'}); bpy.ops.mesh.delete({type: 'FACE'}); bpy.ops.object.mode_set({mode: 'OBJECT'});
rok.data.materials.append(mMantel); { const so = rok.modifiers.new('Tebal', 'SOLIDIFY'); so.thickness = 2; terap(rok, 'Tebal'); } rok.data.shade_smooth();
{ const G = ikat(rok, false); for (const x of rok.data.vertices) { const t = sm((392 - x.co.z) / 150), sisi = x.co.x < 0 ? 'R' : 'L', w = .55 * t * sm(Math.abs(x.co.x) / 80 + .2);   // rok ikut paha secukupnya (tendangan tinggi: panel tidak terlipat tajam)
  tulis(G, x.index, {pinggul: 1 - w, ['paha.' + sisi]: w}); } }

// bot: loft irisan melintang (sama dengan kaki3.js, leher rendah karena celana menutup)
const bot = []; for (const s of [-1, 1]) {
  const TS = 9, UB = -32, UF = 72, HKER = 50, US = 2, RU = 21, RX = 19.5, SOL = TS;
  const Wf = u => u < -15 ? 17.5 * Math.sqrt(cl(1 - ((u + 15) / 16.5) ** 2, 0, 1)) : u < 40 ? 17.5 + 3.4 * sm((u + 15) / 55) : 20.9 * Math.sqrt(cl(1 - ((u - 40) / 32.5) ** 2, 0, 1));
  const hv = u => u < 16 ? 42 : u < 52 ? 42 - 19 * sm((u - 16) / 36) : 14 + 9 * Math.sqrt(cl(1 - ((u - 52) / 20.5) ** 2, 0, 1));
  const chord = u => RX * Math.sqrt(cl(1 - ((u - US) / RU) ** 2, 0, 1)), h0 = u => 4.2 * sm((u + 7) / 6) * sm((17 - u) / 6), Htop = u => Math.max(hv(u), chord(u) > .5 ? HKER : 0);
  const prof = q => Math.max(.22, Math.pow(cl(1 - q ** 3, 0, 1), .5));
  const hw = (u, h) => { const w = Math.max(1.2, Wf(u)); if (h <= SOL + .01) { const b = 2.4, bev = h < b ? b - Math.sqrt(b * b - (b - Math.max(0, h)) ** 2) : 0; return w + 2.2 - bev - (h > TS - 1.5 ? .5 : 0); }
    if (h <= SOL + 1.3) return w - .9; const kk = w * prof(cl((h - SOL) / (hv(u) - SOL), 0, 1)) * (h <= hv(u) ? 1 : 0), sh = chord(u) * sm((h - 12) / 24) * (h <= HKER ? 1 : 0); return Math.max(kk, sh, 1.2); };
  const LS = [0, 1, 2.4, 4.6, TS - 1.5, TS, TS + 1.3, TS + 4], NUP = 8, NS = 36, NL = LS.length + NUP, vt = [], fc = [];
  for (let i = 0; i < NS; i++) { const u = UB + (UF - UB) * (.5 - .5 * Math.cos(Math.PI * i / (NS - 1))), top = LS[LS.length - 1], H = Math.max(Htop(u), top + 3), a0 = h0(u), lv = [];
    for (const h of LS) lv.push(h <= SOL ? h + a0 * (1 - h / TS) : h); for (let k = 1; k <= NUP; k++) lv.push(top + (H - top) * (1 - Math.cos(Math.PI / 2 * k / NUP)));
    const kn = lv.map(h => [hw(u, h), -u, Z0 + h]), ki = kn.slice().reverse().map(([x, y, z]) => [-x, y, z]); for (const p of kn.concat(ki)) vt.push([p[0] + s * LX, p[1], p[2]]); }
  const RR = 2 * NL; for (let i = 0; i < NS - 1; i++) for (let j = 0; j < RR; j++) { const a = i * RR + j, b = i * RR + (j + 1) % RR; fc.push([a, b, b + RR, a + RR]); }
  { const pb = vt.length; vt.push([s * LX, -(UB - 1.2), Z0 + 11]); vt.push([s * LX, -(UF + 1.2), Z0 + 8]); for (let j = 0; j < RR; j++) { const k = (j + 1) % RR; fc.push([k, j, pb]); fc.push([(NS - 1) * RR + j, (NS - 1) * RR + k, pb + 1]); } }
  const me = D.meshes.new('BotM'); me.from_pydata(vt, [], fc); me.update(); const o = D.objects.new('Bot', me); C.scene.collection.objects.link(o);
  aktif(o); bpy.ops.object.mode_set({mode: 'EDIT'}); bpy.ops.mesh.select_all({action: 'SELECT'}); bpy.ops.mesh.remove_doubles({threshold: .05}); bpy.ops.mesh.normals_make_consistent({inside: false}); bpy.ops.object.mode_set({mode: 'OBJECT'});
  me.materials.append(mSepatu); me.materials.append(mSol); for (const f of me.polygons) f.material_index = f.center.z - Z0 < SOL - .2 ? 1 : 0;
  o.modifiers.new('Sub', 'SUBSURF').levels = 1; terap(o, 'Sub'); me.shade_smooth();
  const k = s < 0 ? 'R' : 'L', G = ikat(o, false); for (const x of me.vertices) { const wb = sm((x.co.z - (ANK + 4)) / 26), wj = (1 - wb) * sm((-x.co.y - BOLA + 9) / 18); tulis(G, x.index, {['betis.' + k]: wb, ['kaki.' + k]: 1 - wb - wj, ['jari.' + k]: wj}); }
  bot.push(o); }
aktif(bot[0]); bpy.ops.object.join({}, {active_object: bot[0], selected_objects: bot}); bot[0].name = 'Bot';

// detail kaku: syal + ujung merah, epolet, sabuk + gesper, kancing ganda, manset merah
// depan: titik di permukaan mantel/rok (raycast dari depan), supaya kancing & syal menempel, tidak melayang
const depan = (x, z, jarak = 1.5) => { let best = null; for (const o of [mantel, rok]) { const [hit, loc] = o.ray_cast([x, -300, z], [0, 1, 0]); if (hit && (best === null || loc.y < best)) best = loc.y; } return (best ?? -80) - jarak; };
const det = [];
const pasang = (o, m, bone) => { o.data.materials.append(m); o.data.shade_smooth(); det.push([o, bone]); return o; };
const torus = (loc, R1, r1, sc, m, bone) => { bpy.ops.mesh.primitive_torus_add({major_radius: R1, minor_radius: r1, major_segments: 40, minor_segments: 10, location: loc}); const o = C.active_object; o.scale = sc; bpy.ops.object.transform_apply({scale: true}); return pasang(o, m, bone); };
const bola = (loc, sc, m, bone) => { bpy.ops.mesh.primitive_uv_sphere_add({radius: 1, segments: 20, ring_count: 12, location: loc}); const o = C.active_object; o.scale = sc; bpy.ops.object.transform_apply({scale: true}); return pasang(o, m, bone); };
torus([0, 0, 568], 40, 11, [1, .95, 1], mSyal, 'leher');
// syal panjang menjuntai di depan dada sampai sabuk, dua setrip merah di ujung (seperti Opa lama)
{ const vt = [], fc = [], X = [-17, -9, -1, 7, 15], Z = []; for (let z = 556; z >= 404; z -= 8) Z.push(z);
  for (const z of Z) for (const x of X) vt.push([x, depan(x, z, 2.5), z]);
  for (let r = 0; r < Z.length - 1; r++) for (let c = 0; c < X.length - 1; c++) { const a = r * X.length + c; fc.push([a, a + 1, a + 1 + X.length, a + X.length]); }
  const me = D.meshes.new('SyalM'); me.from_pydata(vt, [], fc); me.update(); const o = D.objects.new('Syal', me); C.scene.collection.objects.link(o);
  const so = o.modifiers.new('Tebal', 'SOLIDIFY'); so.thickness = 2.5; terap(o, 'Tebal'); me.materials.append(mSyal); me.materials.append(mMerah);
  for (const f of me.polygons) { const z = f.center.z; f.material_index = (z > 418 && z < 428) || (z > 434 && z < 444) ? 1 : 0; } me.shade_smooth(); det.push([o, co => co.z > 480 ? {dada: 1} : {dada: 1 - sm((480 - co.z) / 70), perut: sm((480 - co.z) / 70)}]); }   // syal menempel dada lalu perut
// pita tanda jasa: 2 × 3 batang warna polos di dada kiri (tanpa lambang)
['#c0302f', '#f2efe8', '#2f7a4a', '#e3bf55', '#2c5aa0', '#c0302f'].forEach((hex, i) => { const x = 42 + (i % 3) * 12.5, z = 526 - Math.floor(i / 3) * 9.5, c = [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16) / 255);
  bpy.ops.mesh.primitive_cube_add({size: 1, location: [x, depan(x, z, 1.6), z]}); const o = C.active_object; o.name = 'Pita' + i; o.scale = [11.5, 3, 8]; bpy.ops.object.transform_apply({scale: true});
  pasang(o, mat('Pita' + i, [...c, 1]), 'dada'); });
// tali kehormatan emas (aiguillette): dua lengkung dari bahu kiri ke dada
const tabungRantai = (nama, P, r, m, bone) => { const me = D.meshes.new(nama + 'M'); me.from_pydata(P, P.slice(1).map((_, i) => [i, i + 1]), []); me.update(); const o = D.objects.new(nama, me); C.scene.collection.objects.link(o);
  const sk2 = o.modifiers.new('Skin', 'SKIN'); sk2.use_smooth_shade = true; me.skin_vertices[0].data.forEach(x => { x.radius = [r, r]; }); o.modifiers.new('Sub', 'SUBSURF').levels = 1; terap(o, 'Skin'); terap(o, 'Sub'); return pasang(o, m, bone); };
for (const [sag, r] of [[34, 2.8], [54, 2.4]]) { const P = []; for (let k = 0; k <= 16; k++) { const t = k / 16, x = 86 + (24 - 86) * t, z = 540 + (508 - 540) * t - sag * Math.sin(Math.PI * t); P.push([x, depan(x, z, 3.5), z]); } tabungRantai('Tali' + sag, P, r, mEmas, 'dada'); }
// teropong tergantung di dada (dua laras + jembatan) dengan tali leher
const mTer = mat('Teropong', [0.16, 0.16, 0.18, 1]), mKaca = mat('Kaca', [0.42, 0.48, 0.55, 1]);
for (const x of [-15, 7]) { const y = depan(x, 440, 14); bpy.ops.mesh.primitive_cylinder_add({radius: 9.5, depth: 30, vertices: 20, location: [x, y, 440]}); const o = C.active_object; o.name = 'Teropong'; const bv = o.modifiers.new('Bev', 'BEVEL'); bv.width = 2; bv.segments = 2; terap(o, 'Bev'); pasang(o, mTer, 'dada');
  bpy.ops.mesh.primitive_cylinder_add({radius: 8, depth: 2, vertices: 20, location: [x, y, 424]}); pasang(C.active_object, mKaca, 'dada'); }
bpy.ops.mesh.primitive_cube_add({size: 1, location: [-4, depan(-4, 448, 14), 448]}); { const o = C.active_object; o.scale = [14, 8, 10]; bpy.ops.object.transform_apply({scale: true}); pasang(o, mTer, 'dada'); }
for (const s of [-1, 1]) { const P = []; for (let k = 0; k <= 10; k++) { const t = k / 10, x = s * 34 + ((s < 0 ? -15 : 7) - s * 34) * t, z = 560 + (456 - 560) * t; P.push([x, depan(x, z, 3 + 9 * t), z]); } tabungRantai('TaliTeropong' + s, P, 1.8, mTer, 'dada'); }
for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const a = (-70 + i * 17.5) * Math.PI / 180, x = s * (92 + 28 * Math.cos(a)), y = 21 * Math.sin(a);   // rumbai epolet
  bpy.ops.mesh.primitive_cylinder_add({radius: 2.4, depth: 13, vertices: 8, location: [x, y, SHZ + 3]}); pasang(C.active_object, mEmas, 'selangka.' + (s < 0 ? 'R' : 'L')); }
for (const s of [-1, 1]) { bola([s * 92, 0, SHZ + 13], [32, 24, 9], mEmas, 'selangka.' + (s < 0 ? 'R' : 'L'));
  torus([s * (AX + 16), -4, 332], 21, 4.5, [1, 1, 1], mMerah, 'lenganBawah.' + (s < 0 ? 'R' : 'L')); }
const SABUK = () => ({pinggul: .5, perut: .5});   // sabuk ikut dua tulang seperti mantel di bawahnya (tidak lepas saat badan memuntir)
torus([0, -5, 402], 96, 5.5, [1, .82, 1], mSabuk, SABUK);
bpy.ops.mesh.primitive_cube_add({size: 1, location: [0, depan(0, 402, 3) - 7, 402]}); { const o = C.active_object; o.scale = [24, 4, 18]; bpy.ops.object.transform_apply({scale: true}); pasang(o, mEmas, SABUK); }
for (const [x, z, b] of [[-27, 505, 'dada'], [27, 505, 'dada'], [-28, 452, 'perut'], [28, 452, 'perut'], [-30, 365, 'pinggul'], [30, 365, 'pinggul']]) bola([x, depan(x, z, 1), z], [5.5, 3, 5.5], mEmas, b);   // kancing ganda
for (const [o, b] of det) { if (typeof b !== 'function') { kaku(o, b); continue; } const G = ikat(o, false); for (const x of o.data.vertices) tulis(G, x.index, b(x.co)); }

// ---------- 4. nama tulang standar Mixamo (supaya klip Mixamo / BVH / mocap lain langsung cocok) ----------
const MIXAMO = {pinggul: 'Hips', perut: 'Spine', dada: 'Spine1', leher: 'Neck', kepala: 'Head'};
for (const [k, s] of [['L', 'Left'], ['R', 'Right']]) Object.assign(MIXAMO, {['selangka.' + k]: s + 'Shoulder', ['lenganAtas.' + k]: s + 'Arm', ['lenganBawah.' + k]: s + 'ForeArm', ['tangan.' + k]: s + 'Hand',
  ['paha.' + k]: s + 'UpLeg', ['betis.' + k]: s + 'Leg', ['kaki.' + k]: s + 'Foot', ['jari.' + k]: s + 'ToeBase'});
for (const o of Array.from(D.objects)) if (o.type === 'MESH') for (const g of Array.from(o.vertex_groups)) if (MIXAMO[g.name]) g.name = MIXAMO[g.name];
for (const b of Array.from(ad.bones)) if (MIXAMO[b.name]) b.name = MIXAMO[b.name];
await ba.session.save({path: OUT + 'opa-badan.blend'});
const ex = await ba.export.glb({path: OUT + 'opa-badan.glb', objects: ['Badan', 'Kepala', 'Celana', 'Mantel', 'Rok', 'Bot', ...det.map(d => d[0].name), 'Rig']});
return {badan: bm.vertices.length, celana: celana.data.vertices.length, mantel: mantel.data.vertices.length, rok: rok.data.vertices.length, tulang: Array.from(ad.bones).map(b => b.name).join(' '), tris: ex.triangles, detail: det.map(d => d[0].name)};
