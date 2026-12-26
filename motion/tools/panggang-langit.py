"""Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion/kit/langit.js dan laut.js tinggal membaca gambar).
  langit : assets/langit/awan-<nama>.webp   panorama setengah bola. R = cahaya matahari, G = cahaya langit, B = pekat. Matahari di azimut u = 0 (kit memutarnya mengikuti arah matahari adegan).
           u = azimut / 2pi, v = (tinggi sudut / 80 derajat) ^ 0.6 dari bawah.
  laut   : assets/langit/ombak.webp (R,G = kemiringan, B = puncak pecah) dan assets/langit/buih.webp (R = serat buih, G = gelembung, B = awan derau), ubin berulang.
Butuh venv di luar repo: numpy, scipy, numba, pillow.  Pakai: python motion/tools/panggang-langit.py langit cumulus [lebar] [tutup 0..1] [benih] | laut"""
import sys, time, pathlib, numpy as np
from numba import njit, prange
from PIL import Image
KE = pathlib.Path(__file__).resolve().parents[2] / 'assets/langit'; KE.mkdir(parents=True, exist_ok=True)

def derau3(n, sel, r):   # derau nilai-gradien berulang
    g = r.normal(size=(sel, sel, sel, 3)); g /= np.linalg.norm(g, axis=3, keepdims=True)
    x = np.arange(n) / n * sel; i = x.astype(int); f = x - i; s = f * f * f * (f * (f * 6 - 15) + 10); o = np.zeros((n, n, n), np.float32)
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                G = g[np.ix_((i + a) % sel, (i + b) % sel, (i + c) % sel)]
                d = G[..., 0] * (f - a)[:, None, None] + G[..., 1] * (f - b)[None, :, None] + G[..., 2] * (f - c)[None, None, :]
                w = (s if a else 1 - s)[:, None, None] * (s if b else 1 - s)[None, :, None] * (s if c else 1 - s)[None, None, :]
                o += (d * w).astype(np.float32)
    return o
def worley3(n, sel, r):
    from scipy.spatial import cKDTree
    q = (np.stack(np.meshgrid(*[np.arange(sel)] * 3, indexing='ij'), -1).reshape(-1, 3) + r.random((sel ** 3, 3))) / sel
    p = (np.stack(np.meshgrid(*[np.arange(n)] * 3, indexing='ij'), -1).reshape(-1, 3) + .5) / n
    d, _ = cKDTree(q, boxsize=1.0).query(p, workers=-1); return (1 - np.clip(d * sel, 0, 1)).reshape(n, n, n).astype(np.float32)

@njit(fastmath=True, inline='always')
def amb(T, x, y, z):
    n = T.shape[0]; x = (x - np.floor(x)) * n; y = (y - np.floor(y)) * n; z = (z - np.floor(z)) * n
    i = int(x); j = int(y); k = int(z); a = x - i; b = y - j; c = z - k; i %= n; j %= n; k %= n; I = (i + 1) % n; J = (j + 1) % n; K = (k + 1) % n
    return ((T[i, j, k] * (1 - a) + T[I, j, k] * a) * (1 - b) + (T[i, J, k] * (1 - a) + T[I, J, k] * a) * b) * (1 - c) + ((T[i, j, K] * (1 - a) + T[I, j, K] * a) * (1 - b) + (T[i, J, K] * (1 - a) + T[I, J, K] * a) * b) * c
@njit(fastmath=True, inline='always')
def rapat(x, y, z, A, B, tutup, halus):   # x,z meter mendatar, y tinggi; 0..1
    if y < 700. or y > 3300.: return 0.
    x, z = x * .825 - z * .565, x * .565 + z * .825; x2 = x * .39 - z * .921; z2 = x * .921 + z * .39
    m = amb(A, x / 41000., .37, z / 41000.) * .5 + amb(A, x2 / 12700. + .3, .71, z2 / 12700.) * .5     # gerombolan awan
    h = (y - 700.) / (500. + 2100. * min(max((m - .40) * 3.2, 0.), 1.))                              # awan besar menjulang, awan kecil pipih
    if h >= 1.: return 0.
    b = amb(A, x / 5200., y / 5200., z / 5200.) * .6 + amb(A, x2 / 7300. + .2, y / 7300. + .5, z2 / 7300.) * .4
    c = b * .62 + m * .38 - (1. - tutup) - .42 * h * h - .30 * max(0., 1. - h * 14.)
    if c <= 0.: return 0.
    if halus: w = amb(B, x / 1500., y / 1500., z / 1500.) * .50 + amb(B, x / 560., y / 560., z / 560.) * .30 + amb(B, x2 / 210., y / 210., z2 / 210.) * .20; c -= (1. - w) * .19 * min(1., .35 + h * 1.4)
    return min(max(c * 6.5, 0.), 1.)
@njit(parallel=True, fastmath=True)
def panggang(W, H, y0, y1, A, B, tutup, sun):
    O = np.zeros((y1 - y0, W, 3), np.float32); R = 6371e3
    for q in prange((y1 - y0) * W):
        iy = y0 + q // W; ix = q % W; v = 1. - (iy + .5) / H; e = (v ** (1 / .6)) * 80. * np.pi / 180.; az = (ix + .5) / W * 2 * np.pi
        dx = np.cos(e) * np.cos(az); dy = np.sin(e); dz = np.cos(e) * np.sin(az)
        t0 = R * (-dy + np.sqrt(dy * dy + 2 * 700. / R)); t1 = R * (-dy + np.sqrt(dy * dy + 2 * 3300. / R)); t1 = min(t1, 70000.)
        if t0 > 65000.: continue
        mu = dx * sun[0] + dy * sun[1] + dz * sun[2]; fase = .86 + .30 * mu * mu * mu if mu > 0 else .86 - .14 * mu; perak = max(mu, 0.) ** 22 * 1.3
        T = 1.; L = 0.; G = 0.; t = t0 + ((ix * 7919 + iy * 104729) % 97) / 97. * 30.; kosong = 0
        while t < t1 and T > .012:
            st = 40. + t * .0026; y = dy * t + t * t / (2 * R); x = dx * t; z = dz * t
            if rapat(x, y, z, A, B, tutup, False) <= 0.: t += st * 1.6; continue
            d = rapat(x, y, z, A, B, tutup, True)
            if d > 0.:
                o = 0.; s = 60.
                for k in range(6): o += rapat(x + sun[0] * s, y + sun[1] * s, z + sun[2] * s, A, B, tutup, k < 2) * s * .55; s *= 1.75
                o *= .0042
                c = (np.exp(-o) * .70 + np.exp(-o * .25) * .42) * (fase + perak * np.exp(-o * 2.)) * (1. - .30 * np.exp(-d * 7.))
                g = .42 + .58 * min(max((y - 700.) / 1500., 0.), 1.)
                a = 1. - np.exp(-d * st * .016); hz = np.exp(-(t / 36000.) ** 2); L += T * a * hz * c; G += T * a * hz * g; T *= 1. - a * hz
            t += st
        if dy > .02:                                                        # serat awan tinggi (es, 8 km), di belakang cumulus
            t = R * (-dy + np.sqrt(dy * dy + 2 * 8000. / R)); x = dx * t; z = dz * t; q1 = x * .87 + z * .49; q2 = -x * .49 + z * .87
            wx = amb(A, q1 / 52000., .2, q2 / 52000.); q2 += (wx - .5) * 9000.
            n = amb(A, q1 / 60000., .6, q2 / 15000.) * .45 + amb(A, q1 / 23000., .15, q2 / 5200.) * .33 + amb(A, q1 / 9000., .85, q2 / 1700.) * .22
            a = min(max((n * (.55 + .9 * wx) - .52) * 1.7, 0.), .42) * min(1., max(0., (dy - .07) * 9.)) * np.exp(-(t / 70000.) ** 2); L += T * a * (.80 + .25 * max(mu, 0.) ** 6); G += T * a * .95; T *= 1. - a
        O[iy - y0, ix, 0] = L; O[iy - y0, ix, 1] = G; O[iy - y0, ix, 2] = 1. - T
    return O

def langit(nama, W=8192, tutup=.56, benih=5):
    r = np.random.default_rng(benih); n = 96; H = W // 8
    A = np.clip(sum(derau3(n, s, r) * a for s, a in ((4, 1.), (8, .5), (16, .25), (32, .12))) * .75 + .5, 0, 1).astype(np.float32)
    W1 = worley3(n, 4, r) * .55 + worley3(n, 8, r) * .3 + worley3(n, 16, r) * .15; A = np.clip(A * .55 + W1 * .62, 0, 1).astype(np.float32)
    A = ((np.argsort(np.argsort(A.ravel())) / A.size) ** 1).reshape(A.shape).astype(np.float32) * .5 + A * .5
    B = (worley3(n, 6, r) * .6 + worley3(n, 12, r) * .28 + worley3(n, 24, r) * .12); B = ((B - B.min()) / (B.max() - B.min())).astype(np.float32)
    e = 40 * np.pi / 180; sun = np.array([np.cos(e), np.sin(e), 0.]); t = time.time(); O = panggang(W, H, 0, H, A, B, tutup, sun)
    a = O[..., 2:3]; C = O[..., :2] / np.maximum(a, .02); import scipy.ndimage as nd      # isi warna di luar awan supaya tepinya tidak gelap
    a = a * np.clip(a * 12 - .15, 0, 1); q = max(9, W // 80) | 1; w = nd.gaussian_filter(a[..., 0], q / 3, mode=['nearest', 'wrap']) + 1e-3
    for k in range(2): F = (nd.gaussian_filter(C[..., k] * a[..., 0], q / 3, mode=['nearest', 'wrap']) + 1e-3 * .8) / w; C[..., k] = C[..., k] * np.clip(a[..., 0] * 6, 0, 1) + F * (1 - np.clip(a[..., 0] * 6, 0, 1))
    P = np.concatenate([np.clip(C / np.array([1.25, 1.0]), 0, 1), a], 2); print(nama, W, H, 'tutup', a.mean().round(3), 'cahaya', np.percentile(C[a[..., 0] > .5][:, 0], [5, 50, 95]).round(2), round(time.time() - t, 1), 'dtk')
    f = KE / f'awan-{nama}.webp'; Image.fromarray((P * 255 + .5).astype(np.uint8)).save(f, quality=88, method=4); print(f.name, f.stat().st_size, flush=True)

def laut(N=1024, L=64.):
    r = np.random.default_rng(9); k = np.fft.fftfreq(N, L / N) * 2 * np.pi; KX, KY = np.meshgrid(k, k); K = np.hypot(KX, KY); K[0, 0] = 1; Lw = 5.2 ** 2 / 9.8
    c = KY / K; Ph = np.exp(-1 / (K * Lw) ** 2) / K ** 4 * (np.abs(c) ** 2 * .85 + .15) * np.where(c < 0, .25, 1) * np.exp(-(K * .035) ** 2); Ph[0, 0] = 0
    z = (r.normal(size=(N, N)) + 1j * r.normal(size=(N, N))) * np.sqrt(Ph); f = lambda q: np.real(np.fft.ifft2(q)); h = f(z); sk = 1 / f(1j * KY * z).std() * .16; z *= sk
    dx, dy = f(-1j * KX / K * z), f(-1j * KY / K * z); lam = 1.0; J = lambda m: f(m * z)
    jxx = J(KX * KX / K); jyy = J(KY * KY / K); jxy = J(KX * KY / K); jac = (1 - lam * jxx) * (1 - lam * jyy) - (lam * jxy) ** 2
    sx, sy = f(1j * KX * z), f(1j * KY * z); X, Y = np.meshgrid(np.arange(N), np.arange(N)); import scipy.ndimage as nd
    wr = lambda q: nd.map_coordinates(q, [(Y - lam * dy * N / L) % N, (X - lam * dx * N / L) % N], order=1, mode='grid-wrap')   # puncak meruncing (choppy)
    sx, sy, jac = wr(sx), wr(sy), wr(jac); print('kemiringan', sx.std().round(3), sy.std().round(3), 'jac', np.percentile(jac, [1, 5, 50]).round(2))
    pecah = np.clip((np.percentile(jac, 16) - jac) / (np.percentile(jac, 16) - np.percentile(jac, .5)), 0, 1); q = lambda s: np.clip(s / 1.2 + .5, 0, 1)
    Image.fromarray((np.stack([q(sx), q(sy), pecah], 2) * 255 + .5).astype(np.uint8)).save(KE / 'ombak.webp', quality=92, method=4)
    from scipy.spatial import cKDTree
    M = 1024; P = (np.stack(np.meshgrid(np.arange(M), np.arange(M), indexing='ij'), -1).reshape(-1, 2) + .5) / M
    fb = np.zeros((M, M)); kk = np.fft.fftfreq(M) * M; KK = np.hypot(*np.meshgrid(kk, kk)); KK[0, 0] = 1; w2 = lambda p, a, b: np.real(np.fft.ifft2((r.normal(size=(M, M)) + 1j * r.normal(size=(M, M))) * KK ** -p * (KK > a) * (KK < b)))
    g1, g2 = w2(1.55, 3, 90), w2(1.55, 3, 90); g1 /= g1.std(); g2 /= g2.std(); PW = (P + np.stack([g1.ravel(), g2.ravel()], 1) * .020) % 1.0
    ser = np.zeros(M * M)
    for n, a in ((190, 1.), (900, .75), (4200, .5)):
        d, _ = cKDTree(r.random((n, 2)), boxsize=1.0).query(PW, k=2, workers=-1); s = 1 / np.sqrt(n); ser = np.maximum(ser, a * np.clip(1 - (d[:, 1] - d[:, 0]) / (s * .30), 0, 1) ** 1.6)
    d, _ = cKDTree(r.random((26000, 2)), boxsize=1.0).query(P, workers=-1); gel = np.clip(1 - d * 160, 0, 1)
    aw = w2(1.7, 1, 300); aw = np.clip(aw / aw.std() * .2 + .5, 0, 1)
    Image.fromarray((np.stack([ser.reshape(M, M), gel.reshape(M, M), aw], 2) * 255 + .5).astype(np.uint8)).save(KE / 'buih.webp', quality=86, method=4); print([(x.name, x.stat().st_size) for x in KE.glob('*.webp')])

a = sys.argv[1:]
if a[0] == 'laut': laut()
else: langit(a[1], int(a[2]) if len(a) > 2 else 8192, float(a[3]) if len(a) > 3 else .56, int(a[4]) if len(a) > 4 else 5)
