"""Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 158 bunyi "kurang". Penyebabnya bahan dasarnya, jadi yang diganti bahannya:
  logam kecil   dulu 3-5 nada murni (terdengar "ting" mainan)    → benturan pendek yang menggetarkan puluhan nada acak dan cepat mati + pantulan kecil
  derit, erang  dulu nada kotak yang digoyang                     → gesekan lengket-lepas: ribuan hentakan kecil tidak rata yang membunyikan badan kayu atau baja
  gesekan       dulu desis yang digoyang                          → butir-butir gesekan acak lewat badan bendanya
  suara orang   dulu nada + formant buatan                        → ucapan Kokoro (assets/bunyi/orang.npz) yang ditumpuk, digeser, dan dikaburkan sampai katanya tidak jelas
suara.py lama TIDAK diubah: episode 039-053 yang sudah ditutup memakainya. Episode baru memakai yang di sini.
Semua fungsi di bagian "bunyi" mengembalikan sinyal: C(t, tembus_pelat(3), .6). racikan.py memakainya untuk kejadian berlapis. Dengar: motion/resep/pratinjau-suara.py"""
import os
from suara import *
from scipy.signal import resample_poly, lfilter
_BANK = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/bunyi/orang.npz'))

# ---------- pembantu (tidak masuk katalog) ----------
def _jumlah(d, L):  # L: [(detik, sinyal, keras)] → satu sinyal sepanjang d
    x = np.zeros(N(d))
    for t, y, v in L:
        i = N(t) if t > 0 else 0; y = y[:max(0, len(x) - i)]; x[i:i + len(y)] += y * v
    return x
def _badan(b, f0, lebar, n, tau, redup=.6, miring=.5, d=None):  # getaran benda: n nada acak dari f0 sampai f0*lebar; yang tinggi lebih cepat mati
    g = rg(b); f = np.sort(f0 * lebar ** ((np.arange(n) + g.random(n)) / n)); f = f[f < 15000]; d = d or min(2.5, tau * 6); t = T(d); y = np.zeros(len(t))
    for q in f: y += (.35 + .65 * g.random()) * (f0 / q) ** miring * np.exp(-t / (tau * (f0 / q) ** redup)) * np.sin(TAU * q * t + TAU * g.random())
    return norm(y)
def _bentur(b, f0=600, lebar=14, n=26, tau=.05, keras=.7, berat=0., redup=.6, miring=.5):  # satu benturan: kontak 1-3 ms → badan; berat = dentum rendah
    g = rg(b + 7); L = .0008 + .0022 * (1 - keras); p = np.hanning(N(L) + 2) * (1 + .5 * g.standard_normal(N(L) + 2)); y = norm(fftconvolve(p, _badan(b, f0, lebar, n, tau, redup, miring)))
    kl = saring(der(.02, b + 3), 1800, 9000, 1) * turun(.02, .0022, .0002); y[:len(kl)] += .55 * keras * norm(kl)[:len(y)]
    if berat: q = gedebuk(b + 5, 95, .035); m = max(len(y), len(q)); y = np.pad(y, (0, m - len(y))) + berat * np.pad(q, (0, m - len(q)))
    return norm(np.tanh(1.3 * norm(y)))
def _pantul(b, buat, n=4, jeda=.05, susut=.55, v=.5):  # benturan yang memantul beberapa kali, makin rapat dan makin pelan
    g = rg(b); L, t, a, j = [], 0., 1., jeda
    for i in range(n + 1): L.append((t, buat(b + 13 * i), a)); t += j * (.85 + .3 * g.random()); a *= v * (.8 + .4 * g.random()); j *= susut
    return _jumlah(t + .35, L)
def _ruang(x, b=1, panjang=.10, kadar=.35, z=5200):  # pantulan dinding dekat, supaya tidak terdengar kering
    r = saring(der(panjang * 5, b), 220, z, 1) * np.exp(-T(panjang * 5) / panjang); r[:N(.004)] = 0; r /= np.sqrt((r ** 2).sum()); y = fftconvolve(x, r); y[:len(x)] += x / max(kadar, 1e-6); return y * kadar
def _butir(d, b, padat, gerak=None):  # hentakan acak; gerak: kecepatan 0..1 per sampel (bungkus)
    g = rg(b); p = g.random(N(d)); e = np.ones(N(d)) if gerak is None else gerak; return (p < padat * e / SR) * g.lognormal(0, .8, N(d)) * np.sign(g.random(N(d)) - .5) * e ** .5
def _gesek(d, b, badan, padat=2500, gerak=None): return norm(fftconvolve(_butir(d, b, padat, gerak), badan)[:N(d)])
def _lekat(d, b, f, badan, goyang=.3, putus=.25):  # lengket-lepas: hentakan f kali/dtk yang iramanya menggelincir, sesekali tersangkut
    g = rg(b); x = np.zeros(N(d)); t = .01; naik = lambat(d, b + 1, 1.8, 1 - goyang, 1 + goyang); kuat = lambat(d, b + 2, 5, .15, 1)
    f = np.broadcast_to(np.asarray(f, float), x.shape)
    while t < d - .01:
        i = N(t); i = min(i, len(x) - 1); x[i] += kuat[i] * (.6 + .6 * g.random()); t += (1 + .22 * g.standard_normal() * .6) / max(4., f[i] * naik[i]) + (.03 + .10 * g.random() if g.random() < putus * .06 else 0)
        t = max(t, (i + 2) / SR)
    return norm(fftconvolve(x, badan)[:N(d)])
def _muat():
    if not hasattr(_muat, 'B'): _muat.B = {k: v.astype(float) / 32768 for k, v in np.load(_BANK).items()}
    return _muat.B
def _orang(nama, laju=1.):  # potongan bank di SR kita; laju > 1 = lebih tinggi dan lebih cepat (orang berteriak menaikkan nada)
    from fractions import Fraction
    q = Fraction(SR / 24000 / laju).limit_denominator(80); return resample_poly(_muat()[nama], q.numerator, q.denominator)
def _teriakan(nama, b, laju=1.16): x = _orang(nama, laju); x = saring(x, 260, 6500, 1); x = x + 1.2 * saring(x, 1100, 3600, 1); return norm(np.tanh(3.2 * norm(x)))   # suara biasa → diteriakkan: nada naik, tengah menonjol, sedikit pecah
def _kabur(x, b, w=.045):  # ucapan → tidak jelas katanya: potongan 45 ms ditukar tempat dengan tetangganya
    m = N(w); n = len(x) // m; g = rg(b); u = np.argsort(np.arange(n) + 3.2 * g.random(n)); y = np.zeros(len(x) + m); h = np.hanning(2 * m)
    for i, j in enumerate(u): q = x[j * m:j * m + 2 * m]; y[i * m:i * m + len(q)] += q * h[:len(q)]
    return y[:len(x)]
def _panjang(x, d):  # ulang atau potong sampai d detik
    n = N(d); return np.tile(x, n // len(x) + 1)[:n]
_LOGAM = lambda b: _badan(b, 240, 22, 34, .030); _KAYU = lambda b: _badan(b, 210, 14, 22, .009, .3, .35); _TANAH = lambda b: saring(der(.012, b), 350, 5200, 1) * turun(.012, .0025, .0003)

_geser_baut = lambda b, d: tutup(_gesek(d, b, _badan(b, 700, 12, 22, .012), 3500, np.linspace(.3, 1, N(d))), .01, .005)
_keramik = lambda b, k=1.: _bentur(b, 1650 * k, 5.5, 9, .055, .6, .12, 1.)
_KAIN = lambda b: norm(saring(der(.12, b), 220, 3200, 1) * turun(.12, .018, .002))
def _ban(d, b):  # ban menyentuh landasan: karet mencicit pendek, kasar, nadanya turun
    u = T(d) / d; f = 1150 * (1 - .35 * u) * (1 + .05 * lambat(d, b, 45, -1, 1)); s = np.tanh(2 * nada(f)) * .5 + .3 * nada(f * 1.51) + .9 * norm(saring(der(d, b + 1), 750, 2600, 1)); return tutup(norm(np.tanh(1.5 * s * lambat(d, b + 2, 60, .3, 1))) * (1 - u) ** .7, .004, .05)

# ---------- bunyi ----------
def tembus_pelat(b=1, n=6, laju=.075):  # peluru menembus kulit pesawat: letup tajam, pelat tipis bergetar, serpih kecil jatuh
    g = rg(b); L = []
    for i in range(n):
        t = i * laju * (.7 + .6 * g.random()); s = .55 + .45 * g.random(); p = saring(der(.05, b * 61 + i), 500, 9000, 1) * turun(.05, .0035, .0001); L += [(t, norm(p), s), (t + .0008, _bentur(b * 67 + i, 230 + 90 * g.random(), 18, 30, .028, 1., .5), .8 * s)]
        L += [(t + .06 + .25 * g.random(), _bentur(b * 71 + 9 * i + j, 2600 + 1500 * g.random(), 4, 7, .012, .5), .10 * g.random()) for j in range(3)]
    return tutup(norm(np.tanh(1.5 * _jumlah(n * laju + .55, L))), .0005, .15)
def derit_baja(d, b=1, f=34., berat=1.):  # baja besar mengerang dan berderit: lambung, menara, pelat yang ditekuk (pengganti erang)
    x = _lekat(d, b, f, _badan(b + 3, 88, 26, 40, .13, .45, .55), .45, .5); y = _lekat(d, b + 9, f * 2.7, _badan(b + 5, 420, 9, 22, .05), .3, .9) * lambat(d, b + 4, 2.5, 0, 1) ** 2; r = saring(der(d, b + 6), 50, 260) * lambat(d, b + 7, 4, .1, 1)
    return tutup(norm(np.tanh(1.6 * norm(x + .45 * y + .35 * berat * norm(r)))), .06, .3) * .5
def derit_engsel(d, b=1, f=170.):  # engsel, roda katup, atau katrol kering yang mencicit
    t = T(d); x = _lekat(d, b, f * (1 + .5 * np.sin(PI_ * t / d)), _badan(b, 620, 8, 16, .018), .22, .8); return tutup(norm(_ruang(x, b, .07, .4)[:N(d)]), .02, .06) * .6
def derit_kayu(d, b=1, f=42.):  # kayu berderit: papan geladak, roda gerobak, kursi
    t = T(d); x = _lekat(d, b, f * (1 + .8 * t / d), _KAYU(b), .5, 1.2); return tutup(norm(_ruang(x, b, .05, .45)[:N(d)]), .03, .1) * .6
def seret(d, b=1, bahan='logam', kasar=.5):  # benda berat diseret; bahan: logam, kayu, tanah
    e = lambat(d, b, 3.5, .25, 1); x = _gesek(d, b + 1, dict(logam=_LOGAM, kayu=_KAYU, tanah=_TANAH)[bahan](b + 2), 900 + 3500 * kasar, e); r = saring(der(d, b + 3), 60, 330) * e; return tutup(norm(np.tanh(1.5 * norm(x + .45 * norm(r)))), .05, .15) * .45
def teriakan(d=2., b=1, n=4):  # beberapa tentara berteriak bersahutan, katanya tidak jelas
    g = rg(b); L = [((d - .9) * (i / max(1, n)) * (.8 + .4 * g.random()), _teriakan(f'teriak{(b * 3 + i * 7) % 10}{(b + i) % 2}', b + i, 1.08 + .2 * g.random()), .5 + .5 * g.random()) for i in range(n)]
    return tutup(norm(_ruang(_jumlah(d, L), b, .16, .45, 3800)[:N(d)]), .01, .25)
def sorai(d=3., b=1, n=26):  # banyak orang bersorak menang (pengganti sorak)
    g = rg(b); L = []
    for i in range(n):
        x = _teriakan(f'{"hore" if i % 4 else "teriak"}{(b + i * 3) % 10}{i % 2}', b + i, .98 + .34 * g.random()); L.append((max(0, d - .5) * g.random() ** 1.6 if i > n // 4 else .12 * g.random(), x, .25 + .75 * g.random() ** 1.5))
    k = [(d * g.random(), saring(der(.03, b * 100 + i), 700 + 500 * g.random(), 3300) * turun(.03, .005, .0004), .35 * g.random()) for i in range(int(d * 34))]
    return tutup(norm(np.tanh(1.4 * norm(_ruang(_jumlah(d, L + k), b, .20, .5, 4500)[:N(d)]))), .02, .5)
def gumam_orang(d=3., b=1, n=12):  # kerumunan bergumam, tidak ada kata yang jelas
    g = rg(b); x = np.zeros(N(d))
    for i in range(n): y = _kabur(_panjang(_orang(f'obrol{(b * 5 + i) % 13:02}', .9 + .2 * g.random()), d + 2.), b + i, .11); k = N(2. * g.random()); x += y[k:k + len(x)] * (.4 + .6 * g.random()) * lambat(d, b + 50 + i, .9, 0, 1)
    return tutup(norm(_ruang(saring(x, 140, 2600, 1), b, .18, .5, 2400)[:N(d)]), .2, .3)
def telepon(d=2., b=1):  # suara orang di ujung telepon atau radio, kata tidak jelas (pengganti corong)
    x = _kabur(_panjang(_orang(f'obrol{b % 10:02}'), d), b, .07); x = np.tanh(4 * norm(saring(x, 480, 2700, 3))); return tutup(norm(x + .05 * saring(der(d, b), 500, 3000, 1) + .03 * _butir(d, b + 1, 60)), .01, .04) * .3
def bisikan(d=2., b=1):  # orang berbisik: bentuk mulut dari ucapan asli, pita suaranya diganti hembusan napas
    x = _panjang(_orang(f'obrol{(b * 3) % 10:02}', .97), d); x = np.append(x[0], x[1:] - .95 * x[:-1]); m = N(.024); h = m // 2; w = np.hanning(m); r = der(d + .1, b); y = np.zeros(len(x) + m)
    for i in range(0, len(x) - m, h):
        s = x[i:i + m] * w; a = np.correlate(s, s, 'full')[m - 1:m + 24]
        if a[0] < 1e-6: continue
        from scipy.linalg import solve_toeplitz
        c = solve_toeplitz(np.append(a[0] * 1.001, a[1:24]), a[1:25]); q = lfilter([1.], np.append(1., -c), r[i:i + m] * w); y[i:i + m] += q * np.sqrt((s ** 2).sum() / ((q ** 2).sum() + 1e-12)) * w
    return tutup(norm(saring(y[:len(x)], 500, 8000, 1)), .02, .08)
def tarik_napas(b=1, berat=.5):  # satu tarikan lalu hembusan napas lewat mulut; berat = terengah
    a, z = .55 - .15 * berat, .75 - .2 * berat; g = rg(b); f = 1 + .1 * g.standard_normal()
    def h(d, F, puncak): e = np.interp(T(d) / d, [0, puncak, .7, 1], [0, 1, .55, 0]) ** 1.3 * lambat(d, b, 18, .8, 1); r = der(d, b + int(d * 1000)); return norm(sum(k * saring(r, q * f * .82, q * f * 1.2, 1) for q, k in F) + .12 * saring(r, 3500, 9000, 1)) * e
    return _jumlah(a + z + .2, [(0, h(a, ((620, .5), (1750, 1.), (2900, .8)), .55), .6), (a + .08, h(z, ((480, 1.), (1150, .8), (2400, .35)), .22), 1.)])
def langkah_regu(n=10, laju=.5, b=1, orang=6, tanah='kerikil'):  # banyak sepatu bot berjalan bersama, tidak persis serempak; tanah: kerikil, keras
    g = rg(b); L = []
    for o in range(orang):
        geser, v, f = .035 * g.standard_normal(), .5 + .5 * g.random(), .85 + .3 * g.random()
        for i in range(n):
            t = max(0, .06 + i * laju + geser + .012 * g.standard_normal()); s = b * 1000 + o * 50 + i; e = np.interp(T(.16), [0, .015, .06, .10, .16], [0, 1, .35, .6, 0]); L += [(t, gedebuk(s, 88 * f, .022), .55 * v)]
            L += [(t, _gesek(.16, s, _TANAH(s), 5200, e), .5 * v)] if tanah == 'kerikil' else [(t, _bentur(s, 380 * f, 9, 14, .012, .5), .4 * v), (t + .07, _bentur(s + 9, 520 * f, 9, 12, .009, .4), .22 * v)]
    return norm(_jumlah(n * laju + .4, L))
