# 069 — Jadotville: siang panas yang sepi, lalu pagi yang pecah oleh ledakan; dua bom, dua ledakan jembatan, lalu sunyi di radio.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/069-jadotville/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import ladang_sunyi, napas, bakar
from bahan import derit_kayu, seret, langkah_regu, gumam_orang, tarik_napas, teriakan
kt = kata(R + '/output/mf/069-jadotville/kata.js'); TOTAL = 51.1; C = Campur(TOTAL)
lautan, peluru, botol, peta, truk, misa, lari, gali, terjun, tahan, jet, bom, jemb, rad, tutup_ = 2.73, 6.85, 8.14, 11.76, 15.35, 20.70, 24.11, 25.68, 29.83, 30.86, 33.10, 35.46, 38.94, 42.67, 45.07
HIT, SLa, SLb, JS1 = kt('morning') + .30, 36.62, 38.68, kt('stopped') + .10
def bedil(t, v, p, b, jauh=0.): y = ledak(b, .32, jauh)[:N(.9)]; C(t, tutup(y * turun(len(y) / SR, .11), .0005, .1), v, p, .30, 'tembakan'); C(t, saring(der(.05, b + 1), 1400, 8000, 1) * turun(.05, .010), .9 * v, p, .22)
def dentum(t, v, p, b, k=1.5): C(t - .34, siul(.34, b, 1900, 900), .28 * v, p, .1); C(t, ledak(b + 1, k), 1.5 * v, p, .25, 'ledakan'); C(t, gedebuk(b + 2, 42, .32), 1.0 * v, p, .2); C(t + .25, gemericik(1.1, b + 3, 26), .55 * v, p, .1, 'tanah berjatuhan')
def kelontang(t, v, p, b, F=(1500, 2350, 3400)): C(t, denting(b, F, .10), v, p, .08)
# 1 hook: menembak dari parit
C(0, angin(lautan, 10, .5), .5); [bedil(x, v, p, 11 + 3 * i) for i, (x, v, p) in enumerate([(.02, 1.5, .1), (.72, 1.2, .1), (1.42, 1.25, .1), (2.45, 1.2, .1), (.38, .55, -.5), (1.1, .5, .6), (1.8, .55, -.5)])]; senapan_jauh(C, .2, lautan, .22, .4, 20); C(1.0, tarik_napas(21, .8), .5, 0, .05); kokang(C, .36, .4, .1, 22)
# 2 lautan: kamera melesat naik, kepungan
C(lautan, saring(der(1.2, 30), 200, 2600, 1) * np.sin(np.linspace(0, 3.1, N(1.2))) ** 2, .75, 0, .1, 'melesat naik'); C(lautan, gumam_orang(peluru - lautan, 31, 30), .55, 0, .3, 'orang banyak'); C(lautan, langkah_regu(9, .46, 32, 30), .9, 0, .25, 'derap'); teriak(C, lautan + 1.5, .30, .3, 33, 1.4)
[dentum(lautan + .25 * i + .1, .34, (-.6, .5, -.2, .7)[i % 4], 35 + 4 * i, 1.1) for i in range(0, 12, 3)]; senapan_jauh(C, lautan + .4, lautan + 2.0, .4, -.5, 48); senapan_jauh(C, lautan + 2.3, peluru, .42, .5, 49)
# 3 peluru: tangan mengaduk peti
C(peluru, gedebuk(50, 70, .16), .8, 0, .1); C(peluru, angin(botol - peluru, 51, .4), .35); [kelontang(peluru + .10 + .075 * i, .30 * (1 - .035 * i), (-.3, .3)[i % 2], 52 + i, (1400 + 90 * (i % 5), 2300 + 70 * (i % 3), 3500)) for i in range(15)]; C(peluru + .35, seret(.6, 70, 'kayu', .5), .55, .1, .05, 'mengorek dasar peti')
# 4 botol air: kosong, satu tetes
ladang_sunyi(C, botol, peta, .9, 80); C(botol + .08, gedebuk(81, 120, .06), .5, -.2, .05, 'botol berpindah'); C(botol + .45, langkah(4, .5, 82), .4, .5, .08); C(kt('water') - .15, denting(83, (640, 1210, 1900), .22), .45, 0, .1, 'botol kosong'); tetes(C, kt('last') + .15, .75, 84, 1); C(kt('how') + .4, tarik_napas(85, .8), .55, 0, .05)
# 5 peta
C(peta, gedebuk(89, 80, .06), .5, 0, .06); C(peta + .32, kertas(90, .85), 1.1, 0, .08, 'lembar dibalik'); C(peta + 1.0, kertas(93, .3), .55, 0, .1, 'jatuh di meja'); C(peta + 1.24, gedebuk(91, 92, .08), .9, .2, .1, 'pin pangkalan'); C(peta + 1.54, gedebuk(92, 84, .09), 1.1, -.1, .1, 'pin menancap'); pensil(C, kt('in', 1) - .1, truk - .3, .4, 105)
# 6 truk: turun, kota tenang
C(truk, saring(der(misa - truk, 110), 60, 260, 1) * (1 + .3 * np.sin(np.arange(N(misa - truk)) / SR * 2 * np.pi * 11)), .50, 0, .05, 'mesin truk langsam'); C(truk + .1, derit_kayu(.7, 111, 52), .55, 0, .1, 'bak berderit'); [C(x, gedebuk(112 + i, 74, .10), .95, p, .08, 'sepatu mendarat') for i, (x, p) in enumerate([(truk + .55, .2), (truk + 1.75, -.2), (truk + 2.5, .1)])]; burung(C, truk + 2.9, .20, .4, 116, 6); C(truk + 2.6, langkah_regu(6, .5, 117, 4), .55, -.2, .08); C(truk, gumam_orang(misa - truk, 118, 5), .20, .3, .15)
# 7 misa: gumam doa, lilin, lalu ledakan
C(misa, gumam_orang(HIT - misa + .1, 120, 10), .42, 0, .2, 'doa pelan'); burung(C, misa + .15, .16, -.4, 121, 4); C.redam(HIT - .20, .18, .15); dentum(HIT, 1.0, .5, 122, 1.7); C(HIT + .04, saring(der(.6, 127), 300, 2400, 1) * turun(.6, .2), .7, 0, .1, 'lilin padam'); [C(HIT + .35 + .09 * i, gedebuk(128 + i, 210, .03), .35, (-.4, .4)[i % 2], .05, 'baret jatuh') for i in range(6)]; teriak(C, HIT + .45, .42, -.3, 136, 1.2); C(HIT + .3, tarik_napas(137, 1.), .8, .1, .05); senapan_jauh(C, HIT + .5, lari, .45, .6, 138)
# 8 lari di tempat terbuka
C(lari, langkah_regu(9, .20, 140, 6, 'kerikil'), 1.1, 0, .05, 'berlari'); dentum(lari + .35, .85, .5, 141, 1.5); senapan_jauh(C, lari, gali, .60, -.5, 146); [C(lari + .5 + .13 * i, saring(der(.12, 147 + i), 900, 6000, 1) * turun(.12, .03), .6, (-.4, .4)[i % 2], .05, 'peluru di tanah') for i in range(7)]
# 9 gali: tenang, sekop
C(gali, gedebuk(160, 60, .2), .5, 0, .1); C(gali, angin(terjun - gali, 161, .4), .45); [(C(x, saring(der(.26, 162 + i), 500, 4200, 1) * turun(.26, .08, .01), .95, p, .05, 'sekop'), C(x + .05, denting(170 + i, (980, 2140, 3300), .05), .25, p, .05), C(x + .5, gemericik(.35, 178 + i, 40), .40, p, .05, 'tanah dilempar')) for i, (x, p) in enumerate([(gali + .2, -.1), (gali + .95, .5), (gali + 1.5, -.5), (gali + 2.15, 0), (gali + 2.8, .5), (gali + 3.4, -.2)])]; burung(C, gali + 1.2, .12, .5, 186, 4)
# 10 terjun
C(terjun, saring(der(.5, 190), 250, 2500, 1) * np.linspace(.2, 1, N(.5)) ** 2, .8, 0, .05, 'melompat'); C(terjun + .52, gedebuk(191, 52, .22), 1.5, 0, .15, 'mendarat'); C(terjun + .55, derit_kayu(.4, 192, 40), .6, 0, .1); C(terjun + .6, tarik_napas(193, 1.), .7, 0, .05); senapan_jauh(C, terjun, tahan, .5, .4, 194)
# 11 tahan: senapan mesin, siang-malam-siang
C(tahan, senapan(jet - tahan - .15, 200, 9., 1.2), .80, 0, .18, 'senapan mesin'); [kelontang(tahan + .15 + .17 * i, .22, -.4, 201 + i) for i in range(12)]; pita_peluru(C, tahan + .2, .45, .3, 215, 18); jangkrik(C, kt('day') - .1, kt('after') + .2, .14, .3); C(kt('day') - .05, gedebuk(216, 46, .3), .7, 0, .2, 'malam'); [dentum(x, .45, p, 217 + 4 * i, 1.2) for i, (x, p) in enumerate([(tahan + .7, -.6), (tahan + 1.75, .6)])]
# 12 jet datang rendah
C.redam(jet - .12, .16, .2); D = bom - jet; C(jet, saring(der(D, 230), 300, 5200, 1) * np.linspace(.12, 1., N(D)) ** 2.0, .95, 0, .15, 'deru jet'); C(jet, tutup(nada(np.linspace(1750, 1120, N(D))) * np.linspace(.1, 1, N(D)) ** 2, .05, .1), .13, 0, .1, 'lengking jet'); C(jet, langkah(5, .27, 231), .8, .3, .05, 'berlari di papan'); [C(kt('its', 1) - .05 + .06 * i, ledak(232 + i, .4)[:N(.35)], .55, 0, .1, 'meriam jet') for i in range(7)]
# 13 bom; waktu melambat; truk kedua meledak
C(bom, saring(der(.9, 245), 200, 3600, 1) * turun(.9, .35, .18), .60, .3, .15, 'jet menjauh'); C(SLa - .72, siul(.66, 246, 2300, 850), .40, .1, .1, 'bom jatuh'); C.redam(SLa - .16, .10, .15); C(SLa - .07, ledak(247, 2.0), 1.9, .2, .25, 'TRUK 1'); C(SLa - .05, gedebuk(248, 36, .5), 1.4, 0, .2); waktu_melambat(C, SLa + .05, 1.0, 249); jantung_lambat(C, SLa + .35, SLb - .15, .9, 250)
C(SLa + .3, saring(der(SLb - SLa - .4, 251), 40, 320, 1), .55, 0, .3, 'gemuruh lambat'); [kelontang(SLa + .5 + .28 * i, .20, (-.5, .5)[i % 2], 252 + i, (2900, 4300, 6100)) for i in range(5)]; C.redam(SLb - .16, .13, .2); C(SLb, ledak(258, 2.3), 2.0, .3, .25, 'TRUK 2'); C(SLb + .02, gedebuk(259, 34, .5), 1.4, 0, .2); C(SLb + .12, sobek(.4, 260), .6, .4, .1)
# 14 jembatan: dua ledakan
C(jemb, saring(der(rad - jemb, 270), 60, 300, 1), .55, 0, .1, 'iringan truk'); C(jemb, tutup(gemericik(rad - jemb, 271, 14), .1, .1), .25, 0, .1, 'sungai'); [(dentum(x, v, p, 272 + 8 * i, 1.8), C(x + .12, plume(276 + 8 * i, 1.), .85, p, .2, 'air muncrat')) for i, (x, v, p) in enumerate([(JS1, 1.0, -.2), (kt('twice') + .30, 1.15, .2)])]; C(JS1 - .05, decit(.8, 290), .42, -.2, .1, 'rem'); bakar(C, JS1 + .3, rad + .1, .5, 293, 1.); C(kt('twice') - .35, decit(.5, 294), .22, .3, .1, 'ban truk belakang'); teriak(C, JS1 + .6, .30, .4, 291, 1.0); senapan_jauh(C, JS1 + .3, rad, .5, -.4, 292)
# 15 radio: semua mereda
C.redam(rad - .08, .14, .3); radio(C, rad, tutup_, .30, 300); C(rad + .06, denting(301, (900, 1900, 2900), .05), .35, -.2, .05, 'gagang diangkat'); C(rad + .28, tarik_napas(302, .7), .6, 0, .05); senapan_jauh(C, rad + .1, tutup_, .28, .5, 303); [bedil(rad + .2 + .62 * k, .32, .5, 304 + k, .7) for k in range(4)]; C(rad + 1.1, ledak(309, 1., .7), .4, -.6, .4)
# 16 satu peluru, lalu kamera naik
C.redam(tutup_ - .06, .2, .15); kelontang(tutup_ + .12, .6, 0, 320, (1650, 2700, 4100)); C(tutup_ + .16, seret(.4, 321, 'kayu', .4), .14, 0, .05, 'peluru menggelinding'); [C(tutup_ + .3 + .72 * k, jantung(322 + k), 1.0) for k in range(3)]; C(tutup_ + .8, angin(TOTAL - tutup_ - .8, 326, .6), .55, 0, .1); [dentum(tutup_ + 1.4 + .84 * i, .34 + .05 * i, (-.5, .5, -.2, .6, -.6, .2)[i], 330 + 4 * i, 1.4) for i in range(6)]
[bedil(kt('spent') + .55 + .31 * k, .75 - .05 * k, (-.3, .1, .4)[k % 3], 360 + 2 * k, .15) for k in range(10)]; senapan_jauh(C, tutup_ + 1.2, TOTAL, .40, -.4, 384); bakar(C, tutup_ + 1.6, TOTAL, .7, 385, 1.); C(kt('spent') + .5, gumam_orang(TOTAL - kt('spent') - .5, 386, 30), .45, 0, .3, 'kepungan'); C(kt('spent') + .8, langkah_regu(6, .48, 387, 30), .7, 0, .25)
for a, l, k in [(2.06, .55, .3), (3.34, .4, .6), (4.30, .5, .25), (5.76, .45, .4), (6.14, .6, .2), (24.45, .3, .5), (30.85, .33, .35), (35.44, .3, .4), (44.0, .55, .3), (45.09, .3, .45)]: C.redam(a, l, k)      # kata pendek yang kalah dari efek
e = np.zeros(len(C.tekan))
for w in __import__('json').loads(open(R + '/output/mf/069-jadotville/kata.js').read().split('window.KATA=')[1].rstrip().rstrip(';')): e[N(max(0, w['t0'] - .03)):N(w['t1'] + .02)] = 1
m = np.hanning(N(.08)); C.tekan *= 1 - .45 * np.convolve(e, m / m.sum(), 'same'); C.g *= C.tekan      # semua efek turun selama ada kata, gemanya juga (simpan() hanya menekan suara keringnya)
C.minggir(R + '/output/mf/069-jadotville/kata.js', 26.)
C.simpan(sys.argv[1])
