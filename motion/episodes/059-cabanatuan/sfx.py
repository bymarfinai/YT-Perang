# 059 — Cabanatuan: sore = angin, serangga, orang menahan napas; malam = satu tembakan, lalu semuanya. Waktunya sama dengan konstanta di scene (_T, W1, WS, WB, SL).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/059-cabanatuan/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import ladang_sunyi, regu_jalan, napas, bakar
from bahan import derit_kayu, derit_engsel, seret, langkah_regu, gumam_orang, bisikan, tarik_napas, teriakan
kt = kata(R + '/output/mf/059-cabanatuan/kata.js'); TOTAL = 51.47; C = Campur(TOTAL)
kawat, ladang, jam, peta, barak = kt('five') - .16, kt('and') - .16, kt('once') - .2, kt('january') - .33, kt('a') - .2
rayap, surya, pswt, pilot, dongak = kt('so') - .2, kt('the', 1) - .2, kt('and', 2) - .2, kt('the', 2) - .12, kt('so', 1) - .12
gelap, tembak, curiga, gerbang = kt('it', 3) - .15, kt('one') - .1, kt('the', 4) - .2, kt('so', 2) - .15
SLa, SLb, W1, WS, WB = kt('dark') + .55, kt('one') - .1, kt('shot') + .02, kt('everybody') - .05, kt('opens') + .1
def rumput(a, z, v, b, hz=1.6): C(a, tutup(saring(der(z - a, b), 1500, 6500, 1) * lambat(z - a, b + 1, hz, .2, 1) ** 1.5, .06, .12), v, (b % 5 - 2) * .15, .04)
def bedil(t, v, p, b, jauh=0.): y = ledak(b, .32, jauh)[:N(.9)]; C(t, tutup(y * turun(len(y) / SR, .11), .0005, .1), v, p, .30, 'tembakan'); C(t, saring(der(.05, b + 1), 1400, 8000, 1) * turun(.05, .010), .9 * v, p, .22)
# 1 hook: penjaga berbelok lalu berjalan ke arah kamera, berhenti di 2,1
ladang_sunyi(C, 0, kawat, .95, 10); rumput(0, kawat, .42, 11); C(.05, langkah_regu(5, .42, 12, 1) * np.linspace(.6, 1.15, len(langkah_regu(5, .42, 12, 1))), .95, .3, .06, 'sepatu penjaga mendekat'); C(.0, jantung(13), .6); C(.62, jantung(14), .6); C(1.24, jantung(15), .65); C(1.86, jantung(16), .7); C(2.42, denting(17, (900, 2100), .06), .3, .3, .1, 'senapan berbunyi')
# 2 kawat: kerumunan yang tidak bersuara, penjaga menyapu lewat
C(kawat, gedebuk(20, 70, .2), .85, 0, .15); C(kawat, gumam_orang(ladang - kawat, 21, 14), .50, 0, .12, 'tawanan bergumam'); C(kawat, angin(ladang - kawat, 22, .6), .55); C(kawat + .05, langkah_regu(4, .5, 23, 1), 1.0, -.2, .05); C(kawat + .5, denting(24, (1700, 2600, 3900), .30), .22, .2, .3, 'kawat berdenting'); C(kawat + 1.7, denting(25, (1500, 2400), .26), .2, -.3, .3)
# 3 ladang: kamera naik
C(ladang, tutup(angin(jam - ladang, 30, .7) * np.linspace(.5, 1.3, N(jam - ladang)), .3, .1), 1.0, 0, .1, 'angin ladang'); rumput(ladang, jam, .55, 31, 2.2); merayap(C, ladang, ladang + 1.6, .5, 0, 33); burung(C, ladang + 1.9, .14, .4, 34)
# 4 jam: detak dari dekat
ladang_sunyi(C, jam, peta, .8, 40); detak(C, jam + .1, peta - .1, .34, .16, .5); C(jam + .02, gedebuk(41, 55, .25), .8, 0, .2); C(kt('thirty') - .1, tutup(saring(der(.9, 42), 900, 4200, 1) * np.linspace(0, 1, N(.9)) ** 2, .02, .02), .28, 0, .1, 'busur merah'); C(jam + 1.0, tarik_napas(43, .4), .5, .1, .05); C(kt('gone') + .1, gedebuk(44, 60, .22), .8, 0, .2)
# 5 peta: kertas, pena, paku
C(peta, kertas(50, .45), .75, 0, .06); C(peta + .02, gedebuk(51, 62, .2), .7, 0, .15); C(peta, saring(der(barak - peta, 52), 120, 900, 1), .07); pensil(C, peta + .15, peta + 1.15, .5, 53); [C(peta + 1.15 + .15 * i, gedebuk(400 + i, 150 - 3 * i, .035), .34 + .012 * i, -.25 + .04 * i, .08, 'paku musuh') for i in range(14)]; pensil(C, kt('behind') - .1, kt('lines') + .2, .55, 54)
[C(kt('behind') + .1 + .13 * i, gedebuk(55 + i, 150, .035), .55, -.3 + .07 * i, .08, 'paku') for i in range(5)]; C(kt('philippines') + .75, gedebuk(61, 95, .07), .8, -.2, .1, 'pion'); C(kt('lines') + .45, kertas(62, .3), .4)
# 6 barak: tidak kuat berdiri
C(barak, angin(rayap - barak, 70, .5), .35); C(barak, gumam_orang(rayap - barak, 71, 5), .26, .2, .2); C(barak + .45, derit_kayu(1.0, 72, 46), .45, -.1, .15, 'bale berderit'); C(barak + .5, tarik_napas(73, .9), .8, -.1, .08); C(barak + 1.62, derit_kayu(.4, 74, 38), .8, -.1, .15); C(barak + 2.18, gedebuk(75, 105, .05), .55, -.05, .08, 'tangan di bahu'); C(barak + 2.3, tarik_napas(76, 1.), .7, -.1, .08)
# 7 merayap
ladang_sunyi(C, rayap, surya, .9, 80); merayap(C, rayap, surya, .95, 0, 81); rumput(rayap, surya, .5, 82, 2.6); [C(rayap + .2 + .62 * i, gedebuk(84 + i, 82, .06), .5, (-.3, .3)[i % 2], .04, 'siku') for i in range(5)]; [C(rayap + .5 + 1.25 * i, tarik_napas(90 + i, .7), .4, .1, .04) for i in range(2)]
# 8 matahari turun, dari atas menara
C(surya, angin(pswt - surya, 100, .8), .75, 0, .08, 'angin menara'); jangkrik(C, surya + 1.2, pswt, .10, .3); C(surya + .3, derit_kayu(.8, 101, 34), .7, -.2, .2, 'menara berderit'); C(surya + 2.3, derit_kayu(.6, 102, 40), .5, .2, .2); C(surya, tutup(nada(np.linspace(98, 65, N(pswt - surya))) + .5 * nada(np.linspace(147, 98, N(pswt - surya))), .8, .4), .085, 0, .3, 'nada turun'); C(kt('hide') - .02, jantung(103), .9); C(kt('behind', 1) + .3, jantung(104), 1.)
# 9 pesawat datang dan batuk
ladang_sunyi(C, pswt, pilot, .6, 110); L = pilot - pswt + .1; C(pswt, saring(radial(L, 111, 84, rpm=lambda u: 1 + .25 * u, kasar=.9), None, 5200) * np.linspace(.18, 1.35, N(L)) ** 1.6, 1.0, 0, .15, 'dua mesin'); C(pswt, saring(radial(L, 112, 77, kasar=1.), None, 3000) * np.linspace(.12, 1., N(L)) ** 1.6, .7, .3, .15)
[mesin_batuk(C, x, v, .2, 113 + i) for i, (x, v) in enumerate([(kt('up') + .32, .6), (kt('it', 1) + .32, .7), (kt('crash') + .35, .9)])]; C(kt('up') + .35, api_sambar(116, .7), .7, .3, .2, 'api mesin'); C(pilot - 1.25, lintas(117, 1.3, 8, 70, 92, .66), .95, 0, .2, 'lewat di atas kepala')
# 10 pilot
C.redam(pilot - .05, .14, .4); D = dongak - pilot; C(pilot, saring(radial(D, 120, 84, rpm=lambda u: .75 + .3 * np.abs(np.sin(u * 9)), kasar=1.), None, 1900), .55, 0, .06, 'mesin dimainkan'); C(pilot, angin(D, 121, .7), .5); sakelar(C, kt('purpose') - .55, .55, .3, 122); mesin_batuk(C, kt('purpose') + .45, .6, .1, 123)
# 11 semua mendongak
C(dongak, lintas(130, gelap - dongak, 14, 62, 84, .30), 1.25, 0, .25, 'bayangan lewat'); mesin_batuk(C, dongak + 1.25, .55, .4, 131); C(dongak + .3, langkah_regu(4, .3, 132, 6), .8, 0, .06, 'penjaga menoleh'); C(dongak + .65, gumam_orang(1.2, 133, 6), .42, .1, .1); merayap(C, dongak + .5, gelap, .55, 0, 134)
# 12 gelap; waktu melambat
C(gelap, gedebuk(140, 40, .4), 1., 0, .25, 'GELAP'); jangkrik(C, gelap, tembak, .13, .3); C(gelap, angin(tembak - gelap, 141, .5), .5); kokang(C, kt('dark') + .30, .55, .1, 142); waktu_melambat(C, SLa, 1.0, 143); jantung_lambat(C, SLa + .1, SLb - .15, .85, 144); C(SLa + .5, lambat(1.4, 145, 1.5) * saring(der(1.4, 146), None, 220), .6, 0, .1); C(SLb - .95, tarik_napas(147, .3), .6, .1, .06)
# 13 satu tembakan, lalu semua
C.redam(W1 - .22, .22, .1); bedil(W1, 1.7, .05, 150); C(W1 + .06, ledak(151, .4, .8)[:N(1.)], .5, 0, .5, 'gema satu tembakan')
g = np.random.default_rng(59); z = curiga - .02; t = WS; i = 0
while t < z: bedil(t, float(g.uniform(.45, 1.05)), float(g.uniform(-.8, .8)), 160 + i, float(g.uniform(0, .45))); t += float(g.uniform(.035, .115)); i += 1
C(WS + .1, senapan(z - WS - .1, 300, 9.5, 1.), .80, -.4, .15, 'senapan mesin'); C(WS + .5, senapan(z - WS - .5, 301, 11.5, .8), .55, .5, .15); C(WB - .34, siul(.34, 302, 1900, 900), .30, -.3, .1); C.redam(WB - .07, .08, .15); C(WB, ledak(303, 1.5), 1.75, -.3, .3, 'pos penjaga meledak'); C(WB + .5, gemericik(1.2, 304, 26), .45, -.3, .1); C(WB + .2, api(z - WB, 305, 1.3), .7, -.4, .1); teriak(C, WS + .25, .42, .3, 306, 1.4); selongsong(C, WS + .2, .25, 307, 10, .13)
# 14 barak: masih curiga; tembakan di luar
senapan_jauh(C, curiga, gerbang, .45, .3, 310); [bedil(curiga + .35 + .43 * k, .34, .4, 312 + k, .75) for k in range(4)]; C(curiga + .02, gedebuk(320, 88, .10), .6, 0, .2, 'pintu didobrak'); C(curiga + .03, derit_engsel(.5, 321, 210), .5, 0, .15); C(curiga + .04, langkah_regu(4, .36, 322, 1), .95, 0, .08, 'ranger mendekat'); C(curiga + .5, derit_engsel(.35, 323, 420), .26, .1, .1, 'lentera berayun'); C(curiga + .15, tarik_napas(324, 1.), .8, -.1, .05); C(kt('trick') + .4, bisikan(.8, 325), .5, .4, .1)
# 15 gerbang: orang keluar
C(gerbang, langkah_regu(14, .42, 330, 14), 1.05, 0, .08, 'orang keluar'); regu_jalan(C, gerbang, TOTAL, 1.2, 331, .30); C(gerbang, gumam_orang(TOTAL - gerbang, 332, 18), .42, 0, .12); teriak(C, gerbang + .55, .34, -.3, 333, 1.1); teriak(C, kt('gate') + .75, .50, .3, 334, 1.7); C(kt('push') + .1, derit_engsel(.8, 335, 150), .32, .3, .15, 'gerbang berderit'); C(kt('gate') + .55, gedebuk(336, 58, .25), .9, .3, .2, 'gerbang mentok')
bakar(C, gerbang, TOTAL, .75, 337, 1.); senapan_jauh(C, gerbang + .2, gerbang + 1.4, .4, -.5, 338); senapan_jauh(C, kt('gate') + 1.0, kt('gate') + 1.9, .35, .5, 339); [bedil(x, .3, p, 340 + k, .85) for k, (x, p) in enumerate([(gerbang + .3, .5), (gerbang + 1.75, -.5), (kt('gate') + .6, .6), (kt('gate') + 2.2, -.4)])]
[C(kt('gate') + .6 + .72 * k, jantung(350 + k), 1.05 - .15 * k) for k in range(4)]; jangkrik(C, kt('gate') + 1., TOTAL, .06, .4)
for a, l, k in [(kt('the', 2) - .12, .5, .3), (kt('the', 4) - .10, .5, .3), (kt('out') + .02, .5, .5), (kt('you') - .04, .3, .6), (kt('them') - .04, .3, .6), (kt('youve') - .05, .4, .6), (kt('in', 1) - .05, .2, .6)]: C.redam(a, l, k)      # kata pendek yang kalah dari efek
C.minggir(R + '/output/mf/059-cabanatuan/kata.js', 22.)
C.simpan(sys.argv[1])
