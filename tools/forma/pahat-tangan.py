"""Pahat tangan orang (bukan Sculta): kulit mulus dari gabungan kapsul (jarak bertanda + sambungan halus), lalu dijaring jadi GLB.
Pakai: <python ber-bpy + scikit-image> tools/forma/pahat-tangan.py   →  assets/forma/tangan-{tulis,pegang,tahan}.glb
Ukuran meter 1:1. Frame (z atas): pergelangan di (0,0,0), jari ke +y, telapak menghadap -z, tangan KANAN (jempol di -x). Tangan kiri = scale.x -1.
Di engine: jari ke -z, telapak ke bawah. Bagian: kulit, kuku, lengan (kain), manset. Bahan 'kulit' diberi tekstur lewat opsi tex di adegan.
  tangan-tulis : ujung jempol dan telunjuk bertemu di TITIK_PENSIL (jepit pensil), tiga jari lain menekuk.
  tangan-pegang: empat jari lurus, jempol di sisi telapak menjepit lembar kertas. Bidang kertas z = -0.0195, sudut/tepi kertas mulai y = 0.094 (telapak lebih tebal, jangan masuk). Dibalik (telapak ke atas) = memegang surat.
  tangan-tahan : telapak dan ujung jari menekan bidang datar (menahan kertas di papan)."""
import numpy as np, bpy, os, math
from skimage.measure import marching_cubes
AKAR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); V = lambda *a: np.array(a, float)
HITUNG = False   # True: tangan() hanya mengembalikan bentuknya (untuk menghitung jarak), tanpa menulis GLB
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def kapsul(P, a, b, ra, rb): d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(P - a - t[..., None] * d, axis=-1) - (ra + (rb - ra) * t)
MCP = [V(-.0300, .088, .002), V(-.0095, .094, .005), V(.0110, .089, .003), V(.0290, .078, -.002)]; PJ = [(.044, .027, .021), (.049, .031, .022), (.046, .029, .022), (.036, .022, .019)]; RJ = [(.0106, .0092, .0084, .0072), (.0110, .0096, .0088, .0075), (.0104, .0091, .0083, .0071), (.0092, .0080, .0074, .0064)]
def jari(i, tekuk, buka):   # tekuk = derajat per sendi (ke telapak), buka = menyamping
    p = [MCP[i]]; a = 0; d = []
    for L, t in zip(PJ[i], tekuk): a += math.radians(t); v = V(math.sin(math.radians(buka)) * math.cos(a), math.cos(math.radians(buka)) * math.cos(a), -math.sin(a)); d.append(v); p.append(p[-1] + v * L)
    return p, d
def fabrik(p, tuju):   # jempol: pangkal tetap, ujung mencapai titik tuju
    p = [q.copy() for q in p]; L = [np.linalg.norm(p[i + 1] - p[i]) for i in range(len(p) - 1)]; a = p[0].copy()
    for _ in range(60):
        p[-1] = tuju.copy()
        for i in range(len(p) - 2, -1, -1): p[i] = p[i + 1] + (p[i] - p[i + 1]) / np.linalg.norm(p[i] - p[i + 1]) * L[i]
        p[0] = a.copy()
        for i in range(len(L)): p[i + 1] = p[i] + (p[i + 1] - p[i]) / np.linalg.norm(p[i + 1] - p[i]) * L[i]
    return p
def jaring(f, mn, mx, h):
    n = [int((b - a) / h) + 1 for a, b in zip(mn, mx)]; g = np.stack(np.meshgrid(*[a + np.arange(k) * h for a, k in zip(mn, n)], indexing='ij'), -1); v, t, _, _ = marching_cubes(f(g), 0, spacing=(h, h, h)); v = v + np.array(mn)
    vol = (np.cross(v[t[:, 0]], v[t[:, 1]]) * v[t[:, 2]]).sum() / 6; assert vol > 0, f'jaring terbalik (volume {vol:.2e}): yang terlihat sisi dalamnya'; return v, t
def mat(n, w, r): m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c = [int(w[i:i + 2], 16) / 255 for i in (1, 3, 5)]; b.inputs['Base Color'].default_value = (*[((x + .055) / 1.055) ** 2.4 for x in c], 1); b.inputs['Roughness'].default_value = r; return m
def benda(nama, vt, m):
    v, t = vt; me = bpy.data.meshes.new(nama); me.from_pydata(v.tolist(), [], t.tolist()); me.validate(); o = bpy.data.objects.new(nama, me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)
    bpy.context.view_layer.objects.active = o; o.select_set(True); md = o.modifiers.new('d', 'DECIMATE'); md.ratio = .42; bpy.ops.object.modifier_apply(modifier='d'); me.shade_smooth(); return o
def tangan(kunci, pose):
    bpy.ops.wm.read_factory_settings(use_empty=True); J = [jari(i, t, b) for i, (t, b) in enumerate(pose['jari'])]; jp = fabrik(pose.get('pangkal', [V(-.021, .020, -.006), V(-.046, .054, -.016), V(-.056, .086, -.022), V(-.054, .112, -.026)]), pose['jempol'](J)); RT = (.0150, .0120, .0104, .0084)
    def f(P):
        d = kapsul(P, V(-.006, -.05, 0), V(-.004, .02, 0), .0225, .0205)
        d = smin(d, kapsul(P, V(.010, -.05, 0), V(.012, .02, -.001), .0215, .0185), .012)
        for i, m in enumerate(MCP): d = smin(d, kapsul(P, V(-.014 + .0095 * i, .018, -.001), m - V(0, .004, .002), .0165, .0122), .014)
        d = smin(d, kapsul(P, V(.024, .022, -.008), V(.031, .064, -.008), .0135, .0110), .012)      # tumit luar
        d = smin(d, kapsul(P, V(-.020, .018, -.010), jp[1], .0160, .0135), .014)                       # pangkal jempol
        for i, (p, _) in enumerate(J):
            e = np.full(P.shape[:-1], 9.)
            for k in range(3): e = smin(e, kapsul(P, p[k], p[k + 1], RJ[i][k], RJ[i][k + 1]), .0035); e = smin(e, np.linalg.norm(P - p[k + 1] - V(0, 0, .0004), axis=-1) - RJ[i][k + 1] * (1.04 if k < 2 else 1), .0015)
            d = smin(d, e, .0045)
        e = np.full(P.shape[:-1], 9.)
        for k in range(3): e = smin(e, kapsul(P, jp[k], jp[k + 1], RT[k], RT[k + 1]), .005)
        d = smin(d, e, .008)
        for i, m in enumerate(MCP): d = smin(d, np.linalg.norm(P - m - V(0, -.001, .0075), axis=-1) - .0062, .010)      # buku jari
        x, y = P[..., 0], P[..., 1]                                                                    # urat punggung tangan
        for i, m in enumerate(MCP): u = np.clip((y - .025) / (m[1] - .03), 0, 1); d = d - .0012 * np.exp(-((x - (-.010 + .007 * i) * (1 - u) - m[0] * u) / .0032) ** 2) * np.sin(np.pi * u) * (P[..., 2] > 0)
        return d
    if HITUNG: return f, J, jp
    semua = np.array([q for p, _ in J for q in p] + jp + [V(-.03, -.05, -.02), V(.04, 0, .02)]); benda('kulit', jaring(f, semua.min(0) - .022, semua.max(0) + .022, .0016), mat('kulit', '#c99273', .62))
    def kuku(p1, p2, r, atas):   # keping lonjong di punggung ruas ujung
        d = (p2 - p1) / np.linalg.norm(p2 - p1); u = atas - d * (atas @ d); u /= np.linalg.norm(u); s = np.cross(d, u); c = p2 + d * r * .12 + u * r * .62
        return lambda P: (np.sqrt((((P - c) @ d) / (r * .92)) ** 2 + (((P - c) @ s) / (r * .76)) ** 2 + (((P - c) @ u) / (r * .46)) ** 2) - 1) * r * .46
    K = [];
    for i, (p, dv) in enumerate(J): a = -sum(math.radians(t) for t in pose['jari'][i][0]); K.append(kuku(p[2], p[3], RJ[i][3], V(0, math.sin(-a), math.cos(a))))
    K.append(kuku(jp[2], jp[3], RT[3], pose['kuku_jempol'])); benda('kuku', jaring(lambda P: np.minimum.reduce([k(P) for k in K]), semua.min(0) - .022, semua.max(0) + .022, .0012), mat('kuku', '#dcb09a', .35))
    def lengan(P):
        y = P[..., 1]; u = np.clip((-.022 - y) / .26, 0, 1); a = np.arctan2(P[..., 2], P[..., 0]); r = np.hypot(P[..., 0] - .002, P[..., 2] * 1.10) ; R = .0375 + .017 * u + .0022 * np.sin(y * 165 + 2.1 * np.sin(a + y * 40)) * np.clip(u * 9, 0, 1) + .0014 * np.sin(y * 310 + a * 3)
        d = np.maximum(r - R, np.maximum(y + .022, -.28 - y)); return np.maximum(d, -np.maximum(r - R + .0035, -.030 - y - .02))
    benda('lengan', jaring(lengan, V(-.07, -.29, -.07), V(.075, -.012, .07), .0026), mat('canvas', '#5f5a3e', .95))
    mz = lambda P: np.maximum(np.abs(np.hypot(P[..., 0] - .002, P[..., 2] * 1.10) - .0385) - .0026, np.abs(P[..., 1] + .036) - .016) - .0012
    benda('manset', jaring(mz, V(-.05, -.06, -.05), V(.055, -.012, .05), .0018), mat('canvas', '#55503a', .95))
    bpy.ops.export_scene.gltf(filepath=f'{AKAR}/assets/forma/{kunci}.glb', export_format='GLB', use_selection=False, export_yup=True); print(kunci, 'jepit', (J[0][0][3] + jp[3]) / 2, 'segitiga', sum(len(o.data.polygons) for o in bpy.data.objects))
tangan('tangan-tulis', {'jari': [((38, 42, 22), -6), ((52, 58, 28), -4), ((64, 78, 40), -2), ((66, 80, 42), 2)], 'jempol': lambda J: J[0][0][3] + V(-.013, -.007, -.004), 'kuku_jempol': V(-.8, .2, .6)})
tangan('tangan-pegang', {'jari': [((3, 4, 3), -4), ((3, 4, 3), -1), ((3, 5, 3), 3), ((4, 6, 4), 8)], 'jempol': lambda J: V(-.012, .116, -.029), 'pangkal': [V(-.021, .020, -.008), V(-.047, .052, -.026), V(-.054, .084, -.033), V(-.040, .112, -.029)], 'kuku_jempol': V(-.2, .1, -1)})
tangan('tangan-tahan', {'jari': [((8, 12, 8), -5), ((9, 12, 8), -1), ((10, 13, 8), 4), ((12, 14, 9), 11)], 'jempol': lambda J: V(-.066, .100, -.0185), 'kuku_jempol': V(-.5, .1, 1)})
