# 061 — Krait di Selat Lombok: malam yang harus diam (ombak, kayu berderit, mesin kapal lawan yang menggeram pelan), satu fajar yang meledak enam kali, lalu diam lagi.
# Waktunya sama dengan T_, KENA, SL, dan T_KLIK di scene. Pakai (root repo): <venv numpy+scipy>/python motion/episodes/061-kapal-krait/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import malam_laut, mesin_kapal, dayung, napas, bakar, dek_terbuka, alas_laut
from bahan import derit_baja, derit_kayu, derit_engsel, seret, gumam_orang, bisikan, tarik_napas, teriakan
kt = kata(R + '/output/mf/061-kapal-krait/kata.js'); TOTAL = 51.26; C = Campur(TOTAL)
kapal, palka, intai, peta, kano = kt('and') - .08, kt('there') - .06, kt('and', 1) - .06, kt('its', 1) - .06, kt('two') - .08
tempel, ledk, tiarap, tabrak, menit = kt('and', 4) - .05, kt('by') - .08, kt('so') - .10, kt('and', 5) - .06, kt('five') - .06
tatap, napass, pergi = kt('theyre') - .06, kt('then', 1) - .06, kt('warship', 1) - .22
SLa, KLIK = kt('damaged') + .02, kt('stuck') + 1.02; KENA = [ledk + x for x in (.10, .36, .62, .88, 1.14)] + [SLa - .15]
def kayu(t, v, b, p=0., f=40, d=.9): C(t, derit_kayu(d, b, f), v, p, .12, 'papan berderit')
def tepuk_air(a, z, v, b, jeda=.78): [C(a + .2 + jeda * i, saring(gemericik(.5, b + i, 46), 220, 3200), v * (.7 + .3 * (i % 2)), (-.35, .3)[i % 2], .06, 'riak di lambung') for i in range(int((z - a - .3) / jeda))]
def lawan(a, z, v, b, p=0., f=420): d = z - a; C(a - .05, saring(mesin(d + .1, b), None, f) , v, p, .1, 'mesin kapal lawan'); C(a, saring(coklat(d, b + 1, 95), 28) * .05, 1.1 * v, p, .1)
# 1 hook: moncong di bawah jala, lalu muka nelayan; dentang pertama = logam dingin
malam_laut(C, 0, palka, .85, 10); C(.02, gedebuk(11, 46, .35), 1.05, 0, .3, 'pukulan pembuka'); C(.04, denting(12, (420, 980, 1710), .30), .42, .1, .35, 'baja senapan'); kayu(.35, .75, 13, -.3, 38); tepuk_air(0, kapal, .75, 14)
[C(.55 + .62 * i, jantung(20 + i), .55 + .1 * i) for i in range(4)]; C(1.72, tarik_napas(24, .6), .85, .1, .06, 'napas tertahan')
# 2 kapal: lambung baja datang dari kiri, menggeram, berhenti
d = palka - kapal; C(kapal - .55, tutup(saring(mesin(d + .55, 30), None, 900) * np.interp(T(d + .55), [0, .9, 2.2, d + .55], [.25, 1.5, 1.1, .7]), .3, .1), 1.05, -.25, .15, 'kapal perang datang'); C(kapal, belah(2.0, 31) * np.interp(T(2.0), [0, .5, 2.], [.5, 1., .1]), 1.0, -.2, .1, 'haluan membelah air')
C(kapal + .1, gedebuk(32, 38, .6), 1.0, -.2, .35); C(kt('pulled') - .05, derit_baja(1.1, 33, 30), .55, 0, .25); tepuk_air(kapal + .7, palka, 1.0, 34, .5); kayu(kt('you', 0) + .22, .6, 35, .25, 34, .8)
C(kt('right', 0) - .02, gedebuk(36, 52, .22), .85, 0, .25)
# 3 palka: turun lewat lubang; udara tertutup, orang berdesakan, lampu ditutup
C(palka, tutup(saring(angin(1.3, 40, .2), 300) * np.linspace(1, .3, N(1.3))), .9, 0, .05, 'turun ke palka'); C(palka + .15, gedebuk(41, 60, .2), .8, 0, .25); C(palka, saring(laut(intai - palka, 42, .8), None, 420), 1.15, 0, .15, 'laut dari dalam lambung'); lawan(palka, intai, .55, 43, 0, 190)
C(palka + 1.0, gumam_orang(1.15, 44, 7), .55, .1, .18, 'orang berbisik'); C(palka + 1.2, bisikan(1.1, 45), .55, -.3, .15); kayu(palka + .8, .7, 46, -.3, 36); kayu(palka + 2.0, .7, 47, .3, 44, .6)
C(intai - .75, seret(.35, 48, 'logam', .4), .55, .1, .12, 'penutup lampu turun'); C(intai - .36, denting(49, (760, 1650, 2900), .07), .6, .1, .15, 'penutup lampu'); C.redam(intai - .28, .30, .45)
# 4 intai: di atas anjungan lawan
dek_terbuka(C, intai, peta, 1.25, 50); lawan(intai, peta, .60, 51, 0, 520); C(intai + .05, denting(52, (900, 2100, 3600), .05), .55, .3, .08, 'teropong'); C(intai + .75, langkah(3, .55, 53), .55, .5, .1, 'sepatu di geladak baja'); C(kt('takes') - .08, saring(der(.10, 54), 900, 5200, 1) * turun(.1, .03), .55, .25, .05, 'fokus diputar')
C(kt('good') + .05, denting(55, (1200, 2600), .04), .5, .25, .08); [C(kt('look') - .1 + .55 * i, jantung(56 + i), .75 + .1 * i) for i in range(3)]; C(kt('over', 1) - .04, gedebuk(59, 42, .4), 1.05, 0, .3, "IT'S OVER")
# 5 peta: pensil menyusuri laut Jawa, pion kapal lawan, pin Australia
C(peta, kertas(60, .4), .75, 0, .06); C(peta + .02, gedebuk(61, 62, .2), .7, 0, .15); C(peta, saring(der(kano - peta, 62), 120, 900, 1), .07); pensil(C, peta + .15, kt('bali') - .05, .55, 63); detak(C, peta + .4, kano - .1, .12, .20, .5)
C(kt('lombok') - .15, seret(.55, 64, 'kayu', .4), .75, .2, .08, 'pion lawan digeser'); C(kt('lombok') + .42, gedebuk(65, 84, .10), .95, .15, .15, 'pion berhenti'); [C(kt('home') - .1 + .13 * i, gedebuk(66 + i, 150 - 6 * i, .035), .60, -.2 + .1 * i, .08, 'garis pulang') for i in range(5)]
C(kt('australia') + .02, gedebuk(72, 105, .07), .95, .2, .12, 'pin Australia'); C(kt('australia') + .02, denting(73, (1300, 2700), .05), .4, .2, .1); C(kano - .30, kertas(74, .3), .5)
# 6 kano: tiga kano, dayung pelan, langkah penjaga di atas kepala
malam_laut(C, kano, ledk, .75, 80, .7); dayung(C, kano + .1, tempel, 1.25, 81, .72); [ciprat(C, kano + .5 + .72 * i, .30, (-.6, .6)[i % 2], 83 + i) for i in range(6)]
lawan(kano, tempel, .42, 90, .1, 260); [C(kano + .35 + .62 * i, langkah(1, .5, 92 + i), .62, .35 - .05 * i, .3, 'langkah penjaga') for i in range(7)]; C(kt('singapore') - .1, gedebuk(99, 40, .5), .8, 0, .35); C(kt('singapore') + .9, denting(100, (330, 662, 1010), .9), .26, .5, .5, 'lonceng kapal jauh')
# 7 tempel: tongkat menjulur, magnet menggigit pelat
kayu(tempel + .1, .6, 110, -.2, 60, .6); C(tempel + .35, seret(.7, 111, 'kayu', .3), .45, 0, .08, 'tongkat menjulur'); tepuk_air(tempel, ledk, .8, 112); C.redam(KLIK - .16, .15, .3)
C(KLIK, denting(113, (190, 430, 910, 1640), .30), 1.0, .2, .35, 'MAGNET MENEMPEL'); C(KLIK, gedebuk(114, 74, .14), 1.15, .15, .25); C(KLIK + .06, denting(115, (240, 610, 1180), .5), .4, .2, .45, 'pelat berdengung'); detak(C, KLIK + .3, ledk, .30, .5, .16)
# 8 ledak: enam kapal, makin dekat; yang keenam masuk gerak lambat
alas_laut(C, ledk, tiarap, .8, 120)
for i, t in enumerate(KENA[:5]): j = (.75, .6, .5, .35, .45)[i]; C(t + .02, ledak(130 + 3 * i, 1.1 + .12 * i, j), .62 + .12 * i, (.1, -.2, .5, -.5, .6)[i], .28, f'kapal {i + 1}'); C(t + .04, gedebuk(131 + 3 * i, 46 - 2 * i, .3), .6 + .1 * i, 0, .2); C(t + .1, plume(132 + 3 * i, .8 + .15 * i), .35 + .08 * i, (.1, -.2, .5, -.5, .6)[i], .2)
P = KENA[5]; C(P - .42, siul(.40, 150, 900, 2400), .22, -.2, .1); C.redam(P - .10, .10, .12); ledakan_raksasa(C, P, 1.35, 151); C(P, denting(160, (110, 230, 470, 830), 1.2), .55, -.3, .4, 'lambung berdentang'); C(P + .02, api_sambar(161, 1.3), 1.15, .15, .2, 'bola api')
waktu_melambat(C, SLa + .12, 1.05, 162); jantung_lambat(C, SLa + .35, tiarap - .1, .85, 163); C(SLa + .1, tutup(saring(coklat(tiarap - SLa, 164, 240), 30, 420) * .10, .1, .25), 1.2, 0, .3, 'gemuruh yang melar'); bakar(C, SLa + .3, tiarap, .7, 165, 1.3); C(SLa + .55, sobek(1.1, 166), .40, -.3, .3, 'pelat robek pelan'); C(tiarap - .32, saring(der(.32, 167), 300, 5000, 1) * np.linspace(0, 1, N(.32)) ** 3, .55, 0, .1, 'tersedot kembali')
# 9 tiarap: papan celah turun, laras keluar
C.redam(tiarap - .03, .10, .25); malam_laut(C, tiarap, napass, .8, 200); lawan(tiarap, tabrak, .55, 201, .1, 330); C(tiarap + .03, seret(.42, 202, 'kayu', .6), .95, 0, .1, 'papan celah turun'); C(tiarap + .47, gedebuk(203, 92, .10), 1.0, 0, .2); C(tiarap + .55, seret(.30, 204, 'logam', .5), .7, .1, .1, 'laras digeser keluar')
kokang(C, kt('machine') - .10, .85, .1, 205); kayu(kt('flat') - .2, .75, 207, -.2, 34); C(kt('deck') + .35, tarik_napas(208, .7), .85, .1, .06); [C(kt('pointed') - .1 + .6 * i, jantung(209 + i), .85) for i in range(4)]; tepuk_air(tiarap, tabrak, .75, 214, .9)
# 10 tabrak: setir diputar, kapal lawan makin besar; menunduk ke peti peledak
kayu(tabrak + .05, 1.0, 220, -.1, 48, 1.2); kayu(tabrak + 1.2, .9, 221, .15, 40, 1.0); perahu(C, tabrak, menit, .62, 222); lawan(tabrak, menit, .60, 225, -.3, 480); C(kt('shoot') - .02, saring(senapan(.32, 226, 11, .9), None, 1500), .45, -.4, .35, 'bayangan tembakan'); C(kt('ram') - .04, gedebuk(228, 36, .55), 1.3, 0, .35, 'RAM'); C(kt('ram') - .02, saring(ledak(229, 1.2, .8), None, 420), .7, 0, .3)
C(kt('blow') - .45, seret(.35, 230, 'kayu', .4), .5, .2, .1); C(kt('blow') + .1, denting(231, (520, 1180, 2060), .12), .7, .2, .2, 'peledak di peti'); C(kt('both') + .05, gedebuk(232, 40, .5), 1.05, 0, .35); detak(C, kt('blow') + .3, menit - .05, .26, .40, .22)
# 11 menit: jam tangan memenuhi layar
detak(C, menit + .02, tatap, .55, .80, .25); C(kt('five') + .3, gedebuk(240, 58, .25), 1.0, 0, .25, 'menit ke-5'); C(kt('ten') - .22, saring(der(.45, 241), 1400, 6000, 1) * np.linspace(0, 1, N(.45)) ** 2, .35, 0, .1, 'jarum melompat'); C(kt('ten') + .22, gedebuk(242, 50, .3), 1.1, 0, .3, 'menit ke-10'); [C(menit + .3 + .62 * i, jantung(243 + i), .75) for i in range(4)]
# 12 tatap: barisan pengawas menoleh satu per satu
lawan(tatap, napass, .85, 250, 0, 480); [C(tatap + .55 + .16 * i, langkah(1, .5, 252 + i), .60, -.5 + .2 * i, .15, 'sepatu bergeser') for i in range(6)]; C(tatap + .02, gedebuk(260, 44, .4), .95, 0, .3); C(kt('watching') - .05, gedebuk(261, 38, .5), 1.05, 0, .35, 'masih menatap'); [C(tatap + .4 + .6 * i, jantung(262 + i), .85) for i in range(3)]
# 13 napas: palka gelap, satu orang hampir batuk
C(napass, saring(laut(pergi - napass, 270, .7), None, 380), 1.2, 0, .15); lawan(napass, pergi, .75, 271, 0, 200); kayu(napass + .1, .9, 273, .3, 33, 1.0); C(napass + .22, tarik_napas(274, .9), 1.0, -.1, .08, 'tercekat'); C(napass + .62, gedebuk(275, 170, .04), .75, .1, .1, 'mulut dibekap'); C(napass + 1.15, saring(tarik_napas(276, .5), None, 900), .8, .1, .1); [C(napass + .15 + .55 * i, jantung(277 + i), .95 + .08 * i) for i in range(3)]
# 14 pergi: mesin menderu, lambung berbelok, suaranya menjauh sampai tinggal ombak
d = TOTAL - pergi; malam_laut(C, pergi, TOTAL, 1.0, 290); y = saring(mesin(d, 291, lambda u: .75 + .5 * u), None, 1100); C(pergi, tutup(y * np.interp(T(d), [0, .5, 1.6, 3.2, d], [.9, 1.7, 1.3, .5, .10]), .05, .3), 1.05, .15, .15, 'kapal lawan pergi'); C(pergi + .15, belah(3.2, 292) * np.interp(T(3.2), [0, .8, 3.2], [.3, 1.1, .05]), 1.0, .2, .12, 'buritan mengaduk air')
C(pergi + .02, gedebuk(293, 42, .5), 1.0, 0, .3); tepuk_air(pergi + .8, TOTAL - .4, .95, 294, .7); C(kt('away') + .55, tarik_napas(300, 1.0), 1.25, 0, .10, 'napas lega'); kayu(kt('away') + 1.35, .9, 301, -.25, 38, 1.2); [C(kt('away') + .3 + .85 * i, jantung(302 + i), .95 - .2 * i) for i in range(4)]
C.minggir(R + '/output/mf/061-kapal-krait/kata.js', 20.)
C.simpan(sys.argv[1])
