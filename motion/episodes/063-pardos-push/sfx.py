# 063 — Pardo's Push: dua jet = gemuruh terus; begitu mesin Aman mati, tinggal angin dan satu jet yang sakit. Waktunya dari adegan (waktu.json, dicetak WAKTU() di scene).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/063-pardos-push/sfx.py <keluar.wav>
import sys, os, json; D0 = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D0, '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import ladang_sunyi, napas, bakar
from bahan import tarik_napas, derit_baja, derit_engsel, seret, _bentur
kt = kata(R + '/output/mf/063-pardos-push/kata.js'); W = json.load(open(D0 + '/waktu.json')); A = W['adegan']; TOTAL = W['TOTAL']; C = Campur(TOTAL); L = lambda n: (A[n], A[list(A)[list(A).index(n) + 1]] if n != 'tutup' else TOTAL)
def luar(a, z, v, b, k=lambda u: 1. + 0 * u, s=.3): C(a - .05, jet(z - a + .15, b, 1650., k), .45 * v, 0, .06, 'jet'); C(a, angin(z - a + .1, b + 5, s), 0.55 * v)
# 1 hook: bensin menyembur, jet teman mendekat
a, z = L('hook'); luar(a, z, .62, 10); C(a, selang(z - a, 11), .62, -.1, .06, 'bensin menyembur'); C(a, desis(z - a, 12), .30, -.1, .04); C(a + .4, saring(jet(z - a - .4, 13, 1300.), None, 1800) * np.linspace(.1, 1.25, N(z - a - .4)) ** 1.5, .8, .25, .1, 'jet Pardo mendekat'); C(a + .02, gedebuk(14, 46, .3), .9, 0, .2); [C(a + .5 + 1.1 * i, derit_baja(.7, 15 + i, 48, .6), .30, -.3, .15) for i in range(3)]
# 2 pilot: di dalam kokpit, tuas didorong di "push"
a, z = L('pilot'); p = kt('push') - .3 - a; kokpit_jet(C, a, z, 0.59, 20, lambda u: 1 + .28 * np.clip((u * (z - a) - p) / .6, 0, 1)); C(a + .15, napas(21), .55, 0, .03, 'napas masker'); C(a + 1.75, napas(22), .5, 0, .03); C(kt('push') - .28, saring(der(.3, 23), 700, 3600, 1) * np.sin(np.linspace(0, PI_, N(.3))), .30, -.2, .05, 'tuas didorong'); C(kt('push') + .02, gedebuk(24, 70, .12), .9, 0, .1)
# 3 tanah: prajurit mengangkat senapan, dua jet melintas di atas
a, z = L('tanah'); ladang_sunyi(C, a, z, .9, 30); [C(a + .15 + .4 * i, saring(der(.22, 31 + i), 900, 4200, 1) * np.sin(np.linspace(0, PI_, N(.22))) ** 2, .30, (-.4, .3, 0, .5)[i], .04, 'rumput tersibak') for i in range(4)]
[kokang(C, x, .30, q, 35 + i) for i, (x, q) in enumerate([(a + .12, -.35), (kt('captured') + .95, .35)])]; d = z - a + .4; t = T(d) - 2.35; C(a, tutup(lewat(np.sqrt((t * 95) ** 2 + 42 ** 2), lambda q: jet(q, 39, 1500.) * 2.6, 26), .3, .3), .5, 0, .3, 'dua jet melintas')
# 4 tanya: dari kursi Pardo, pantat jet teman membesar
a, z = L('tanya'); kokpit_jet(C, a, z, 0.65, 40); C(a, saring(jet(z - a, 41, 1500.), 90, 2200) * np.linspace(.3, 1.2, N(z - a)), .55, 0, .06); C(a + .5, napas(42), .5, 0, .03); C(kt('push', 1) - .02, gedebuk(43, 60, .16), .8, 0, .12)
# 5 judul: dari atas, ledakan antipesawat makin rapat
a, z = L('judul'); luar(a, z, .55, 50, s=.6); C(a, gedebuk(51, 40, .4), 1.1, 0, .3)
for i, x in enumerate(W['flak']): C(x, flak(60 + i), .50 + .016 * i, (-1) ** i * (.15 + .03 * (i % 9)), .22, 'flak'); C(x, ledak(90 + i, .28, .35)[:N(.7)], .34, (-1) ** i * .4, .15)
# 6 kena: teman kena, lalu diri sendiri
a, z = L('kena'); kokpit_jet(C, a, z, 0.49, 110); C(a, angin(z - a, 111, .5), .5); [C(x, flak(112 + i), (.5, .4, .22, .4, .5)[i], (-.6, .5, -.3, .6, .2)[i], .2) for i, x in enumerate(W['kena'])]
b1, h1 = kt('both'), kt('hit') - .02; C(b1 - .02, ledak(120, .8), 1.15, .35, .2, 'jet teman kena'); C(b1 + .05, sobek(.4, 121), .45, .4, .1); C.redam(h1 - .10, .10, .2); C(h1, ledak(122, 1.5), 1.6, -.1, .2, 'KITA KENA'); C(h1, gedebuk(123, 38, .4), 1.4, 0, .2); C(h1 + .04, sobek(.6, 124), .8, -.2, .1); C(h1 + .06, gemericik(.6, 125, 40), .4, 0, .1)
# 7 bensin: jarum turun, lampu peringatan
a, z = L('bensin'); kokpit_jet(C, a, z, 0.55, 130); q = a + .1
while q < z - .1: C(q, nada(1180, .11) * turun(.11, .05), .17, .3, .05, 'peringatan'); q += .419
C(a + .12, derit_engsel(1.6, 131, 260), .16, 0, .04, 'jarum turun'); [C(a + .2 + .62 * i, jantung(132 + i), .85, 0, .05) for i in range(5)]; C(kt('losing') + .4, tarik_napas(138, .9), .75, 0, .04, 'Aman terengah')
# 8 peta: garis putus-putus, lalu silang
a, z = L('peta'); C(a, kertas(140, .4), .75, 0, .06); C(a + .02, gedebuk(141, 62, .2), .7, 0, .15); [C(a + .05 + .05 * i, gedebuk(400 + i, 150 - 4 * i, .03), .30, .4 - .08 * i, .06, 'rute') for i in range(9)]; C(a, saring(jet(z - a, 142), None, 500), .35); pensil(C, a + .1, a + 1.0, .60, 143); C(a + 1.02, gedebuk(144, 58, .18), 1.3, .1, .15, 'SILANG'); C(a + 1.02, saring(der(.12, 145), 900, 5000, 1) * turun(.12, .04), .5, .1, .05); C(a + 1.14, saring(der(.12, 146), 900, 5000, 1) * turun(.12, .04), .45, .1, .05)
# 9 hidung: jet membesar, lalu menempel
a, z = L('hidung'); luar(a, z, .6, 150, s=.5); C(a, saring(jet(z - a, 151, 1350.), None, 2400) * np.linspace(.15, 1.2, N(z - a)), .8, .1, .08); k = kt('back') - .02; C(k, gedebuk(152, 54, .22), 1.5, 0, .15, 'hidung menempel'); C(k, denting(153, (190, 430, 860), .2), .55, 0, .15); C(k + .1, derit_baja(max(.4, z - k - .1), 154, 40), 1.0, 0, .15, 'badan berderit')
# 10 kasar: udara mengaduk, jet terlempar
a, z = L('kasar'); d = z - a; luar(a, z, .65, 160, s=.9); C(a, coklat(d, 161, 130) * lambat(d, 162, 7, .1, 1) ** 2, .30, 0, .1, 'udara mengaduk'); [C(a + .1 + .21 * i, gedebuk(163 + i, 60 + 9 * (i % 3), .08), .75, (-1) ** i * .3, .08) for i in range(4)]
k = kt('too') - .06; C(k, gedebuk(170, 44, .3), 1.5, 0, .2, 'terlempar'); C(k, sobek(.35, 171), .5, .1, .1); C(k + .05, saring(jet(1.3, 172, 1500., lambda u: 1.25 - .7 * u), 100, 3200) * np.exp(-T(1.3) / .55), 1.3, .4, .15, 'jet menjauh')
# 11 kait: turun dan terkunci
a, z = L('kait'); luar(a, z, .55, 180, s=.7); k = kt('drop') - .05; e = kt('tailhook') + .28; C(k, _bentur(181, 380, 16, 26, .03, 1., .6), .9, 0, .1, 'kunci kait lepas'); C(k + .03, derit_engsel(e - k, 182, 120), .75, 0, .12, 'kait turun'); C(k, seret(e - k, 183, 'logam', .5), .4, 0, .1); C(e - .04, _bentur(184, 190, 20, 30, .06, 1., 1.), 1.4, 0, .15, 'KAIT TERKUNCI'); C(e - .04, denting(185, (240, 610, 1180), .3), .5, 0, .2)
# 12 kaca: kait mendekat lalu mendarat
a, z = L('kaca'); kokpit_jet(C, a, z, 0.39, 190); C(a, angin(z - a, 191, .8), .75); k = kt('resting') - .02; C(k - .9, siul(.9, 192, 700, 1000), .10, 0, .1); C.redam(k - .08, .08, .3); besi_ke_kaca(C, k, 1.25, 0, 193, .7); C(k + .5, derit_baja(z - k - .5, 196, 58, .5), .45, 0, .1); [C(a + .1 + .7 * i, jantung(197 + i), .7, 0, .05) for i in range(3)]
# 13 mati: turbin berhenti, tinggal angin
a, z = L('mati'); s = kt('shuts') + .15; C(a - .05, jet(s - a + .1, 200, 1500., lengking=.6), .20, 0, .1, 'turbin'); turbin_mati(C, s, .7, 201, z - s + .5); C(a, angin(z - a, 203, .5) * np.linspace(.2, 1.1, N(z - a)), .8, 0, .1, 'angin'); C(kt('engines') + .05, gedebuk(204, 50, .3), .9, 0, .25)
# 14 tumpuk: satu mesin mendorong dua jet
a, z = L('tumpuk'); luar(a, z, .5, 210, s=1.); C(a + .3, derit_baja(1.2, 211, 44), .5, .1, .2)
# 15 lepas: meleset, lalu mendarat lagi
a, z = L('lepas'); kokpit_jet(C, a, z, 0.45, 220, lambda u: 1 + .08 * np.sin(u * 14)); C(a, angin(z - a, 221, .8), .6); k = W['SLP']; C(k - .1, derit_baja(.4, 222, 90, .3), 1.0, 0, .08, 'kait bergeser'); C(k + .06, seret(.35, 223, 'logam', .9), .9, 0, .08); C(k + .1, _bentur(224, 300, 16, 26, .04, 1., .6), 1.2, 0, .1, 'LEPAS'); C(k + .4, napas(225), .5, 0, .03); besi_ke_kaca(C, W['BLK'] + .5, 1.15, 0, 226, .45)
# 16 lambat
a, z = L('lambat'); k = W['LPS']; C(a, angin(z - a, 230, .3), .30); C(a - .02, saring(jet(k - a + .1, 231, 1250.), None, 700), .7); waktu_melambat(C, k - .04, 1.15, 232); C(k, saring(kaca(233, 1.), None, 2600), .95, 0, .4, 'kaca pecah pelan'); g = rg(63); [C(k + .15 + 1.5 * float(g.random()), denting(234 + i, (900 + 300 * float(g.random()), 1700, 2600), .22), .10, float(g.uniform(-.6, .6)), .4) for i in range(11)]; jantung_lambat(C, k + .05, z - .12, .9, 246); C(z - .7, np.linspace(0, 1, N(.62)) ** 3 * norm(saring(der(.62, 247), 200, 2200, 1)), .32, 0, .2, 'tarikan sebelum ledakan')
# 17 api
a, z = L('api'); b = W['SLb']; dentuman_puncak(C, b, 1.05, 250); ledakan_raksasa(C, b + .01, .85, 252); C(b + .12, sobek(.7, 256), .8, .2, .15); C(b + .25, gemericik(1.4, 257, 26), .4, .3, .15); bakar(C, b + .1, z, 1.05, 258, 1.5); luar(b + .15, z, .45, 259, lambda u: .8 + .12 * np.sin(u * 40)); C(b + .75, ledak(262, .5), .7, .3, .2, 'letupan kedua')
# 18 tutup: masih mendorong, terbakar
a, z = L('tutup'); luar(a, z, .45, 270, lambda u: .8 + .1 * np.sin(u * 55), .8); bakar(C, a, z, 1.0, 271, 1.4); C(a + .5, derit_baja(1.6, 272, 42), .7, 0, .2, 'kait menahan'); [C(a + .3 + .7 * i, jantung(273 + i), .95 - .1 * i, 0, .06) for i in range(4)]; C(a + 1.1, ledak(280, .35, .3), .5, .3, .2); q = a + .15
while q < z - .5: C(q, nada(1180, .11) * turun(.11, .05), .12, .3, .1); q += .419
C.minggir(R + '/output/mf/063-pardos-push/kata.js', 22.)
C.simpan(sys.argv[1])
