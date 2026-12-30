"""Bunyi cuaca, pasangan motion/kit/cuaca.js (30 Des 2026). Belum dinilai user.
Pakai di sfx.py episode, sesudah `from suara import *`:
  from cuaca import *
  hujan_deras(C, a, z, v=1.)        # a..z = dari detik sampai detik; v = keras; b = benih
  petir(C, 6.35, .55, v=1.)         # detik KILATNYA dan jarak km, sama dengan CUACA.atur({petir: [[6.35, .55, arah]]}); guntur menyusul 2,9 detik per km (dekat = retakan tajam, jauh = gemuruh)
  naik(C, hujan_deras, a, z)        # bunyi apa pun yang membesar dari sunyi sampai penuh (gerimis menjadi badai)
Bunyi latar resep suasana ('gerimis-pagi', 'hujan-deras', 'badai-petir', 'badai-laut', 'badai-pasir') memanggil fungsi di sini lewat suasana.latar()."""
from suara import *
from suara import _alas

# ---------- bahan ----------
def _rms(x, r=.05): return x * r / (np.sqrt(np.mean(x ** 2)) + 1e-9)
def _titik(d, b, laju, f0, f1, tau=.004):  # butir air satu-satu: denting sangat pendek dengan nada acak
    g = rg(b); x = np.zeros(N(d)); n = int(laju * d); L = N(tau * 9)
    t = np.arange(L) / SR
    for i, f, v in zip(g.integers(0, max(1, N(d) - L), n), np.exp(g.uniform(np.log(f0), np.log(f1), n)), g.random(n) ** 3): x[i:i + L] += v * np.sin(TAU * f * t * (1 + 3 * t)) * np.exp(-t / tau)
    return x
def _gust(d, b, hz=.35, lo=.35): return lambat(d, b, hz, lo, 1.)
def _stereo(C, a, f, v, b, lebar=.55, kirim=0.): C(a, f(b), v * .72, -lebar, kirim); C(a, f(b + 50), v * .72, lebar, kirim)   # dua sisi tidak sama, jadi hujannya terasa mengelilingi

# ---------- bunyi latar ----------
def gerimis(C, a, z, v=1., b=1):  # gerimis: butir jatuh satu-satu di daun dan genangan
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(_titik(d, s, 150, 1800, 7000, .003)) + .55 * _rms(saring(der(d, s + 1), 3200, 9000, 1) * lambat(d, s + 2, 3, .6, 1)) + .35 * _rms(_titik(d, s + 3, 11, 500, 1400, .012)), .15, .25), .034), v, b)
def hujan_deras(C, a, z, v=1., b=1):  # hujan deras di tanah terbuka: desau tebal, butir besar, dan gemuruh rendah
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(saring(der(d, s), 900, 7500, 1) * lambat(d, s + 1, 6, .75, 1)) + .75 * _rms(_titik(d, s + 2, 900, 900, 5200, .004)) + .4 * _rms(saring(der(d, s + 3), 140, 600, 1) * lambat(d, s + 4, 2, .6, 1)), .15, .25), .062), v, b)
def hujan_seng(C, a, z, v=1., b=1):  # hujan di atap seng, helm, atau badan kendaraan: pletak logam rapat
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(reso(_titik(d, s, 420, 700, 3600, .003), [410, 930, 1620, 2750], 9)) + .55 * _rms(saring(der(d, s + 1), 500, 3800, 1) * lambat(d, s + 2, 8, .7, 1)), .15, .25), .055), v, b, .4, .08)
def hujan_kaca(C, a, z, v=1., b=1):  # hujan menampar kaca kokpit atau kabin, teredam dari dalam
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(saring(_titik(d, s, 300, 500, 2400, .004), None, 2600)) + .7 * _rms(saring(der(d, s + 1), 300, 1700, 1) * lambat(d, s + 2, 5, .5, 1)), .1, .2), .05), v, b, .45)
def angin_badai(C, a, z, v=1., b=1):  # angin badai: gemuruh yang datang bergelombang, melolong di puncaknya
    d = z - a + .1
    def f(s): g = _gust(d, s, .7, .25); return _rms(tutup(_rms(saring(der(d, s + 1), 70, 700, 1) * g) + .6 * _rms(saring(der(d, s + 2), 500, 2600, 1) * g ** 2) + .38 * _rms(reso(der(d, s + 3), [340 , 455, 700], 16) * g ** 3), .2, .3), .062)
    _stereo(C, a, f, v, b, .6, .05)
def badai_laut(C, a, z, v=1., b=1):  # laut mengamuk: ombak besar bergulung, angin melolong, hujan mendatar
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(saring(der(d, s), 45, 420, 1) * _gust(d, s + 1, .5, .3)) + .7 * _rms(saring(der(d, s + 2), 400, 5200, 1) * _gust(d, s + 3, .8, .2) ** 2), .2, .3), .066), v, b)
    angin_badai(C, a, z, .62 * v, b + 7); C(a, _rms(saring(der(d, b + 9), 2600, 8500, 1) * lambat(d, b + 10, 7, .6, 1), .020), v)
def angin_pasir(C, a, z, v=1., b=1):  # debu tipis tertiup di gurun: desis pasir merayap dan angin kering
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(saring(der(d, s), 3800, 9500, 1) * _gust(d, s + 1, 1.1, .15) ** 2) + .9 * _rms(saring(der(d, s + 2), 200, 1100, 1) * _gust(d, s + 3, .6, .4)), .2, .3), .040), v, b)
def badai_pasir(C, a, z, v=1., b=1):  # badai pasir: deru berat, pasir menggosok semuanya, butir menghantam kain dan logam
    d = z - a + .1; _stereo(C, a, lambda s: _rms(tutup(_rms(saring(der(d, s), 60, 520, 1) * _gust(d, s + 1, .8, .45)) + .75 * _rms(saring(der(d, s + 2), 2200, 8800, 1) * _gust(d, s + 3, 1.6, .35)) + .35 * _rms(_titik(d, s + 4, 700, 2200, 7500, .002)), .2, .3), .068), v, b)
    angin_badai(C, a, z, .45 * v, b + 11)

# ---------- kejadian ----------
def guntur(b=1, km=1.):  # satu guntur, tanpa jedanya: dekat = retakan lalu dentum, jauh = gemuruh panjang berguling
    d = 3.2 + 1.6 * min(km, 3); g = rg(b); dk = 1 / (1 + (km / .8) ** 2); x = np.zeros(N(d))
    def taruh(t, y, v):
        i = N(t); y = y[:max(0, len(x) - i)]; x[i:i + len(y)] += v * y
    for k in range(int(5 + 9 * dk)): q = .09; taruh(.015 * k + .10 * g.random() * (k > 2), saring(np.sign(der(q, b * 17 + k)) * np.abs(der(q, b * 17 + k)) ** 1.6, 700, 7800, 1) * turun(q, .012 + .014 * g.random(), .0004), dk * (.35 + .5 * g.random()))   # sobekan udara
    for k in range(3 + int(2 * min(km, 3))):   # gulungan: pantulan dari awan dan bukit, makin rendah
        t0 = (.05 + .40 * k + .25 * g.random()) if k else .04; q = min(1.9, d - t0 - .05); f = max(70, (420 if k == 0 else 210) * (.45 + .55 * dk) * (1 - .10 * k)); y = saring(der(q, b * 29 + k), 24, f, 2); taruh(t0, y / (np.max(np.abs(y)) + 1e-9) * turun(q, .30 + .16 * k, .03 + .10 * (1 - dk)), (1 if k == 0 else .72 * .84 ** k))
    q = d - .1; taruh(.05, nada(33 + 26 * np.exp(-T(q) * 5)) * turun(q, .55, .02), .55 * dk)
    return tutup(norm(np.tanh(1.7 * norm(x))), .002, .8)
def petir(C, t, km=1., v=1., p=0., b=1):  # kilat di detik t, guntur menyusul sesuai jaraknya
    C(t + 2.94 * km, guntur(b, km), v * (1.15 / (1 + (km / 2.2) ** 1.3)), p, .28, 'guntur')
    if km < .35: C(t, tutup(saring(der(.12, b + 3), 2500, 9500, 1) * turun(.12, .02, .001), .001, .04), .35 * v, p, .1, 'retakan kilat')
def hempasan_ombak(C, t, v=1., p=0., b=1, besar=1.):  # ombak pecah di haluan: dentum lambung, air tersembur, lalu berjatuhan di geladak
    C(t, gedebuk(b, 40, .24), .9 * v, p, .15, 'ombak menghantam'); d = 2.3; y = saring(der(d, b + 1), 160, 5200, 1) * turun(d, .42 * besar, .07); C(t + .03, norm(tutup(y, .01, .4)), .75 * v, p, .12); C(t + .75, gemericik(1.7, b + 2, 60) * turun(1.7, .6, .1), 2.4 * v, -p, .12)
def tetes_air(C, a, z, v=.5, p=0., b=1, jeda=.6):  # air menetes dari atap atau helm sesudah hujan
    g = rg(b); t = a
    while t < z - .1: f = 700 + 700 * g.random(); q = .09; C(t, tutup(nada(f * (1 + 1.1 * T(q) / q), q) * turun(q, .022, .002), .001, .02), v * (.5 + .5 * g.random()), p + .3 * (g.random() - .5), .12, 'tetes'); t += jeda * (.6 + .8 * g.random())
class _Naik:
    def __init__(s, C, a, z, pangkat): s.C, s.a, s.z, s.k = C, a, z, pangkat
    def __call__(s, t, x, v=1., *r): n = len(x); w = np.clip((t - s.a + np.arange(n) / SR) / max(.1, s.z - s.a), 0, 1) ** s.k; s.C(t, x * w, v, *r)
def naik(C, fungsi, a, z, v=1., b=1, pangkat=1.6): fungsi(_Naik(C, a, z, pangkat), a, z, v, b)   # bunyi latar yang membesar dari sunyi di detik a sampai penuh di detik z
