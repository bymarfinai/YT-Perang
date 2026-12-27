# 055 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan ADEGAN, SL, dan APIK di scene (kata narator, +0,4 dtk).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
kt = kata(R + '/output/mf/055-snuffy-smith/kata.js'); TOTAL = kt('late') + 3.4; C = Campur(TOTAL)
A = [0, kt('and') - .1, kt('but') - .1, kt('and', 1) - .1, kt('its', 1) - .1, kt('maynard') - .1, kt('and', 2) - .1, kt('he') - .1, kt('he', 1) - .1, kt('then', 1) - .1, kt('boxes') + .42,
     kt('and', 5) - .1, kt('for') - .1, kt('at') - .1, kt('and', 7) - .1, kt('and', 8) - .62, kt('they') + .12, kt('everyone') - .1, kt('when') - .1, TOTAL]
SLa, SLb = kt('boxes') + .5, kt('and', 4) - .25
def api_(a, z, v, b, ramai=1.): C(a, api(z - a + .1, b, ramai), v, .1, .08)
# --- di dalam badan pesawat (adegan 1-4, 6-16 kecuali luar): mesin teredam + angin masuk lubang + api ---
for i, (a, z) in enumerate([(A[0], A[4]), (A[5], A[10]), (A[11], A[16])]): latar(C, 'kabin-pesawat', a, z, v=.85, b=10 + i)
api_(0, A[4], 1.0, 20, 1.3); api_(A[5], A[7], 1.0, 21, 1.3)
# 1 tiga awak melompat satu-satu; parasutnya mekar di bawah
for i, a in enumerate((.35, 1.25, 2.1)): C(a - .12, langkah(1, .2, 24 + i), .5, -.3, .06, 'kaki menolak'); C(a, saring(angin(.7, 27 + i, .8), 300) * turun(.7, .3, .05), .6, -.4, .1, 'badan disambar angin'); parasut(C, a + .75, .5, -.3, 35 + i)
# 2 pintu terbuka: angin menderu masuk, sepatunya menggeser di bibir pintu, lalu mundur
C(A[1], angin(A[2] - A[1] + .2, 30, .9), .5, -.4, .1, 'angin di pintu'); [C(A[1] + dt, gedebuk(31 + i, 95, .05), .35, -.2, .06, 'sepatu') for i, dt in enumerate((.25, 1.3, 2.3, 2.6))]
# 3 yang terluka; 4 papan kotak peluru mulai membara
C(A[2] + .5, erang(.5, 39, 150, .7), .16, .1, .1); C(A[3] + .4, saring(der(2.4, 40), 1500, 6000, 1) * lambat(2.4, 41, 18, 0, 1) ** 6, .3, .2, .1, 'bara berderak'); api_(A[3], A[4], .8, 42, 1.6)
# 5 di luar: empat mesin bintang, asap, dua pemburu menukik
C(A[4], radial(A[5] - A[4] + .2, 50, 58), 1.0, 0, .06, 'empat mesin'); C(A[4], angin(A[5] - A[4], 51, .3), .6)
for i, (dt, p) in enumerate(((1.6, -.5), (2.6, .5))): C(A[4] + dt, lintas(52 + i, 1.7, 9, 150, 104, .45), .75, p, .1, 'pemburu menukik')
C(A[4] + 2.2, saring(senapan(.9, 54, 13), None, 1800), .38, -.3, .2)
# 6 palka menara bola terbuka
C(A[5] + .15, denting(60, (300, 700, 1500), .1), .5, 0, .12, 'palka'); C(A[5] + .3, gedebuk(61, 80, .1), .4)
# 7 tengah pesawat terbakar: deru api besar
C(A[6], api(A[7] - A[6] + .2, 65, 1.8), 1.3, 0, .1, 'deru api'); C(A[6] + .1, saring(ledak(66, .5), None, 900), .4)
# 8 tabung pertama disemprot sampai habis, jatuh dan menggelinding, tabung kedua diangkat dan disemprot
k1, k2 = kt('empties') + 1.2, kt('then') + .25
C(A[7], desis(k1 - A[7] + .1, 70), 1.0, .1, .08, 'semprot 1'); [C(k1 + .04 + .09 * i, desis(.08, 71 + i), .5 - .12 * i, .1) for i in range(3)]
C(k1 + .5, denting(72, (260, 610, 1240, 2100), .16), .8, .1, .12, 'tabung jatuh'); C(k1 + .5, gedebuk(73, 90, .08), .7, .1); C(k1 + .6, saring(erang(.9, 74, 210, 1.), 150) * np.linspace(1, .1, N(.9)), .4, .2, .08, 'tabung menggelinding')
C(k2 - .35, denting(75, (420, 980, 1900), .06), .45, .1, .08, 'tabung kedua diraih'); C(k2, desis(A[8] - k2, 76), 1.0, .1, .08, 'semprot 2'); api_(A[7], A[8], .8, 77)
# 9 perban dililit, lalu lari kembali ke api
[C(A[8] + .2 + .42 * i, kertas(80 + i, .42), .36, .1, .05, 'perban') for i in range(4)]; C(kt('goes') - .15, langkah(6, .2, 86), .5, -.1, .08, 'lari'); api_(A[8], A[9], .7, 87)
# 10 peluru di peti meletus menembus dinding, lalu petinya diangkat
api_(A[9], A[10], 1.1, 90, 1.5)
for i in range(5): z_ = kt('bullets') + .1 + .4 * i; pn = (.5, .5, .5, -.5, -.5)[i]; C(z_, ledak(91 + i, .4), 1.0, pn * .4, .1, 'peluru meletus'); C(z_ + .05, kena(96 + i, 1), .7, pn, .12, 'dinding tembus')
C(kt('picks') + .1, denting(102, (190, 430, 820), .07), .4, 0, .1, 'gagang peti'); C(kt('picks') + .15, erang(.6, 103, 110, 1.2), .45, 0, .1, 'peti terangkat')
# 11 gerak lambat: semua suara menjauh, tinggal jantung dan mesin berat; normal lagi = kotak meletup di udara
C.redam(SLa - .05, SLb - SLa, .2)
d = SLb - SLa + .1; C(SLa, tutup(saring(radial(d, 110, 40, rpm=lambda u: .5 + .5 * np.exp(-u * 8)), None, 260), .02, .12), 1.0)
C(SLa, tutup(saring(angin(d, 111, .2), None, 500), .1, .2), .5); [C(SLa + .25 + .7 * i, jantung(112), .7, 0, .08, 'jantung') for i in range(3)]
TL = kt('holes') + .42; C(TL, ledak(120, 1.2), 1.4, .3, .22, 'KOTAK MELETUP'); C(TL, gedebuk(121, 48, .3), .9); [C(TL + .05 + .07 * i, kena(122 + i, 2), .35, .4, .2) for i in range(5)]
C(SLb, angin(A[11] - SLb, 125, .6), .9); C(SLb, radial(A[11] - SLb + .1, 126, 58), .7)
# 12 pemburu terus datang; Smith menembak, pemburu itu kena, jatuh berasap; ia lari ke api yang membesar
tb12, tk, tc = kt('coming') + .2, kt('shoots') + .2, kt('runs') + .32
C(A[11], radial(tb12 - A[11], 129, 104, kasar=.9), .7, 0, .05, 'mesin pemburu'); C(A[11] + .9, saring(senapan(.55, 131, 13), None, 3000), .45, -.2, .15, 'senapan lawan'); [C(A[11] + 1.0 + .1 * i, kena(132 + i, 2), .3, .2, .1) for i in range(4)]
C(tb12, lintas(130, 1.9, 9, 150, 110, .4), .5, -.4, .1, 'pemburu lewat'); C(kt('shoots') - .35, senapan(tc - kt('shoots') - .1, 140, 12.5), .85, .1, .1, 'senapan samping'); selongsong(C, kt('shoots') - .2, .16, 141, 10, .11)
C(tk, saring(ledak(150, .9), None, 1800), .6, -.4, .2, 'pemburu kena'); C(tk + .1, lintas(151, 1.6, 12, 160, 120, .1) * np.linspace(1, .3, N(1.6)), .6, -.4, .15, 'pemburu jatuh')
C(tc, langkah(6, .19, 152), .4, 0, .08, 'lari'); C(tc, api(A[12] - tc + .1, 153, 1.7) * np.linspace(.5, 1.3, N(A[12] - tc + .1)), 1.1, 0, .08, 'api membesar')
# 13 30, 60, 90 menit: dentang tiap angka, selongsong makin tinggi
api_(A[12], A[13], .8, 160); L13 = (A[13] - A[12] - .1) / 2.999
for i in range(3): C(A[12] + L13 * i, gedebuk(161 + i, 58 - 8 * i, .16), .9, 0, .15, 'menit'); C(A[12] + L13 * i, denting(164 + i, (880 - 120 * i, 1760), .1), .25, 0, .2); [C(A[12] + L13 * i + .06 * j, denting(170 + j + i, (3100 + 70 * (j % 6), 5600), .012), .08 + .04 * i, .3 * (-1) ** j, .05, 'selongsong') for j in range(4 + 3 * i)]
C(A[12] + .1, desis(.5, 180), .4); C(A[12] + .5, saring(senapan(.8, 181, 12.5), None, 1500), .3, .4, .2)
# 14 tangan kosong memukul api: tiap telapak yang turun = satu tepukan
api_(A[13], A[14], .75, 185, .9); d14 = np.pi / 2 / 5.2
for i in range(int((A[14] - A[13]) / d14)): C(A[13] + d14 * i, gedebuk(186 + i, 125 - 15 * (i % 2), .045), .62, .15 * (-1) ** i, .06, 'tepuk api'); C(A[13] + d14 * i, saring(der(.12, 210 + i), 500, 4000, 1) * turun(.12, .03), .22, .15 * (-1) ** i)
# 15 kencing: desis uap
api_(A[14], A[15], .4, 195, .4); C(kt('pees') + .1, desis(A[15] - kt('pees'), 196), .28, 0, .1, 'uap')
# 16 api terakhir mengecil lalu mati: semua bunyi hilang, tinggal angin dan bara
tm = kt('out', 1) + .02 if kt('out', 1) > 50 else kt('out', 2) + .02
C(A[15], api(tm - A[15] + .1, 199, .6) * np.linspace(1, .15, N(tm - A[15] + .1)), .6, 0, .05, 'api terakhir'); C(tm, desis(.55, 201) * np.linspace(1, 0, N(.55)), .5, 0, .15, 'padam'); C.redam(tm + .05, A[16] - tm - .1, .45); C(tm, angin(A[16] - tm + .1, 200, .3), .5)
# 17 Inggris: pesawat turun, roda menyentuh, badan patah
tt, tb = kt('touch') + .2, kt('breaks') + .05
latar(C, 'landasan', A[16], A[18], v=.6, b=205)
C(A[16], radial(tt - A[16] + .4, 210, 54, rpm=lambda u: 1 - .3 * u), 1.0, 0, .06, 'mesin turun'); C(tt, decit(.6, 211), 1.0, .2, .12, 'roda menyentuh'); C(tt, gedebuk(212, 46, .28), 1.0)
C(tt + .1, saring(der(tb - tt + .2, 213), 50, 420, 1) * lambat(tb - tt + .2, 214, 22, .4, 1), .4)
C.redam(tb - .15, .2, .5); C(tb, sobek(1.1, 215), .9, 0, .15, 'badan patah'); C(tb, ledak(216, .9), 1.0, 0, .2); C(tb + .2, erang(1.4, 217, 80, 1.2), .5); C(tb + .5, gedebuk(218, 55, .3), .7)
# 18 awak keluar satu-satu; lalu laut kosong
tl = kt('three', 2) - .12
C(A[17], langkah(8, .33, 220), .4, .1, .08, 'awak keluar'); C(A[17] + .5, langkah(6, .4, 221), .3, -.3, .1); C(tl, laut(A[18] - tl + .1, 223, .8), .9, 0, .1, 'laut kosong'); C(tl, angin(A[18] - tl + .1, 224, .3), .4)
# 19 dapur: air, busa, piring; medali berdenting waktu dikalungkan
z = TOTAL - A[18]; C(A[18], gemericik(z, 230), .4, -.2, .1, 'air bak cuci'); [C(A[18] + .3 + .8 * i, saring(der(.5, 231 + i), 800, 4000, 1) * lambat(.5, 240 + i, 9, 0, 1), .22, -.1, .08, 'menggosok piring') for i in range(10)]
C(A[18] + .1, langkah(2, .45, 250), .4, -.5, .1, 'langkah perwira'); C(kt('medal') - .1, denting(252, (2400, 3900, 5200), .12), .22, -.2, .15, 'medali'); C(kt('kitchen') + .15, denting(253, (2100, 3600, 5000), .1), .24, 0, .15, 'medali di dada'); C(kt('late') + .9, denting(254, (1500, 3100, 4700), .07), .3, -.3, .12, 'piring ditumpuk')
C.minggir(R + '/output/mf/055-snuffy-smith/kata.js', 8)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
