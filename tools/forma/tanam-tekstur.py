"""Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mjs).

Hasil: satu set tekstur per aset (warna, ORM = oklusi/kasar/logam, normal), semua di dalam file .glb, jadi aset tetap
bertekstur di galeri, di tangan tokoh, dan di program lain. Nama bagian (termasuk r_<id>_ yang bergerak) tidak berubah.
Blender (modul bpy, GPL) hanya alat kerja: jangan di-commit. Pasang di venv di luar repo:  python3 -m venv v && v/bin/pip install bpy pillow

  v/bin/python tools/forma/tanam-tekstur.py genggam-keris genggam-palu …     (PX=512 untuk coba cepat, KELUAR=<folder> supaya tidak menimpa)

Cara kerja: Blender membuka UV dan memanggang posisi, oklusi, tepi, normal; lukisannya dihitung di sini per titik 3D (jadi sambungan UV tidak terlihat).
Pola dipilih dari nama bahan Sculta; pola khusus per bagian ditulis generator sebagai baris komentar di .forma:
  # lukis: {"px": 1024, "bagian": {"badan": {"pola": "anyam", …}}}
Alutsista besar (kit-alut-tank/roda/rudal/artileri/baling/besar/jet/heli/drone/laut): otomatis; debu jalan hanya untuk darat, garis panel untuk pesawat, pelat las dan
lelehan karat untuk kapal. Kapal: tanam tekstur dari .glb SEBELUM `kit-alut-laut.mjs --rapatkan`, karena nama bagiannya dipakai memilih pola.
Aset adegan lain (kendaraan, bangunan, medan): otomatis untuk hasil kit-*-perang.mjs, selain itu BESAR=1 atau "besar": true di baris itu. Pola memakai
ukuran nyata dalam meter, tiap keping beda sedikit, bagian bawah kena debu jalan, dan ukuran lembar dipilih dari luas permukaannya (1024–2048 px).
Kit episode (bukan kit-alut-*): tulis "keluarga": "laut" | "udara" | "darat" di baris # lukis supaya memakai aturan alutsista yang sama.
Opsi per bahan dan per nama bagian: BAWAAN dan BAGIAN di bawah. Jangan menilai dari draf 512 px: adukan bata dan celah papan melebar jadi salah.
WAKTU=1 mencetak lama tiap langkah; INTI=1 per proses lalu jalankan beberapa proses sekaligus paling cepat.
"""
import sys, os, json, struct, math, io, re
import numpy as np
import bpy
from mathutils import Matrix
from PIL import Image

AKAR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F32 = np.float32

# ---------------------------------------------------------------- derau
_perm = np.random.RandomState(7).permutation(4096).astype(np.int32)
_nilai = np.random.RandomState(11).rand(4096).astype(F32)
def _h(i, j, k, s=0):
    return _perm[(_perm[(_perm[(i + s * 131) & 4095] + j) & 4095] + k) & 4095]
def derau(p, s=0):
    """derau nilai 3D 0..1"""
    p = p.astype(F32); i = np.floor(p).astype(np.int32); f = p - i; f = f * f * (3 - 2 * f)
    x, y, z = i[:, 0], i[:, 1], i[:, 2]; o = 0
    for a in (0, 1):
        wa = f[:, 0] if a else 1 - f[:, 0]
        for b in (0, 1):
            wb = wa * (f[:, 1] if b else 1 - f[:, 1])
            for c in (0, 1):
                o = o + wb * (f[:, 2] if c else 1 - f[:, 2]) * _nilai[_h(x + a, y + b, z + c, s)]
    return o
def fbm(p, okt=4, s=0):
    o, a, t = 0, .5, 0
    for n in range(okt):
        o = o + a * derau(p * 2 ** n + n * 17.3, s + n); t += a; a *= .5
    return o / t
def sel(p, s=0):
    """sel Worley: jarak ke titik terdekat dan kedua, plus angka acak sel"""
    p = p.astype(F32); i = np.floor(p).astype(np.int32); f = p - i
    d1 = np.full(len(p), 9., F32); d2 = d1.copy(); idn = np.zeros(len(p), F32)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for c in (-1, 0, 1):
                h = _h(i[:, 0] + a, i[:, 1] + b, i[:, 2] + c, s)
                q = np.stack([a + _nilai[h] - f[:, 0], b + _nilai[(h + 1013) & 4095] - f[:, 1], c + _nilai[(h + 2027) & 4095] - f[:, 2]], 1)
                d = np.einsum('ij,ij->i', q, q); m = d < d1
                d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1); idn = np.where(m, _nilai[(h + 77) & 4095], idn)
    return np.sqrt(d1), np.sqrt(d2), idn
def halus(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def campur(a, b, t):
    t = np.asarray(t)[..., None] if np.ndim(t) == 1 else t
    return a * (1 - t) + b * t
hexa = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], F32)

# ---------------------------------------------------------------- pola: K = konteks bagian → (warna sRGB, kasar, logam, tinggi meter)
class K:   # P posisi, N normal, ao, dekat (oklusi jarak pendek), tepi, w warna dasar, r kasar, m logam, o opsi, mn/mx kotak bagian, uk ukuran khas aset
    pass
def sumbu(k):
    """koordinat (panjang, melintang, melintang) menurut arah serat"""
    a = k.o.get('arah'); d = k.mx - k.mn
    i = 'xyz'.index(a) if a else int(np.argmax(d)); u = [j for j in range(3) if j != i]
    c = (k.mx + k.mn) / 2; q = k.P - c
    return q[:, i], q[:, u[0]], q[:, u[1]]
def datar(k):
    """dua koordinat di bidang permukaan (proyeksi kotak)"""
    a = np.abs(k.N); i = np.argmax(a, 1); x, y, z = k.P.T
    return np.where(i == 0, y, x), np.where(i == 2, y, z)
def fr(k, v): return min(v, .36 / k.tx)   # batasi kerapatan pola ke ukuran texel supaya tidak jadi riak (moire)
def usang(k, w, kuat=.5, terang=None, kotor=.55):
    """tepi terkelupas/terang + celah kotor: yang bikin benda kelihatan dipakai"""
    n = fbm(k.P * (55 / k.uk), 3, 40); t = np.clip(k.tepi * (.45 + 1.1 * n) * kuat * 1.5, 0, 1)
    w = campur(w, terang if terang is not None else np.clip(w * 1.45 + .06, 0, 1), t)
    c = halus(1 - k.dekat, .12, .75) * kotor * (.6 + .8 * n)
    return campur(w, w * np.array([.42, .36, .32], F32), np.clip(c, 0, 1)), t

def p_kayu(k):
    a, b, c = sumbu(k); s = k.o.get('skala', 1) * k.uk; sa = max(s, float(a.max() - a.min()) * .55)   # sa = panjang serat: tidak putus-putus di batang tipis
    q = np.stack([a * 5 / sa, b * 9 / s, c * 9 / s], 1); lk = fbm(q, 3, 3) - .5
    r = np.hypot(b + .06 * s, c * .8 + .035 * s) / (.021 * s) + lk * 2.6 + a / sa * .7
    cc = r - np.floor(r); cin = np.where(cc < .78, cc / .78, (1 - cc) / .22)            # lingkaran tahun: pelan naik, cepat turun
    ser = derau(np.stack([a * 16 / sa, b * fr(k, 420 / s), c * fr(k, 420 / s)], 1), 5) * .6 + derau(np.stack([a * 7 / sa, b * fr(k, 170 / s), c * fr(k, 170 / s)], 1), 6) * .4
    nd = fbm(np.stack([a * 5 / sa, b * 6 / s, c * 6 / s], 1), 3, 9)
    g = .5 * cin + .5 * halus(ser, .25, .8); kt = k.o.get('kontras', 1)
    gel = k.w * np.array([.55, .46, .40], F32); ter = np.clip(k.w * np.array([1.22, 1.18, 1.08], F32) + .02, 0, 1)
    w = campur(ter, gel, np.clip(.5 + (g - .5) * 1.05 * kt + (nd - .5) * .5, 0, 1))
    pori = halus(ser, .72, .9); w = campur(w, gel * .75, pori * .45 * kt)
    w, t = usang(k, w, .55, np.clip(k.w * 1.5 + .1, 0, 1))
    return w, k.r * (.8 + .35 * nd) + .12 * t, 0 * nd, -pori * .00012 * s / .3 - cin * .00006
def p_logam(k):
    u = k.uk; a, b, c = sumbu(k)
    nd = fbm(k.P * (9 / u), 4, 12); hl = derau(np.stack([a * 30 / u, b * fr(k, 700 / u), c * fr(k, 700 / u)], 1), 14)
    gor = halus(derau(np.stack([a * 26 / u + b * 60 / u, b * fr(k, 300 / u) - a * 20 / u, c * fr(k, 300 / u)], 1), 16), .86, .94) * halus(nd, .45, .7)
    bs = 1 - k.o.get('bersih', .5 if k.bahan == 'chrome' else 0)
    w = k.w * (1 + bs * (-.20 + .42 * nd))[:, None] * (.95 + .1 * hl)[:, None]
    w = campur(w, np.clip(w * 1.5 + .08, 0, 1), gor * .5)
    kr = k.o.get('karat', 0)
    if kr:
        m = halus(fbm(k.P * (16 / u), 4, 21) + (1 - k.dekat) * .35, .62 - .12 * kr, .82 - .12 * kr) * min(1, kr + .3)
        w = campur(w, hexa('#7a4526') * (.7 + .6 * derau(k.P * (120 / u), 23))[:, None], m * .85)
    else: m = 0 * nd
    w, t = usang(k, w, .9, np.clip(k.w * .35 + np.array([.62, .64, .66], F32), 0, 1), .6)
    return w, np.clip(k.r * (.72 + .6 * nd) + .35 * m - .1 * t, .12, 1), k.o.get('logam', k.m) * (1 - .8 * m), gor * -.00006
def p_kuning(k):   # kuningan / emas: celah menghitam, tepi mengilap
    nd = fbm(k.P * (10 / k.uk), 4, 31); hl = derau(k.P * fr(k, 260 / k.uk), 33)
    w = k.w * (.82 + .36 * nd)[:, None] * (.97 + .06 * hl)[:, None]
    w = campur(w, w * np.array([.62, .50, .36], F32), halus(nd, .55, .8) * .5)
    w, t = usang(k, w, .9, np.array([1, .90, .60], F32), .85)
    return w, np.clip(k.r * (.7 + .6 * nd) - .08 * t, .12, 1), k.m + 0 * nd, 0 * nd
def p_cat(k):   # cat tebal; opsi dasar 'logam' | 'kayu' = yang tampak saat terkelupas, belang = kuat noda (1 = cat lama, .3 = cat pabrik rapi)
    nd = fbm(k.P * (8 / k.uk), 4, 41); ku = derau(k.P * fr(k, 420 / k.uk), 43); d = k.o.get('dasar')
    bl = k.o.get('belang', 1); w = k.w * (1 + bl * (.2 * nd - .10))[:, None]; at = getattr(k, 'atas', np.array([0, 0, 1], F32)); turun = k.P @ at   # lelehan ikut arah jatuh sebenarnya, walau bagiannya diputar
    luntur = derau((k.P - turun[:, None] * at) * (60 / k.uk) + (turun * 5 / k.uk)[:, None] * at, 45); w = w * (1 + bl * (.1 * luntur - .05))[:, None]
    m = 0 * nd; h = ku * .00002
    if d:
        n = fbm(k.P * (38 / k.uk), 4, 47); m = halus(k.tepi * 1.1 + n * .75 - (.92 - .25 * k.o.get('aus', .3)), 0, .06)
        bw = hexa('#8d9194') if d == 'logam' else hexa('#b88a55'); w = campur(w, bw * (.75 + .4 * n)[:, None], m)
        if d == 'logam':
            pin = halus(k.tepi * 1.1 + n * .75 - (.84 - .25 * k.o.get('aus', .3)), 0, .06) * (1 - m); w = campur(w, hexa('#5f3a24'), pin * .55)
        h = h - m * .00015
    w, t = usang(k, w, .3 if d else .45, None, .5)
    return w, np.clip(k.r * (1 + bl * (.3 * nd - .15)) - .15 * m, .15, 1), (m * .6 if d == 'logam' else m * 0) + k.m * (1 - m), h
def p_kulit(k):
    s = max(k.o.get('butir', .0022 * max(1, k.uk / .35)), 3.6 * k.tx); d1, d2, idn = sel(k.P / s, 51); gar = halus(d2 - d1, .02, .22)
    if k.bs: m = _samar(.003, s); gar = 1 - m + m * gar; idn = .5 + (idn - .5) * m
    nd = fbm(k.P * (9 / k.uk), 4, 53); lip = fbm(np.stack([k.P[:, 0] * 14, k.P[:, 1] * 14, k.P[:, 2] * 45], 1) / k.uk, 3, 55)
    w = k.w * (.78 + .44 * nd)[:, None] * (.86 + .14 * gar)[:, None] * (.96 + .08 * idn)[:, None]
    w = campur(w, np.clip(k.w * 1.5 + .05, 0, 1), halus(lip, .62, .8) * .28)
    w, t = usang(k, w, .75, np.clip(k.w * 1.75 + .08, 0, 1), .65)
    return w, np.clip(k.r * (.8 + .35 * nd) + .1 * (1 - gar), .2, 1), 0 * nd, gar * .00022 * s / .0022
def p_kertas(k):
    nd = fbm(k.P * (7 / k.uk), 4, 61); se = derau(k.P * fr(k, 300 / k.uk), 63); d = np.minimum(k.P - k.mn, k.mx - k.P); L = k.mx - k.mn
    pj = np.argsort(L)[1:]; pin = np.minimum(d[:, pj[0]], d[:, pj[1]]) / k.uk                                      # jarak ke pinggir lembar
    w = k.w * (.94 + .1 * nd)[:, None] * (.98 + .04 * se)[:, None]; tua = np.clip(halus(.10 * nd + .03 - pin, 0, .06) + halus(nd, .62, .78) * .35, 0, 1) * k.o.get('tua', .6)
    w = campur(w, w * np.array([.80, .64, .42], F32), tua); w, t = usang(k, w, .2, None, .45); h = se * .00003
    if k.o.get('tumpuk'):   # sisi tumpukan halaman: garis tipis
        i = 'xyz'.index(k.o['tumpuk']); g = np.abs(((k.P[:, i] / k.o.get('jarak', .0022)) % 1) - .5) * 2; mk = (np.abs(k.N[:, i]) < .5); w = w * (1 - .22 * mk * halus(g, .55, 1))[:, None]; h = h - mk * halus(g, .5, 1) * .00015
    return w, k.r + 0 * nd, 0 * nd, h
def _tenun(k, s):
    a, b = datar(k); u, v = a / s, b / s; pr = (np.floor(u) + np.floor(v)) % 2; fu, fv = (u % 1) - .5, (v % 1) - .5
    lus = np.cos(fu * math.pi) * (.65 + .35 * np.cos(fv * math.pi)); pak = np.cos(fv * math.pi) * (.65 + .35 * np.cos(fu * math.pi)); return np.where(pr > 0, lus, pak)
def _samar(mau, s): return min(1., max(0., (1.5 * mau / s - .4) / .6))   # pola yang terlalu halus untuk ukuran texelnya memudar, bukan membesar
def p_kain(k):
    if k.bs:   # aset adegan: tenunan samar + kerutan lembut
        s = max(.003, 3.4 * k.tx); m = _samar(.003, s); t = _tenun(k, s); nd = fbm(k.P * 5.4, 4, 71); lp = fbm(k.P * 10 + k.acak * 7, 3, 72)
        w = k.w * (.80 + .32 * nd)[:, None] * (1 - .24 * m + .30 * m * t)[:, None] * (.90 + .18 * lp)[:, None]; w, _ = usang(k, w, .35, None, .5)
        return w, np.clip(k.r + 0 * nd, 0, 1), 0 * nd, t * .0003 * m + (lp - .5) * .006
    s = max(k.o.get('benang', .0024 * max(1, k.uk / .4)), 3.4 * k.tx); m = _samar(.0035, s) if k.o.get('samar') else 1.; t = .8 + (_tenun(k, s) - .8) * m; nd = fbm(k.P * (7 / k.uk), 4, 71)   # opsi samar: anyaman memudar di benda besar (parasut)
    w = k.w * (.82 + .3 * nd)[:, None] * (.74 + .30 * t)[:, None]; w, _ = usang(k, w, .35, None, .5)
    return w, np.clip(k.r + 0 * nd, 0, 1), 0 * nd, t * .0003
def p_beludru(k):
    nd = fbm(k.P * (14 / k.uk), 4, 73); w = k.w * (.7 + .6 * nd)[:, None]; w, _ = usang(k, w, .5, None, .5); return w, .95 + 0 * nd, 0 * nd, nd * .0001
def p_bulu(k):   # kain bulu boneka: rumpun rambut pendek
    a, b = datar(k); s = .0035; n = derau(np.stack([k.P[:, 0] / s, k.P[:, 1] / s, k.P[:, 2] / (s * 3.2)], 1), 75); n2 = derau(k.P / (s * 2.6), 76); nd = fbm(k.P * 9, 3, 77)
    w = k.w * (.62 + .42 * n + .22 * n2)[:, None] * (.9 + .2 * nd)[:, None]; w, _ = usang(k, w, .35, None, .55); return w, .95 + 0 * nd, 0 * nd, (n * .6 + n2 * .4) * .0011
def _jalur(P, J):
    """titik terdekat di garis: (jarak sepanjang garis, sudut keliling, jari-jari)"""
    J = np.asarray(J, F32); d = J[1:] - J[:-1]; L = np.linalg.norm(d, axis=1); T = d / np.maximum(L, 1e-9)[:, None]; S = np.concatenate([[0], np.cumsum(L)])
    u = np.cross(T[0], [0, 0, 1.]); u = u if np.linalg.norm(u) > .1 else np.cross(T[0], [1., 0, 0]); u /= np.linalg.norm(u); U = [u]
    for i in range(1, len(T)): u = u - T[i] * np.dot(u, T[i]); u /= max(1e-9, np.linalg.norm(u)); U.append(u)
    bd = np.full(len(P), 1e9, F32); s = np.zeros(len(P), F32); th = s.copy()
    for i in range(len(T)):
        q = P - J[i]; t = np.clip(q @ T[i], 0, L[i]); e = q - t[:, None] * T[i]; g = np.einsum('ij,ij->i', e, e); m = g < bd
        if m.any(): bd[m] = g[m]; s[m] = S[i] + t[m]; th[m] = np.arctan2(e[m] @ np.cross(T[i], U[i]), e[m] @ U[i])
    return s, th, np.sqrt(bd)
def p_tali(k):   # pilinan tiga untai; opsi jalur = [[titik…], …], r = jari-jari tali
    r = k.o.get('r', .01); nd = fbm(k.P * (9 / k.uk), 4, 81); best = None
    if k.o.get('jalur'):
        for j in k.o['jalur']:
            s, th, q = _jalur(k.P, j)
            best = (s, th, q) if best is None else tuple(np.where(q < best[2], x, y) for x, y in zip((s, th, q), best))
        s, th, _ = best
    else: a, b, c = sumbu(k); s, th = a, np.arctan2(c, b)
    f = (3 * th / (2 * math.pi) + s / (r * k.o.get('pilin', 2.2))) % 1; un = np.sin(f * math.pi); se = derau(np.stack([f * 7, s / (r * .9), th * 1.5], 1), 83)
    w = k.w * (.80 + .3 * nd)[:, None] * (.42 + .68 * un ** .6)[:, None] * (.84 + .3 * se)[:, None]; w, _ = usang(k, w, .3, None, .55)
    return w, k.r + 0 * nd, 0 * nd, un ** .6 * r * .16 + se * r * .02
def p_anyam(k):   # anyaman keliling sumbu z (pusat opsional): bilah mendatar menyelip di jari-jari tegak
    cx, cy = k.o.get('pusat', [0, 0]); th = np.arctan2(k.P[:, 1] - cy, k.P[:, 0] - cx) / (2 * math.pi); n = k.o.get('jari', 28); tg = k.o.get('bilah', .014); z = k.P[:, 2]
    if k.o.get('radial'): z = np.hypot(k.P[:, 0] - cx, k.P[:, 1] - cy)
    u, v = th * n, z / tg; br = np.floor(v); fu, fv = (u % 1) - .5, (v % 1) - .5; atas = np.cos((u + br) * math.pi) ; pr = np.abs(fv) * 2
    hb = np.sqrt(np.clip(1 - pr ** 2.5, 0, 1)); h = hb * (.55 + .45 * atas); ac = _nilai[_h(br.astype(np.int32), (np.floor(u / 2)).astype(np.int32) * 0, br.astype(np.int32) * 0, 91)]
    se = derau(np.stack([th * 40, v * 9, br], 1), 93); nd = fbm(k.P * (8 / k.uk), 3, 95)
    w = k.w * (.80 + .3 * nd)[:, None] * (.80 + .32 * ac)[:, None] * (.40 + .62 * h)[:, None] * (.86 + .28 * se)[:, None]; w, _ = usang(k, w, .3, None, .6)
    return w, k.r + 0 * nd, 0 * nd, h * k.o.get('dalam', .0022)
def p_karet(k):
    nd = fbm(k.P * (14 / k.uk), 4, 97); d = derau(k.P * fr(k, 300 / k.uk), 98); w = k.w * (.8 + .5 * nd)[:, None]; w = campur(w, np.array([.42, .40, .38], F32), halus(nd, .6, .85) * .18); w, t = usang(k, w, .4, None, .4); return w, np.clip(k.r + .1 * (nd - .5), .3, 1), 0 * nd, d * .00004
def p_kopi(k):
    r = np.hypot(k.P[:, 0] - (k.mn + k.mx)[0] / 2, k.P[:, 1] - (k.mn + k.mx)[1] / 2) / ((k.mx - k.mn)[0] / 2); n = fbm(k.P * 60, 3, 99); w = campur(k.w + 0 * k.P, hexa('#8a5a34') + 0 * k.P, halus(r + n * .12, .86, .98)); return w, .12 + 0 * n, 0 * n, 0 * n

# ---- gambar datar: opsi bid = [sumbu u, sumbu v, sisi '+y' dst], kotak = [u0, v0, u1, v1]
def _bidang(k):
    o = k.o; U, V, sisi = o['bid']; f = lambda s: k.P[:, 'xyz'.index(s[-1])] * (-1 if s[0] == '-' else 1); u0, v0, u1, v1 = o['kotak']; i = 'xyz'.index(sisi[-1])
    return (f(U) - u0) / (u1 - u0), (f(V) - v0) / (v1 - v0), halus(k.N[:, i] * (-1 if sisi[0] == '-' else 1), .3, .6), (u1 - u0) / (v1 - v0)
def p_peta(k):   # peta tua khayalan: laut, pulau, garis pantai, kontur, kisi, rute putus-putus. Bukan wilayah nyata, tanpa tulisan
    w, r, m, h = p_kertas(k); u, v, sisi, asp = _bidang(k); q = np.stack([u * 3.1 * asp / 1.6, v * 3.1, 0 * u + 4.2], 1); t = fbm(q, 5, 107) - .30 * (np.hypot((u - .5) * 1.7, (v - .5) * 1.9)) + .02
    pantai = .452; dr = halus(t, pantai - .003, pantai + .003); lt = campur(hexa('#b9cbb4') + 0 * w, hexa('#8fb0ae') + 0 * w, halus(pantai - t, 0, .16)); dt = campur(hexa('#c9b96f') + 0 * w, hexa('#8c7a3e') + 0 * w, halus(t, pantai, pantai + .16))
    g = campur(lt, dt, dr); g = campur(g, hexa('#4a3218') + 0 * w, (1 - halus(np.abs(t - pantai), .004, .010)) * .9)
    kt = np.abs(((t - pantai) / .035 % 1) - .5); g = campur(g, hexa('#6b5228') + 0 * w, halus(kt, .44, .49) * dr * .45); om = np.abs(((pantai - t) / .02 % 1) - .5); g = campur(g, hexa('#5d7f7e') + 0 * w, halus(om, .42, .49) * (1 - dr) * halus(.07 - (pantai - t), 0, .03) * .5)
    ks = np.maximum(halus(np.abs(u * 6 % 1 - .5), .488, .497), halus(np.abs(v * 4 % 1 - .5), .488, .497)); g = campur(g, hexa('#5a4526') + 0 * w, ks * .28)
    J = np.array(k.o.get('rute', [[.14, .3], [.3, .42], [.46, .36], [.62, .55], [.8, .66]]), F32); Q = np.stack([u * asp, v, 0 * u], 1); s, _, d = _jalur(Q, [[a * asp, b, 0] for a, b in J]); g = campur(g, hexa('#b0302a') + 0 * w, (1 - halus(d, .010, .016)) * ((s * 14) % 1 < .6))
    for e, (a, b) in ((0, J[0]), (1, J[-1])):
        dd = np.hypot((u - a) * asp, v - b); g = campur(g, hexa('#b0302a') + 0 * w, (1 - halus(np.abs(dd - .03), .006, .011)) if not e else (1 - halus(np.minimum(np.abs((u - a) * asp - (v - b)), np.abs((u - a) * asp + (v - b))), .007, .012)) * (dd < .045))
    pg = np.minimum(np.minimum(u, 1 - u) * asp, np.minimum(v, 1 - v)); dl = halus(pg, .055, .058); g = campur(w, g, dl * .92); g = campur(g, hexa('#4a3218') + 0 * w, ((1 - halus(np.abs(pg - .055), .003, .006)) + (1 - halus(np.abs(pg - .035), .001, .004))) * .85)
    lip = np.maximum(1 - halus(np.abs(u - .5), .001, .006), 1 - halus(np.abs(v - .5), .001, .008)); g = g * (1 - .14 * lip)[:, None]; g = g * (w / np.maximum(k.w, .01)); return campur(w, np.clip(g, 0, 1), sisi), r, m, h - lip * .0002 * sisi
def p_tulisan(k):   # baris tulisan tangan khayalan (tidak terbaca); opsi baris, kolom, centang
    w, r, m, h = p_kertas(k); u, v, sisi, asp = _bidang(k); nb = k.o.get('baris', 12); x = u * asp * nb; y = (1 - v) * nb; br = np.floor(y).astype(np.int32); fy = y - br - .5
    pj = .62 + .34 * _nilai[_h(br, br * 0, br * 0, 111)]; kata = derau(np.stack([x * .55, br * 7.7, 0 * x], 1), 113) > .28
    tg = np.where(derau(np.stack([x * 2.1, br * 5.1, 0 * x], 1), 116) > .72, 1.7, 1); gl = ((derau(np.stack([x * 6.5, br * 3.3, 0 * x], 1), 115) - .5) * .62 + np.sin(x * 15 + br * 2) * .10) * tg; g = (1 - halus(np.abs(fy - gl) , .035, .105)) * kata; ce = k.o.get('centang')
    k0 = .16 if ce else .08; g = g * (u > k0) * (u < k0 + (1 - k0 - .07) * pj) * (br >= 1) * (br < nb - 1); tin = hexa(k.o.get('tinta', '#2f3a5c')); w = campur(w, tin + 0 * w, g * .9 * sisi)
    if ce:
        dx, dy = (u - .085) * asp * nb, fy; kt = np.maximum(np.abs(dx), np.abs(dy)); ok = (br >= 1) * (br < nb - 1); w = campur(w, hexa('#4a4a4a') + 0 * w, (1 - halus(np.abs(kt - .3), .03, .07)) * ok * sisi)
        ada = _nilai[_h(br, br * 0, br * 0, 117)] < .72; c = np.minimum(np.where(dx < -.05, np.abs(dy - (dx + .05) * 1.1 - .18), 9), np.where((dx >= -.05) & (dx < .38), np.abs(dy + (dx + .05) * 1.5 - .18), 9)); w = campur(w, hexa('#b3322b') + 0 * w, (1 - halus(c, .06, .13)) * ok * ada * (dx > -.28) * sisi)
    ga = (1 - halus(np.abs(fy - .42), .01, .05)) * k.o.get('garis', .25) * sisi; w = campur(w, hexa('#7d94b5') + 0 * w, ga * (br >= 0)); return w, r, m, h
def p_bola(k):   # bola 32 panel: segi lima gelap, jahitan melekuk
    c = (k.mx + k.mn) / 2; d = k.P - c; R = np.linalg.norm(d, axis=1).max(); d = d / np.linalg.norm(d, axis=1)[:, None]; f = (1 + 5 ** .5) / 2
    V = np.array([[0, a, b * f] for a in (-1, 1) for b in (-1, 1)] + [[a, b * f, 0] for a in (-1, 1) for b in (-1, 1)] + [[b * f, 0, a] for a in (-1, 1) for b in (-1, 1)], F32); V /= np.linalg.norm(V[0])
    H = []
    for i in range(12):
        for j in range(i + 1, 12):
            for l in range(j + 1, 12):
                if min(V[i] @ V[j], V[j] @ V[l], V[i] @ V[l]) > .4: q = V[i] + V[j] + V[l]; H.append(q / np.linalg.norm(q))
    ra = np.array([.35, .12, .93]); ra /= np.linalg.norm(ra); A = np.concatenate([V, np.array(H, F32)]) @ _putar(ra, .5).T
    # bidang segi lima lebih jauh dari pusat daripada segi enam pada bola terpancung: bobotnya disamakan supaya sisi panel sama panjang
    b = np.concatenate([np.full(12, 1 / 2.327), np.full(20, 1 / 2.267)]).astype(F32); s = (d @ A.T.astype(F32)) * b * 2.267; o = np.sort(s, 1); g = o[:, -1] - o[:, -2]; gelap = np.argmax(s, 1) < 12; ids = np.argmax(s, 1)
    jh = halus(g, .004, .022); nd = fbm(k.P * 40, 4, 121); d1, d2, _ = sel(k.P / .0016, 123); bt = halus(d2 - d1, .02, .25)
    w = np.where(gelap[:, None], hexa('#26241f'), hexa(k.o.get('terang', '#e9dfc6'))) * (.86 + .22 * nd)[:, None] * (.94 + .1 * _nilai[ids])[:, None] * (.94 + .06 * bt)[:, None]
    ku = halus(fbm(k.P * 22, 4, 125), .56, .74); w = campur(w, hexa('#8b6a42') + 0 * w, ku * .45); w = campur(w, hexa('#3a2a1a') + 0 * w, (1 - halus(g, .002, .010)) * .9); w = campur(w, w * .72, (1 - halus(g, .010, .05)) * .45)
    return w, .55 + .2 * nd, 0 * nd, jh * .0016 + bt * .00005
def _putar(a, t):
    x, y, z = a; c, s = math.cos(t), math.sin(t); C = 1 - c; return np.array([[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]])
def p_helai(k):   # helai bulu unggas; opsi poros = titik tangkai [[x,y,z]…]; barbula miring dari tangkai ke tepi
    s, th, d = _jalur(k.P, k.o['poros']); pj = s.max(); sisi = np.sign(np.sin(th) + 1e-6) if k.o.get('dua') else np.sign(k.P[:, 1] - np.interp(k.P[:, 2], [p[2] for p in k.o['poros']], [p[1] for p in k.o['poros']]))
    a = (s - d * 1.15) / pj * 46; f = np.abs((a % 1) - .5) * 2; n = derau(np.stack([a * 1.0, d * 60, sisi], 1), 131); big = derau(np.stack([a * .11, d * 6, sisi * 3], 1), 133); w = k.w * (.80 + .24 * halus(1 - f, 0, .8))[:, None] * (.88 + .2 * n)[:, None]
    uj = hexa(k.o.get('ujung', '#8d97a6')); w = campur(w, uj * (.7 + .5 * n)[:, None], halus(d / max(d.max(), 1e-6) + big * .35, .62, 1.05) * .55 + halus(s / pj, .72, 1) * .3); w, _ = usang(k, w, .25, None, .4); return w, .85 + 0 * n, 0 * n, (1 - f) * .0004
def p_unggas(k):   # bulu badan unggas bertumpuk seperti genteng; opsi arah ('+y' = ujung bulu ke +y), baris, lebar, zona [[sumbu, dari, ke, warna]…], pita [[posisi, setengah lebar]…] + warnapita, kilau (leher berkilap hijau-ungu)
    ar = k.o.get('arah', '+y'); i = 'xyz'.index(ar[1]); tanda = -1. if ar[0] == '-' else 1.; a = k.P[:, i] * tanda; j, l = [q for q in range(3) if q != i]; c = (k.mx + k.mn) / 2
    if ar[1] == 'z': c = c.copy(); c[1] = np.interp(k.P[:, 2], *k.o['tengah']) if 'tengah' in k.o else c[1]
    d = k.mx - k.mn; datarkah = d[2] < .3 * max(d[0], d[1]) or min(d) < .3 * sorted(d)[1]   # sayap: menyamping di bidangnya; badan: keliling
    s = np.linalg.norm(k.P[:, [j, l]] - c[[j, l]], axis=1); lb = k.o.get('lebar', .008); br = k.o.get('baris', .008)
    if datarkah: m = j if d[j] > d[l] else l; u = k.P[:, m] / lb
    else: rr = max(float(np.median(s)), 1e-4); n0 = max(8, round(2 * math.pi * rr / lb)); u = np.arctan2(k.P[:, l] - c[l], k.P[:, j] - c[j]) / (2 * math.pi) * n0
    v = a / br + .5 * (derau(k.P / (br * 3.2), 401) - .5) + .7 * (derau(k.P / (br * 1.15), 415) - .5); u = u + .30 * (derau(k.P / (lb * 3.5), 403) - .5)
    h = np.zeros(len(a), F32); uj = h.copy(); idn = h.copy(); tk = h.copy(); isi = np.zeros(len(a), bool)
    for q in (1, 0, -1):   # bulu yang pangkalnya lebih depan menutupi yang di belakangnya: baris terdepan yang masih menjangkau titik ini menang
        b = np.floor(v) - q; kl = np.floor(u + .5 * (b % 2)); x = (u + .5 * (b % 2)) - kl - .5; y = (v - b) / 1.9; ac = _nilai[_h(kl.astype(np.int32), b.astype(np.int32), 0 * b.astype(np.int32), 405)]
        dl = (np.abs(x) < .72 * np.sqrt(np.clip(1 - np.clip((y - .42) / .58, 0, 1) ** 2, 0, 1))) & (y >= 0) & (y < 1) & ~isi
        h[dl] = (1 - y[dl]) * .3 + .7 * y[dl] * (1 - (x[dl] * 1.3) ** 2); uj[dl] = np.maximum(y[dl], np.abs(x[dl]) * 1.25); idn[dl] = ac[dl]; tk[dl] = np.abs(x[dl]); isi |= dl
    sr = derau(np.stack([u * 9, v * 2.2 + tk * 9, idn * 9], 1), 407); nd = fbm(k.P * (9 / k.uk), 4, 409); w = np.repeat(k.w[:1], len(a), 0) if k.w.ndim > 1 else np.repeat(k.w[None], len(a), 0)
    for sb, z0, z1, wr in k.o.get('zona', []): t = np.clip((k.P[:, 'xyz'.index(sb)] + (nd - .5) * abs(z1 - z0) * .9 - z0) / (z1 - z0), 0, 1); w = campur(w, hexa(wr) + 0 * w, t * t * (3 - 2 * t))
    for ps, st in k.o.get('pita', []): t = 1 - halus(np.abs(a - ps * tanda + (nd - .5) * .006 + (idn - .5) * .004), st * .8, st * 1.25); w = campur(w, hexa(k.o.get('warnapita', '#23262c')) + 0 * w, t * .94)
    if k.o.get('kilau'): f = derau(np.stack([u * .5, v * .5, idn * 3], 1), 411); w = campur(w, w * np.array([1.25, .86, 1.28], F32), halus(f, .55, .8) * .55)
    w = w * (.86 + .22 * idn)[:, None] * (.92 + .16 * sr)[:, None] * (.92 + .16 * nd)[:, None]; w = campur(w, w * 1.16 + .02, halus(uj, .62, .90) * (1 - halus(uj, .93, 1)) * .6); w = campur(w, w * .66, halus(uj, .88, 1.0) * .55); w = campur(w, w * .74, (1 - halus(h, .0, .22)) * .5)
    w, _ = usang(k, w, .12, None, .45); return np.clip(w, 0, 1), np.clip(k.r - (.12 * idn if k.o.get('kilau') else 0) + .06 * (sr - .5), .2, 1), 0 * nd, h * .00055
def p_pamor(k):   # bilah keris: baja gelap berlapis nikel (garis pamor mengikuti panjang bilah)
    a, b, c = sumbu(k); u = k.uk; g = fbm(np.stack([a * 9 / u, b * 26 / u, c * 26 / u], 1), 4, 141); x = b / u * 40 + g * 6.5 + np.sin(a / u * 24) * .6; f = np.abs((x % 1) - .5) * 2; ln = halus(f, .50, .92) * halus(fbm(np.stack([a * 16 / u, b * 9 / u, c * 9 / u], 1), 3, 143), .30, .55)
    w = campur(k.w * (.7 + .5 * g)[:, None], hexa('#b9b6aa') + 0 * k.P, ln * .62); w, t = usang(k, w, .8, np.array([.86, .85, .80], F32), .5); return w, .48 - .16 * ln, .55 + .2 * ln, ln * .0002
def p_api(k):
    z = (k.P[:, 2] - k.mn[2]) / (k.mx - k.mn)[2]; return campur(hexa('#ff8a2a') + 0 * k.P, hexa('#ffe9a0') + 0 * k.P, 1 - z), .6 + 0 * z, 0 * z, 0 * z
def p_belang(k):   # kain/anyaman bergaris; opsi garis = [[z, setengah lebar], …], warna2
    f = p_anyam if k.o.get('dasar_pola') == 'anyam' else p_kain; w0 = k.w; m = np.zeros(len(k.P), F32)
    for z, hw in k.o['garis']: m = np.maximum(m, 1 - halus(np.abs(k.P[:, 2] + k.o.get('miring', 0) * k.P[:, 0] - z), hw - .0012, hw + .0012))
    a = f(k); k.w = hexa(k.o['warna2']); b = f(k); k.w = w0; return campur(a[0], b[0], m), a[1], a[2], a[3]
def p_permen(k):   # pusaran dua warna di muka datar (sumbu y)
    c = (k.mx + k.mn) / 2; x, z = k.P[:, 0] - c[0], k.P[:, 2] - c[2]; r = np.hypot(x, z) / ((k.mx - k.mn)[0] / 2); s = np.sin(np.arctan2(z, x) * k.o.get('lengan', 2) - r * 7.5); m = halus(s, -.12, .12); nd = fbm(k.P * 30, 3, 151)
    w = campur(k.w + 0 * k.P, hexa(k.o['warna2']) + 0 * k.P, m) * (.93 + .1 * nd)[:, None]; w, _ = usang(k, w, .3, None, .3); return w, .18 + .08 * nd, 0 * nd, np.abs(s) ** .4 * .0008
def p_panel(k):   # kulit pesawat: garis panel, paku keling, noda oli & asap
    """opsi: jarak (petak panel), perut = [warna, tinggi z atau null (null = menurut arah permukaan)], jelaga [[x, y, z, lebar, panjang]], garis [[sisi, u0, v0, u1, v1, tebal]] sisi 'z+' 'z-' (bidang x,y) | 'x' (bidang y,z)"""
    j = k.o.get('jarak', 1.1); pr = k.o.get('perut'); mp = None
    if pr:
        n = fbm(k.P * .9, 4, 163); mp = 1 - (halus(k.P[:, 2] + (n - .5) * .5, pr[1] - .05, pr[1] + .05) if pr[1] is not None else halus(k.N[:, 2], -.12, .02)); w0 = k.w; k.w = campur(k.w + 0 * k.P, hexa(pr[0]) + 0 * k.P, mp)
    w, r, m, h = p_cat(k); a, b = datar(k); g = 0 * a; t = max(.011, 1.1 * k.tx); jb = j * .8
    if k.o.get('bulat'): cx, cz, nb = k.o['bulat']; a = k.P[:, 1]; dx, dz = k.P[:, 0] - cx, k.P[:, 2] - cz; jb = 2 * math.pi * float(np.median(np.hypot(dx, dz))) / nb; b = np.arctan2(dz, dx) / (2 * math.pi) * nb * jb   # bulat = [x, z, jumlah petak]: badan bundar, petak melingkar
    def garis(d, z=1.): return 1 - halus(d, t * .5 * z, t * 1.15 * z)
    for q, s in ((a, j), (b, jb)): g = np.maximum(g, garis(np.abs(((q / s + .5) % 1) - .5) * s))
    pk = 0 * a
    for q, q2, s in ((a, b, j), (b, a, jb)):
        e = np.abs(((q / s + .5) % 1) - .5) * s; pk = np.maximum(pk, 1 - halus(np.hypot(e - .075, (((q2 / .13) % 1) - .5) * .13), t * .55, t * 1.1))
    G = 0 * a
    for sisi, u0, v0, u1, v1, z in k.o.get('garis', []):
        X, Y = (k.P[:, 1], k.P[:, 2]) if sisi == 'x' else (k.P[:, 0], k.P[:, 1]); N = np.abs(k.N[:, 0]) if sisi == 'x' else k.N[:, 2] * (1 if sisi == 'z+' else -1); dx, dy = u1 - u0, v1 - v0; q = np.clip(((X - u0) * dx + (Y - v0) * dy) / (dx * dx + dy * dy), 0, 1); G = np.maximum(G, garis(np.hypot(X - u0 - q * dx, Y - v0 - q * dy), z) * (N > .35))
    ar = derau(np.stack([k.P[:, 0] * 3.2, k.P[:, 1] * .35, k.P[:, 2] * 3.2], 1), 161); w = w * (.88 + .24 * ar)[:, None]; w = campur(w, w * .52, g * .55); w = campur(w, w * 1.25, pk * .4); w = campur(w, w * .30, G * .85)
    for x0, y0, z0, lb, pj in k.o.get('jelaga', []):
        dy = k.P[:, 1] - y0; d = np.hypot((k.P[:, 0] - x0), (k.P[:, 2] - z0) * .8) / (lb * (1 + np.clip(dy, 0, None) / pj * .8)); s = (1 - halus(d, .2, 1)) * halus(dy, -.1, .3) * (1 - halus(dy, pj * .3, pj)); w = campur(w, hexa('#1c1a17') + 0 * w, s * (.5 + .5 * ar) * .8)
    return np.clip(w, 0, 1), np.clip(r + .12 * ar - .06, 0, 1), m, h - np.maximum(g, G) * .004 + pk * .002
def _dekat(k):   # pusat butir terdekat: (indeks, vektor, jarak)
    C = np.array(k.o['pusat'], F32); b = np.full(len(k.P), 1e9, F32); i = np.zeros(len(k.P), int)
    for j, c in enumerate(C): d = np.linalg.norm(k.P - c, axis=1); m = d < b; b[m] = d[m]; i[m] = j
    return i, k.P - C[i], b
def p_buah(k):   # buah bulat: semburat, bintik, alur dari tangkai
    i, d, r = _dekat(k); R = k.o.get('r', .03); id = i.astype(np.int32); ac = _nilai[_h(id, id * 0, id * 0, 181)]; nd = fbm(k.P * (1.6 / R), 4, 183); th = np.arctan2(d[:, 1], d[:, 0]) + ac * 6; z = d[:, 2] / R
    w = k.w * (.80 + .32 * nd)[:, None] * (.88 + .24 * ac)[:, None]; w = campur(w, hexa(k.o.get('semburat', '#c8702a')) + 0 * w, halus(np.sin(th) * .5 + nd * .8, .45, 1.0) * .5); w = campur(w, hexa('#8c8f3a') + 0 * w, halus(z, .45, .95) * .4)
    al = 1 - halus(np.abs(np.sin(th * .5)), .02, .10); w = campur(w, w * .68, al * .5); bt = halus(derau(k.P * (14 / R), 185), .74, .84); w = campur(w, hexa('#6b3d1c') + 0 * w, bt * .4)
    q = np.hypot(d[:, 0], d[:, 1]) / R; pg = (1 - halus(q, .10, .20)) * (z > .5); w = campur(w, hexa(k.o.get('tangkai', '#4a3118')) + 0 * w, pg * .9); w, _ = usang(k, w, .4, None, .65); return w, .42 + .2 * nd, 0 * nd, -al * .0006 - pg * .001
def _alur(k, f, s):   # guratan bercabang di biji: nilai 0..1, 1 = di punggung guratan
    i, d, r = _dekat(k); R = k.o.get('r', .025); id = i.astype(np.int32); ac = _nilai[_h(id, id * 0, id * 0, 187)]; q = np.stack([d[:, 0] / R + ac * 9, d[:, 1] / R + ac * 5, d[:, 2] / R], 1); return ac, np.abs(fbm(q * f, 4, s) - .5) * 2
def p_biji(k):   # biji pala: cokelat berkerut halus
    ac, g = _alur(k, 3.4, 189); al = 1 - halus(g, .02, .22); nd = fbm(k.P * 60, 4, 191); w = k.w * (.62 + .5 * nd)[:, None] * (.78 + .44 * ac)[:, None]; w = campur(w, w * .45, al * .8); w = campur(w, hexa('#c39a68') + 0 * w, halus(nd, .55, .8) * .35); w, _ = usang(k, w, .4, None, .7); return w, .72 + .1 * nd, 0 * nd, -al * .0011
def p_fuli(k):   # biji terbungkus fuli merah: jaring merah di atas cangkang gelap mengilap
    ac, g = _alur(k, 2.1, 193); j = 1 - halus(g, .20, .30); nd = fbm(k.P * 70, 4, 195); a = hexa('#3a1d10') * (.8 + .4 * nd)[:, None]; b = hexa('#c2301c') * (.68 + .55 * nd)[:, None]; w = campur(a, b, j); w, _ = usang(k, w, .35, None, .6); return w, .30 + .3 * j, 0 * nd, j * .0014
def p_daun(k):   # daun: tulang tengah & tulang samping memakai sumbu panjang tiap keping
    a, b, c = sumbu(k); q = (k.mx - k.mn); nd = fbm(k.P * (30 / max(.2, q.max() * 4)), 4, 197); s = max(q.max(), 1e-6); u = np.abs(b - b.mean()) / s; f = np.abs((((a / s) - u * .9) * 11 % 1) - .5) * 2; tl = halus(f, .86, .97) * .5; w = k.w * (.72 + .5 * nd)[:, None]; w = campur(w, np.clip(w * 1.45 + .04, 0, 1), tl); w = campur(w, hexa('#a8a04a') + 0 * w, halus(nd, .6, .85) * .35); w, _ = usang(k, w, .4, None, .6); return w, .55 + .15 * nd, 0 * nd, tl * .0004
def p_nyiru(k):   # anyaman datar bilah bambu lebar (kepar) dilihat dari atas
    s = k.o.get('benang', .012); r2 = math.sqrt(.5); a, b = (k.P[:, 0] + k.P[:, 1]) * r2 / s, (k.P[:, 0] - k.P[:, 1]) * r2 / s; ia, ib = np.floor(a), np.floor(b); atas = ((ia + ib) % 4) < 2; f = np.where(atas, a % 1, b % 1) - .5; l = np.where(atas, b, a); idx = np.where(atas, ia, ib + 97).astype(np.int32); ac = _nilai[_h(idx, idx * 0, idx * 0, 199)]
    bh = np.sqrt(np.clip(1 - (np.abs(f) * 2) ** 4, 0, 1)); se = derau(np.stack([f * 9 + idx, l * .5, idx], 1), 201); nd = fbm(k.P * 9, 4, 203); w = k.w * (.78 + .3 * nd)[:, None] * (.78 + .36 * ac)[:, None] * (.42 + .6 * bh)[:, None] * (.86 + .26 * se)[:, None]; w = campur(w, hexa('#7d5a2c') + 0 * w, halus(nd, .56, .8) * .4); w, _ = usang(k, w, .3, None, .7); return w, .62 + .1 * nd, 0 * nd, bh * .0011
def p_roti(k):   # roti panjang: kerak panggang + sayatan miring
    a, b, c = sumbu(k); nd = fbm(k.P * 28, 4, 205); hl = derau(k.P * 420, 207); s = np.abs((((a + c * .55) / .040) % 1) - .5) * 2; sy = (1 - halus(s, .10, .26)) * halus(k.N[:, 1], .05, .5); w = campur(hexa('#c98a45') + 0 * k.P, hexa('#8a4d20') + 0 * k.P, halus(nd + .25 * s, .42, .80)); w = campur(w, hexa('#efd7a2') + 0 * w, sy * .85) * (.88 + .2 * hl)[:, None]; w = campur(w, hexa('#f6ead0') + 0 * w, halus(derau(k.P * 90, 209), .70, .85) * .3); return w, .8 + 0 * nd, 0 * nd, -sy * .0016 + nd * .0004
def p_gabus(k):
    d1, d2, idn = sel(k.P / .0042, 211); nd = fbm(k.P * 40, 4, 213); g = halus(d2 - d1, .02, .16); pr = halus(derau(k.P * 330, 215), .74, .84); w = k.w * (.72 + .5 * idn)[:, None] * (.74 + .26 * g)[:, None] * (.85 + .3 * nd)[:, None]; w = campur(w, hexa('#4a2f18') + 0 * w, pr * .7); w, _ = usang(k, w, .4, None, .6); return w, .88 + 0 * nd, 0 * nd, g * .0002 - pr * .0004
def p_rambut(k):   # rumpun bulu kuas; opsi cat = warna di ujung, batas = tinggi mulai kena cat
    th = np.arctan2(k.P[:, 1], k.P[:, 0]); z = k.P[:, 2]; n = derau(np.stack([np.cos(th) * 16, np.sin(th) * 16, z * 22], 1), 217); n2 = derau(np.stack([np.cos(th) * 42, np.sin(th) * 42, z * 34], 1), 219); g = n * .6 + n2 * .4; w = k.w * (.45 + 1.05 * g)[:, None]; r = .8 + 0 * g; h = g * .0012
    if k.o.get('cat'): m = halus(z + (n - .5) * .024, k.o['batas'] - .002, k.o['batas'] + .002); w = campur(w, hexa(k.o['cat']) * (.75 + .5 * g)[:, None], m); r = r - .5 * m; h = h * (1 - .5 * m) + m * .0003
    return np.clip(w, 0, 1), r, 0 * g, h
def p_palet(k):   # kayu bekas noda cat; opsi noda = [[x, y, jari-jari, warna], …]
    w, r, m, h = p_kayu(k); n = fbm(k.P * 42, 4, 221); atas = halus(k.N[:, 2], .3, .7)
    for x, y, q, c in k.o['noda']: d = np.hypot(k.P[:, 0] - x, k.P[:, 1] - y) / q; s = (1 - halus(d + (n - .5) * 1.3, .72, .86)) * atas; w = campur(w, hexa(c) * (.72 + .5 * n)[:, None], s * .82); r = r * (1 - .3 * s); h = h + s * .0002
    return w, r, m, h
def p_gabah(k):   # bulir padi: guratan memanjang + pangkal gelap
    n = derau(k.P * 900, 223); nd = fbm(k.P * 60, 3, 225); w = k.w * (.70 + .5 * nd)[:, None] * (.82 + .3 * n)[:, None]; w = campur(w, hexa('#8f6a24') + 0 * w, halus(nd, .55, .8) * .5); w, _ = usang(k, w, .3, None, .75); return w, .7 + 0 * n, 0 * n, n * .0002
def p_seng(k):   # seng berlapis: kembang kristal abu + bercak karat di sudut
    d1, d2, idn = sel(k.P / .021, 227); nd = fbm(k.P * (9 / k.uk), 4, 229); g = derau(k.P * (90 / k.uk), 231); w = hexa('#a3adb2') * (.80 + .24 * idn)[:, None] * (.84 + .3 * nd)[:, None]; k.o = {**k.o, 'karat': k.o.get('karat', .3)}; m = halus(fbm(k.P * (15 / k.uk), 4, 233) + (1 - k.dekat) * .4, .66, .86); w = campur(w, hexa('#7f4d2b') * (.7 + .6 * g)[:, None], m * .75); w, t = usang(k, w, .6, np.array([.78, .81, .83], F32), .6); return w, np.clip(.36 + .22 * idn + .35 * m, .15, 1), .62 * (1 - .8 * m), -m * .0002
def p_polos(k):
    nd = fbm(k.P * (10 / k.uk), 3, 171); w = k.w * (.95 + .1 * nd)[:, None]; w, _ = usang(k, w, .3, None, .4); return w, k.r + 0 * nd, k.m + 0 * nd, 0 * nd
def p_polimer(k):   # plastik senjata: butir halus, goresan tipis, tepi mengilap karena sering dipegang; opsi gelap = pengali warna
    u = k.uk; nd = fbm(k.P * (11 / u), 4, 101); b = derau(k.P * fr(k, 900 / u), 103); a, p, q = sumbu(k); gor = halus(derau(np.stack([a * 22 / u + p * 50 / u, p * fr(k, 260 / u) - a * 16 / u, q * fr(k, 260 / u)], 1), 107), .87, .95) * halus(nd, .48, .7)
    w = k.w * k.o.get('gelap', .74); w = w * (.86 + .26 * nd)[:, None] * (.95 + .1 * b)[:, None]; w = campur(w, np.clip(w * 1.35 + .05, 0, 1), gor * .5); w, t = usang(k, w, .55, np.clip(w * 1.3 + .05, 0, 1), .55)
    return w, np.clip(k.r * (.90 + .16 * nd) - .20 * t + .05 * (b - .5), .3, 1), 0 * nd, (b - .5) * .00006 - gor * .00005
# ---- bahan medan & bangunan (aset perang): ukuran pola dalam meter nyata
def p_papan(k):   # papan luar ruang: serat kayu + abu cuaca + retak memanjang
    w, r, m, h = p_kayu(k); a, b, c = sumbu(k); nd = fbm(k.P * 3.1 + k.acak * 9, 4, 241); abu = halus(nd, .42, .75) * .45
    w = campur(w, np.array([.50, .47, .42], F32) * (w.mean(1, keepdims=True) * 1.6 + .25), abu); rt = halus(derau(np.stack([a * 2.2 + k.acak * 7, b * fr(k, 120), c * fr(k, 120)], 1), 243), .80, .88) * halus(nd, .4, .6)
    return campur(w, w * .32, rt * .8), np.clip(r + .1 * abu, 0, 1), m, h - rt * .0012
def p_batu(k):
    q = k.P + k.acak * 11; nd = fbm(q * 5, 5, 245); b = fbm(q * 28, 4, 247); d1, d2, idn = sel(q * 38, 249); w = k.w * (.70 + .55 * nd)[:, None] * (.82 + .32 * b)[:, None]
    w = campur(w, w * np.array([1.12, 1.03, .88], F32), halus(b, .5, .75) * .6); pr = halus(derau(q * fr(k, 210), 251), .74, .86); w = campur(w, w * .55, pr * .6); lm = halus(fbm(q * 3.3, 4, 253) + (1 - k.dekat) * .25 + .12 * k.Nw[:, 2], .60, .80); w = campur(w, hexa('#6d7446') * (.6 + .7 * b)[:, None], lm * .45)
    w, t = usang(k, w, .5, None, .75); return w, np.clip(k.r + 0 * nd, 0, 1), 0 * nd, (nd - .5) * .010 + (b - .5) * .006 - pr * .0012
def p_bata(k):   # tembok bata bersusun; keping lepas (sisi terpanjang < 0,4 m) tanpa adukan
    a, b = datar(k); q = k.P + k.acak * 5; n = fbm(q * 22, 4, 255); hl = derau(q * fr(k, 260), 257); kecil = (k.mx - k.mn).max() < .4; sk = k.o.get('skala', 1); pj, tg = .235 * sk, .077 * sk   # opsi skala: susunan bata dibesarkan untuk gedung yang hanya dilihat dari jauh
    if kecil: g = 0 * a; ac = np.full(len(a), k.acak, F32)
    else:
        a2, b2 = a + (n - .5) * .006, b + (n - .5) * .005; br = np.floor(b2 / tg); u = a2 / pj + .5 * (br % 2); kl = np.floor(u); e = np.minimum(np.abs((u % 1) - np.round(u % 1)) * pj, np.abs((b2 / tg % 1) - np.round(b2 / tg % 1)) * tg); lb = max(.0050 * sk, .6 * k.tx); g = 1 - halus(e, lb * .8, lb * 1.4); ac = _nilai[_h(kl.astype(np.int32), br.astype(np.int32), br.astype(np.int32) * 0, 259)]
    w = k.w * (.66 + .5 * ac)[:, None] * (.78 + .34 * n)[:, None] * (.9 + .2 * hl)[:, None]; w = campur(w, w * np.array([.62, .55, .56], F32), (ac > .84) * .7); w = campur(w, hexa('#a89a86') * (.70 + .5 * n)[:, None], g * .92); jl = halus(fbm(k.P * 1.7, 4, 261), .52, .74); w = campur(w, w * .45, jl * .5); w, t = usang(k, w, .4, None, .7)
    return w, .9 + 0 * n, 0 * n, -g * .006 + (n - .5) * .003
def p_plester(k):
    q = k.P; nd = fbm(q * 1.9, 5, 263); n = fbm(q * 24, 4, 265); al = derau(np.stack([q[:, 0] * 9, q[:, 1] * 9, q[:, 2] * .8], 1), 267); rt = np.abs(fbm(q * 2.6, 4, 269) - .5) * 2; rk = (1 - halus(rt, .004, .018)) * halus(nd, .45, .6)
    w = k.w * (.80 + .32 * nd)[:, None] * (.92 + .14 * n)[:, None]; w = campur(w, w * np.array([.62, .55, .46], F32), halus(al * .6 + (1 - nd) * .6, .55, .85) * .55); w = campur(w, w * .35, rk * .8); w, t = usang(k, w, .35, None, .75); return w, .92 + 0 * nd, 0 * nd, (n - .5) * .0025 - rk * .002
def p_beton(k):   # bekas papan cetakan, pori, rembesan
    a, b = datar(k); nd = fbm(k.P * 1.6, 5, 271); n = fbm(k.P * 20, 4, 273); l = np.abs((b / .22 % 1) - .5) * 2; tegak = np.abs(k.N[:, 2]) < .5; ln = halus(l, 1 - max(.05, 2.5 * k.tx / .22), 1) * tegak; pr = halus(derau(k.P * fr(k, 95), 275), .83, .90); al = derau(np.stack([k.P[:, 0] * 8, k.P[:, 1] * 8, k.P[:, 2] * .7], 1), 277)
    w = k.w * (.76 + .34 * nd)[:, None] * (.88 + .22 * n)[:, None]; w = campur(w, w * .60, ln * .6); w = campur(w, w * .45, pr * .7); w = campur(w, w * np.array([.55, .48, .40], F32), halus(al * .7 + (1 - nd) * .5, .62, .88) * .6 * tegak); w, t = usang(k, w, .45, None, .75); return w, .9 + 0 * nd, 0 * nd, (n - .5) * .003 - ln * .003 - pr * .003
def p_tanah(k):
    nd = fbm(k.P * 1.7, 5, 279); n = fbm(k.P * 17, 4, 281); d1, d2, idn = sel(k.P * 19, 283); kr = (1 - halus(d1, .16, .30)) * (idn > .55); hl = derau(k.P * fr(k, 190), 285)
    w = k.w * (.62 + .45 * nd)[:, None] * (.70 + .5 * n)[:, None] * (.86 + .28 * hl)[:, None]; w = campur(w, w * np.array([.55, .52, .50], F32), halus(nd, .5, .72) * .5); w = campur(w, hexa('#93866f') * (.6 + .7 * idn)[:, None], kr * .7); w, t = usang(k, w, .1, None, .6); return w, .97 + 0 * nd, 0 * nd, (n - .5) * .022 + kr * .010 + (hl - .5) * .003
def p_karung(k):
    t = _tenun(k, max(.0055, 3.2 * k.tx)); q = k.P + k.acak * 9; nd = fbm(q * 3.4, 4, 287); n = fbm(q * 22, 3, 289); w = k.w * (.70 + .44 * nd)[:, None] * (.72 + .34 * t)[:, None] * (.90 + .2 * n)[:, None] * (.90 + .2 * k.acak); w = campur(w, w * np.array([.60, .50, .40], F32), halus(nd, .50, .75) * .55); w, _ = usang(k, w, .35, None, .85); return w, .96 + 0 * nd, 0 * nd, t * .0012 + (n - .5) * .006
def p_genteng(k):
    q = k.P + k.acak * 9; nd = fbm(q * 4, 4, 291); n = fbm(q * 30, 4, 293); w = k.w * (.74 + .4 * nd)[:, None] * (.80 + .36 * n)[:, None] * (.90 + .24 * k.acak); w = campur(w, hexa('#4c4a38') * (.6 + .8 * n)[:, None], halus(nd + (1 - k.dekat) * .15, .56, .80) * .45); w, t = usang(k, w, .7, None, .55); return w, .88 + 0 * nd, 0 * nd, (n - .5) * .003
def p_karat(k):
    q = k.P + k.acak * 3; nd = fbm(q * 3.2, 5, 295); n = fbm(q * 26, 4, 297); hl = derau(q * fr(k, 240), 299); w = campur(hexa('#4a2a1c') + 0 * q, hexa('#a4562a') + 0 * q, halus(nd * .55 + n * .45, .34, .64)); w = campur(w, hexa('#c98246') + 0 * q, halus(n, .60, .78) * (.3 if k.bs else .6)); w = campur(w, k.w * (.62 + .7 * nd)[:, None], .5) if k.bs else w; w = w * (.6 + .4 * k.w / max(.05, k.w.max())); w = campur(w, np.repeat(w.mean(1, keepdims=True), 3, 1), .25) if k.bs else w; w = w * (.80 + .36 * hl)[:, None]; w, t = usang(k, w, .3, None, .7); return w, .92 - .1 * nd, .12 * (1 - n), (n - .5) * .004 + (hl - .5) * .0008
def p_rumput(k):
    nd = fbm(k.P * 9 + k.acak * 5, 3, 301); z = (k.P[:, 2] - k.mn[2]) / max(1e-6, (k.mx - k.mn)[2]); n = derau(np.stack([k.P[:, 0] * 160, k.P[:, 1] * 160, k.P[:, 2] * 14], 1), 303); w = k.w * (.55 + .60 * z)[:, None] * (.75 + .45 * n)[:, None]; w = campur(w, hexa('#b5a05a') + 0 * w, halus(nd, .5, .8) * .4); return np.clip(w, 0, 1), .9 + 0 * nd, 0 * nd, n * .0008
def p_medan(k):   # tanah luas (landasan, pantai, ladang): bercak besar dan kecil, warna kedua, jejak; opsi warna2, skala (m), jejak [arah x|y], halus
    s = max(k.o.get('skala', 8), 8 * k.tx); q = k.P / s; a = fbm(q * 1.0, 5, 401); b = fbm(q * 6.3, 4, 403); c = fbm(k.P * min(24, .3 / k.tx), 3, 405)
    w2 = hexa(k.o['warna2']) if 'warna2' in k.o else k.w * np.array([.72, .70, .66], F32)
    w = campur(k.w, w2 + 0 * k.w, halus(a * .65 + b * .35, .40, .62)); w = w * (.86 + .28 * b)[:, None] * (.84 + .32 * c)[:, None]
    if 'jejak' in k.o:
        i, j = (0, 1) if k.o['jejak'] == 'y' else (1, 0); g = derau(np.stack([k.P[:, i] / max(.45, 3 * k.tx), k.P[:, j] / (s * 5), 0 * a], 1), 407); w = w * (.86 + .28 * halus(g, .3, .75))[:, None]
    c0 = halus(1 - k.dekat, .15, .8) * .5; w = campur(w, w * np.array([.45, .42, .38], F32), c0)
    return np.clip(w, 0, 1), np.clip(k.r + .1 * (b - .5), 0, 1), 0 * a, ((b - .5) * .05 + (c - .5) * .025) * min(1, s / 8)
def p_tajuk(k):   # daun rimbun: gumpal bertumpuk, puncak terang, sela gelap; opsi skala = lebar gumpal (m), warna2 = daun muda
    s = max(k.o.get('skala', .35), 5 * k.tx); g = k.P + (fbm(k.P / s * .7, 3, 411)[:, None] - .5) * s * 1.2; d1, d2, idn = sel(g / s, 413); e1, e2, idm = sel(g / (s * .37), 415)
    nd = fbm(k.P / (s * 9), 4, 417); w2 = hexa(k.o['warna2']) if 'warna2' in k.o else np.clip(k.w * 1.35 + np.array([.03, .04, 0], F32), 0, 1)
    t = np.clip((1 - d1) * .75 + (1 - e1) * .35, 0, 1); w = campur(k.w, w2 + 0 * k.w, np.clip(.55 * idn + .5 * nd - .15, 0, 1)); w = w * (.22 + 1.1 * halus(t, .25, .9))[:, None] * (.86 + .28 * idm)[:, None]
    w = campur(w, w * .35, halus(1 - k.dekat, .1, .8) * .7); return np.clip(w, 0, 1), .88 + 0 * nd, 0 * nd, (t - .5) * .30 * s
def p_foto(k):   # gambar dari berkas (buatan sendiri) di muka datar; opsi berkas (dari akar repo), sumbu ['x','y'], kotak [x0, y0, x1, y1]
    im = np.asarray(Image.open(os.path.join(AKAR, k.o['berkas'])).convert('RGB'), F32) / 255; i, j = ['xyz'.index(q) for q in k.o.get('sumbu', ['x', 'y'])]; x0, y0, x1, y1 = k.o['kotak']
    u = np.clip((k.P[:, i] - x0) / (x1 - x0), 0, 1) * (im.shape[1] - 1); v = np.clip(1 - (k.P[:, j] - y0) / (y1 - y0), 0, 1) * (im.shape[0] - 1); a, b = u.astype(int), v.astype(int); a1, b1 = np.minimum(a + 1, im.shape[1] - 1), np.minimum(b + 1, im.shape[0] - 1); fu, fv = (u - a)[:, None], (v - b)[:, None]
    w = (im[b, a] * (1 - fu) + im[b, a1] * fu) * (1 - fv) + (im[b1, a] * (1 - fu) + im[b1, a1] * fu) * fv; nd = fbm(k.P * (9 / k.uk), 3, 421)
    return np.clip(w * (.94 + .1 * nd)[:, None], 0, 1), k.r + 0 * nd, 0 * nd, 0 * nd
def lumpur(k, w, r, h, dasar_z, kuat):   # debu jalan di bagian bawah + debu tipis di permukaan atas
    n = fbm(k.Pw * 7, 4, 305); n2 = fbm(k.Pw * 30, 3, 307); z = k.Pw[:, 2] - dasar_z; m = np.clip((1 - halus(z + (n - .5) * .7, .05, .85)) * (.35 + .9 * n2) * kuat + halus(k.Nw[:, 2], .6, 1) * halus(n, .45, .8) * .28 * kuat, 0, .85); return campur(w, hexa('#8d7655') * (.65 + .6 * n2)[:, None], m), np.clip(r + .25 * m, 0, 1), h + m * .0006 * n2

# ---- alutsista besar (kit-alut-*): pola mengikuti ukuran texel, supaya kapal 300 m pun tidak berbintik seperti semen
def _petak(a, b, j, l, geser=.5):
    """petak pelat bersusun: jarak ke sambungan + angka acak tiap pelat"""
    br = np.floor(b / l); u = a / j + geser * (br % 2); kl = np.floor(u); e = np.minimum(np.abs((u % 1) - np.round(u % 1)) * j, np.abs((b / l % 1) - np.round(b / l % 1)) * l); return e, _nilai[_h(kl.astype(np.int32), br.astype(np.int32), 0 * br.astype(np.int32), 311)]
def p_kulit_terbang(k):   # kulit pesawat: garis panel tipis, baris keling, kusam mengikuti arah angin
    j = max(1.0, 75 * k.tx) * k.o.get('jarak', 1); t = max(.006, .8 * k.tx); d = k.mx - k.mn; w, r, m, h = p_cat(k); a, b = datar(k); l = j * .8
    if d[1] > 2.2 * max(d[0], d[2]) and min(d[0], d[2]) > .3 * max(d[0], d[2]):   # badan dan nasel: gelang melintang + garis memanjang keliling badan
        c = (k.mx + k.mn) / 2; kl = math.pi * (d[0] + d[2]) / 2; n = max(6, round(kl / l)); a = k.P[:, 1]; l = kl / n; b = np.arctan2((k.P[:, 2] - c[2]) / max(d[2], .01), (k.P[:, 0] - c[0]) / max(d[0], .01)) / (2 * math.pi) * kl
    e, ac = _petak(a, b, j, l, 0); g = 1 - halus(e, t * .45, t * 1.1); w = w * (.98 + .04 * ac)[:, None]; w = campur(w, w * .60, g * .36)
    if k.tx < .014: pk = (1 - halus(np.abs(e - max(.045, 3 * k.tx)), t * .3, t * .8)) * halus(np.cos((a + b) * 2 * math.pi / max(.07, 5 * k.tx)), .35, .8); w = campur(w, w * .80, pk * .35)
    ar = fbm(np.stack([k.P[:, 0] * 3 / k.uk, k.P[:, 1] * .35 / k.uk, k.P[:, 2] * 3 / k.uk], 1), 3, 313); w = w * (.93 + .14 * ar)[:, None]; return np.clip(w, 0, 1), np.clip(r + .10 * (ar - .5), .1, 1), m, h - g * .10 * t
def p_kulit_kapal(k):   # pelat lambung dan bangunan kapal: sambungan las, lelehan karat tipis di dinding, geladak lebih kusam
    w, r, m, h = p_cat(k); a, b = datar(k); l = max(2.4, 22 * k.tx); j = l * 3.2; t = max(.02, 1.0 * k.tx); e, ac = _petak(a, b, j, l); g = 1 - halus(e, t * .45, t * 1.1); w = w * (.985 + .03 * ac)[:, None]; w = campur(w, w * .74, g * .26); tegak = halus(1 - np.abs(k.N[:, 2]), .35, .7); q = k.P / max(1, 26 * k.tx)
    ll = fbm(np.stack([q[:, 0] * 2.6, q[:, 1] * 2.6, q[:, 2] * .16], 1), 3, 315); kr = halus(ll, .60, .80) * tegak * k.o.get('leleh', .5); w = campur(w, campur(w, hexa('#6e4630') + 0 * w, .55), kr * .5); nd = fbm(q * .5, 4, 317); w = w * (.94 + .12 * nd)[:, None]; w = campur(w, w * .90, (1 - tegak) * halus(nd, .45, .7) * .6)
    return np.clip(w, 0, 1), np.clip(r + .12 * kr + .08 * (1 - tegak), .1, 1), m * (1 - kr), h - g * .05 * t
def p_kulit_kayu(k):   # lambung dan geladak kayu: papan panjang bersusun, dempul gelap di sela
    a, b, c = sumbu(k); u, v = datar(k); ln = np.where(np.abs(k.N[:, 2]) > .7, k.P[:, 0], k.P[:, 2]); l = max(.22, 4.5 * k.tx); j = l * 26; e, ac = _petak(k.P[:, 1], ln, j, l, .37); t = max(.008, .8 * k.tx); g = 1 - halus(e, t * .4, t * 1.1); s = max(1, 60 * k.tx)
    ser = derau(np.stack([k.P[:, 1] * 1.1 / s + ac * 9, ln * 26 / s, c * 26 / s], 1), 321); nd = fbm(k.P * .9 / s, 4, 323); w = k.w * (.80 + .34 * ac)[:, None] * (.80 + .34 * ser)[:, None] * (.86 + .28 * nd)[:, None]; w = campur(w, w * .42, g * .75); w, tt = usang(k, w, .3, None, .55)
    return np.clip(w, 0, 1), np.clip(.78 + .1 * nd, 0, 1), 0 * nd, -g * .12 * t

POLA = {n[2:]: f for n, f in globals().items() if n.startswith('p_')}
BAHAN = dict(oak='kayu', wood='kayu', oak2='kayu', iron='logam', chrome='logam', zinc='logam', steel='logam', brass='kuning', paint='cat', olive='cat', green='cat', black='cat', trim='cat', leather='kulit', paper='kertas', canvas='kain', felt='kain', velvet='beludru', rope='tali', rubber='karet', planks='papan', stone='batu', brick='bata', plaster='plester', concrete='beton', soil='tanah', sack='karung', darkwood='kayu', cloth='kain', metal='logam', ground='tanah', plastic='polimer', tiles='genteng', batu_muda='batu', kain_panji='kain', tepi_panji='kain', rust='karat', grass='rumput')
# mode besar: opsi bawaan per bahan, lalu per nama bagian (benda yang bahannya 'paint' tapi aslinya kain, kayu, atau tulisan)
_LOGAM = {'dasar': 'logam', 'aus': .22}
LOGAMAN = ('paint', 'olive', 'green', 'iron', 'black', 'rubber', 'chrome', 'brass', 'rust')
BAWAAN = dict(paint=_LOGAM, olive=_LOGAM, green=_LOGAM, iron={'karat': .25}, leather={'butir': .003}, canvas={'benang': .0045}, oak={'skala': .6, 'kontras': .62}, wood={'skala': .6, 'kontras': .65}, planks={'skala': .55, 'kontras': .6})
BAGIAN = [(r'lambung_bawah|^skeg', {'pola': 'cat', 'dasar': 'logam', 'aus': .3}), (r'kain|selimut|ransel|^tas$|perban|kasa|rumbai', {'pola': 'kain'}), (r'dinding_bak|ujung_bak|palang_|daun_jende|daun_kisi|(?<!s)pion|pensil', {'dasar': 'kayu', 'aus': .2}), (r'benang|jalan|jarum|pita|muka|meter|antena', {'pola': 'polos'})]
# alutsista: nama bagiannya lain ("spion" bukan pion, "kanopi_muka" bukan muka jam), jadi aturannya sendiri
BAGIAN_ALUT = [(r'kain|selimut|ransel|^tas$|perban|kasa|rumbai', {'pola': 'kain'}), (r'(^|_)(pion|pensil)\d*$', {'dasar': 'kayu', 'aus': .2}), (r'benang|jarum|jam_muka|^awak_.*_pita|(layar|jam|peta|telegraf|trim|kertas|sekering)\w*_(garis|muka|kontur|jalur)|layar_kaca', {'pola': 'polos'})]
# stok senjata & amunisi alutsista: di sumbernya hampir semua bagian berbahan 'paint'; bahan aslinya dibaca dari warna, kilap, dan nama bagian
def gaya_senjata(k, nm, amunisi):
    ada = lambda q: re.search(q, nm); c = k.w; s = float((c.max() - c.min()) / max(.02, c.max())); merah = c[0] > c[2] * 1.5 and c[0] > c[1] * 1.3; BAJA = {'pola': 'logam', 'logam': .66, **({'bersih': .75} if amunisi and c.min() > .5 else {})}; CAT = {'pola': 'cat', 'dasar': 'logam', 'aus': .3, 'belang': .3 if amunisi else .7}
    if k.bahan == 'black': return {'pola': 'polos'} if ada('lubang|celah|alur|gelap|bintik|mulut|kasar|gerigi|lekuk|jendela|garis|knalpot|rambut|pantek|pita') else {'pola': 'kain'} if ada('lilit|tali|sabuk') else {**BAJA, 'logam': .5}
    if k.bahan in ('oak', 'wood'): return {'skala': .55, 'kontras': .42}
    if k.bahan != 'paint': return {}
    if k.r >= .84: return {'pola': 'batu' if ada('batu') else 'tanah' if ada('tanah|gundukan') else 'kertas' if ada('^balok|^batang') else 'polimer' if ada('popor|kasar') else 'kain', 'gelap': 1, 'samar': 1}
    if merah and ada('gagang|popor|lengan|parit|pegangan|mata$|kayu'): return {'pola': 'kayu', 'skala': .55, 'kontras': .42}
    if ada('pita|garis|titik|tanda|sulur|kabel'): return {'pola': 'cat'}
    if s < .16 and (k.m < .06 or k.r > .72): return {'pola': 'polimer'}
    if s < .16: return CAT if amunisi and k.r >= .5 and k.m < .2 else {**BAJA, 'bersih': .7, 'logam': .75} if ada('bilah|^mata') else BAJA
    return {'pola': 'polimer', 'gelap': .9} if not amunisi and ada('gagang|popor|pelindung|pipi|pegangan') else CAT

# stok alutsista besar: keluarga dibaca dari nama kit di baris pertama .forma
KELUARGA = dict(tank='darat', roda='darat', rudal='darat', artileri='darat', baling='udara', besar='udara', jet='udara', heli='udara', drone='udara', laut='laut')
GELADAK_BAJA = ('korvet-serbaguna-07', 'kapal-pangkalan-geladak-panggung-17', 'kapal-pangkalan-tangki-21')   # geladak cokelat tapi bajanya dicat
def gaya_alut(k, nm, kel, isi, kunci=''):
    """→ (opsi pola, banyak debu jalan)"""
    b = k.bahan; d = k.mx - k.mn; luas = float(np.sort(d)[-1] * np.sort(d)[-2]); cat = b in ('paint', 'olive', 'green') or b.startswith(('cat_', 'krem')); kayu = k.w[2] * 3.1 > k.w[0] > k.w[2] * 1.35 and k.w[1] * 1.55 > k.w[0] > k.w[1] * 1.12 and k.r > .6 and not re.match('garis|pipa|rel_|pagar', nm)   # merah pekat atau kuning pekat = baja dicat, bukan kayu
    if isi: return ({'belang': .4} if cat else {}), .08 if kel != 'laut' else 0
    if kel == 'udara':
        if b == 'rubber': return {}, .16
        if cat: return ({'pola': 'kulit_terbang', 'belang': .30, 'aus': .10} if luas > .35 and not re.search('bilah|ban|kursi|jok|lantai', nm) else {'belang': .35, 'aus': .12}), 0
        return ({'karat': 0} if b == 'iron' else {'belang': .4} if b == 'black' else {}), 0
    if kel == 'laut':
        if b in ('wood', 'darkwood', 'oak', 'planks') and luas > 2: return {'pola': 'kulit_kayu'}, 0
        if cat: return ({'pola': 'kulit_kayu'} if kayu and luas > 2 and re.search('lambung|geladak|dek|lantai|benteng|dinding', nm) and kunci not in GELADAK_BAJA else {'pola': 'kulit_kapal', 'belang': .30, 'aus': .10} if luas > 2 else {'belang': .35, 'aus': .12}), 0
        return ({'belang': .4} if b == 'black' else {'karat': .06} if b == 'iron' else {}), 0
    return ({'belang': .7, 'aus': .2} if cat else {}), .5

UTUH = ('glass', 'skyglass', 'clearglass', 'water')   # kaca & lampu tidak dilukis: bahan aslinya dipertahankan

# ---------------------------------------------------------------- panggang
def gambar(nama, px):
    i = bpy.data.images.new(nama, px, px, alpha=True, float_buffer=True, is_data=True); return i
def baca(i, px):
    a = np.empty(px * px * 4, F32); i.pixels.foreach_get(a); return a.reshape(px, px, 4)
def garap(kunci):
    import time; T0 = [time.time(), 'buka']
    def jam(n):
        if os.environ.get('WAKTU'): print(f'   {T0[1]} {time.time() - T0[0]:.0f}s', flush=True)
        T0[:] = [time.time(), n]
    src = f'{AKAR}/assets/forma/src/{kunci}.forma'; glb = f'{AKAR}/assets/forma/{kunci}.glb'; keluar = os.path.join(os.environ.get('KELUAR') or f'{AKAR}/assets/forma', kunci + '.glb')
    kop = [json.loads(l.split(':', 1)[1]) for l in open(src) if l.startswith('# lukis:')]; O = kop[0] if kop else {}; px = int(os.environ.get('PX') or O.get('px', 1024)); LB = O.get('bagian', {})
    if b'"images"' in open(glb, 'rb').read(4_000_000): raise SystemExit(f'{kunci}: sudah bertekstur; kompilasi ulang dulu dengan tools/forma-build.mjs')
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; bpy.ops.import_scene.gltf(filepath=glb)
    obs = [o for o in sc.objects if o.type == 'MESH']; tg = O.get('halus', 38)
    KOMP = kunci.startswith('isi-')   # komponen bongkar: nama bahan dipertahankan (motion/kit/bongkar.js bisa mewarnai ulang 'paint'), noda dan debu tipis
    AL = re.search(r'kit-alut-(' + '|'.join(KELUARGA) + ')', open(src).readline()); AL = KELUARGA[AL[1]] if AL else O.get('keluarga') or ('laut' if kunci.startswith('kapal-tanker') else None); BS = bool(AL or KOMP or O.get('besar') or os.environ.get('BESAR') or re.search(r'kit-\w+-perang\.mjs', open(src).readline())); isi = kunci.endswith(('-dalam', '-isi')) or kunci.startswith('ruang-kapal-')
    semua, kembar, wakil = obs, {}, set()
    tindih = {}
    if AL:   # keping yang persis dobel di tempat yang sama (kisi mesin ganda di beberapa kit): lukisannya satu dan tidak saling menggelapkan
        ada1 = {}
        for o in obs:
            v = np.empty(len(o.data.vertices) * 3, F32); o.data.vertices.foreach_get('co', v); w = next((q for q, u in ada1.setdefault((len(v), o.data.materials[0].name, *np.round(o.dimensions, 2)), []) if np.allclose(np.array(q.matrix_world), np.array(o.matrix_world), atol=1e-4) and np.allclose(u, v, atol=1e-4)), None)
            if w: tindih[o] = w; o.data = w.data
            else: ada1[(len(v), o.data.materials[0].name, *np.round(o.dimensions, 2))].append((o, v))
        obs = [o for o in obs if o not in tindih]
    if BS:   # bentuk kembar yang kecil atau dari logam (sepatu rantai, roda, baut, peluru, duri kawat) berbagi satu lukisan: lebih tajam dan berkasnya jauh lebih kecil
        grup = {}; pjg = float(np.ptp(np.array([o.matrix_world.translation for o in obs]), 0).max()) if AL and not isi else 0   # benda sepanjang apa: batas 'kecil' ikut membesar
        for o in obs: grup.setdefault((o.data.name, *_banding(o)), []).append(o)
        for g in (g for g in grup.values() if len(g) > 1):
            besar, rantai = max(max(o.dimensions) for o in g), re.search(r'rantai[lr]_\d', g[0].name)
            if rantai or besar < max(.16, .008 * pjg) or (g[0].data.materials[0].name.split('.')[0] in LOGAMAN and len(g) >= 4 and besar < max(1.3, .035 * pjg)):
                w = min(g, key=lambda o: o.matrix_world.translation.z) if rantai else _menyendiri(g) if AL else g[len(g) // 2]; kembar.update({o: w for o in g if o != w})
        obs = [o for o in obs if o not in kembar]; wakil = set(kembar.values())
    kembar.update({o: kembar.get(w, w) for o, w in tindih.items()})
    for o in obs:   # bentuk dasar yang ditarik ke ukuran lain (dinding, papan, lantai): ukuran aslinya diterapkan dulu, kalau tidak teksturnya melar
        sk = [abs(x) for x in o.scale]
        if max(sk) > 1.05 * min(sk) > 0 and not o.children:
            kb = [t for t, w in kembar.items() if w == o]
            if any(t.children for t in kb): continue
            o.data = o.data.copy(); o.data.transform(Matrix.Diagonal((*sk, 1)))
            for t in [o, *kb]: t.data = o.data; t.scale = [x / y for x, y in zip(t.scale, sk)]
    bpy.context.view_layer.update()
    if BS:   # ratusan bagian: dibersihkan sekali jalan
        for o in obs:
            if o.data.users > 1: o.data = o.data.copy()
            for a in [a.name for a in o.data.attributes if a.name in ('sharp_edge', 'sharp_face', 'custom_normal')]: o.data.attributes.remove(o.data.attributes[a])
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-6 * max(1, O.get('uk', 1))); bpy.ops.object.mode_set(mode='OBJECT')
        for o in obs:
            me = o.data; me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(LB.get(dasar(o.name), {}).get('halus', tg))); md = o.modifiers.new('n', 'WEIGHTED_NORMAL'); md.keep_sharp = True; md.weight = 50
        bpy.ops.object.convert(target='MESH')
    else:
        for o in obs:   # bersihkan: satukan titik kembar, normal halus kecuali lipatan tajam
            if o.data.users > 1: o.data = o.data.copy()
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            if o.data.has_custom_normals: bpy.ops.mesh.customdata_custom_splitnormals_clear()
            for a in [a.name for a in o.data.attributes if a.name in ('sharp_edge', 'sharp_face')]: o.data.attributes.remove(o.data.attributes[a])
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-6 * max(1, O.get('uk', 1))); bpy.ops.object.mode_set(mode='OBJECT')
            nm = dasar(o.name); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(LB.get(nm, {}).get('halus', tg)))
            md = o.modifiers.new('n', 'WEIGHTED_NORMAL'); md.keep_sharp = True; md.weight = 50; bpy.ops.object.modifier_apply(modifier='n')
    M = {o.name: o.data.materials[0] for o in obs}; lukis = [o for o in obs if M[o.name].name.split('.')[0] not in UTUH]
    allP = np.concatenate([np.array([o.matrix_world @ v.co for v in o.data.vertices], F32) for o in semua]); mn, mx = allP.min(0), allP.max(0); uk = float(O.get('uk') or np.clip(np.sort(mx - mn)[1] * 1.6, .12, 40))
    SJ = re.search(r'kit-alut-(senjata|amunisi)', open(src).readline())
    if SJ and not (os.environ.get('PX') or O.get('px')):   # benda genggam cukup 1024; bom, rudal, dan torpedo yang panjang butuh lembar lebih besar
        L = sum(sum(p.area for p in o.data.polygons) * float(np.prod(np.abs(o.matrix_world.to_scale()))) ** (2 / 3) for o in lukis); t1 = math.sqrt(L / .6); px = 1024 if t1 / 1024 < .0022 else 1536 if t1 / 1536 < .0035 else 2048
    jam('uv')
    if BS and not (os.environ.get('PX') or O.get('px')):   # ukuran lembar menurut luas permukaan: sasaran 2 mm per texel (isi ruang 3,5 mm)
        L = sum(sum(p.area for p in o.data.polygons) * float(np.prod(np.abs(o.matrix_world.to_scale()))) ** (2 / 3) for o in lukis); t1 = math.sqrt(L / .55) / (.0035 if isi else .002); px = 1024 if t1 < 1150 else 1536 if t1 < 1700 else 2048
        if AL: px = 1536 if AL == 'laut' and not isi and (mx - mn).max() > 60 or isi and t1 > 1700 else 1024
    # --- UV satu lembar untuk semua bagian
    bpy.ops.object.select_all(action='DESELECT')
    for o in lukis: o.select_set(True); [o.data.uv_layers.remove(l) for l in list(o.data.uv_layers)]; o.data.uv_layers.new(name='UVMap')
    bpy.context.view_layer.objects.active = lukis[0]; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.003, area_weight=.2, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); mg = (2 if BS else 4 if SJ else 3) / px; cara = 'FRACTION' if BS or SJ else 'SCALED'
    if AL:   # sekali susun, jauh lebih cepat daripada FRACTION: jarak antarpulau dihitung dari luas UV
        bpy.ops.object.mode_set(mode='OBJECT'); mg = 2 / px * math.sqrt(sum(map(_luas_uv, lukis)) / .55); cara = 'ADD'; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, margin=mg, margin_method=cara, shape_method='CONCAVE' if len(lukis) < 60 or BS else 'AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    jam('gabung')
    # --- salinan gabungan untuk dipanggang
    sal = []
    for i, o in enumerate(lukis):
        c = o.copy(); c.data = o.data.copy(); sc.collection.objects.link(c); a = c.data.attributes.new('bagian', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.full(len(c.data.vertices), i + 1, F32)); c.data.materials.clear(); sal.append(c)
    for o in semua: o.hide_render = o in lukis or o in tindih   # yang kembar tetap ada: ikut menggelapkan celah
    bpy.ops.object.select_all(action='DESELECT'); [c.select_set(True) for c in sal]; bpy.context.view_layer.objects.active = sal[0]; bpy.ops.object.join(); G = sal[0]
    mt = bpy.data.materials.new('panggang'); mt.use_nodes = True; G.data.materials.append(mt); nt = mt.node_tree; nd = nt.nodes; nd.clear(); lk = nt.links.new; N = lambda t: nd.new('ShaderNode' + t)
    out, em, geo = N('OutputMaterial'), N('Emission'), N('NewGeometry'); im = N('TexImage'); nd.active = im; lk(em.outputs[0], out.inputs[0])
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.use_denoising = False; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('INTI', 4)); sc.world = bpy.data.worlds.new('w'); bk = sc.render.bake; bk.margin = 0; bk.use_clear = True
    H = {}
    def bakar(n, jenis='EMIT', sampel=1):
        jam(n); i = gambar(n, px); im.image = i; cy.samples = sampel; bpy.ops.object.bake(type=jenis, margin=0, use_clear=True); H[n] = baca(i, px)
    lk(geo.outputs['Position'], em.inputs[0]); bakar('pos', sampel=1)
    lk(geo.outputs['Normal'], em.inputs[0]); bakar('nor', sampel=1)
    at = N('Attribute'); at.attribute_name = 'bagian'; lk(at.outputs['Fac'], em.inputs[0]); bakar('id', sampel=1)
    if O.get('lepas'):   # bagian bergerak (jarum, ruas garis, foto) dijauhkan dulu sebelum bayangan celah dihitung, supaya tidak meninggalkan jejak di permukaan bawahnya; 1 = semua r_, atau regex id bagian
        idg = [re.match(r'r_([a-z]+\d*)', dasar(o.name)) for o in lukis]; idg = [m[1] if m and (O['lepas'] == 1 or re.match(O['lepas'], m[1])) else '' for m in idg]; urut = sorted(set(idg) - {''}); geser = np.array([0] + [(urut.index(q) + 1) * 4 * uk if q else 0 for q in idg], F32)
        nv = len(G.data.vertices); br = np.empty(nv, F32); G.data.attributes['bagian'].data.foreach_get('value', br); co = np.empty(nv * 3, F32); G.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3); co += geser[np.rint(br).astype(int)][:, None] * np.array(G.matrix_world.inverted().to_3x3() @ __import__('mathutils').Vector((0, 0, 1)), F32); G.data.vertices.foreach_set('co', co.ravel()); G.data.update()
    a1, a2, bv, vm, cb = N('AmbientOcclusion'), N('AmbientOcclusion'), N('Bevel'), N('VectorMath'), N('CombineXYZ'); a1.samples = a2.samples = 4; ua = (max(min(uk, 1.6), .02 * float((mx - mn).max())) if AL and not isi else min(uk, 1.6)) if BS else uk; a1.inputs['Distance'].default_value = ua * .35; a2.inputs['Distance'].default_value = ua * .035
    rb = O.get('tumpul', .0045) * ua; bv.inputs['Radius'].default_value = rb; bv.samples = 4; vm.operation = 'DOT_PRODUCT'; lk(bv.outputs[0], vm.inputs[0]); lk(geo.outputs['Normal'], vm.inputs[1]); lk(a1.outputs['AO'], cb.inputs[0]); lk(a2.outputs['AO'], cb.inputs[1]); lk(vm.outputs['Value'], cb.inputs[2]); lk(cb.outputs[0], em.inputs[0]); bakar('ao', sampel=int(os.environ.get('SAMPEL', 4 if BS else 12)))
    df = N('BsdfDiffuse'); bv2 = N('Bevel'); bv2.samples = 4; bv2.inputs['Radius'].default_value = rb * .6; lk(bv2.outputs[0], df.inputs['Normal']); lk(df.outputs[0], out.inputs[0]); bakar('nt', 'NORMAL', 4 if BS else 8)
    bpy.data.objects.remove(G)
    jam('lukis')
    # --- lukis
    ID = np.rint(H['id'][..., 0]).astype(int); ada = ID > 0; W = np.zeros((px, px, 3), F32); R = np.full((px, px), .8, F32); L = np.zeros((px, px), F32); T = np.zeros((px, px), F32)
    a0, d0, t0 = H['ao'][..., 0], H['ao'][..., 1], np.clip(1 - H['ao'][..., 2], 0, 1)
    if AL: tp = (a0 < .02) & (d0 < .02) & ada; a0, d0, t0 = np.where(tp, .8, a0), np.where(tp, .9, d0), np.where(tp, 0, t0)   # tertutup total = terkubur (tak kelihatan) atau menempel persis di keping lain (palka ganda, kisi dobel): yang kedua kelihatan, jangan jadi hitam
    ao = _rata(a0, ID, 2); dk = _rata(d0, ID, 1); te = _rata(t0, ID, 1)
    if AL: ao, dk = .28 + .72 * ao, .22 + .78 * dk   # panel yang menempel rapat di badan jangan jadi hitam
    q = (np.roll(ID, 1, 1) == ID) & ada; tx0 = max(1e-6, float(np.median(np.linalg.norm(H['pos'][..., :3] - np.roll(H['pos'][..., :3], 1, 1), axis=-1)[q])))   # ukuran satu texel (m)
    fl = np.argsort(ID, axis=None, kind='stable'); bt = np.searchsorted(ID.ravel()[fl], np.arange(1, len(lukis) + 2)); Wf, Rf, Lf, Tf = W.reshape(-1, 3), R.reshape(-1), L.reshape(-1), T.reshape(-1); Pf, Nf = H['pos'].reshape(-1, 4), H['nor'].reshape(-1, 4); aof, dkf, tef = ao.reshape(-1), dk.reshape(-1), te.reshape(-1)
    # loreng dipotong dari kulit yang sama: batas warnanya bukan tepi sungguhan, jadi catnya jangan terkelupas di situ
    LR = {n for n in map(lambda o: dasar(o.name), lukis) if re.search(r'loreng|kamu_|belang|_b\d+$', n)} if AL else set(); LR |= {re.sub(r'_(loreng|kamu_|belang|b\d+$).*', '', n) for n in LR}
    PELAT = re.compile(r'^(lambung|lunas|garis_air|geladak|kulit|sabuk|tubuh)') if AL == 'laut' and not isi else None   # batas cat atas dan bawah air = satu kulit, bukan tepi yang bisa terkelupas
    for i, o in enumerate(lukis):
        m = fl[bt[i]:bt[i + 1]]
        if not len(m): continue
        nm = dasar(o.name); mat = M[o.name]; bs = next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); k = K(); k.P = Pf[m][:, :3]; k.N = Nf[m][:, :3]; k.ao = aof[m]; k.dekat = dkf[m]; k.tepi = np.clip(halus(tef[m], .012, .16) * halus(k.dekat, .45, .8), 0, 1)
        c = np.array(bs.inputs['Base Color'].default_value[:3], F32); k.w = np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055).astype(F32); k.r = bs.inputs['Roughness'].default_value; k.m = bs.inputs['Metallic'].default_value; k.uk = uk
        k.tx = tx0; k.o = LB.get(nm) or (next((LB[q] for q in sorted(LB, key=len, reverse=True) if re.match(r'(r_)?' + re.escape(q) + r'(_|\d|$)', nm)), {}) if O.get('awalan') else {}); vv = np.array([v.co for v in o.data.vertices], F32); k.mn, k.mx = vv.min(0), vv.max(0); k.bahan = mat.name.split('.')[0]
        k.Pw, k.Nw, k.acak, k.bs = k.P, k.N, 0., BS
        if BS:   # aset adegan: pola dalam ukuran nyata, sumbu bagian sendiri, tiap keping beda
            lo, ro, sk = o.matrix_world.decompose(); RR = np.array(ro.to_matrix(), F32); k.P = (k.Pw - np.array(lo, F32)) @ RR; k.N = k.Nw @ RR; k.atas = RR[2]; e = np.abs(np.array(sk, F32)); k.mn, k.mx = k.mn * e, k.mx * e; k.acak = float(_nilai[(i * 37 + 5) & 4095]); k.uk = min(uk, O.get('pola_uk', 1.3))
            if AL: k.uk = max(k.uk, 170 * k.tx)
            ga, debu = gaya_alut(k, nm, AL, isi, kunci) if AL else ({}, .1 if KOMP else .3 if isi else .8)
            if AL and (mx - mn).max() < 2: debu *= .2   # benda yang dipegang atau dipasang tidak ikut kena debu jalan
            k.o = {**BAWAAN.get(k.bahan, _LOGAM if k.bahan.startswith(('cat_', 'krem')) else {}), **ga} if AL and 'pola' in ga else {**BAWAAN.get(k.bahan, {}), **ga, **next((v for q, v in (BAGIAN_ALUT if AL else BAGIAN) if re.search(q, nm)), {}), **k.o}
        if KOMP: k.o = {**k.o, 'belang': .35}
        if PELAT and PELAT.match(nm): k.tepi = k.tepi * .25
        if nm in LR: k.tepi = k.tepi * .3; k.o = {**k.o, 'aus': .1}
        if SJ: k.o = {**gaya_senjata(k, nm, SJ[1] == 'amunisi'), **k.o}
        w, r, l, t = POLA[k.o.get('pola') or BAHAN.get(k.bahan, 'cat' if k.bahan.startswith(('cat_', 'krem')) else 'polos')](k)
        if BS and k.bahan in ('paint', 'olive', 'green', 'iron', 'black', 'rubber', 'canvas', 'planks', 'chrome'): w, r, t = lumpur(k, w, r, t, mn[2], O.get('lumpur', debu) * (.3 if o in wakil and 'rantai' not in nm else 1))
        w = w * (.60 + .40 * k.ao)[:, None] * (.97 + .05 * k.N[:, 2])[:, None]; Wf[m] = np.clip(w, 0, 1); Rf[m] = r; Lf[m] = l; Tf[m] = t
    nml = _normal(T, H['pos'][..., :3], ID, H['nt'][..., :3], O.get('timbul', 1)); W, R, L, AO, nml = [_lebar(x, ada) for x in (W, R, L, ao, nml)]
    g8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)[::-1]; orm = np.stack([AO, R, L], -1)
    jam('ekspor')
    # --- bahan akhir + ekspor
    tmp = {}
    for n, a in (('warna', W), ('orm', orm), ('normal', nml * .5 + .5)):
        f = f'/tmp/{os.getpid()}-{n}.png'; Image.fromarray(g8(a)).save(f); im2 = bpy.data.images.load(f); im2.name = f'{kunci}_{n}'; im2.colorspace_settings.name = 'sRGB' if n == 'warna' else 'Non-Color'; im2.pack(); tmp[n] = im2; os.remove(f)
    mt = bpy.data.materials.new(O.get('nama', 'aset')); mt.use_nodes = True; nt = mt.node_tree; b = nt.nodes['Principled BSDF']; tx = {n: nt.nodes.new('ShaderNodeTexImage') for n in tmp}
    for n in tmp: tx[n].image = tmp[n]
    sp, nmn = nt.nodes.new('ShaderNodeSeparateColor'), nt.nodes.new('ShaderNodeNormalMap'); lk = nt.links.new; lk(tx['warna'].outputs[0], b.inputs['Base Color']); lk(tx['orm'].outputs[0], sp.inputs[0]); lk(sp.outputs[1], b.inputs['Roughness']); lk(sp.outputs[2], b.inputs['Metallic']); lk(tx['normal'].outputs[0], nmn.inputs['Color']); lk(nmn.outputs[0], b.inputs['Normal'])
    if KOMP: BN = {}; [BN.setdefault(M[o.name].name.split('.')[0], None) for o in lukis]; BN = {n: mt.copy() for n in BN}
    for o in lukis: bn = BN[M[o.name].name.split('.')[0]] if KOMP else mt; o.data.materials.clear(); o.data.materials.append(bn)
    for o, w in kembar.items(): o.data = w.data
    for o in semua: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=keluar, export_format='GLB', export_image_format='AUTO', export_yup=True, export_apply=True, export_extras=False, export_animations=False, export_skins=False, export_morph=False)
    _oklusi(keluar, bool(AL) or KOMP, {b.name: n for n, b in BN.items()} if KOMP else {}); tri = sum(len(p.vertices) - 2 for o in semua for p in o.data.polygons); print(f'✔ {kunci}  {os.path.getsize(keluar) / 1024:.0f} KB  {tri} segitiga  {px}px  isi UV {ada.mean() * 100:.0f}%', flush=True)
def _banding(o):   # perbandingan ukuran, dibulatkan per kelipatan dua: kembar yang ditarik berbeda tidak berbagi lukisan
    s = [max(abs(x), 1e-9) for x in o.scale]; return tuple(round(math.log2(x / max(s))) for x in s)
def _menyendiri(g):   # wakil bentuk kembar = yang tetangganya paling jauh: roda tunggal depan, bukan roda ganda yang ketutup dan gelap
    if len(g) > 400: return g[len(g) // 2]
    p = np.array([o.matrix_world.translation for o in g], F32); d = np.linalg.norm(p[:, None] - p[None], axis=-1); np.fill_diagonal(d, 1e9); d = d.min(1)
    c = np.flatnonzero(d >= d.max() - .02); r = np.round(np.abs(p[c] - p.mean(0))[:, :2].min(1), 2)   # sama-sama ganda: ambil yang paling luar
    c = c[r >= r.max() - .01]; return g[int(c[len(c) // 2])]
def _luas_uv(o):
    me = o.data; n = len(me.loops); u = np.empty(n * 2, F32); me.uv_layers.active.data.foreach_get('uv', u); u = u.reshape(-1, 2); me.calc_loop_triangles(); t = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('loops', t); q = u[t].reshape(-1, 3, 2); a, b = q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]
    return float(np.abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]).sum() / 2)
dasar = lambda n: re.sub(r'\.\d{3}$', '', n)
def _rata(a, ID, n):
    for _ in range(n):   # haluskan bintik sampel, hanya antar-texel bagian yang sama
        s, b = a.copy(), np.ones_like(a)
        for d in ((0, 1), (0, -1), (1, 0), (-1, 0)): q = np.roll(ID, d, (0, 1)) == ID; s += np.where(q, np.roll(a, d, (0, 1)), 0); b += q
        a = s / b
    return a
def _normal(T, P, ID, dasar_, kuat):
    out = dasar_ * 2 - 1; out[ID == 0] = (0, 0, 1); g = []
    for ax in (1, 0):
        a, b = np.roll(ID, -1, ax) == ID, np.roll(ID, 1, ax) == ID; q = a & b & (ID > 0); d = np.linalg.norm(np.roll(P, -1, ax) - np.roll(P, 1, ax), axis=-1); med = np.median(d[q]) if q.any() else 1; q &= (d < med * 2.5) & (d > med * .2); g.append(np.where(q, (np.roll(T, -1, ax) - np.roll(T, 1, ax)) / np.maximum(d, 1e-9), 0) * kuat)
    out = np.stack([out[..., 0] - np.clip(g[0], -1.2, 1.2), out[..., 1] - np.clip(g[1], -1.2, 1.2), np.maximum(out[..., 2], .05)], -1); return out / np.linalg.norm(out, axis=-1, keepdims=True)
def _lebar(a, ada, n=10):   # lebarkan warna keluar pulau UV supaya tidak ada garis di sambungan
    a = a.copy(); q = ada.copy()
    for _ in range(n):
        for d in ((0, 1), (0, -1), (1, 0), (-1, 0)): s = np.roll(q, d, (0, 1)) & ~q; a[s] = np.roll(a, d, (0, 1))[s]; q |= s
    if a.ndim == 3 or True: a[~q] = np.median(a[ada], axis=0)
    return a
def _oklusi(f, hemat=False, nama={}):   # sambungkan saluran merah ORM sebagai oklusi (pengekspor tidak menulisnya) + jadikan gambar JPEG tanpa peras warna (4:4:4): sambungan UV tidak ketahuan dan peta normal tidak rusak
    b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); B = b[28 + n:]; mutu = int(os.environ.get('MUTU', 84)); V = j['bufferViews']; ganti = {}
    for im in j.get('images', []):
        v = V[im['bufferView']]; o = v.get('byteOffset', 0); q = io.BytesIO(); g = Image.open(io.BytesIO(B[o:o + v['byteLength']])).convert('RGB'); nn = im.get('name', ''); g = g.resize((g.width // 2, g.height // 2), Image.BOX) if hemat and nn.endswith('orm') else g; g.save(q, 'JPEG', quality=mutu - (9 if hemat and nn.endswith(('orm', 'normal')) else 0), subsampling=0, optimize=True); ganti[im['bufferView']] = q.getvalue(); im['mimeType'] = 'image/jpeg'
    isi = b''
    for i, v in enumerate(V):
        o = v.get('byteOffset', 0); d = ganti.get(i) or B[o:o + v['byteLength']]; v['byteOffset'], v['byteLength'] = len(isi), len(d); isi += d + b'\0' * (-len(d) % 4)
    j['buffers'][0]['byteLength'] = len(isi); sisa = struct.pack('<I', len(isi)) + b'BIN\0' + isi
    for m in j['materials']:
        m['name'] = nama.get(m.get('name'), m.get('name'))
        t = m.get('pbrMetallicRoughness', {}).get('metallicRoughnessTexture')
        if t: m['occlusionTexture'] = {'index': t['index']}; m['doubleSided'] = False
    j['asset'] = {'version': '2.0', 'generator': 'YT-Perang tanam-tekstur'}; s = json.dumps(j, separators=(',', ':')).encode(); s += b' ' * (-len(s) % 4); open(f, 'wb').write(b'glTF' + struct.pack('<III', 2, 20 + len(s) + len(sisa), len(s)) + b'JSON' + s + sisa)
if __name__ == '__main__':
    for k in sys.argv[1:]: garap(k)
