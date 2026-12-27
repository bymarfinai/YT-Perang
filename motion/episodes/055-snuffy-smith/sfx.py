# 055 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan ADEGAN, SL, dan APIK di scene (kata narator, +0,4 dtk).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
kt = kata(R + '/output/mf/055-snuffy-smith/kata.js'); TOTAL = kt('late') + 3.4; C = Campur(TOTAL)
A = [0, kt('and') - .1, kt('but') - .1, kt('and', 1) - .1, kt('its', 1) - .1, kt('maynard') - .1, kt('and', 2) - .1, kt('he') - .1, kt('he', 1) - .1, kt('then', 1) - .1, kt('boxes') + .42,
     kt('and', 5) - .1, kt('for') - .1, kt('at') - .1, kt('and', 7) - .1, kt('and', 8) - .1, kt('they') - .1, kt('everyone') - .1, kt('when') - .1, TOTAL]
SLa, SLb = kt('boxes') + .5, kt('and', 4) - .25
def api_(a, z, v, b, ramai=1.): C(a, api(z - a + .1, b, ramai), v, .1, .08)
# --- di dalam badan pesawat (adegan 1-4, 6-16 kecuali luar): mesin teredam + angin masuk lubang + api ---
for i, (a, z) in enumerate([(A[0], A[4]), (A[5], A[10]), (A[11], A[16])]): latar(C, 'kabin-pesawat', a, z, v=.85, b=10 + i)
api_(0, A[4], 1.0, 20, 1.3); api_(A[5], A[7], 1.0, 21, 1.3)
# 1 tiga parasut mekar di luar pintu
[C(.6 + .7 * i, saring(der(.35, 25 + i), 300, 2500, 1) * turun(.35, .08), .32, -.5, .2, 'parasut mekar') for i in range(3)]
# 2 pintu terbuka: angin menderu masuk
C(A[1], angin(A[2] - A[1] + .2, 30, .9), 1.1, -.4, .1, 'angin di pintu'); C(A[1] + .05, gedebuk(31, 70, .1), .35, -.4)
# 3-4 yang terluka mengerang pelan; papan kotak peluru mulai membara (letup kecil)
C(A[3] + .5, saring(der(2.4, 40), 1500, 6000, 1) * lambat(2.4, 41, 18, 0, 1) ** 6, .18, .2, .1, 'bara berderak')
# 5 di luar: empat mesin bintang, asap, dua pemburu menukik
C(A[4], radial(A[5] - A[4] + .2, 50, 58), 1.0, 0, .06, 'empat mesin'); C(A[4], angin(A[5] - A[4], 51, .3), .6)
for i, (dt, p) in enumerate(((1.6, -.5), (2.6, .5))): C(A[4] + dt, lintas(52 + i, 1.7, 9, 150, 104, .45), .75, p, .1, 'pemburu menukik')
C(A[4] + 2.2, saring(senapan(.9, 54, 13), None, 1800), .38, -.3, .2)
# 6 palka menara bola terbuka
C(A[5] + .15, denting(60, (300, 700, 1500), .1), .5, 0, .12, 'palka'); C(A[5] + .3, gedebuk(61, 80, .1), .4)
# 7 tengah pesawat terbakar: deru api besar
C(A[6], api(A[7] - A[6] + .2, 65, 1.8), 1.3, 0, .1, 'deru api'); C(A[6] + .1, saring(ledak(66, .5), None, 900), .4)
# 8 pemadam: desis, tersendat, tabung jatuh, tabung kedua
e1, e2 = kt('empties') + .2, kt('then') + .05
C(e1, desis(1.35, 70), .95, .1, .08, 'semprot 1'); C(e1 + 1.3, desis(.25, 71) * np.linspace(1, 0, N(.25)), .5, .1)
C(e1 + 1.65, denting(72, (260, 610, 1240, 2100), .12), .55, .2, .12, 'tabung jatuh'); C(e1 + 1.67, gedebuk(73, 90, .08), .45, .2)
C(e2, desis(kt('another') + .9 - e2, 74), .9, .1, .08, 'semprot 2'); C(kt('another') + 1.0, denting(75, (280, 640, 1300), .12), .45, -.2)
api_(A[7], A[8], .75, 76)
# 9 perban dililit, lalu lari kembali ke api
C(A[8] + .4, kertas(80, .5), .35, .2); C(A[8] + 1.1, kertas(81, .45), .3, .2); C(kt('goes') - .2, langkah(5, .21, 82), .4, -.1, .08, 'lari'); api_(A[8], A[9], .8, 83)
# 10 peluru di kotak meletup satu-satu
api_(A[9], A[10], 1.0, 90, 1.2)
for i in range(9): C(kt('bullets') + i * .23, ledak(91 + i, .22), .55 + .04 * (i % 3), (hash_ := ((i * 37) % 10) / 10 - .5), .1, 'peluru meletup')
C(kt('picks') - .05, gedebuk(100, 70, .12), .5, 0, .1, 'kotak diangkat')
# 11 gerak lambat: semua suara menjauh, tinggal jantung dan mesin berat; normal lagi = kotak meletup di udara
C.redam(SLa - .05, SLb - SLa, .2)
d = SLb - SLa + .1; C(SLa, tutup(saring(radial(d, 110, 40, rpm=lambda u: .5 + .5 * np.exp(-u * 8)), None, 260), .02, .12), 1.0)
C(SLa, tutup(saring(angin(d, 111, .2), None, 500), .1, .2), .5); [C(SLa + .25 + .7 * i, jantung(112), .7, 0, .08, 'jantung') for i in range(3)]
C(SLb, ledak(120, 1.2), 1.4, .3, .22, 'KOTAK MELETUP'); C(SLb, gedebuk(121, 48, .3), .9); [C(SLb + .05 + .07 * i, kena(122 + i, 2), .35, .4, .2) for i in range(5)]
C(SLb, angin(A[11] - SLb, 125, .6), .9); C(SLb, radial(A[11] - SLb + .1, 126, 58), .7)
# 12 pemburu terus datang: senapan lawan, peluru kena kulit, Smith membalas, selongsong, lari ke api
tg = A[11] + 2.6
C(A[11] - .6, lintas(130, 2.0, 7, 160, 110, .55), 1.0, -.5, .1, 'pemburu'); C(A[11] + 1.1, saring(senapan(1.3, 131, 13), None, 2000), .55, -.4, .15, 'senapan lawan')
[C(A[11] + 1.35 + .16 * i, kena(132 + i, 2), .5, .2, .1) for i in range(5)]
C(tg + .05, senapan(kt('runs') - tg - .05, 140, 12.5), .95, .3, .1, 'senapan samping'); [C(tg + .1 + .09 * i, denting(141 + i % 7, (2900 + 80 * (i % 5), 5200), .015), .10, .4, .05) for i in range(12)]
C(kt('runs'), langkah(5, .21, 150), .45, 0, .08, 'lari'); api_(A[11], A[12], .85, 151)
# 13 sembilan puluh menit: lantai penuh selongsong, sepatu berlari berkali-kali, senapan di kejauhan
api_(A[12], A[13], .9, 160); [C(A[12] + .1 + .55 * i, langkah(2, .17, 161 + i), .42, (-1) ** i * .2, .08) for i in range(4)]
[C(A[12] + .05 + .12 * i, denting(170 + i % 9, (3100 + 70 * (i % 6), 5600), .012), .08, .3, .05, 'selongsong') for i in range(16)]
C(A[12] + .4, saring(senapan(1.0, 180, 12.5), None, 1500), .35, .4, .2)
# 14 tangan kosong memukul api
api_(A[13], A[14], .6, 185, .7); [C(A[13] + .45 + .52 * i, gedebuk(186 + i, 120, .05), .5, 0, .08, 'tepuk api') for i in range(7)]
# 15 kencing: desis uap
api_(A[14], A[15], .35, 195, .4); C(kt('pees') + .15, desis(1.5, 196) * np.linspace(.4, 1, N(1.5)), .6, 0, .1, 'uap')
# 16 padam: senyap, tinggal angin dari lubang dan dengung mesin
C(A[15], angin(A[16] - A[15] + .1, 200, .3), .45); C(A[15] + .1, desis(.9, 201) * np.linspace(1, 0, N(.9)), .25)
# 17 Inggris: pesawat turun, roda menyentuh, badan patah
tt, tb = kt('touch') + .2, kt('breaks') + .05
latar(C, 'landasan', A[16], A[18], v=.6, b=205)
C(A[16], radial(tt - A[16] + .4, 210, 54, rpm=lambda u: 1 - .3 * u), 1.0, 0, .06, 'mesin turun'); C(tt, decit(.6, 211), 1.0, .2, .12, 'roda menyentuh'); C(tt, gedebuk(212, 46, .28), 1.0)
C(tt + .1, saring(der(tb - tt + .2, 213), 50, 420, 1) * lambat(tb - tt + .2, 214, 22, .4, 1), .4)
C.redam(tb - .15, .2, .5); C(tb, sobek(1.1, 215), .9, 0, .15, 'badan patah'); C(tb, ledak(216, .9), 1.0, 0, .2); C(tb + .2, erang(1.4, 217, 80, 1.2), .5); C(tb + .5, gedebuk(218, 55, .3), .7)
# 18 awak keluar, orang darat berlari
C(A[17] + .3, langkah(8, .35, 220), .35, .2, .08); C(A[17], langkah(10, .2, 221), .3, -.4, .1, 'orang darat lari'); C(A[17] + 1.0, sorak(2.2, 222, 10), .25, -.3, .3)
# 19 dapur: air bak cuci, baki digosok, langkah perwira di luar
z = TOTAL - A[18]; C(A[18], gemericik(z, 230), .35, -.2, .1, 'air bak cuci'); [C(A[18] + .3 + .8 * i, saring(der(.5, 231 + i), 800, 4000, 1) * lambat(.5, 240 + i, 9, 0, 1), .22, -.2, .08) for i in range(10)]
C(A[18] + .2, langkah(9, .55, 250), .3, .5, .1, 'langkah perwira'); C(kt('kitchen') + .3, denting(251, (900, 2100, 3500), .1), .3, -.2, .1, 'baki diangkat')
C.minggir(R + '/output/mf/055-snuffy-smith/kata.js', 8)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
