"""Bangkai pesawat untuk 041: aset stok dipotong jadi beberapa keping, tiap keping dimiringkan, bilah baling-baling ditekuk.
Aset stok aslinya tidak diubah. Bentuk rusaknya perkiraan artistik; tanpa lambang.
  v/bin/python tools/forma/bangkai-pesawat.py     (bpy di venv di luar repo, lihat tanam-tekstur.py)
Hasil: bangkai-penukik-40.glb, bangkai-pengebom-41.glb. Titik terendah di y = 0, hidung ke +z (sama dengan aslinya)."""
import math, os, re
import bpy
from mathutils import Euler, Matrix, Vector

AKAR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FORMA = os.path.join(AKAR, 'assets/forma')
# Blender: x = lebar, hidung = -y, z = atas. (nama, bidang potong [(titik, arah)], geser, putar derajat, poros)
RESEP = {
    'bangkai-penukik-40': ('penukik-sayap-patah-40', {'baling': (0, 2.2)}, [
        ('ekor', [((0, 2.9, 0), (0, 1, .25))], (.5, .5, -1.0), (-6, 9, 17), (0, 2.9, 1.6)),
        ('sayapkiri', [((2.9, 0, 0), (1, .22, 0))], (.5, .7, -.55), (3, 13, -13), (2.9, 0, 1.0)),
        ('badan', [], (0, 0, -.75), (7, -6, 0), (0, -1, 1.2)),
    ]),
    'bangkai-pengebom-41': ('pengebom-cepat-serbaguna-41', {'baling1': (-2.7, 2.5), 'baling2': (2.7, 2.5)}, [
        ('ekor', [((0, 3.4, 0), (0, 1, -.2))], (-.8, .7, -1.1), (-5, -10, -20), (0, 3.4, 2.2)),
        ('sayapkanan', [((-4.8, 0, 0), (-1, .15, 0))], (-.7, .9, -.9), (4, -12, 15), (-4.8, 0, 1.8)),
        ('badan', [], (0, 0, -1.1), (3, 5, 0), (0, -1, 1.6)),
    ]),
}
# roda, kaki, pintu roda, rem tukik, dan sirene patah saat jatuh: pesawatnya rebah di perut
LEPAS = re.compile(r'^(r_f[lr]_|kaki_|r_rc|pintu_|rem_|r_sirene|bom_luar|bomkecil)')

def potong(ob, titik, arah, sisakan_depan):
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.bisect(plane_co=titik, plane_no=arah, use_fill=False,
                        clear_inner=sisakan_depan, clear_outer=not sisakan_depan)
    bpy.ops.object.mode_set(mode='OBJECT')

def salin(ob, nama):
    b = ob.copy(); b.data = ob.data.copy(); b.name = nama
    bpy.context.collection.objects.link(b)
    return b

for kunci, (asal, poros_baling, keping) in RESEP.items():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(FORMA, asal + '.glb'))
    jala = [o for o in bpy.data.objects if o.type == 'MESH']
    def tergantung(o):   # sisa penyangga dan peredam roda di bawah sayap
        P = [o.matrix_world @ Vector(c) for c in o.bound_box]; x = min(abs(p.x) for p in P)
        batas = 1.45 if 'penukik' in kunci else 1.95
        return max(p.z for p in P) < batas and x > .9 and not o.name.startswith('r_baling') and max(abs(p.x) for p in P) < 5.2
    for o in [o for o in jala if LEPAS.match(o.name) or tergantung(o)]:
        jala.remove(o); bpy.data.objects.remove(o)
    # bilah dan ujungnya dilipat ke belakang dari poros yang sama, jadi tetap menyatu
    for o in jala:
        m = re.match(r'r_(baling\d?)_(bilah|ujung)', o.name)
        if m:
            cx, cz = poros_baling[m[1]]; M = o.matrix_world.copy(); o.data = o.data.copy()
            for v in o.data.vertices:
                p = M @ v.co; r = math.hypot(p.x - cx, p.z - cz)
                v.co = M.inverted() @ (p + Vector((0, .3 * max(0, r - .35) ** 2, 0)))
    bpy.ops.object.select_all(action='DESELECT')
    for o in jala:
        o.data = o.data.copy(); o.select_set(True)
    bpy.context.view_layer.objects.active = jala[0]
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.ops.object.join()
    sisa = bpy.context.view_layer.objects.active
    if 'penukik' in kunci:   # sepatu roda tetap: buang yang di bawah perut
        import bmesh
        bm = bmesh.new(); bm.from_mesh(sisa.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < .98 and abs(v.co.x) > 1.5], context='VERTS')
        bm.to_mesh(sisa.data); bm.free()
    hasil = []
    for nama, bidang, geser, putar, poros in keping:
        if bidang:
            bagian = salin(sisa, nama)
            for t, a in bidang:
                potong(bagian, t, a, True); potong(sisa, t, a, False)
        else:
            bagian = sisa; bagian.name = nama
        R = Euler([math.radians(q) for q in putar]).to_matrix().to_4x4()
        bagian.data.transform(Matrix.Translation(Vector(poros) + Vector(geser)) @ R @ Matrix.Translation(-Vector(poros)))
        hasil.append(bagian)
    rendah = min(v.co.z for o in hasil for v in o.data.vertices)
    for o in hasil:
        o.data.transform(Matrix.Translation((0, 0, -rendah)))
        for m in o.data.materials: m.use_backface_culling = False   # potongan terbuka: sisi dalam kulit harus tampak
    for o in list(bpy.data.objects):
        if o not in hasil: bpy.data.objects.remove(o)
    bpy.ops.export_scene.gltf(filepath=os.path.join(FORMA, kunci + '.glb'), export_format='GLB', export_image_format='AUTO')
    print('✔', kunci, [len(o.data.polygons) for o in hasil])
