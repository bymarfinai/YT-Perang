await ba.session.reset({});
const L = 182.5, OUT = (typeof params !== 'undefined' && params.out) || './';
// rantai titik [x, y, z, rx, ry] (Blender: z atas, -y depan, -x = sisi luar kaki kanan tokoh). Satuan px tokoh.
const P = [
  [0, 0, 14, 36, 33],          // 0 pangkal paha
  [0, 1, -60, 35, 32],         // 1 paha atas
  [0, -1, -125, 30, 28],       // 2 paha bawah
  [0, -3, -L + 26, 26, 26],    // 3 di atas lutut (lingkar tambahan untuk tekukan)
  [0, -5, -L, 25, 26],         // 4 lutut
  [0, 0, -L - 24, 25, 27],     // 5 di bawah lutut
  [0, 4, -L - 55, 25, 27],     // 6 betis
  [0, 1, -L - 100, 21, 21],    // 7 tulang kering bawah
  [0, 0, -L - 122, 26, 26],    // 8 celana menggelembung di atas bot
  [0, 0, -L - 138, 23, 23],    // 9 bibir bot
  [0, 1, -L - 172, 23, 23],    // 10 batang bot / pergelangan
  [0, 12, -L - 198, 25, 25],   // 11 tumit
  [0, -26, -L - 194, 27, 26],  // 12 punggung kaki
  [0, -56, -L - 200, 28, 22],  // 13 bola kaki
  [0, -82, -L - 202, 25, 20],  // 14 ujung bot membulat
];
const E = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[10,12],[11,12],[12,13],[13,14]];
const me = D.meshes.new('KakiM'); me.from_pydata(P.map(p => [p[0], p[1], p[2]]), E, []); me.update();
const ob = D.objects.new('Kaki', me); C.scene.collection.objects.link(ob);
const sk = ob.modifiers.new('Skin', 'SKIN'); sk.use_smooth_shade = true; sk.branch_smoothing = 0.6;
me.skin_vertices[0].data.forEach((v, i) => { v.radius = [P[i][3], P[i][4]]; }); me.skin_vertices[0].data[0].use_root = true;
const ss = ob.modifiers.new('Sub', 'SUBSURF'); ss.levels = 2;
C.view_layer.objects.active = ob; ob.select_set(true);
bpy.ops.object.modifier_apply({modifier: 'Skin'}); bpy.ops.object.modifier_apply({modifier: 'Sub'});
// sol rata + sol bevel pas di bawahnya
const v = me.vertices; let zmin = 1e9; for (let i = 0; i < v.length; i++) zmin = Math.min(zmin, v[i].co.z);
const SOL = zmin + 9; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
for (let i = 0; i < v.length; i++) { const co = v[i].co; if (co.z < SOL) co.z = SOL; if (co.z < SOL + 6) { x0 = Math.min(x0, co.x); x1 = Math.max(x1, co.x); y0 = Math.min(y0, co.y); y1 = Math.max(y1, co.y); } }
me.update();
const mat = (n, c) => { const m = D.materials.new(n); m.diffuse_color = c; return m; };
const mC = mat('Celana', [0.36, 0.39, 0.27, 1]), mS = mat('Sepatu', [0.1, 0.09, 0.08, 1]), mSol = mat('Sol', [0.05, 0.05, 0.05, 1]), mG = mat('CelanaGelap', [0.26, 0.29, 0.2, 1]), mK = mat('Kancing', [0.72, 0.64, 0.42, 1]);
me.materials.append(mC); me.materials.append(mS);
for (const f of me.polygons) f.material_index = f.center.z < -L - 133 ? 1 : 0;
const kotak = (nama, loc, dim, m, bev = 3) => { bpy.ops.mesh.primitive_cube_add({size: 1, location: loc}); const o = C.active_object; o.name = nama; o.scale = dim;
  bpy.ops.object.transform_apply({scale: true}); const b = o.modifiers.new('Bev', 'BEVEL'); b.width = bev; b.segments = 3; o.data.materials.append(m);
  C.view_layer.objects.active = o; bpy.ops.object.modifier_apply({modifier: 'Bev'}); o.data.shade_smooth(); return o; };
const sol = kotak('Sol', [(x0 + x1) / 2, (y0 + y1) / 2, SOL - 4], [x1 - x0 + 5, y1 - y0 + 6, 9], mSol, 4);
// detail kaku: kantong kargo (sisi luar = -x), tutupnya, kancing, tambalan lutut
const kz = -L * .52, rk = 31.5;
const kant = kotak('Kantong', [-(rk + 3), 1, kz], [9, 34, 46], mC, 3);
const tut = kotak('Tutup', [-(rk + 4.5), 1, kz + 20], [10, 37, 14], mG, 2.5);
bpy.ops.mesh.primitive_uv_sphere_add({radius: 3.4, location: [-(rk + 10), -6, kz + 15]}); const kc = C.active_object; kc.name = 'Kancing'; kc.data.materials.append(mK); kc.data.shade_smooth();
const tam = kotak('Tambalan', [0, -27.5, -L - 10], [30, 6, 28], mG, 2.5);
// rangka: paha, lutut (tulang bantu volume), betis, kaki, jari
const ad = D.armatures.new('RigM'), ar = D.objects.new('Rig', ad); C.scene.collection.objects.link(ar);
C.view_layer.objects.active = ar; bpy.ops.object.mode_set({mode: 'EDIT'});
const mk = (n, h, t, par, con) => { const b = ad.edit_bones.new(n); b.head = h; b.tail = t; if (par) { b.parent = ad.edit_bones.get(par); b.use_connect = !!con; } };
mk('paha', [0, 0, 0], [0, 0, -L]); mk('lutut', [0, 0, -L], [0, 0, -L - 30], 'paha', false); mk('betis', [0, 0, -L], [0, 0, -2 * L], 'paha', true);
mk('kaki', [0, 0, -2 * L], [0, -50, -L - 205], 'betis', true); mk('jari', [0, -50, -L - 205], [0, -92, -L - 205], 'kaki', true);
bpy.ops.object.mode_set({mode: 'OBJECT'});
// kaki utama: bobot panas otomatis
bpy.ops.object.select_all({action: 'DESELECT'}); ob.select_set(true); ar.select_set(true); C.view_layer.objects.active = ar; bpy.ops.object.parent_set({type: 'ARMATURE_AUTO'});
// detail: kaku ke satu tulang
const kaku = (o, bone) => { bpy.ops.object.select_all({action: 'DESELECT'}); o.select_set(true); ar.select_set(true); C.view_layer.objects.active = ar; bpy.ops.object.parent_set({type: 'ARMATURE_NAME'});
  const g = o.vertex_groups.get(bone) || o.vertex_groups.new({name: bone}); g.add(Array.from(o.data.vertices).map(x => x.index), 1.0, 'REPLACE');
  for (const og of Array.from(o.vertex_groups)) if (og.name !== bone) og.add(Array.from(o.data.vertices).map(x => x.index), 0.0, 'REPLACE'); };
kaku(sol, 'kaki'); kaku(kant, 'paha'); kaku(tut, 'paha'); kaku(kc, 'paha'); kaku(tam, 'betis');
// telapak bot kaku ke tulang kaki (sepatu tidak melentur seperti karet), ujung ikut jari
const gi = n => ob.vertex_groups.get(n) || ob.vertex_groups.new({name: n}), G = {}; for (const n of ['paha', 'lutut', 'betis', 'kaki', 'jari']) G[n] = gi(n);
const set = (i, w) => { for (const n in G) G[n].add([i], w[n] || 0, 'REPLACE'); };
let nl = 0;
for (const vx of me.vertices) { const z = vx.co.z, y = vx.co.y, i = vx.index;
  if (z < -L - 182) { const t = Math.max(0, Math.min(1, (-y - 50) / 20)); set(i, {kaki: 1 - t, jari: t}); continue; }
  // tulang bantu lutut: pita ±32 px di sekitar lutut mengambil sebagian bobot → lutut tidak mengempis saat ditekuk
  const dz = z + L, w = .55 * Math.exp(-((dz / 32) ** 2)); if (w < .02) continue;
  const cur = {}; let s = 0; for (const g of vx.groups) { const nm = ob.vertex_groups[g.group].name; cur[nm] = g.weight; s += g.weight; }
  const o = {}; for (const n in cur) o[n] = cur[n] / (s || 1) * (1 - w); o.lutut = (o.lutut || 0) + w; set(i, o); nl++; }
await ba.session.save({path: OUT + 'kaki2.blend'});
const ex = await ba.export.glb({path: OUT + 'kaki2.glb', objects: ['Kaki', 'Sol', 'Kantong', 'Tutup', 'Kancing', 'Tambalan', 'Rig']});
return {verts: me.vertices.length, lutut: nl, tris: ex.triangles, nonmanifold: ex.non_manifold_edges};
