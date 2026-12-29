# 058 — tiga kapal di Laut Aru. Alas: tiga mesin kapal cepat dan laut malam; puncak: suar menyala, meriam perusak, haluan menyapu.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/058-laut-aru/sfx.py <keluar.wav>. Waktunya sama dengan ADEGAN, SL, T_NYALA, T_HABIS di scene.
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import alas_laut, malam_laut, dek_terbuka, mesin_kapal, meriam_jauh
from bahan import derit_baja, tarik_napas, seret
kt = kata(R + '/output/mf/058-laut-aru/kata.js'); C = None
k = lambda w, n=0, g=-.03: kt(w, n) + g
tabung, tiga, bidik, tembak, siapa, malam, meja = k('your'), k('and'), k('theyve'), k('cant', 0, -.2), k('so'), k('its'), k('indonesia', 0, -.05)
muatan, suar, yos, macan, balik, putar = k('three', 0, -.05), k('and', 5, -.05), k('man', 0, -.12), k('hes'), k('so', 1), k('but')
SLa, SLb = kt('turning') + .52, kt('dutch', 1) - .14
arah, akhir, TOTAL = k('so', 2), kt('her') + .40, kt('her') + 3.9; NYALA, HABIS = kt('lit') - .12, kt('all') - .25
C = Campur(TOTAL)
def kc(a, z, v=1., b=1): mesin_kapal(C, a, z, v, b); C(a, belah(z - a, b + 7), .42 * v, .1)                  # kapal cepat melaju: mesin + air dibelah
def meriam_dt(t, v=1., p=0., b=1): meriam_tank(C, t, v, p, b, 1.6); C(t + .08, gedebuk(b + 5, 38, .4), .7 * v, p)   # meriam kubah kapal perusak
# 1 dua perusak menyergap: suar menyala di atas, tembakan pertama
kc(0, tabung, 1.35, 10); C(.14, api_sambar(11, .5), .55, -.2, .2, 'suar'); C(.62, meriam_jauh(12, 1.4), 1.25, -.4, .3, 'meriam jauh'); C(.95, meriam_jauh(13, 1.4), 1.2, .4, .3); C(1.25, meriam_jauh(14, 1.3), .6, -.4, .3); peluru_datang(C, 1.15, .30, .3, 15, .6); tiang_air(C, 1.15, .50, .35, 16)
# 2 di dalam tabung kosong: gema besi, ledakan air di luar
C(tabung, saring(mesin(tiga - tabung + .1, 20), None, 300), .95, 0, .3); C(tabung + .05, lonceng_baja(21, .5), .5, -.2, .5, 'tabung kosong'); C(tabung, saring(laut(tiga - tabung, 22, 1.), None, 900), .55, 0, .3); [tetes(C, tabung + .7, .3, 23, 3, .8)]
T = kt('torpedoes') + .12; tiang_air(C, T, 1.05, .1, 24, 1.6); tiang_air(C, T + .55, .8, .4, 25)
# 3 naik lurus: tiga kapal
kc(tiga, bidik, 1.25, 30); C(tiga, angin(bidik - tiga, 33, .7), .5); tiang_air(C, tiga + .9, .8, -.4, 34); tiang_air(C, tiga + 1.5, .38, .4, 35)
# 4 di lingkaran bidik: menara berputar, lalu menembak
S4 = kt('see') - .02; mesin_kapal(C, bidik, tembak, .75, 40); putar_menara(C, bidik + .1, bidik + 1.5, .5, 41); C(S4 - .30, denting(42, (900, 1800), .06), .4, .1, .1, 'terkunci'); C.redam(S4 - .10, .10, .3); meriam_dt(S4, .72, -.1, 43); meriam_dt(S4 + .16, .42, .1, 46); C(S4 + .34, plume(48, .8), .28, .2, .3)
# 5 meriam kecil membalas, lalu habis
kc(tembak, siapa, 1.0, 50); n = int((HABIS - tembak - .12) * 6)
[(C(tembak + .12 + i / 6, ledak(51 + i % 5, .55), .44, (-.1, .1)[i % 2], .1, 'meriam 40 mm'), C(tembak + .14 + i / 6, gedebuk(52 + i % 3, 85, .06), .38)) for i in range(n)]; selongsong(C, tembak + .4, .3, 57, n, 1 / 6); klik_kosong(C, HABIS + .08, 1.1, .05, 58); klik_kosong(C, HABIS + .42, .9, .05, 59)
[tiang_air(C, tembak + d, .7, p, 60 + i) for i, (d, p) in enumerate(((.5, .4), (1.35, -.4), (2.05, .4)))]
# 6 muka: semuanya jauh, jantung
C.redam(siapa - .08, .3, .3); C(siapa, saring(mesin(malam - siapa + .1, 70), None, 260), .8); [C(siapa + .08 + .46 * i, jantung(71), .8) for i in range(3)]; C(siapa + .5, tarik_napas(72, .6), .35, .1, .05, 'napas')
# 7 malam: haluan lewat di atas lensa
malam_laut(C, malam, meja, .8, 80); C(malam, mesin(meja - malam, 81, rpm=lambda u: .8 + .2 * u) * np.linspace(.15, 1.25, N(meja - malam)) ** 1.4, 1.0, .1, .08, 'kapal datang'); C(malam, belah(meja - malam, 82) * np.linspace(.05, 1.3, N(meja - malam)) ** 1.6, 1.0, .15); C(kt('january'), gedebuk(83, 46, .35), .8, 0, .25)
# 8 meja peta: tinta merembes, tiga kapal meluncur
C.redam(meja - .06, .16, .2); C(meja, kertas(90, .45), .5); C(meja, coklat(muatan - meja, 91, 150) * .05, .9); merayap(C, meja + .1, kt('fighting') + .3, .30, -.2, 92); merayap(C, kt('netherlands') - .3, kt('fighting') + .4, .30, .4, 93); C(kt('fighting'), gedebuk(94, 54, .3), .9, 0, .2, 'tinta bertemu')
[C(kt('western') + .30 + .14 * i, seret(.5, 95 + i, 'kayu', .4), .42, -.3 + .2 * i, .08, 'penanda') for i in range(3)]; [C(kt('western') + .80 + .14 * i, gedebuk(98 + i, 120, .05), .6, -.3 + .2 * i, .08) for i in range(3)]
# 9 muatan: kamera mundur dari satu muka ke tiga kapal
dek_terbuka(C, muatan, suar, .7, 100); C(muatan, tarik_napas(101, .4), .4, 0, .05); C(muatan, mesin(suar - muatan, 102) * np.linspace(.35, 1.1, N(suar - muatan)), .95, 0, .08); C(muatan, belah(suar - muatan, 103) * np.linspace(.2, 1., N(suar - muatan)), .7); gumam(C, muatan + .4, muatan + 3.2, .28, 104); H = kt('hundred') - .1
[C(H + .1 * i, denting(105 + i % 2, (1700, 2900), .02), .22 + .015 * i, 0, .05) for i in range(10)]; C(H + 1.0, gedebuk(107, 50, .3), .9, 0, .2, '150')
# 10 pesawat datang, suar menyala
kc(suar, NYALA, .6, 110); C(suar, saring(radial(yos - suar, 111, 62), None, 1500) * np.linspace(.25, 1.35, N(yos - suar)) ** 1.5, 1.2, .1, .15, 'pesawat patroli'); parasut(C, NYALA - .55, .5, .2, 112); C.redam(NYALA - .10, .10, .15); C(NYALA, api_sambar(113, .8), 1.2, 0, .3, 'SUAR MENYALA'); C(NYALA, gedebuk(114, 44, .4), 1.1, 0, .25); C(NYALA + .05, desis(yos - NYALA, 115), .5, .1, .2); mesin_kapal(C, NYALA + .1, yos, .5, 116); [C(NYALA + .35 + .4 * i, jantung(117), .7) for i in range(2)]
# 11 sang komodor: tenang, suar mendesis turun
mesin_kapal(C, yos, macan, .8, 120); C(yos, angin(macan - yos, 123, .3), .5); C(yos, desis(macan - yos, 124), .28, -.2, .25, 'suar turun'); C(yos + .9, derit_baja(.9, 125, 60), .3, .2, .1); C(kt('sudarso') + .1, meriam_jauh(126, 1.3), .9, .4, .4, 'meriam jauh')
# 12 dari atas: peluru jatuh di kiri dan kanan
kc(macan, balik, 1.15, 130); C(kt('matjan') - .05, gedebuk(133, 48, .35), .9, 0, .25, 'nama kapal'); X = kt('shells')
[(peluru_datang(C, X + d, .36, p, 134 + 3 * i, .5), tiang_air(C, X + d, (.95, .8, .55, .7)[i], p, 135 + 3 * i, 1.7)) for i, (d, p) in enumerate(((-.1, .5), (.32, -.5), (.75, .4), (1.12, -.4)))]
# 13 berbalik; dua kapal lepas ke gelap
C(balik, mesin(putar - balik, 150, rpm=lambda u: 1.1 - .2 * u), .72, 0, .08); C(balik, belah(putar - balik, 151) * np.interp(np.linspace(0, 1, N(putar - balik)), [0, .35, .6, 1], [.5, 1.2, .9, .5]), .75, -.2); C(balik + .3, derit_baja(1.4, 152, 48), .45, .2, .15, 'badan kapal miring')
C(balik + 1.2, meriam_jauh(153, 1.3), 1.0, .3, .35); C(balik + 2.2, meriam_jauh(154, 1.3), .95, -.3, .35); C(balik + 3.0, meriam_jauh(155, 1.3), .85, .3, .35); tiang_air(C, balik + 2.6, .8, .3, 156); tiang_air(C, balik + 3.4, .65, -.3, 157)
# 14 Matjan Tutul terus melingkar
kc(putar, SLa, .75, 160); C(putar, angin(SLa - putar, 163, .8), .5); [C(putar + .2 + .5 * i, denting(164, (520, 1040), .12), .22, 0, .3) for i in range(int((SLa - putar - .2) / .5))]
# 15 gerak lambat: haluan menyapu ke arah dua perusak
waktu_melambat(C, SLa, 1.1, 170); C(SLa, saring(mesin(SLb - SLa, 171, rpm=lambda u: .4 + .25 * np.exp(-u * 6)), None, 260), 1.2, 0, .12); C(SLa, saring(belah(SLb - SLa, 172), None, 700), .7, -.1, .2); jantung_lambat(C, SLa, SLb, .75, 173); C(SLa + .3, derit_baja(1.6, 174, 38), .4, 0, .2)
# 16 perwira Belanda: normal lagi tepat di tembakan
C.redam(SLb - .06, .08, .2); meriam_dt(SLb + .02, .55, -.3, 180); mesin_kapal(C, SLb, arah, .7, 184); C(SLb, angin(arah - SLb, 187, .4), .5); C(kt('shes'), gedebuk(188, 60, .2), .8, 0, .15, 'teropong turun'); C(kt('shes') + .05, tarik_napas(189, .7), .5, .1, .05)
# 17 semua laras berputar
mesin_kapal(C, arah, akhir, .7, 190); putar_menara(C, arah + .05, arah + 1.0, .75, 191); putar_menara(C, arah + .17, arah + 1.2, .6, 193); putar_menara(C, arah + .3, arah + 1.4, .5, 195)
# 18 sendirian: mesinnya sendiri, dua kapal menghilang; tiga kilatan
C(akhir, mesin(TOTAL - akhir, 200) * np.linspace(1, .25, N(TOTAL - akhir)), .95, 0, .08); C(akhir, laut(TOTAL - akhir, 201, 1.), .45); C(akhir, angin(TOTAL - akhir, 202, .6) * np.linspace(1, .4, N(TOTAL - akhir)), .55); C(akhir, saring(mesin(2.2, 203), None, 700) * np.linspace(.8, 0, N(2.2)), .5, .5, .3, 'dua kapal menjauh')
[C(akhir + .5 + .62 * i, jantung(204), .7) for i in range(3)]; [meriam_dt(akhir + d, v, 0, 205 + 7 * i) for i, (d, v) in enumerate(((2.35, 1.1), (2.75, .9), (3.05, .6)))]
[C.redam(t - .04, .34, .32) for t in (1.9, 7.0, 9.6, 10.3)]   # empat kata "you" yang pelan
C.minggir(R + '/output/mf/058-laut-aru/kata.js', 13.)
C.simpan(sys.argv[1])
