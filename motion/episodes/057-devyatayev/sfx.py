# 057 — Devyatayev: siang musim dingin (angin, sekop, sunyi) → mesin menyala → landasan → gerak lambat → naik. Waktunya sama dengan konstanta di scene (ADEGAN, T8H, SL).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/057-devyatayev/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import dingin, luar_pesawat, kabin_pesawat, geletar, regu_jalan
from bahan import teriakan, seret, derit_kayu, derit_baja, tarik_napas
kt = kata(R + '/output/mf/057-devyatayev/kata.js'); TOTAL = kt('up') + .31 + 3.1; C = Campur(TOTAL)
kosong, makan, kaca_, sembilan, roket, amati, bayangan, seragam, jauh = kt('and') - .05, kt('youve') - .1, kt('youve', 1) - .1, kt('and', 1) - .08, kt('its') - .15, kt('mikhail') - .1, kt('one', 1) - .1, kt('another') - .1, kt('so') - .1
mesin_, pacu, macet, ujung, putar, dorong, angkat, naik = kt('the', 2) - .1, kt('theyre') - .08, kt('and', 3) - .05, kt('its', 1) - .1, kt('so', 1) - .1, kt('this') - .1, kt('him') + .32, kt('and', 5)
KENA = bayangan + 1.05
def sekop(t, v, b, p=0.): C(t, seret(.26, b, 'tanah', .8) * np.sin(np.linspace(0, PI_, N(.26))), v, p, .05, 'sekop masuk salju'); C(t + .06, denting(b + 1, (820, 1900), .03), .18 * v, p); C(t + .55, tutup(saring(der(.32, b + 2), 500, 4200, 1) * turun(.32, .09, .01), .01, .1), .8 * v, p, .05, 'salju jatuh')
def ruang(a, z, v, b): C(a, saring(angin(z - a, b, .1), None, 420), v, 0, .12); gumam(C, a, z, .22 * v, b + 1)
def sendok(t, v, b, p): C(t, denting(b, (2100, 3700, 5300), .035), v, p, .08, 'sendok kena piring')
# 1 di lubang galian: salju dilempar ke lensa
dingin(C, 0, kosong, 1.0, 1); sekop(.12, .9, 2); C(.72, tutup(saring(der(.5, 5), 400, 5200, 1) * np.linspace(.2, 1, N(.5)) ** 2, .02, .08), .9, 0, .08, 'salju terlempar'); [C(1.20 + .05 * i, gedebuk(6 + i, 150 - 9 * i, .04), .5, (-.4, .3, 0, .5, -.2, .1)[i], .04, 'salju kena lensa') for i in range(6)]
regu_jalan(C, 1.4, kosong, .8, 13, .5, .3, 1); C(1.9, jantung(14), .6); C(2.5, jantung(14), .7)
# 2 kabin kosong: angin di kaca, logam dingin berderit
C(kosong, saring(angin(makan - kosong, 20, .7), None, 700), .9, 0, .15); C(kosong + .5, derit_baja(1.1, 21, 60, .5), .32, .2, .25, 'kabin berderit'); C(kosong + 2.1, derit_kayu(.6, 22, 70), .30, -.3, .2); [C(kosong + .8 + 1.0 * i, denting(23 + i, (1300, 2600), .05), .16, .3, .3) for i in range(2)]
# 3 jam makan
ruang(makan, kaca_, 1.0, 30); detak(C, makan, kaca_, .16, .24, .5); [sendok(makan + d, .34, 34 + i, p) for i, (d, p) in enumerate(((.12, .3), (.72, -.2), (1.25, .4), (1.8, 0)))]; cangkir(C, makan + 1.0, .28, -.4, 39)
# 4 salju dilap dari kaca
dingin(C, kaca_, sembilan, .6, 40); [C(kaca_ + .14 + .30 * i, tutup(saring(der(.26, 41 + i), 700, 5200, 1) * np.sin(np.linspace(0, PI_, N(.26))), .02, .04), .8, (-.2, .2)[i % 2], .06, 'kain di kaca') for i in range(5)]; C(kaca_ + 1.45, decit(.16, 47), .10, .1, .1); C(kaca_ + 1.6, saring(norm(tarik_napas(48, .5)), None, 2600), .4, .1, .05, 'napas')
# 5 sembilan orang berhenti menyekop satu per satu
dingin(C, sembilan, roket, 1.0, 50); [C(sembilan + .25 + .17 * i, seret(.20, 51 + i, 'tanah', .8) * turun(.20, .10, .01), .75 * (1 - .06 * i), (-.5, 0, .5, -.7, -.3, .4, -.8, -.2, .3)[i], .06, 'sekop berhenti') for i in range(9)]; C(roket - .7, jantung(61), .7)
# 6 roket
C.redam(roket - .10, .12, .2); C(roket, ledak(70, 2.0), 1.35, 0, .3, 'ROKET MENYALA'); d = amati - roket; C(roket, tutup((coklat(d, 71, 420) * .30 + .55 * saring(der(d, 72), 90, 2400, 1) * lambat(d, 73, 18, .55, 1)) * np.interp(T(d), [0, .4, 2.0, d], [.7, 1, .8, .30]), .02, .3), .85, 0, .1, 'semburan roket'); C(roket, coklat(d, 74, 70) * np.linspace(.4, .12, N(d)), .9); C(roket + 2.2, angin(d - 2.2, 75, .9), .55); C(roket + 3.9, saring(laut(d - 3.9, 76, .8), None, 1500), .35)
# 7 mesin dicoba: batuk empat kali, lalu hidup
AW = amati + 1.9; dingin(C, amati, bayangan, .9, 80); sekop(amati + .5, .4, 81, .6); sekop(amati + 1.5, .35, 84, .6)
[(C(AW + .30 * i, ledak(87 + i, .35), .55, .1, .1, 'mesin batuk'), C(AW + .30 * i, gedebuk(92 + i, 70, .08), .6, .1)) for i in range(4)]; C(AW - .5, erang(.55, 96, 150, .6), .30, .1, .1, 'starter')
d = bayangan - AW - 1.2; C(AW + 1.2, radial(d, 97, 52, rpm=lambda u: .45 + .65 * np.clip(u * 1.4, 0, 1), kasar=.8) * np.linspace(.35, 1.15, N(d)), .95, .1, .06, 'MESIN HIDUP'); C(AW + 1.5, angin(d - .3, 98, .8) * np.linspace(.2, 1, N(d - .3)), .6)
# 8 bayangan di dinding: hampir senyap, lalu satu pukulan
C.redam(bayangan - .05, .15, .1); dingin(C, bayangan, seragam, .55, 100); [C(bayangan + .05 + .40 * i, seret(.18, 101 + i, 'tanah', .7), .5, .2, .05, 'langkah') for i in range(3)]; C(bayangan + .55, jantung(104), .8)
C(KENA - .24, tutup(saring(der(.24, 105), 300, 2600, 1) * np.linspace(0, 1, N(.24)) ** 2, .01, .01), .8, -.2, .04, 'sekop diayun'); C(KENA, denting(106, (420, 910, 1650, 2800), .32), .95, 0, .25, 'KENA HELM'); C(KENA, gedebuk(107, 74, .14), 1.35, 0, .12); [C(KENA + d, denting(108 + i, (520, 1240, 2300), .10), v, .2, .12, 'helm memantul') for i, (d, v) in enumerate(((.42, .55), (.70, .34), (.90, .2)))]; C(KENA + .42, seret(.45, 112, 'tanah', .6), .45, .2)
# 9 helm dipakai
dingin(C, seragam, jauh, .7, 120); C(seragam + .15, seret(.35, 121, 'tanah', .6), .55, 0, .05, 'helm diangkat'); C(seragam + .45, tutup(saring(der(.8, 122), 500, 3800, 1) * lambat(.8, 123, 7, .1, 1), .05, .1), .45, 0, .05, 'kain seragam'); C(seragam + 1.28, gedebuk(124, 130, .06), .85, 0, .08, 'helm terpasang'); C(seragam + 1.30, denting(125, (640, 1500), .06), .28); C(seragam + 1.42, norm(tarik_napas(126, .6)), .4, 0, .05, 'napas')
# 10 dari ruang makan: barisan lewat di luar
ruang(jauh, mesin_, .9, 130); detak(C, jauh, mesin_, .16, .26, .5); C(jauh, saring(langkah(9, .33, 133), None, 700)[:N(mesin_ - jauh)], .55, .4, .2, 'langkah di luar'); sendok(jauh + .2, .30, 134, -.5); C(jauh + .55, derit_kayu(.35, 135, 60), .45, -.5, .1, 'bangku'); C(jauh + 1.1, jantung(136), .75); C(jauh + 1.75, jantung(136), .8); sendok(jauh + 2.6, .30, 137, -.5)
# 11 mesin menyala, semua kepala terangkat
C.redam(mesin_ - .02, .12, .2); [C(mesin_ + d, saring(ledak(140 + i, .8), None, 1500), .62, .1, .15, 'mesin menyala') for i, d in enumerate((.10, .30))]; d = pacu - mesin_ - .3; C(mesin_ + .3, saring(radial(d, 143, 56, rpm=lambda u: .5 + .7 * u, kasar=.9), None, 1300) * np.linspace(.5, 1.1, N(d)), 1.0, 0, .12, 'mesin dari luar kaca'); [C(mesin_ + .45 + .05 * i, denting(145 + i, (2400, 3900), .03), .20, (-.5, .4, 0, .2, -.2)[i % 5], .05, 'kaca bergetar') for i in range(14)]; C(mesin_ + .56, denting(160, (1900, 3300, 4700), .10), .5, .3, .12, 'sendok jatuh')
# 12 lewat di atas lensa
d = macet - pacu; C(pacu, radial(d, 170, 66, rpm=lambda u: 1 + .25 * u, kasar=.9) * np.interp(T(d), [0, .8 * d, d], [.25, 1.2, 1.5]), 1.0, 0, .06, 'pesawat mendekat'); C(macet - .75, lintas(171, 1.0, 5, 46, 100, .7), 1.2, 0, .1, 'LEWAT DI ATAS LENSA'); C(pacu, saring(der(d, 172), 300, 3000, 1) * np.linspace(.1, 1, N(d)) ** 2, .45, 0, .04, 'roda di salju')
# 13 setir macet
kabin_pesawat(C, macet, ujung, 1.0, 180, 0, 62); geletar(C, macet, ujung, .4, 186); C(macet + .3, derit_baja(.9, 187, 90, .8), .75, .2, .1, 'setir macet'); C(macet + 1.05, derit_baja(.7, 188, 110, 1.), .8, .2, .1); [C(macet + d, denting(189 + i, (300, 700, 1300), .06), .5, .1, .06) for i, d in enumerate((.45, .95, 1.3))]
# 14 landasan habis
kabin_pesawat(C, ujung, putar, 1.05, 200, 0, 66); geletar(C, ujung, putar, .5, 206); [C(ujung + .25 + .25 * i, gedebuk(207 + i, 58, .07), .45 + .02 * i, (-.2, .2)[i % 2], .04, 'roda di sambungan landasan') for i in range(int((putar - ujung - .3) / .25))]; [C(putar - 2.2 + .5 * i, jantung(225), .6 + .08 * i) for i in range(4)]
# 15 berputar di tepi laut
C(putar, radial(dorong - putar, 230, 60, rpm=lambda u: .8 + .4 * u, kasar=.9), .75, 0, .1, 'mesin menderu'); C(putar + .35, seret(1.9, 231, 'tanah', .8) * np.sin(np.linspace(0, PI_, N(1.9))), 1.1, .1, .1, 'ekor menyapu salju'); C(putar + .9, decit(.7, 232), .16, -.1, .1); C(putar, laut(dorong - putar, 233, .9), .30)
# 16 tangan-tangan masuk, setir bergerak
kabin_pesawat(C, dorong, angkat, 1.05, 240, 0, 64); geletar(C, dorong, angkat, .45, 246); [C(t, gedebuk(247 + i, 120, .06), .85, .1, .06, 'tangan menggenggam setir') for i, t in enumerate((kt('others'), kt('push') + .1))]; C(kt('push') + .2, derit_baja(1.1, 250, 70, 1.3), .7, .1, .12, 'didorong bersama'); C(kt('him') + .12, gedebuk(251, 64, .16), .9, 0, .12, 'SETIR TERDORONG')
# 17 gerak lambat: roda lepas dari salju
C.redam(angkat - .04, .15, .15); waktu_melambat(C, angkat, 1.0, 260); d = naik - angkat; C(angkat, tutup(saring(radial(d, 262, 30, rpm=lambda u: .5 + 0 * u), None, 260), .05, .1), 1.1, 0, .1, 'mesin melambat'); jantung_lambat(C, angkat, naik, .75, 263); C(angkat, saring(seret(.95, 264, 'tanah', .6), None, 900) * np.linspace(1, .1, N(.95)), .8, 0, .15, 'roda menekan salju'); C(angkat + .95, saring(angin(d - .95, 265, .9), None, 1800) * np.linspace(.1, 1, N(d - .95)), .9, 0, .2, 'roda lepas')
# 18 naik: ledakan suara mesin, lalu menjauh sampai tinggal angin
C(naik - .02, ledak(270, .9), .7, 0, .2); C(naik - .10, lintas(271, TOTAL - naik + .1, 7, 38, 92, .10), 1.35, 0, .15, 'MESIN DI ATAS LUBANG'); d = TOTAL - naik; C(naik, radial(d, 272, 68, rpm=lambda u: 1.1 - .1 * u, kasar=.8) * np.exp(-T(d) * .75), 1.0, .1, .12); C(naik + .15, tutup(saring(der(1.1, 273), 300, 4200, 1) * turun(1.1, .4, .05), .02, .2), .7, 0, .08, 'salju tertiup'); dingin(C, naik + .8, TOTAL, .9, 274); C(naik + 2.0, saring(teriakan(1.5, 275, 3), 300, 1800), .22, -.5, .3, 'penjaga terlambat')
C.minggir(R + '/output/mf/057-devyatayev/kata.js', 13.)
C.simpan(sys.argv[1])
