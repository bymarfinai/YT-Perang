# 055 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan ADEGAN, SL, TD, TP di scene.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/055-snuffy-smith/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/055-snuffy-smith/kata.js'; kt = kata(K); TOTAL = kt('late') + 3.6; C = Campur(TOTAL)
parasut, lorong, ragu, luka, peti, luar_, bola, tengah = kt('three') - .08, kt('and') - .08, kt('you') - .1, kt('but') - .1, kt('and', 1) - .06, kt('its', 1) - .12, kt('maynard') - .12, kt('and', 2) - .08
pemadam, perban, meletus, angkat, SLa, SLb, pemburu = kt('he') - .1, kt('he', 1) - .1, kt('then', 1) - .1, kt('so') - .1, kt('boxes') + .42, kt('and', 4) - .06, kt('and', 5) - .08
tembak, lari, u1, u2, u3, sembilan, tangan = kt('so', 1) - .1, kt('he', 6) - .06, kt('and', 6) - .06, kt('over') - .02, kt('again') + .1, kt('for') - .06, kt('at') - .1
kencing, padam, darat, hidup, langit, dapur = kt('and', 7) - .08, kt('and', 8) - .06, kt('they') - .1, kt('everyone') - .1, kt('three', 2) - .15, kt('when') - .12
TD, TP = kt('down') - .25, kt('breaks') + .05
def dalam_(a, z, v, b, bolong=.4): C(a - .05, saring(radial(z - a + .15, b, 56), None, 600), v * 1.2, 0, .04); C(a, angin(z - a + .1, b + 5, .3 + .8 * bolong), v * (.3 + bolong), .1)
def luar(a, z, v, b): C(a - .05, radial(z - a + .15, b, 58, kasar=.7), v, 0, .05); C(a, angin(z - a + .1, b + 5, .3), v * .7)
def apinya(a, z, v, b): C(a, api(z - a, b, 1.2), v, .1, .1, 'api di lorong')
# 1 pintu terbuka, angin masuk, tiga parasut terjun
dalam_(0, luar_, .9, 10, 1.0); C(0, angin(lorong + .4, 12, 1.0), .7, -.3); C(parasut + .2, saring(der(.5, 13), 400, 4000) * turun(.5, .12), .5, -.4, .1, 'parasut mengembang')
apinya(.2, pemadam + .2, .55, 15); C(lorong + .3, langkah(4, .45, 16), .18, .2)
# 2 lorong: api, peti peluru, ragu
C(ragu + .2, nada(160, 1.6) * np.exp(-T(1.6) * 2.5), .05); C(luka + .1, gedebuk(18, 70, .12), .3, -.2); C(peti + .15, kertas(19, .3), .2, .3); C(peti + .6, denting(20, (520, 1150, 2300), .05), .25, .2)
# 3 di luar: pesawat terbakar di atas laut; menara bola berputar
luar(luar_, tengah, 1.0, 22); C(luar_, laut(tengah - luar_, 23, .8), .2); C(bola + .2, erang(1.4, 24, 90, .8), .25, .3, .1, 'menara bola berputar')
# 4 tengah lorong: pemadam disemprot, perban
dalam_(tengah, SLa, .85, 30); apinya(tengah, padam, .6, 31)
C(pemadam + .25, selang(perban - pemadam, 32), .55, .1, .1, 'semprot pemadam'); C(perban + .1, kertas(33, .5), .18, -.2); C(perban + .7, kertas(34, .4), .25, -.1)
# 5 peluru meletus kena panas
for i in range(9): C(meletus + .1 + .32 * i + .1 * np.sin(i * 3), kena(40 + i, 2), .55 + .05 * (i % 3), (-.4, .3, -.1)[i % 3], .1, 'peluru meletus')
C(meletus + .1, gedebuk(50, 90, .08), .4)
# 6 angkat peti panas, lalu gerak lambat: dunia meredam, detak jantung
C(angkat + .2, gedebuk(51, 75, .1), .35); C(angkat + .3, erang(.9, 52, 140, .6), .12)
C.redam(SLa - .15, .2, .45); d = SLb - SLa
C(SLa, tutup(saring(radial(d + .2, 53, 40, rpm=lambda u: .5 + .5 * np.exp(-u * 6)), None, 240), .02, .15), 1.0)
[C(SLa + .15 + .6 * i, jantung(54), .65, 0, .08, 'jantung') for i in range(int(d / .6))]
C(SLa + .1, saring(angin(d, 55, .8), None, 900), .55, .2, .2)
# 7 peti keluar jendela, meledak di udara; peti lain menyusul
C(SLb, angin(1.2, 60, 1.0), .9, .4, .1); C(SLb + .3, ledak(61, .9, .3), .75, .3, .2, 'peti meledak'); C(SLb + .3, kena(62, 6), .5, .4, .12)
luar(SLb, pemburu, .9, 63); [C(SLb + a + .2, ledak(64 + i, .6, .6), .5, .5, .3) for i, a in enumerate((.5, 1.6, 2.4))]
# 8 pemburu datang menembak; Smith membalas dari senapan pinggang
luar(pemburu, tembak, .95, 70); C(pemburu - .4, lintas(71, 2.0, 12, 150, 104, .6), .9, -.3, .12, 'pemburu datang')
C(pemburu + .4, saring(senapan(tembak - pemburu - .4, 72, 11, .7), None, 1800), .32, -.3, .2, 'senapan pemburu')
[C(pemburu + .7 + .45 * i, kena(73 + i, 4), .55, (.3, -.2)[i % 2], .1, 'peluru kena') for i in range(int((tembak - pemburu - .7) / .45))]
dalam_(tembak, lari, .9, 80); C(tembak + .2, senapan(lari - tembak - .3, 81, 12), .6, .2, .1, 'senapan pinggang')
C(tembak + .25, langkah(int((lari - tembak) * 9), .11, 82) * .6, .25, .3, .05, 'selongsong'); C(lari - 1.2, lintas(83, 1.6, 8, 180, 110), .8, -.4, .1, 'pemburu lewat')
# 9 bolak-balik: lari, semprot, tembak, berulang
dalam_(lari, darat, .85, 90, .6); apinya(lari, sembilan, .55, 91)
C(lari + .1, langkah(int((u1 - lari) / .3), .3, 92), .3, .2)
for i, (a, b) in enumerate(((u1, u2), (u2, u3), (u3, sembilan))):
    C(a + .15, selang((b - a) * .45, 93 + i), .45, .1, .1, 'semprot'); C(a + (b - a) * .55, senapan((b - a) * .35, 96 + i, 12), .45, .3, .1, 'tembak lagi')
C(sembilan + .2, langkah(int((tangan - sembilan) / .32), .32, 99), .28, -.2)
# 10 api terakhir: dengan tangan, lalu cara yang lebih pribadi (gemericik kecil + desis padam)
C(tangan + .2, api(kencing - tangan, 100, .9), .55); [C(tangan + .3 + .45 * i, gedebuk(101 + i, 95, .05), .3, .1) for i in range(int((kencing - tangan) / .45))]
C(kencing + .35, gemericik(padam - kencing, 104, 18), .3, .1, .1, 'gemericik'); C(kencing + .45, desis(padam - kencing, 105), .26, .1, .15, 'desis api')
C(padam + .1, desis(1.4, 106), .3); C(padam + .2, api(.8, 107, .4) * np.linspace(1, 0, N(.8)), .3)
# 11 mendarat di Inggris, patah dua
luar(darat, TP, .95, 110); C(TD, gedebuk(111, 50, .25), .9, 0, .12, 'roda menyentuh'); C(TD + .1, decit(.9, 112), .4, -.2)
C(TD + .1, belah(TP - TD, 113), .4, 0, .1, 'gesek landasan'); C(TP, sobek(1.1, 114), .9, 0, .15, 'badan patah'); C(TP, ledak(115, 1.1, .2), .9, 0, .2, 'patah dua'); C(TP + .05, gedebuk(116, 40, .4), 1.0)
C(TP + .2, kaca(117, .8), .5, .2); C(TP + .6, erang(2.0, 118, 70, 1.0), .4, -.2); C(TP + 1.4, desis(hidup - TP, 119), .2)
# 12 semua hidup: angin landasan, langkah pelan
C(hidup, angin(langit - hidup, 120, .2), .35); C(hidup + .2, langkah(int((langit - hidup) / .55), .55, 121), .3, .2)
# 13 tiga parasut di atas laut: angin kosong
C(langit, angin(dapur - langit, 125, .7), .6); C(langit, laut(dapur - langit, 126, .6), .3)
# 14 dapur: gosok panci, logam, di luar barisan upacara
C(dapur, saring(der(TOTAL - dapur, 130), 300, 3000) * lambat(TOTAL - dapur, 131, 2, .1, .3), .2)
[C(dapur + .3 + .55 * i, kertas(132 + i, .25), .3, -.1, .05, 'gosok') for i in range(int((TOTAL - dapur - .5) / .55))]
[C(dapur + .8 + 1.4 * i, denting(150 + i, (700, 1600, 2900), .08), .25, .2) for i in range(int((TOTAL - dapur - 1) / 1.4))]
C(kt('late') + .5, denting(170, (440, 990, 1870), .3), .45, 0, .3, 'panci terakhir')
C.minggir(K, 8)
C.simpan(sys.argv[1])
