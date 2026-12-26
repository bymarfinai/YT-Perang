# uji-alam — suara adegan uji kit alam + kit efek; tiap bunyi menempel ke kejadian di ep.src (detik yang sama).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/uji-alam/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
C = Campur(37.)
angin = lambda d, b: saring(laut(d, b), 180, 2400, 1)
def burung(b): g = rg(b); return np.concatenate([np.concatenate([tutup(nada(np.linspace(f, f * r, N(l))), .008, .02), np.zeros(N(.05 + .06 * g.random()))]) for f, r, l in ((2600 + 1500 * g.random(), .75 + .6 * g.random(), .05 + .07 * g.random()) for _ in range(4 + int(4 * g.random())))])
# 1 padang rumput
C(0, angin(5.2, 1), .34); [C(a, burung(i + 3), v, p, .5) for i, (a, v, p) in enumerate(((.5, .035, -.6), (1.9, .028, .5), (3.1, .04, .2), (12.2, .03, -.4), (15.0, .03, .5), (23.6, .045, -.5), (25.0, .035, .4), (26.4, .04, 0)))]
# 2 jip datang, menghantam genangan
t = np.arange(N(6.1)) / SR + 4.9; z = np.interp(t, [4.9, 7, 8, 8.5, 9, 10, 11], [34, 22.1, 16.8, 14, 11.4, 6.2, 1]); r = np.hypot(3.6, z - 6.4); C(4.9, tutup(lewat(r, lambda d: mesin(d, 21, lambda u: 1.5 + .12 * np.sin(u * 40)), 5), .3, .5), 1.0, 0, .08, 'jip')
for a, v, p in ((8.52, .75, -.3), (8.62, .7, .2), (8.95, .8, 0), (9.05, .6, .3)): C(a, saring(plume(int(a * 100)), 260, 7000, 1)[:N(1.5)] * turun(1.5, .38, .02), v, p, .12, 'genangan')
C(8.5, gemericik(1.8, 24, 60), .4); C(9.9, gemericik(1.2, 25, 40), .25)
# 3 patroli: lima orang, langkah tidak serempak
C(10.9, angin(6.2, 31), .26); [C(11 + .13 * i, saring(langkah(10, .56 + .02 * i, 33 + i), None, 1500), .20 - .02 * i, (i - 2) * .3, .06) for i in range(5)]; C(12.6, gemericik(1.0, 38, 25), .2, .2)
# 4 sungai
C(16.9, belah(6.2, 41), .20); C(16.9, gemericik(6.2, 42, 46), .62, -.2); C(16.9, gemericik(6.2, 43, 26), .36, .4)
# 5 hutan
C(22.9, angin(5.2, 51), .46)
# 6 tank dan bom
C(27.9, mesin(9, 61, lambda u: .62 + .10 * u), .62, .3, .1, 'tank'); C(28.6, erang(3, 62, 120), .10, .4)
for a, s, p in ((28.9, 1.2, .2), (31.3, .95, -.5), (34.2, 1.5, .25)): C(a - .55, siul(.55, int(a), 2100, 900), .22, p); C.redam(a - .30, .34, .45); C(a, ledak(int(a * 10), s), 1.0, p, .24, 'bom'); C(a + .35, saring(der(1.7, int(a) + 5), 500, 4200, 1) * lambat(1.7, 9, 40, 0, 1) ** 3 * turun(1.7, .6, .2), .16, p)
C(32.7, plume(327, 1.2), .85, -.2, .2, 'air'); [C(a, ledak(int(a * 7), .7), .80, .45, .2, 'meriam tank') for a in (30.2, 33.3)]
[C(28.6 + i * .86, saring(der(.09, 80 + i), 900, 6000) * turun(.09, .02, .001), .22, (i % 3 - 1) * .5) for i in range(9)]; [C(30 + i * .13, gedebuk(90 + i, 130, .03), .22, -.4 + i * .06) for i in range(12)]
C.simpan(sys.argv[1])
