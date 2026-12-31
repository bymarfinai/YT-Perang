# 064 — dua bom di geladak Thrasher. Alas: laut malam di luar, dengung motor di dalam, kayu dan besi di celah; puncak: bom laut, bom jatuh ke air, bom berdenting.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/064-thrasher/sfx.py <keluar.wav>. Waktunya sama dengan ADEGAN, SL, TW di scene.
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import malam_laut, dek_terbuka, ruang_selam, bawah_geladak
from bahan import derit_baja, tarik_napas, seret
K_ = R + '/output/mf/064-thrasher/kata.js'; kt = kata(K_); TOTAL = 50.
k = lambda w, n=0, g=-.03: kt(w, n) + g
jauh, jatuh, geser, siapa, peta, gould, kargo = k('and'), k('they'), k('but'), k('so', 0, -.1), k('its'), k('youre', 1), k('you', 1)
bomlaut, goncang, keluar, dorong, lepas = k('and', 2), k('sink'), k('so', 1), k('the', 3), k('over')
SLb = kt('but', 1) - .82; SLa = SLb - 1.95; lubang, celah, gelap, peluk, tarik, dent = k('but', 1), k('its', 1), k('and', 4), k('so', 2), k('and', 5), k('a', 3)
MATI, TW, HANTAM = kt('black') + .02, dent + .03 + 2.62, jatuh + .03 + 1.02
C = Campur(TOTAL)
def kain(t, d=.45, v=.45, p=0., b=1): C(t, seret(d, b, 'tanah', .3), v, p, .05, 'badan diseret')
# 1 dua bom di geladak, senter menyala
malam_laut(C, 0, jauh, 1.2, 10); dek_terbuka(C, 0, jauh, .8, 12); C(.05, gedebuk(13, 42, .5), .9, 0, .3); C(.78, denting(14, (1900, 3100), .02), .35, -.2, .05, 'sakelar senter'); [C(t, gedebuk(15 + i, 95, .05), .4, (-.2, .2)[i % 2], .08, 'langkah') for i, t in enumerate((1.5, 2.1, 2.7, 3.3))]
C(1.9, derit_baja(1.2, 19, 52), .32, .2, .15)
# 2 kamera mundur sampai seluruh kapal kelihatan
malam_laut(C, jauh, jatuh, 1.45, 20); C(jauh, belah(jatuh - jauh, 22) * np.linspace(.2, .9, N(jatuh - jauh)), .7, 0, .1); C(jauh + .6, derit_baja(1.4, 23, 44), .35, -.2, .2); tiang_air(C, jauh + 1.5, .38, -.3, 24, 1.)
# 3 siang tadi: bom jatuh dan tidak meledak
C(jatuh, saring(radial(1.2, 30, 60), None, 1500) * np.linspace(1., .25, N(1.2)), .75, -.2, .1, 'pesawat'); C(jatuh, siul(1.0, 31), .30, .1, .1, 'bom jatuh'); C(jatuh, angin(geser - jatuh, 32, .9), .7)
C.redam(HANTAM - .10, .10, .2); besi_jatuh(C, HANTAM, 1.35, 0, 33, 40); C(HANTAM + .03, ledak(35, .7, .7), .55, 0, .2, 'hantaman'); C(HANTAM + .15, derit_baja(.8, 36, 48), .5, .1, .2)
# 4 bom berguling ke tepi waktu kapal oleng
malam_laut(C, geser, siapa, 1.35, 40); C(geser + .28, seret(1.05, 42, 'logam', .35) * np.linspace(.35, 1.2, N(1.05)), .95, .2, .1, 'bom berguling'); C(geser + .2, derit_baja(1.2, 43, 40), .5, -.1, .15); tiang_air(C, geser + .72, .55, .4, 44, 1.); tiang_air(C, geser + 1.05, .7, -.4, 45, 1.1); besi_jatuh(C, geser + 1.30, .95, -.3, 46, 52)
# 5 siapa yang berangkat: sunyi, angin
dek_terbuka(C, siapa, peta, 1.25, 50); malam_laut(C, siapa, peta, .9, 51); C(siapa + .15, jantung(52), .7); C(siapa + .85, jantung(52), .75)
# 6 meja peta
C.redam(peta - .06, .16, .2); C(peta, kertas(60, .45), .5, 0, .05, 'kertas'); C(peta, coklat(gould - peta, 61, 150) * .05, .9); merayap(C, peta + .3, gould - .5, .42, .1, 62); C(kt('crete') - .02, gedebuk(63, 64, .16), .9, 0, .1, 'Kreta'); C(peta + 2.2, seret(.6, 64, 'kayu', .3), .4, .2, .08, 'penanda'); C(peta + 1.2, seret(.5, 65, 'kayu', .3), .35, -.3, .08)
# 7 ruang kendali
ruang_selam(C, gould, kargo, 1.15, 70); C(gould + .5, derit_engsel(.5, 71, 150), .32, .2, .12, 'roda selam'); C(gould + 1.9, derit_engsel(.6, 72, 130), .32, -.2, .12); C(gould + 2.6, derit_baja(1.1, 73, 46), .42, .3, .3)
# 8 lewat periskop: torpedo kena kapal suplai
ruang_selam(C, kargo, bomlaut, .8, 80); X = kargo + .03 + .72; C(X, saring(ledak(81, 1.4, .35), None, 1500), 1.15, 0, .3, 'torpedo kena'); C(X, gedebuk(82, 38, .4), 1.0, 0, .2); C(X + .3, saring(plume(83, 1.2), None, 1800), .7, .1, .3); C(X + .75, saring(ledak(84, 1., .5), None, 1200), .7, .1, .3)
# 9 bom laut
C(bomlaut, dalamair(goncang - bomlaut + .1, 90), 1.1); [dentuman_bawah_air(C, bomlaut + .03 + d, v, 91 + 4 * i) for i, (d, v) in enumerate(((.16, .75), (.52, .62), (.92, .78), (1.30, .62)))]
# 10 ruang kendali diguncang, lampu redup
ruang_selam(C, goncang, keluar, .9, 100); C(goncang, saring(ledak(101, 1.6, .55), None, 700), 1.2, 0, .3, 'guncangan'); C(goncang + .02, gedebuk(102, 34, .5), 1.1); C(goncang + .1, derit_baja(.9, 103, 58), .8, .2, .2); [C(goncang + .12 + .09 * i, denting(104 + i, (820, 1900, 2900), .05), .28, (-.4, .4)[i % 2], .1, 'benda bergetar') for i in range(6)]; C(goncang + .42, denting(111, (2300, 3700), .015), .4, .2, .05, 'lampu')
# 11 merangkak keluar
malam_laut(C, keluar, dorong, 1.25, 120); dek_terbuka(C, keluar, dorong, .9, 121); [C(keluar + .3 + .48 * i, gedebuk(122 + i % 3, 105, .05), .5, (-.2, .2)[i % 2], .08, 'telapak di geladak') for i in range(6)]; [kain(keluar + .35 + .96 * i, .4, .35, .1, 126 + i) for i in range(3)]; C(keluar + 1.1, tarik_napas(129, .5), .32, -.1, .05, 'napas')
# 12 tiga dorongan
malam_laut(C, dorong, SLa, 1.25, 130); [(C(dorong + .03 + a, seret(z - a + .08, 131 + 5 * i, 'logam', .5), 1.0 + .1 * i, 0, .1, 'bom didorong'), C(dorong + .03 + a - .05, tarik_napas(132 + 5 * i, .75), .42, (-.2, .2)[i % 2], .05, 'mengejan'), C(dorong + .03 + z, gedebuk(133 + 5 * i, 58, .14), .75, 0, .1)) for i, (a, z) in enumerate(((.25, .75), (1.05, 1.5), (1.85, 2.45)))]
C(lepas - .15, seret(.4, 150, 'logam', .6), .8, -.1, .1, 'lepas dari tepi')
# 13 gerak lambat, lalu bom masuk air
waktu_melambat(C, SLa, 1.0, 160); C(SLa, saring(laut(SLb - SLa, 161, 1.2), None, 480), .9, 0, .2); jantung_lambat(C, SLa, SLb, .7, 162); C(SLa + .5, saring(siul(1.3, 163, 900, 420), None, 900), .20, .1, .2); C.redam(SLb - .08, .08, .15); tiang_air(C, SLb, 1.25, -.1, 164, 1.6); C(SLb, gedebuk(165, 36, .5), 1.0, 0, .2, 'masuk air'); malam_laut(C, SLb, lubang, 1.1, 166)
# 14 turun menembus lubang
D = celah - lubang; malam_laut(C, lubang, lubang + .9, 1., 170); C(lubang, angin(1.3, 171, .8) * np.linspace(1., .1, N(1.3)), .6); bawah_geladak(C, lubang + .7, celah, 1.15, 172); C(lubang + 1.05, derit_baja(1.0, 175, 50), .5, .2, .3); C(kt('through') - .02, gedebuk(176, 46, .3), .85, 0, .3); tetes(C, lubang + 1.3, .28, 177, 2, .45)
# 15 merayap di celah
bawah_geladak(C, celah, gelap, 1.15, 180); [kain(celah + .15 + .75 * i, .5, .62, (-.2, .1)[i % 2], 184 + i) for i in range(3)]; [C(celah + .5 + .75 * i, gedebuk(188 + i, 88, .07), .5, .1, .15, 'siku') for i in range(2)]; C(celah + .9, tarik_napas(190, .6), .36, -.1, .15, 'napas'); tetes(C, celah + .4, .24, 191, 3, .6)
# 16 senter mati
bawah_geladak(C, gelap, peluk, .85, 200); C(MATI, denting(204, (1700, 2900), .018), .6, -.2, .08, 'senter mati'); C.redam(MATI + .04, .3, .35); C(MATI + .25, jantung(205), .85); C(gelap + .1, tarik_napas(206, .4), .3, 0, .15, 'napas')
# 17 bom ditarik ke dada
bawah_geladak(C, peluk, tarik, 1., 210); [(C(peluk + .03 + a, seret(z - a + .06, 214 + 4 * i, 'logam', .4), .85, .1, .15, 'bom ditarik'), kain(peluk + a, .4, .4, 0, 215 + 4 * i), C(peluk + .03 + z, gedebuk(216 + 4 * i, 60, .12), .7, 0, .15)) for i, (a, z) in enumerate(((.75, 1.35), (1.55, 2.2)))]; C(peluk + 2.4, tarik_napas(223, .7), .4, -.1, .1, 'napas')
# 18 Roberts menarik bahunya, sedikit demi sedikit
bawah_geladak(C, tarik, dent, 1.05, 230); [(kain(tarik + .2 + .85 * i, .55, .7, -.1, 234 + 3 * i), C(tarik + .28 + .85 * i, seret(.42, 235 + 3 * i, 'logam', .5), .55, .2, .15, 'bom ikut terseret'), C(tarik + .12 + .85 * i, tarik_napas(236 + 3 * i, .8), .34, -.3, .1, 'mengejan')) for i in range(3)]
# 19 bom berdenting; dua-duanya membeku
d = TOTAL - dent; C(dent - .04, saring(laut(d + .04, 250, 1.), None, 500) * np.interp(np.linspace(0, 1, N(d + .04)), [0, .55, .62, 1], [.9, .9, .45, .10]), .95, 0, .2); C(dent, coklat(d, 251, 120) * .05 * np.linspace(1., .1, N(d)), .8)
[(kain(dent + a, .45, .6, -.1, 252 + 2 * i), C(dent + a + .06, seret(.35, 253 + 2 * i, 'logam', .5), .5, .2, .15)) for i, a in enumerate((.35, 1.55))]; tetes(C, dent + .9, .25, 258, 2, .7)
bom_berdenting(C, TW, 1., .05, 260)
[C(TW + .62 + .62 * i, jantung(263), v, 0, .08, 'jantung') for i, v in enumerate((.6, .38))]
[C.redam(t - .03, z, m) for t, z, m in ((kt('sink') + .02, .30, .5), (23.97, .50, .03), (8.10, .42, .03), (25.25, .22, .45), (6.15, .3, .5), (30.15, .2, .5), (40.95, .2, .5), (24.78, .16, .5))]   # kata pelan di dekat ledakan (sink you, hit you, with, them, and)
C.diam(8.08, .42, .05); C.diam(23.95, .46, .05); C.diam(25.24, .40, .3)   # sesudah hantaman dan waktu lampu mati semuanya diam: "hit you", "sink you", "with" terdengar
C.minggir(K_, 16.)
C.simpan(sys.argv[1])
