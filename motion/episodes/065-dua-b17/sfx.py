# 065 dua B-17 bertindihan. Tiap bunyi menempel ke kejadian di adegan; detiknya dibaca dari waktu.json (dicetak dari adegan, jangan disalin tangan).
# Pakai (root repo): motion/tools/suara.sh 065-dua-b17
import sys, os, json; D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(D, '../../kit'))
from suara import *
from suasana import *
from racikan import *
from bahan import derit_baja, tembus_pelat, teriakan, seret
W = json.load(open(D + '/waktu.json')); J = W['T']; K = W['KENA']; Z = W['TOTAL']; SL = W['SL']; C = Campur(Z + .2)

# 1-2 dua pesawat bertindihan, delapan mesin, satu terbakar
luar_pesawat(C, 0, J['jarum'], .62, 1, 56); luar_pesawat(C, 0, J['jarum'], .30, 11, 51); C(.02, derit_baja(1.3, 3, 40, 1.2), .42, .2, .2, 'dua badan bergesekan'); C(3.05, derit_baja(1.1, 4, 34, 1.4), .34, -.3, .2)
bakar(C, 3.3, J['jarum'], .42, 5, 1.6); C(J['api'] - .22, api_sambar(6, .5), .55, .2, .15, 'api menyambar'); C(7.12, api_sambar(7, .4), .24, -.2, .15); C(8.72, derit_baja(.9, 8, 38, 1.2), .30, .3, .2)
# 3 jarum ketinggian turun
kabin_pesawat(C, J['jarum'], J['peta'], .60, 13, .2); geletar(C, J['jarum'], J['peta'], .20, 14); [C(J['jarum'] + .1 + .2 * i, denting(150 + i, (1700, 3100, 4600), .016), .10 + .012 * i, .15, .04) for i in range(12)]
# 4 peta: rute digambar, formasi lewat
C(J['peta'] + .05, kertas(20, .5), .34, -.2); C(J['peta'], angin(4.0, 21, .15), .20); C(J['peta'] + .2, saring(radial(3.7, 22, 50), None, 500) * np.linspace(.4, 1, N(3.7)), .42, 0, .15, 'formasi jauh')
# 5 pulang: penerbangan tenang, lalu pesawat lain naik dari bawah
luar_pesawat(C, J['pulang'], K + .02, .55, 23, 56); C(18.1, saring(radial(2.25, 24, 66, kasar=.9), None, 1400) * np.linspace(.05, 1.3, N(2.25)) ** 1.5, .62, .3, .1, 'pesawat dari bawah')
# 6 tabrakan: yang terbesar
tabrakan_pesawat(C, K, 1., 30)
luar_pesawat(C, K + .1, J['melayang'], .5, 36, 47); C(K + .25, derit_baja(1.0, 37, 30, 1.8), .5, -.2, .25)
# 7 gerak lambat: semua teredam, awak dan selongsong melayang
waktu_melambat(C, SL['a'], .95, 40); C(J['melayang'], saring(radial(2.2, 41, 26), None, 260), .62, 0, .2, 'mesin teredam'); jantung_lambat(C, SL['a'] + .1, SL['b'], .50, 42); C(J['melayang'], gedebuk(43, 44, .3), .8, 0, .15, 'lantai menghentak'); C(J['melayang'] + .02, sobek(.45, 44), .40, 0, .2)
[C(SL['a'] + .12 + .14 * i, denting(45 + i, (900 + 70 * (i % 4), 1900, 3050), .16), .10, (-.6, .5, -.2, .7, 0)[i % 5], .35, '' if i else 'selongsong melayang') for i in range(12)]; C(22.55, saring(gedebuk(58, 70, .2), None, 700), .55, .5, .2, 'bahu ke dinding')
# 8 dilihat dari atas: dua jadi satu
C(J['satu'], angin(2.1, 60, .5), .40); C(J['satu'], saring(radial(2.1, 61, 50), None, 900), .50, 0, .1); C(23.95, gedebuk(62, 48, .22), .55, 0, .15, 'terkunci'); C(23.98, derit_baja(1.1, 63, 36, 1.6), .40, .2, .25)
# 9 laras menancap dan ditarik sia-sia
kabin_pesawat(C, J['tancap'], J['setir'], .58, 70, .55); geletar(C, J['tancap'], J['setir'], .16, 71); [C(a, derit_baja(.6, 72 + i, 52 + 6 * i, 1.), .32, .2, .15, '' if i else 'laras ditarik') for i, a in enumerate((25.9, 27.55, 28.9))]; C(27.3, lonceng_baja(76, 1.5), .22, .2, .15); selongsong(C, 26.6, .10, 77, 4, .3); C(26.7, api(3.2, 78, 1.5)[:N(3.1)] * np.linspace(.05, 1, N(3.1)), .42, -.3, .05, 'api merambat')
# 10-11 setir berat, lalu mesin dimatikan satu per satu
kokpit_rusak(C, J['setir'], W['skl'][0] + .1, .60, 80); C(30.14, derit_baja(.55, 81, 60, .8), .34, -.2, .1, 'setir ditarik'); C(31.17, derit_baja(.55, 82, 54, .8), .34, .2, .1); [C(a, gedebuk(83 + i, 90, .05), .30, 0, .08) for i, a in enumerate((30.62, 31.62, 32.0))]
for i, a in enumerate(W['skl']): sakelar(C, a, .62, .1, 90 + i)
mesin_mati(C, W['skl'][0], J['baling'] + .25, .55, 95, 52); C(33.2, saring(angin(2.1, 96, .6), None, 1500), .34)
# 12 baling-baling berhenti, tinggal angin dan mesin pesawat bawah
mesin_mati(C, J['baling'], J['baling'] + 2.9, .62, 100, 44); C(J['baling'], angin(5.9, 101, .7), .42); C(J['baling'], saring(radial(5.9, 102, 52), None, 800) * np.linspace(.35, 1, N(5.9)), .60, .3, .1, 'mesin pesawat bawah'); bakar(C, 37.4, J['peluru'], .40, 103, 1.5); C(38.55, derit_baja(1.0, 104, 34, 1.5), .30, -.3, .25)
# 13 peluru di sabuk meletus sendiri
kabin_pesawat(C, J['peluru'], J['teriak'], .42, 110, .5); C(J['peluru'], api(2.7, 109, 1.8)[:N(2.6)] * np.linspace(.25, 1, N(2.6)), .52, 0, .04, 'api membesar'); bakar(C, J['lubang'], J['teriak'], .42, 111, 1.8)
for i, d in enumerate(W['letus']): C(J['peluru'] + d, flak(112 + i)[:N(.5)] * turun(.5, .07, .001), .62, (-.4, .3, 0, .5, -.2)[i % 5], .12, 'peluru meletus' if not i else ''); selongsong(C, J['peluru'] + d + .2, .10, 130 + i, 2, .1) if i % 3 == 0 else None
C(J['peluru'] + W['lepas'], siul(.4, 126, 3000, 1100), .22, 0, .1, 'peluru lepas')
# 14 lantai berlubang
for i, (d, x) in enumerate(W['lbg']): C(J['lubang'] + .05 + d, tembus_pelat(140 + i, 5, .04), (.62, .44, .40, .40, .36, .36, .30, .22, .12)[i], x * 1.8, .12, 'lantai tertembus' if not i else '')
C(43.75, teriakan(1.3, 150, 2), .11, 0, .12, 'awak kaget')
# 15-16 perintah melompat
kabin_pesawat(C, J['teriak'], J['lompat'], .48, 160, .5); bakar(C, J['teriak'], J['lompat'], .24, 161, 1.2)
C(J['lompat'], angin(2.1, 170, .9), .62, 0, .08, 'angin luar'); bakar(C, J['lompat'], J['tinggal'], .40, 171, 1.4); [C(J['lompat'] + a, saring(der(.5, 172 + i), 250, 2600, 1) * np.sin(PI_ * np.linspace(0, 1, N(.5))) ** 2, .50, p, .1, 'badan lepas' if not i else '') for i, (a, p) in enumerate(((.42, 0), (1.36, .3)))]
parasut(C, 47.52, .62, -.2, 175); parasut(C, 48.42, .32, .4, 176)
# 17 dua pilot tinggal: angin, api, mesin bawah; memudar
Q = Z - J['tinggal']; pudar = np.concatenate([np.ones(N(Q * .55)), np.linspace(1, 0, N(Q) - N(Q * .55))])
C(J['tinggal'], angin(Q, 180, .5)[:N(Q)] * pudar, .46); C(J['tinggal'], saring(radial(Q, 181, 50), None, 700)[:N(Q)] * pudar, .55, 0, .1); C(J['tinggal'], api(Q, 182, 1.3)[:N(Q)] * pudar, .34, .2); C(49.35, derit_baja(1.3, 183, 32, 1.6), .34, -.2, .3, 'dua badan mengerang'); C(49.4, gedebuk(184, 120, .05), .16, 0, .1)
C.simpan(sys.argv[1])
