# 055 — tiap bunyi menempel ke kejadian di gambar. Waktu kejadian dari adegan sendiri: waktu.json (intip.sh … --js "WAKTU()").
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os, json; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import kabin_pesawat, luar_pesawat, bakar as bakar0, geletar
from racikan import parasut, selongsong, api_sambar as wus, semprot_pemadam as semprot, semprot_habis, tabung_jatuh
from bahan import derit_kayu, derit_baja, tarik_napas
W = json.load(open(os.path.join(os.path.dirname(__file__), 'waktu.json'))); A = W['adegan']; TOTAL = W['total']
kt = kata(R + '/output/mf/055-snuffy-smith/kata.js'); C = Campur(TOTAL)
def kabin(a, z, v, b, bolong=.4): kabin_pesawat(C, a, z, v * .62, b, bolong)
def bakar(C, a, z, v, b, ramai=1.2): bakar0(C, a, z, v * .62, b, ramai)
PI = np.pi
api_, lompat, luka, peluru, luar, menara, pemadam, balut, balik, letus = [A[k] for k in ('api', 'lompat', 'luka', 'peluru', 'luar', 'menara', 'pemadam', 'balut', 'balik', 'meletus')]
# 1 muka Smith; api menyambar lewat pintu sekat
kabin(0, lompat, .9, 10); bakar(C, .1, lompat, .55, 11, 1.4); C(.02, gedebuk(12, 46, .24), .9, 0, .14, 'dentuman pertama'); C(.04, denting(13, (260, 640, 1400), .09), .35, .2)
C(kt('fire') - .28, wus(14, .9), 1.1, 0, .12, 'api menyambar'); geletar(C, 0, lompat, .2, 15); C(.3, tarik_napas(16, .8), .45, 0, .04)
# 2 tiga parasut di luar pintu; ia menunduk ke laut
C(lompat - .05, angin(luka - lompat + .1, 20, .9), .85); luar_pesawat(C, lompat, luka, .55, 21)
[parasut(C, t, .85 - .12 * i, (-.3, 0, .35)[i], 22 + 7 * i) for i, t in enumerate(W['parasut'])]
C(kt('mission') + .45, saring(laut(luka - kt('mission') - .4, 45, 1.1), None, 1500), .5); C(kt('jump') + .5, tarik_napas(46, .9), .5); C(kt('too') + .45, jantung(47), .8, 0, .02, 'detak jantung')
# 3 yang luka
kabin(luka, peluru, .75, 30, .6); bakar(C, luka, peluru, .28, 31); C(kt('wounded') - .32, derit_kayu(.5, 32), .3, .2); C(kt('man') + .30, tarik_napas(33, 1.), .5, .15)
# 4 api merambat ke peti peluru
kabin(peluru, luar, .55, 40, .2); bakar(C, peluru, kt('next'), .7, 41, 1.2); bakar(C, kt('next'), luar, 1.15, 42, 1.8); C(kt('next') - .1, wus(43, .8), .9, .1, .1, 'api menjalar'); [C(peluru + .3 + .55 * i, denting(44 + i, (2100, 3300, 5200), .02), .18 + .05 * i, (-.3, .3, 0, .2, -.1)[i]) for i in range(5)]
C(kt('ammunition') + .72, wus(49, .75), 1.35, 0, .16, 'api menelan peti')
# 5 pengebom lewat di atas kepala
C(luar - .05, angin(menara - luar + .1, 50, .5), .5); C(W['lewat'] - 1.75, lintas(51, 1.75 + menara - W['lewat'] + .05, 7, 58, 56, 1.75 / (1.8 + menara - W['lewat'])), 1.9, .1, .12, 'pengebom lewat'); C(W['lewat'] - .3, radial(1.6, 52, 56) * np.sin(PI * np.linspace(0, 1, N(1.6))) ** 1.5, 1.25, 0, .1); C(W['lewat'] + .3, api(menara - W['lewat'] - .3, 53, .8) * np.linspace(1, .3, N(menara - W['lewat'] - .3)), .5)
# 6 dibelah: keluar dari bola; ruang tengah terbakar
luar_pesawat(C, menara, pemadam, .42, 60); C(menara + .1, derit_baja(.9, 61, 60.), .45, .2, .12, 'menara berderit'); C(menara + .18, gedebuk(62, 82, .10), .75, .2, .08, 'tangan ke cincin'); C(kt('climbs') - .05, denting(63, (300, 720, 1600), .07), .4, .25, .1); C(kt('out') + .1, gedebuk(64, 90, .08), .5, .2, .08, 'sepatu di tangga'); C(kt('turret') + .2, gedebuk(65, 84, .08), .45, .25, .08)
bakar(C, menara, kt('and', 2), .25, 66); bakar(C, kt('and', 2) - .1, pemadam, 1.1, 67, 2.); C(kt('whole') - .3, wus(68, 1.2), 1.0, -.3, .14, 'ruang tengah menyala'); C(kt('burning') + .40, wus(69, .58), 1.2, -.2, .16, 'api membesar')
# 7 dua tabung pemadam
h1, h2 = W['habis1'], W['habis2']; kabin(pemadam, balut, .5, 70, .3); bakar(C, pemadam, h1, .55, 71, 1.); bakar(C, h1, balut, .95, 72, 1.6)
C(pemadam + .01, denting(73, (900, 2100, 3600), .02), .3, .1, .05, 'katup'); C(pemadam + .06, semprot(h1 - pemadam - .16, 74) * np.interp(T(h1 - pemadam - .16), [0, .35, .5], [.35, .45, 1]), .95, 0, .05, 'semprotan'); C(h1 - .12, semprot_habis(.34, 75), .85, 0, .05, 'habis')
tabung_jatuh(C, W['lepas'] + .30, .9, 0, 76, W['lensa'] - W['lepas'] - .42)
C(W['ambil'] + .55, denting(80, (420, 980, 2100), .06), .5, 0, .08, 'tabung kedua diangkat'); C(W['semprot2'], semprot(max(.12, h2 - W['semprot2'] - .02), 81), 1.05, 0, .05, 'semprotan kedua'); C(h2 - .08, semprot_habis(.20, 82), .6, 0, .05, 'habis lagi')
# 8 membalut: kain, napas
kabin(balut, balik, .55, 83, .3); bakar(C, balut, balik, .38, 84); C(balut + .34, sobek(.24, 85), .34, .1, .04, 'kain'); [C(balut + .45 + .52 * i, saring(der(.24, 86 + i), 500, 4200, 1) * np.sin(PI * np.linspace(0, 1, N(.24))) ** 2, .42, (-1) ** i * .15, .03, 'lilitan') for i in range(3)]; C(kt('man', 1) + .18, tarik_napas(89, .8), .45, .1)
# 9 berjalan kembali ke api
kabin(balik, letus, .5, 90, .3); bakar(C, balik, letus, 1.15, 91, 1.7); C(balik + .05, langkah(4, .46, 92), .75, 0, .1, 'langkah'); C(kt('fire', 1) + .42, wus(93, .7), 1.1, 0, .14, 'api menyambut')
# 10 peluru meletus makin rapat
kabin(letus, TOTAL, .6, 100, .4); bakar(C, letus, TOTAL, .85, 101, 1.6); g = rg(102); L = [t for t in W['letup'] if t < TOTAL - .06]
C(letus + .02, desis(.32, 103), .32, .1, .05, 'mendesis sebelum meletus'); C.redam(L[0] - .06, .26, .3)
for i, t in enumerate(L):
    p = (.15, -.35, .4, -.1, .3)[i % 5]; k = min(1., .72 + .035 * i) * (1.25 if i == 0 else 1.)
    C(t, ledak(110 + i, .55 if i % 3 else .85), 1.05 * k, p, .16, 'letupan' if i < 3 else ''); C(t, jepret(140 + i), .7 * k, p, .05)
    if i % 2 == 0: C(t + .03, siul(.32, 170 + i, 2600 + 500 * g.random(), 900), .26, -p, .1)
    if i % 3 == 1: C(t + .10 + .05 * g.random(), denting(200 + i, (900 + 700 * g.random(), 2500, 4300), .06), .45, -p, .12)
selongsong(C, L[0] + .4, .30, 230, 6, .3); selongsong(C, L[len(L) // 2], .34, 240, 14, .12)
C(TOTAL - 1.5, wus(250, 1.4), .8, 0, .16); C(TOTAL - .30, ledak(251, 1.3), .9, 0, .2, 'letupan terakhir')
C.minggir(R + '/output/mf/055-snuffy-smith/kata.js', 15)
C.simpan(sys.argv[1])
