"""Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, semua hitungan sendiri).
  tanah, serasah, kerikil : <nama>.webp = warna, <nama>-n.webp = R tinggi, G/B lereng (ubin 2 x 2 m)
  kulit                   : kulit.webp + kulit-n.webp (1 x 1 m, urat tegak)
  daun                    : daun.webp, 4 petak 512 px beralfa: ranting daun lebar, ranting daun kecil, ranting jarum, pelepah pakis
Butuh venv di luar repo: numpy, scipy, numba, pillow.  Pakai: python motion/tools/panggang-alam.py [nama …]"""
import sys, pathlib, numpy as np
from numba import njit
from scipy.ndimage import gaussian_filter, distance_transform_edt
from PIL import Image, ImageDraw, ImageFilter
KE = pathlib.Path(__file__).resolve().parents[2] / 'assets/alam'; KE.mkdir(parents=True, exist_ok=True); N = 2048; K = 1024
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
G = lambda a, s: gaussian_filter(a, s, mode='wrap')

def derau(sel, r, n=N, sely=None):   # derau gradien berulang
    sy = sely or sel; g = r.normal(size=(sy, sel, 2)); g /= np.linalg.norm(g, axis=2, keepdims=True)
    def sb(s): x = np.arange(n) / n * s; i = x.astype(int); f = x - i; return i, f, f * f * f * (f * (f * 6 - 15) + 10)
    i, f, u = sb(sel); j, e, v = sb(sy); o = 0
    for a in (0, 1):
        for b in (0, 1): q = g[np.ix_((j + b) % sy, (i + a) % sel)]; o = o + (q[..., 0] * (f - a)[None] + q[..., 1] * (e - b)[:, None]) * (u if a else 1 - u)[None] * (v if b else 1 - v)[:, None]
    return o.astype(np.float32)
def fbm(sel, r, ok=5, g=.5): return sum(derau(sel * 2 ** k, r) * g ** k for k in range(ok) if sel * 2 ** k < N // 2)

@njit(fastmath=True)
def batu(H, ID, X, Y, R, A, Q, T, B, tajam, sudut):   # tempel batu/gumpal: gundukan lonjong bersisi tidak rata
    n = H.shape[0]
    for k in range(len(X)):
        c, s = np.cos(Q[k]), np.sin(Q[k]); r = R[k]; m = int(r * 1.5) + 2
        for dy in range(-m, m + 1):
            for dx in range(-m, m + 1):
                u = (c * dx + s * dy) / r; v = (-s * dx + c * dy) / (r * A[k]); a = np.arctan2(v, u)
                d = np.sqrt(u * u + v * v) * (1 + sudut * (np.sin(2 * a + B[k]) + .8 * np.sin(3 * a + B[k] * 2.3) + .35 * np.sin(5 * a - B[k])))
                if d < 1:
                    y = (int(Y[k]) + dy) % n; x = (int(X[k]) + dx) % n; h = T[k] * (1 - d ** tajam) ** .55 * (1 + .18 * np.sin(u * 2 + B[k])) 
                    if h + T[k] * .1 > H[y, x]: H[y, x] = max(H[y, x], h); ID[y, x] = k
@njit(fastmath=True)
def helai(H, ID, X, Y, L, W, Q, C, T, daun):   # tempel batang/daun: jalur melengkung, lebar tetap (rumput kering) atau menggembung (daun)
    n = H.shape[0]
    for k in range(len(X)):
        st = int(L[k] * 1.6); q = Q[k]; x = X[k]; y = Y[k]
        for i in range(st):
            u = i / st; q += C[k] / st; x += np.cos(q) * L[k] / st; y += np.sin(q) * L[k] / st; w = W[k] * (np.sin(np.pi * min(1., u * 1.04)) ** .7 if daun else 1 - .5 * u); m = int(w) + 1
            for dy in range(-m, m + 1):
                for dx in range(-m, m + 1):
                    v = -np.sin(q) * dx + np.cos(q) * dy; t = np.cos(q) * dx + np.sin(q) * dy
                    if abs(t) < 1.2 and abs(v) < w:
                        e = v / w; h = T[k] * ((.55 + .45 * abs(e) - .35 * (abs(e) < .09)) if daun else np.sqrt(1 - e * e)); yy = int(y + dy) % n; xx = int(x + dx) % n
                        if H[yy, xx] < h + T[k] * .8 * ((k * 7 % 11) / 11): H[yy, xx] = h + T[k] * .8 * ((k * 7 % 11) / 11); ID[yy, xx] = k
def simpan(nama, W, H, px_m, kuat=1.):
    ao = np.clip(1 + (H - G(H, 9)) * 55 + (H - G(H, 40)) * 16, .32, 1.28); W = np.clip(W * ao[..., None], 0, 1)
    k = lambda a: a.reshape(K, 2, K, 2, *a.shape[2:]).mean((1, 3)); W, H = k(W), k(H); gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * px_m / 4; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * px_m / 4
    lo, hi = np.percentile(H, .2), np.percentile(H, 99.8); T = np.clip((H - lo) / (hi - lo), 0, 1); q = lambda g: np.clip(.5 + g * kuat * .33, 0, 1)
    Image.fromarray((W * 255).astype(np.uint8)).save(KE / f'{nama}.webp', quality=86, method=6); Image.fromarray((np.stack([T, q(gx), q(gy)], -1) * 255).astype(np.uint8)).save(KE / f'{nama}-n.webp', quality=88, method=6)
    print(nama, 'rentang tinggi %.3f m' % (hi - lo), [(KE / f).stat().st_size // 1024 for f in (f'{nama}.webp', f'{nama}-n.webp')], 'KB')
def campur(P, t): t = np.clip(t, 0, 1)[..., None] * (len(P) - 1); i = np.minimum(t.astype(int), len(P) - 2)[..., 0]; P = np.stack([hx(p) for p in P]); return P[i] + (P[i + 1] - P[i]) * (t - i[..., None])
def acakan(r, n, a, b, p=2.): return a + (b - a) * r.random(n) ** p
def tempel(H, W, r, n, a, b, tg, warna, p=2.5, tajam=2.2, pj=(.6, 1.), sudut=.09):
    h = np.full((N, N), -1., np.float32); I = np.full((N, N), -1, np.int32); R = acakan(r, n, a, b, p); T = R / N * 2 * tg; batu(h, I, r.integers(0, N, n), r.integers(0, N, n), R, r.uniform(*pj, n), r.uniform(0, 6.28, n), T, r.uniform(0, 6.28, n), tajam, sudut)
    m = I >= 0; c = campur(warna, r.random(n))[I.clip(0)] * (1 + (r.random(n)[I.clip(0)] - .5)[..., None] * .3); halus = G(m.astype(np.float32), .8); dasar = H + 0; H[m] = (dasar + h * .8)[m]; W += (c - W) * halus[..., None]; return m
def serat(H, W, r, n, L, w, tg, warna, daun):
    h = np.full((N, N), -1., np.float32); I = np.full((N, N), -1, np.int32); helai(h, I, r.random(n) * N, r.random(n) * N, acakan(r, n, *L, 1.4), acakan(r, n, *w, 1), r.uniform(0, 6.28, n), r.normal(0, .9, n), np.full(n, tg), daun)
    m = I >= 0; c = campur(warna, r.random(n))[I.clip(0)] * (1 + (r.random(n)[I.clip(0)] - .5)[..., None] * .35); H[m] += h[m]; W += (c - W) * (G(m.astype(np.float32), .7) * .94)[..., None]

def tanah():
    r = np.random.default_rng(11); H = fbm(6, r, 7, .55) * .020 + np.abs(derau(14, r)) * -.006; W = campur(['#4f3b28', '#6d5338', '#8a6c49', '#a08259'], .5 + fbm(5, r, 6) * .75 + H * 14)
    tempel(H, W, r, 5200, 3, 26, .55, ['#5e4730', '#7b5f41', '#94764f'], 3.2, 2.4)      # gumpal tanah
    tempel(H, W, r, 1500, 3, 17, .8, ['#6f675a', '#8f8571', '#a89c84', '#7d6a54'], 3, 3)  # kerikil
    H += fbm(90, r, 3) * .0016; serat(H, W, r, 260, (20, 120), (1, 2.4), .002, ['#a08a5c', '#c2ab78', '#6a5334'], 0); W *= (1 + fbm(160, r, 2)[..., None] * .22); simpan('tanah', W, H, 1024 / 2)
def serasah():
    r = np.random.default_rng(12); H = fbm(5, r, 6, .5) * .018; W = campur(['#33281b', '#4c3a26', '#5f4a30'], .5 + fbm(7, r, 5) * .8)
    serat(H, W, r, 9000, (40, 190), (1.3, 3.2), .0035, ['#6b5a34', '#97834e', '#bca768', '#7d7440', '#59602f'], 0); serat(H, W, r, 900, (46, 120), (11, 24), .006, ['#6b4526', '#8d5f33', '#a87a44', '#5c4426', '#7c7238'], 1)
    serat(H, W, r, 2600, (40, 150), (1.3, 3), .003, ['#a39055', '#cbb878', '#8a8a48'], 0); tempel(H, W, r, 260, 4, 15, .7, ['#6f675a', '#8f8571'], 3, 3); W *= (1 + fbm(120, r, 2)[..., None] * .2); simpan('serasah', W, H, 1024 / 2)
def kerikil():
    r = np.random.default_rng(13); H = fbm(5, r, 5, .5) * .012; W = campur(['#4a4132', '#6a5d47', '#83745a'], .5 + fbm(8, r, 5) * .8)
    for n, a, b in ((9000, 4, 12), (2600, 10, 30), (520, 26, 74)): tempel(H, W, r, n, a, b, .62, ['#5b564c', '#77705f', '#958b76', '#aca18a', '#6d5b48', '#4c4a46', '#8a7a66'], 1.6, 3.0, (.55, .95), .045)
    W *= (1 + fbm(60, r, 4)[..., None] * .28); simpan('kerikil', W, H, 1024 / 2)
def kulit():
    r = np.random.default_rng(14); a = np.arange(N) / N; w = derau(4, r, N, 3) * .07 + derau(9, r, N, 8) * .03 + derau(30, r, N, 26) * .012; X, Y = np.meshgrid(a, a); from scipy.spatial import cKDTree
    n = 520; P = r.random((n, 2)); S = np.array([1., .15]); q = np.concatenate([(P + [i, j]) * S for i in (-1, 0, 1) for j in (-1, 0, 1)]); d, i = cKDTree(q).query(np.stack([(X + w) * S[0], (Y + w * .5) * S[1]], -1).reshape(-1, 2).astype(np.float32), k=2, workers=-1)
    e = ((d[:, 1] - d[:, 0]) * 60).reshape(N, N).clip(0, 1).astype(np.float32); id_ = (i[:, 0] % n).reshape(N, N); e = np.clip(e + fbm(20, r, 4) * .5, 0, 1); H = G((1 - (1 - e) ** 1.8) * .016 + r.random(n)[id_].astype(np.float32) * .004, 2)
    s = derau(120, r, N, 10) * .6 + derau(260, r, N, 24) * .4; H += s * .005 + fbm(24, r, 4) * .003; W = campur(['#2c241b', '#4d4032', '#71604b', '#8f7f67'], e * .45 + s * .8 + (r.random(n)[id_] - .5) * .16 + .2)
    lm = np.clip(fbm(5, r, 5) * 1.7 - .12, 0, 1) * e; W += (campur(['#5a6238', '#7b8450'], .5 + s) - W) * (lm * .55)[..., None]; simpan('kulit', W, H, 1024, .55)

def daun():
    r = np.random.default_rng(15); S = 4; q = 512 * S; A = Image.new('RGBA', (1024, 1024))
    def lembar(d, x, y, a, L, w, c, urat=True):   # satu helai daun: dua belah beda terang + tulang daun
        ux, uy = np.cos(a), np.sin(a); nx, ny = -uy, ux; u = np.linspace(0, 1, 15); b = np.sin(np.pi * u ** .8) ** .9 * w; lk = np.sin(u * 2) * L * .06 * r.choice([-1, 1]); mx = x + ux * u * L + nx * lk; my = y + uy * u * L + ny * lk
        for s, k in ((1, 1.12), (-1, .84)): d.polygon(list(zip(mx, my)) + list(zip((mx + nx * b * s)[::-1], (my + ny * b * s)[::-1])), fill=tuple(int(v) for v in np.clip(c * k * 255, 0, 255)) + (255,))
        if urat:
            for t in np.linspace(.15, .8, 6):
                i = int(t * 14)
                for s in (1, -1): d.line([(mx[i], my[i]), (mx[i] + ux * L * .12 + nx * b[i] * .8 * s, my[i] + uy * L * .12 + ny * b[i] * .8 * s)], fill=tuple(int(v) for v in np.clip(c * 1.22 * 255, 0, 255)) + (255,), width=S)
            d.line(list(zip(mx, my)), fill=tuple(int(v) for v in np.clip(c * 1.4 * 255, 0, 255)) + (255,), width=int(S * 1.6))
    def petak(ix, iy, buat):
        im = Image.new('RGBA', (q, q), (0, 0, 0, 0)); buat(ImageDraw.Draw(im)); im = im.resize((512, 512), Image.LANCZOS); a = np.asarray(im).astype(np.float32); al = a[..., 3:] / 255; _, (jj, ii) = distance_transform_edt(a[..., 3] < 200, return_indices=True); rgb = a[..., :3][jj, ii]; A.paste(Image.fromarray(np.concatenate([rgb, al * 255], -1).astype(np.uint8)), (ix * 512, iy * 512))
    HJ = [hx(c) for c in ('#5f7a35', '#6f8a3c', '#4f6b2e', '#85974a', '#587434')]; wr = lambda: HJ[r.integers(len(HJ))] * r.uniform(.82, 1.15)
    kayu = (92, 74, 52, 255)
    def ranting(n, L, w, lev):
        def f(d):
            def cab(x, y, a, pj, l):
                k = 9; T = []
                for i in range(k): T.append((x, y, a)); a += r.normal(0, .10); x += np.cos(a) * pj / k; y += np.sin(a) * pj / k
                d.line([(t[0], t[1]) for t in T] + [(x, y)], fill=kayu, width=max(S, int(S * (2.2 * l))))
                if l > 1:
                    for i in range(1, k, 1 if l > 1 else 2): s = 1 if i % 2 else -1; cab(T[i][0], T[i][1], T[i][2] + s * r.uniform(.5, 1.0), pj * r.uniform(.42, .62) * (1 - i / k * .45), l - 1)
                m = n if l == 1 else max(2, n // 2)
                for i in range(m): t = T[min(k - 1, int((i + .6) / m * k))]; s = 1 if i % 2 else -1; lembar(d, t[0], t[1], t[2] + s * r.uniform(.5, 1.15), L * S * r.uniform(.7, 1.1), w * S * r.uniform(.8, 1.1), wr())
                lembar(d, x, y, a, L * S, w * S, wr())
            cab(q * .5, q * .97, -np.pi / 2, q * .70, lev)
        return f
    def jarum(d):
        for i, u in enumerate(np.linspace(.0, 1, 26)):
            y = q * (.97 - .86 * u); s = 1 if i % 2 else -1; pj = q * .42 * (1 - u) ** .7 + q * .05; a = -np.pi / 2 + s * .95; x1, y1 = q * .5 + np.cos(a) * pj, y + np.sin(a) * pj * .8; d.line([(q * .5, y), (x1, y1)], fill=kayu, width=S * 2)
            for t in np.linspace(0, 1, int(pj / (S * 2.1))):
                for ss in (1, -1): b = a + ss * r.uniform(.55, .95); l = S * r.uniform(17, 26); px, py = q * .5 + (x1 - q * .5) * t, y + (y1 - y) * t; c = hx(['#33502c', '#3f5f33', '#4b6b38', '#2b4526'][r.integers(4)]) * r.uniform(.85, 1.2); d.line([(px, py), (px + np.cos(b) * l, py + np.sin(b) * l)], fill=tuple(int(v * 255) for v in c.clip(0, 1)) + (255,), width=int(S * 1.3))
        d.line([(q * .5, q * .97), (q * .5, q * .1)], fill=kayu, width=S * 4)
    def pakis(d):
        for i, u in enumerate(np.linspace(.03, 1, 22)):
            y = q * (.98 - .92 * u); w = q * .40 * np.sin(np.pi * min(1, .18 + u * .82)) ** .8 * (1 - u * .35) + 4
            for s in (1, -1):
                a = -np.pi / 2 + s * (1.25 - .5 * u); 
                for t in np.linspace(.06, 1, 22):
                    for ss in (1, -1): lembar(d, q * .5 + np.cos(a) * w * t, y + np.sin(a) * w * t, a + ss * 1.0, S * 19 * (1.08 - t * .8) * (1 - u * .35), S * 4.6, wr() * 1.05, False)
        d.line([(q * .5, q * .99), (q * .5, q * .05)], fill=(98, 104, 58, 255), width=S * 3)
    petak(0, 0, ranting(9, 66, 17, 2)); petak(1, 0, ranting(12, 42, 11.5, 3)); petak(0, 1, jarum); petak(1, 1, pakis)
    A.save(KE / 'daun.webp', quality=86, method=6, exact=True); print('daun', (KE / 'daun.webp').stat().st_size // 1024, 'KB')
SEMUA = dict(tanah=tanah, serasah=serasah, kerikil=kerikil, kulit=kulit, daun=daun)
for n in sys.argv[1:] or SEMUA: SEMUA[n]()
