// Kaki v3: celana panjang (bot tinggi) & celana pendek (kaus kaki + sepatu bola). Bot/sepatu berpatokan pergelangan & telapak ENGINE.
//   ba --session kaki script tools/baku/kaki3.js --root <folder> --params "{\"out\":\"<folder>/\"}"      → kaki-panjang.glb, kaki-pendek.glb
//   (params.jenis = 'panjang' | 'pendek' untuk satu saja)
// Satuan px tokoh. Blender: z atas, -y depan, -x = sisi luar kaki kanan. Pergelangan = (0,0,-2L).
// Titik engine (ruang ft, skala 1.22/1.14/1.26): sol y=-26 → 29.6 px di bawah pergelangan; bola kaki z=26 → 32.8 px ke depan;
// tumit z=-22 → 27.7 px ke belakang. Engsel tulang `jari` diletakkan tepat di bola kaki engine supaya lipatan jari & penjaga tanah cocok.
const OUT = params.out, BOLA = 26 * 1.26;                         // bola kaki (maju dari pergelangan)
const sm = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), cl = (x, a, b) => Math.max(a, Math.min(b, x));
const URUT = ['paha', 'lutut', 'betis', 'kaki', 'jari'];

async function bangun(jenis) {
  await ba.session.reset({});
  const PENDEK = jenis === 'pendek';
  const L = PENDEK ? 195 : 182.5, A = -2 * L, Z0 = A - 26 * 1.14;   // panjang tungkai = legLen engine (infantri 182.5; pemain bola/kiper/wasit 195 lewat L.pinggul); A = pergelangan, Z0 = dasar sol
  const mat = (n, c) => { const m = D.materials.get(n) || D.materials.new(n); m.diffuse_color = c; return m; };
  const aktif = o => { bpy.ops.object.select_all({action: 'DESELECT'}); o.select_set(true); C.view_layer.objects.active = o; };
  const mC = mat('Celana', PENDEK ? [0.18, 0.38, 0.72, 1] : [0.36, 0.39, 0.27, 1]), mS = mat('Sepatu', [0.1, 0.09, 0.08, 1]), mSol = mat('Sol', [0.05, 0.05, 0.05, 1]);
  const mTali = mat('Tali', PENDEK ? [0.95, 0.94, 0.92, 1] : [0.54, 0.48, 0.35, 1]);
  const bisect = (o, zs) => { aktif(o); bpy.ops.object.mode_set({mode: 'EDIT'});
    for (const z of zs) { bpy.ops.mesh.select_all({action: 'SELECT'}); bpy.ops.mesh.bisect({plane_co: [0, 0, z], plane_no: [0, 0, 1], use_fill: false, clear_inner: false, clear_outer: false}); }
    bpy.ops.object.mode_set({mode: 'OBJECT'}); };
  const rantai = (nama, P) => { const me = D.meshes.new(nama + 'M'); me.from_pydata(P.map(p => [p[0], p[1], p[2]]), P.slice(1).map((_, i) => [i, i + 1]), []); me.update();
    const ob = D.objects.new(nama, me); C.scene.collection.objects.link(ob); const sk = ob.modifiers.new('Skin', 'SKIN'); sk.use_smooth_shade = true;
    me.skin_vertices[0].data.forEach((v, i) => { v.radius = [P[i][3], P[i][4]]; }); me.skin_vertices[0].data[0].use_root = true;
    ob.modifiers.new('Sub', 'SUBSURF').levels = 2; aktif(ob); bpy.ops.object.modifier_apply({modifier: 'Skin'}); bpy.ops.object.modifier_apply({modifier: 'Sub'}); return ob; };

  // ---------- kaki utama (satu mesh halus): celana panjang ATAU kulit + kaus kaki ----------
  let ob, ZK = 0;
  if (!PENDEK) {
    ob = rantai('Kaki', [
      [0, 0, 14, 36, 33], [0, 1, -60, 35, 32], [0, -1, -125, 30, 28], [0, -3, -L + 26, 26, 26], [0, -5, -L, 25, 26],
      [0, 0, -L - 24, 25, 27], [0, 4, -L - 55, 25, 27], [0, 2, -L - 92, 22, 22],
      [0, 1, -L - 112, 31, 31],    // gelembung celana (blousing) — jelas lebih besar dari leher bot (r 22) supaya terbaca
      [0, 2, -L - 128, 33, 33],    // gelembung menggantung menutupi bibir bot
      [0, 1, -L - 147, 17, 17]]);  // terselip ke dalam bot
    ob.data.materials.append(mC);
  } else {
    // kaki telanjang berotot: paha → lutut → betis menonjol ke belakang (+y) → pergelangan ramping; ujung terselip ke sepatu
    ob = rantai('Kaki', [
      [0, 0, 14, 28.5, 27.5], [0, 0, -.25 * L, 28, 27.5], [0, -1, -.62 * L, 24, 23.5], [0, -2, -L + 26, 20.5, 20.5], [0, -3, -L, 19.5, 20.5],   // paha atlet tebal
      [0, 1, -L - .11 * L, 20, 21.5], [0, 6, -L - .27 * L, 22.5, 25.5], [0, 4, -L - .45 * L, 19.5, 21], [0, 2, -L - .66 * L, 16, 16.5], [0, 0, -L - .82 * L, 13.8, 13.8], [0, 0, -L - .96 * L, 13.2, 13.2]]);   // betis berotot
    // kaus kaki: tepi atas + manset tebal, dua setrip, pelindung tulang kering (tonjolan depan); batas warna = potongan lurus
    ZK = -L - .44 * L; const zc = -L - .72 * L, cuff = [ZK - 13, ZK], strip = [[ZK - 9, ZK - 5], [ZK - 18, ZK - 14]];
    bisect(ob, [ZK, ZK + .8, cuff[0], ...strip.flat()]);
    for (const v of ob.data.vertices) { const z = v.co.z; if (z > ZK + .01) continue; const r = Math.hypot(v.co.x, v.co.y - 2) || 1, nx = v.co.x / r, ny = (v.co.y - 2) / r;
      const d = 1.8 + (z >= cuff[0] - .01 ? 1.4 : 0) + 7.5 * Math.exp(-(((z - zc) / 30) ** 2)) * Math.max(0, -ny) ** 2 * sm((z - (A + 12)) / 20);
      v.co.x += nx * d; v.co.y += ny * d; }
    const mK = mat('Kulit', [0.96, 0.95, 0.92, 1]), mKs = mat('Kaus', [0.95, 0.94, 0.92, 1]), mSt = mat('Strip', [0.95, 0.94, 0.92, 1]);
    const me = ob.data; me.materials.append(mK); me.materials.append(mKs); me.materials.append(mSt);
    for (const f of me.polygons) { const z = f.center.z; f.material_index = z > ZK ? 0 : strip.some(([a, b]) => z > a && z < b) ? 2 : 1; }
  }

  // ---------- bot / sepatu: loft irisan melintang (bidang x–z per jarak maju u) → topologi rapi, sol/alur/lekuk persis ----------
  // u = maju dari pergelangan (= -y), h = tinggi di atas dasar sol. Pergelangan di h = 29.6.
  const S = PENDEK
    ? {TS: 7, ANG: 4, UB: -30, UF: 71, HKER: 41, W: [16.5, 19.6], HV: [37, 20, 13, 7], US: 0, RU: 19, RX: 17.5, BIB: 1.2}   // sepatu bola rendah, sol tipis + pul
    : {TS: 9, ANG: 0, UB: -32, UF: 73, HKER: 72, W: [18, 21.2], HV: [46, 24, 15, 9], US: 2, RU: 23, RX: 21.5, BIB: 1.6};   // bot tinggi
  const {TS, UB, UF, HKER, US, RU, RX} = S, ANG = S.ANG;              // ANG: sol diangkat (pul di bawahnya)
  const Wf = u => { const [a, b] = S.W;
    if (u < -15) return a * Math.sqrt(cl(1 - ((u + 15) / (-UB - 15.5)) ** 2, 0, 1));
    if (u < 40) return a + (b - a) * sm((u + 15) / 55);
    return b * Math.sqrt(cl(1 - ((u - 40) / (UF - 40.5)) ** 2, 0, 1)); };
  const hv = u => { const [h1, h2, h3, h4] = S.HV;                  // garis punggung kaki: pergelangan → punggung → topi ujung
    if (u < 16) return h1; if (u < 52) return h1 - h2 * sm((u - 16) / 36);
    return h3 + h4 * Math.sqrt(cl(1 - ((u - 52) / (UF - 51.5)) ** 2, 0, 1)) + ANG; };
  const chord = u => RX * Math.sqrt(cl(1 - ((u - US) / RU) ** 2, 0, 1));
  const h0 = u => ANG + (PENDEK ? 1.5 : 4.2) * sm((u + 7) / 6) * sm((17 - u) / 6);   // lekuk: dasar sol terangkat di pinggang (antara hak & telapak depan)
  const Htop = u => Math.max(hv(u), chord(u) > .5 ? HKER : 0);
  const prof = s => Math.max(.22, Math.pow(cl(1 - s ** 3, 0, 1), .5));
  const SOL = ANG + TS;
  const hw = (u, h) => { const w = Math.max(1.2, Wf(u));
    if (h <= SOL + .01) { const b = 2.4, hh = h - ANG, bev = hh < b ? b - Math.sqrt(b * b - (b - Math.max(0, hh)) ** 2) : 0; return w + 2.2 - bev - (hh > TS - 1.5 ? .5 : 0); }   // sol: welt, tepi bawah membulat
    if (h <= SOL + 1.3) return w - .9;                               // alur sol
    const kaki = w * prof(cl((h - SOL) / (hv(u) - SOL), 0, 1)) * (h <= hv(u) ? 1 : 0);
    const sh = chord(u) * sm((h - 12) / 24) * (h <= HKER ? 1 : 0) + (h > HKER - 6 && chord(u) > .5 ? S.BIB * sm((h - HKER + 6) / 3) : 0);   // bibir sedikit tebal
    return Math.max(kaki, sh, 1.2); };
  const LS = [0, 1, 2.4, 4.6, TS - 1.5, TS, TS + 1.3, TS + 4].map(h => h + ANG);
  const NUP = 8, NS = 38, NL = LS.length + NUP, vtx = [], fc = [];
  for (let i = 0; i < NS; i++) { const u = UB + (UF - UB) * (.5 - .5 * Math.cos(Math.PI * i / (NS - 1))), top = LS[LS.length - 1], H = Math.max(Htop(u), top + 3), a0 = h0(u) - ANG, lv = [];
    for (const h of LS) lv.push(h <= SOL ? h + a0 * (1 - (h - ANG) / TS) : h);
    for (let k = 1; k <= NUP; k++) lv.push(top + (H - top) * (1 - Math.cos(Math.PI / 2 * k / NUP)));
    const kanan = lv.map(h => [hw(u, h), -u, Z0 + h]), kiri = kanan.slice().reverse().map(([x, y, z]) => [-x, y, z]);
    for (const v of kanan.concat(kiri)) vtx.push(v); }
  const R = 2 * NL;
  for (let i = 0; i < NS - 1; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + (j + 1) % R; fc.push([a, b, b + R, a + R]); }
  { const pb = vtx.length; vtx.push([0, -(UB - 1.2), Z0 + ANG + 11]); vtx.push([0, -(UF + 1.2), Z0 + ANG + 8]);   // ujung & tumit: kutub (kipas segitiga) → membulat tanpa jahitan
    for (let j = 0; j < R; j++) { const k = (j + 1) % R; fc.push([k, j, pb]); fc.push([(NS - 1) * R + j, (NS - 1) * R + k, pb + 1]); } }
  const bm = D.meshes.new('BotM'); bm.from_pydata(vtx, [], fc); bm.update();
  const bot = D.objects.new('Bot', bm); C.scene.collection.objects.link(bot);
  aktif(bot); bpy.ops.object.mode_set({mode: 'EDIT'}); bpy.ops.mesh.select_all({action: 'SELECT'}); bpy.ops.mesh.remove_doubles({threshold: .05}); bpy.ops.mesh.normals_make_consistent({inside: false}); bpy.ops.object.mode_set({mode: 'OBJECT'});
  bm.materials.append(mS); bm.materials.append(mSol);
  for (const f of bm.polygons) { const h = f.center.z - Z0; f.material_index = (h < SOL - .2 || h > HKER - 3.2) ? 1 : 0; }   // sol + bibir gelap
  bot.modifiers.new('Sub', 'SUBSURF').levels = 1; aktif(bot); bpy.ops.object.modifier_apply({modifier: 'Sub'}); bm.shade_smooth();
  // detail kaku sepatu: tali (palang di punggung kaki); sepatu bola: setrip samping + pul
  const kaku3 = [];
  const balok = (nama, loc, dim, rot, m, bev) => { bpy.ops.mesh.primitive_cube_add({size: 1, location: loc}); const o = C.active_object; o.name = nama; o.scale = dim; o.rotation_euler = rot;
    bpy.ops.object.transform_apply({scale: true, rotation: true}); const bv = o.modifiers.new('Bev', 'BEVEL'); bv.width = bev; bv.segments = 2; aktif(o); bpy.ops.object.modifier_apply({modifier: 'Bev'});
    o.data.materials.append(m); o.data.shade_smooth(); kaku3.push(o); return o; };
  for (let k = 0; k < (PENDEK ? 3 : 4); k++) { const u = (PENDEK ? 25 : 22) + k * 7.5, h = hv(u) + .6, sl = Math.atan2(hv(u + 1) - hv(u - 1), 2);
    balok('Tali' + k, [0, -u, Z0 + h], [2 * hw(u, h - 3) * .8, 3.2, 2.2], [-sl, 0, 0], mTali, .9); }
  if (PENDEK) {
    for (const [u0, u1, dz] of [[2, 44, 9], [6, 40, 15]]) { const um = (u0 + u1) / 2, h = ANG + TS + dz;   // dua setrip miring di sisi luar
      balok('Setrip' + dz, [-(hw(um, h) + .2), -um, Z0 + h + (dz - 9) * .3], [2.2, u1 - u0, 3.2], [-.32, 0, 0], mTali, .8); }
    for (const [x, u] of [[-13.4, 50], [13.4, 50], [-14.6, 20], [14.6, 20], [-12.2, -15], [12.2, -15]]) {
      bpy.ops.mesh.primitive_cone_add({vertices: 12, radius1: 2.9, radius2: 3.8, depth: ANG + 1.5, location: [x, -u, Z0 + (ANG + 1.5) / 2]}); const o = C.active_object; o.name = 'Pul';
      o.data.materials.append(mSol); o.data.shade_smooth(); kaku3.push(o); }
  }
  const sepatuDetail = kaku3[0]; aktif(sepatuDetail); bpy.ops.object.join({}, {active_object: sepatuDetail, selected_objects: kaku3}); sepatuDetail.name = 'Tali';

  // ---------- detail kaku per jenis ----------
  const kotakB = (nama, loc, dim, m, bev = 3) => { bpy.ops.mesh.primitive_cube_add({size: 1, location: loc}); const o = C.active_object; o.name = nama; o.scale = dim;
    bpy.ops.object.transform_apply({scale: true}); const b = o.modifiers.new('Bev', 'BEVEL'); b.width = bev; b.segments = 3; o.data.materials.append(m);
    aktif(o); bpy.ops.object.modifier_apply({modifier: 'Bev'}); o.data.shade_smooth(); return o; };
  const detail = [];   // [objek, tulang]
  if (!PENDEK) {
    const mG = mat('CelanaGelap', [0.26, 0.29, 0.2, 1]), mK = mat('Kancing', [0.72, 0.64, 0.42, 1]), kz = -L * .52, rk = 31.5;
    detail.push([kotakB('Kantong', [-(rk + 3), 1, kz], [9, 34, 46], mC, 3), 'paha'], [kotakB('Tutup', [-(rk + 4.5), 1, kz + 20], [10, 37, 14], mG, 2.5), 'paha']);
    bpy.ops.mesh.primitive_uv_sphere_add({radius: 3.4, location: [-(rk + 10), -6, kz + 15]}); const kc = C.active_object; kc.name = 'Kancing'; kc.data.materials.append(mK); kc.data.shade_smooth(); detail.push([kc, 'paha']);
    detail.push([kotakB('Tambalan', [0, -27.5, -L - 10], [30, 6, 28], mG, 2.5), 'betis']);
  } else {
    // celana pendek: pipa melebar ke bawah (tebal 2.5 px), kelim & setrip samping sewarna Strip; kaku ke paha seperti versi prosedural
    const pj = L * .5, mSt = D.materials.get('Strip');
    bpy.ops.mesh.primitive_cone_add({vertices: 48, radius1: 38, radius2: 33, depth: pj + 16, end_fill_type: 'NOTHING', location: [0, 0, 16 / 2 - pj / 2]}); const cp = C.active_object; cp.name = 'Celana';
    const so = cp.modifiers.new('Tebal', 'SOLIDIFY'); so.thickness = 2.5; so.offset = -1; so.use_rim = true; aktif(cp); bpy.ops.object.modifier_apply({modifier: 'Tebal'});
    const bv = cp.modifiers.new('Bev', 'BEVEL'); bv.width = .8; bv.segments = 2; bv.limit_method = 'ANGLE'; bpy.ops.object.modifier_apply({modifier: 'Bev'});
    bisect(cp, [-pj + 7]); cp.data.materials.append(mC); cp.data.materials.append(mSt);
    for (const f of cp.data.polygons) { const c = f.center, ang = Math.atan2(c.y, -c.x); f.material_index = (c.z < -pj + 7 || (Math.abs(ang) < .24 && c.z < 6)) ? 1 : 0; }   // kelim + setrip di sisi luar (-x)
    cp.data.shade_smooth(); detail.push([cp, 'paha']);
  }

  // ---------- rangka: paha, lutut (bantu volume), betis, kaki (pergelangan), jari (bola kaki engine) ----------
  const ad = D.armatures.new('RigM'), ar = D.objects.new('Rig', ad); C.scene.collection.objects.link(ar);
  aktif(ar); bpy.ops.object.mode_set({mode: 'EDIT'});
  const mk = (n, h, t, par, con) => { const b = ad.edit_bones.new(n); b.head = h; b.tail = t; if (par) { b.parent = ad.edit_bones.get(par); b.use_connect = !!con; } };
  mk('paha', [0, 0, 0], [0, 0, -L]); mk('lutut', [0, 0, -L], [0, 0, -L - 30], 'paha', false); mk('betis', [0, 0, -L], [0, 0, A], 'paha', true);
  mk('kaki', [0, 0, A], [0, -BOLA, Z0], 'betis', true); mk('jari', [0, -BOLA, Z0], [0, -BOLA - 36, Z0], 'kaki', true);
  bpy.ops.object.mode_set({mode: 'OBJECT'});
  const ikat = (o, auto) => { bpy.ops.object.select_all({action: 'DESELECT'}); o.select_set(true); ar.select_set(true); C.view_layer.objects.active = ar;
    bpy.ops.object.parent_set({type: auto ? 'ARMATURE_AUTO' : 'ARMATURE_NAME'}); const G = {}; for (const n of URUT) G[n] = o.vertex_groups.get(n) || o.vertex_groups.new({name: n}); return G; };
  const tulis = (G, i, w) => { for (const n of URUT) G[n].add([i], w[n] || 0, 'REPLACE'); };
  // bot/sepatu: leher melentur halus betis → kaki di sekitar pergelangan; depan bola kaki ke jari (pita ±9 px seperti engsel engine)
  const bobotBot = (z, u) => { const wb = sm((z - (A + 4)) / (PENDEK ? 14 : 30)), wj = (1 - wb) * sm((u - BOLA + 9) / 18); return {betis: wb, kaki: 1 - wb - wj, jari: wj}; };
  // kaki utama: bobot panas + pita tulang bantu lutut; bagian bawah ikut aturan bot (tidak menembus leher bot saat pergelangan menekuk)
  const me = ob.data, GK = ikat(ob, true); let nl = 0;
  for (const vx of me.vertices) { const z = vx.co.z, i = vx.index;
    if (!PENDEK && z < -L - 85) { tulis(GK, i, {betis: 1}); continue; }
    if (PENDEK && z < A + 20) { tulis(GK, i, bobotBot(z, -vx.co.y)); continue; }
    const dz = z + L, w = .55 * Math.exp(-((dz / 32) ** 2)); if (w < .02) continue;
    const cur = {}; let s = 0; for (const g of vx.groups) { const nm = ob.vertex_groups[g.group].name; cur[nm] = g.weight; s += g.weight; }
    const o = {}; for (const n in cur) o[n] = cur[n] / (s || 1) * (1 - w); o.lutut = (o.lutut || 0) + w; tulis(GK, i, o); nl++; }
  const GB = ikat(bot, false); for (const vx of bm.vertices) tulis(GB, vx.index, bobotBot(vx.co.z, -vx.co.y));
  const kaku = (o, bone) => { const G = ikat(o, false); for (const v of o.data.vertices) tulis(G, v.index, {[bone]: 1}); };
  kaku(sepatuDetail, 'kaki'); for (const [o, b] of detail) kaku(o, b);

  const nama = 'kaki-' + jenis;
  await ba.session.save({path: OUT + nama + '.blend'});
  const ex = await ba.export.glb({path: OUT + nama + '.glb', objects: ['Kaki', 'Bot', 'Tali', ...detail.map(d => d[0].name), 'Rig']});
  return {jenis, L, Z0, kaki: me.vertices.length, bot: bm.vertices.length, lutut: nl, tris: ex.triangles, nonmanifold: ex.non_manifold_edges};
}
const hasil = []; for (const j of params.jenis ? [params.jenis] : ['panjang', 'pendek']) hasil.push(await bangun(j));
return {BOLA, hasil};
