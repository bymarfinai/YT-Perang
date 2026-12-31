# 060 — dua penjelajah di Selat Sunda. Alas: turbin dan laut malam; puncak: salvo pertama, empat torpedo (gerak lambat), suar yang pecah.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/060-selat-sunda/sfx.py <keluar.wav>. Waktunya sama dengan ADEGAN, SL, KENA, T_TBK, T_PECAH di scene.
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import alas_laut, malam_laut, dek_terbuka, mesin_kapal, meriam_jauh
from bahan import derit_baja, tarik_napas, seret
F = R + '/output/mf/060-selat-sunda/kata.js'; kt = kata(F); k = lambda w, n=0, g=-.03: kt(w, n) + g
armada, limapuluh, rak, peta, perth, jelas, tembak, kepung, torpedo, luput, latihan, kena_, sendiri, menara, kering, suar, akhir = 2.95, 6.1, 8.0, 11.2, 13.9, 19.05, 21.3, 22.9, 25.15, 27.85, 29.1, 33.05, 38.0, 39.45, 42.4, 44.5, 46.9
API, LAMPU, TBK, PECAH = kt('open') + .12, kt('clear') - .18, kt('only') - .28, kt('flares') - .06
SLa, SLb = kt('her', 1) + .28, kt('and', 5) - .02; KENA = [kt('four'), kt('torpedoes', 1), kt('hit'), SLa - .04]
TOTAL = kt('flares') + 3.8
C = Campur(TOTAL)
def salvo(t, v=1., p=0., b=1): meriam_tank(C, t, v, p, b, 1.7); C(t + .05, gedebuk(b + 5, 36, .5), .8 * v, p, .2); C(t + .1, saring(ledak(b + 6, 1.8, .4), None, 700), .5 * v, p, .35)
def kapal(a, z, v=1., b=1): mesin_kapal(C, a, z, v, b); C(a, belah(z - a, b + 7), .38 * v, .1)
# 1 anjungan: teropong, lalu dia melihatnya
dek_terbuka(C, 0, armada, 1.0, 10); mesin_kapal(C, 0, armada, .8, 11); C(.10, derit_baja(.7, 12, 60), .30, -.2, .1, 'anjungan'); C(1.55, gedebuk(13, 120, .05), .55, 0, .05, 'teropong turun'); C(1.72, tarik_napas(14, .7), .6, 0, .05, 'napas'); [C(1.95 + .42 * i, jantung(15), .8) for i in range(2)]
# 2 dari balik helm: armada muncul dari gelap
kapal(armada, limapuluh, .9, 20); C(armada, coklat(limapuluh - armada, 22, 90) * np.linspace(.01, .07, N(limapuluh - armada)), 1.); C(kt('invasion'), gedebuk(23, 40, .55), 1.0, 0, .3, 'armada')
# 3 lima puluh kapal dari atas
malam_laut(C, limapuluh, rak, .9, 30); C(limapuluh, saring(mesin(rak - limapuluh, 31), None, 300), .6); C(kt('fifty'), gedebuk(32, 48, .35), .95, 0, .25, '50+')
# 4 kamar peluru: peluru dioper, raknya kosong
C(rak, saring(mesin(peta - rak + .1, 40), None, 260), .8, 0, .15); [(C(rak + d, denting(41 + i, (260, 640, 1200), .12), .42, p, .2, 'peluru dioper'), C(rak + d, gedebuk(43 + i, 96, .07), .6, p, .1)) for i, (d, p) in enumerate(((.55, -.3), (1.10, .2), (1.66, -.2)))]; lampu_padam(C, rak + 2.05, .35, 48); C(rak + .1, seret(.6, 45, 'logam', .3), .35, .2, .2); C(kt('do') + .1, derit_baja(.6, 46, 52), .4, 0, .3, 'kapal mengerang')
# 5 peta
C.redam(peta - .06, .14, .25); C(peta, kertas(50, .45), .55, 0, .05, 'peta'); C(peta, coklat(perth - peta, 51, 140) * .05, .8); merayap(C, peta + .5, perth - .2, .30, .1, 52); [C(kt('indonesia') - .1 + .16 * i, gedebuk(53 + i, 118, .05), .55, -.3 + .2 * i, .08, 'penanda') for i in range(4)]
# 6 dari belakang Perth: dua kapal beriringan
kapal(perth, jelas, 1.0, 60); C(perth, angin(jelas - perth, 62, .7), .45); C(kt('houston'), gedebuk(63, 50, .3), .75, .2, .25, 'Houston'); C(kt('perth'), gedebuk(64, 50, .3), .75, -.2, .25, 'Perth'); C(perth + 2.3, derit_baja(.9, 65, 44), .3, -.2, .2)
# 7 muka: sunyi, lalu sorot menyala
C.redam(jelas - .05, .2, .3); C(jelas, saring(mesin(tembak - jelas + .1, 70), None, 240), .75); sakelar(C, LAMPU, 1.2, .3, 71); C(LAMPU, gedebuk(72, 52, .3), .8, 0, .2, 'lampu sorot'); C(LAMPU + .02, desis(tembak - LAMPU, 73), .35, .3, .2); C(LAMPU + .12, tarik_napas(74, .8), .55, 0, .05)
# 8 menara menoleh lalu menembak
mesin_kapal(C, tembak, kepung, .7, 80); putar_menara(C, tembak, API - .04, .55, 81); C.redam(API - .10, .10, .15); salvo(API, 1.15, -.1, 82); C(API + .5, desis(kepung - API - .5, 84), .35, -.2, .2, 'asap meriam')
# 9 dikepung sorot dari segala arah
malam_laut(C, kepung, torpedo, .8, 90); C(kepung, saring(mesin(torpedo - kepung, 91), None, 420), .8); [sakelar(C, kepung + .1 + .16 * i, .7, (-.5, .5, -.3, .3, -.6, .6)[i], 92 + i) for i in range(6)]; [C(kepung + d, meriam_jauh(98 + i, 1.4), (1.0, .9, .5)[i], p, .22, 'meriam jauh') for i, (d, p) in enumerate(((.35, -.5), (.8, .5), (1.25, -.3)))]
# 10 torpedo
C(torpedo, belah(luput - torpedo, 100) * np.linspace(.4, 1.2, N(luput - torpedo)), .8, .1); C(torpedo, dengung_torpedo(luput - torpedo, 101, 210., .25) if 'dengung_torpedo' in globals() else mesin(luput - torpedo, 101), .8, -.1, .1, 'torpedo'); C(torpedo, gemericik(luput - torpedo, 102, 60), .35, .2); [C(torpedo + d, meriam_jauh(103 + i, 1.2), .7, (.4, -.4)[i % 2], .35) for i, d in enumerate((.95, 1.9))]
# 11 lewat di bawah pagar
dek_terbuka(C, luput, latihan, .9, 110); C(luput, belah(latihan - luput, 111) * np.interp(np.linspace(0, 1, N(latihan - luput)), [0, .45, 1], [.3, 1.5, .3]), 1.0, 0, .1, 'torpedo lewat'); C(luput + .25, gedebuk(112, 110, .06), .5, 0, .05, 'pegang pagar'); C(luput + .85, tarik_napas(113, .8), .5, 0, .05)
# 12 peluru latihan
C(latihan, saring(mesin(kena_ - latihan + .1, 120), None, 260), .75, 0, .15); C(latihan + .15, denting(121, (240, 600, 1150), .16), .4, 0, .25, 'peluru dipeluk'); C(kt('practice') - .02, denting(122, (190, 470, 900), .35), .5, .1, .3, 'peluru latihan'); [C(latihan + d, meriam_jauh(123 + i, 1.3), .9, p, .3) for i, (d, p) in enumerate(((.45, -.4), (2.2, .4), (3.3, -.3)))]; S12 = kt('practice') - .42; C(S12 + .45, denting(127, (240, 600, 1150), .14), .4, -.1, .2, 'peluru diserahkan'); C(S12 + .5, gedebuk(128, 96, .07), .55, -.1, .1); C(latihan + 1.7, derit_baja(1.0, 126, 48), .4, .2, .25)
# 13 empat torpedo mengenai Perth; yang keempat masuk gerak lambat
malam_laut(C, kena_, SLa, .7, 130); [torpedo_kena(C, t, (.80, .72, .38)[i], 131 + 4 * i) for i, t in enumerate(KENA[:3])]
C.redam(KENA[3] - .10, .10, .2); dentuman_bawah_air(C, KENA[3], 1.0, 145); waktu_melambat(C, SLa, 1.1, 146); C(SLa, saring(der(SLb - SLa, 147), None, 260) * np.linspace(1, .5, N(SLb - SLa)), .6, 0, .2); jantung_lambat(C, SLa, SLb, .75, 148); C(SLa + .25, derit_baja(1.5, 149, 30), .6, 0, .3, 'lambung retak')
d = sendiri - SLb; C(SLb, plume(150, 1.6), .85, 0, .3, 'air jatuh kembali'); C(SLb + .15, sobek(.8, 151), .5, -.1, .25); C(SLb, gemericik(d, 152, 50) * np.linspace(1, .3, N(d)), .5)
# 14 sendirian di antara sorot
C.redam(sendiri - .06, .2, .25); kapal(sendiri, menara, .8, 160); C(sendiri, angin(menara - sendiri, 162, .9), .6); C(kt('you', 6) if False else sendiri + .85, gedebuk(163, 38, .5), .8, 0, .3); tiang_air(C, sendiri + .7, .7, -.3, 164); tiang_air(C, menara - .02, .5, .3, 165)
# 15 menara lumpuh
mesin_kapal(C, menara, kering, .7, 170); C(menara, angin(kering - menara, 171, .8), .5); C(menara + .5, derit_baja(1.3, 172, 40), .6, -.1, .25, 'menara lumpuh'); C(kt('knocked') - .02, denting(173, (150, 380, 760), .4), .5, .1, .3); tiang_air(C, menara + 1.6, .75, .45, 174, 1.6); C(menara + 2.4, derit_engsel(.4, 175, 120) if 'derit_engsel' in globals() else derit_baja(.4, 175), .3, .2, .2)
# 16 peluru terakhir naik, lalu kosong
C(kering, saring(mesin(suar - kering + .1, 180), None, 260), .8, 0, .15); C(kering + .1, seret(.7, 181, 'logam', .4), .55, 0, .2, 'peluru terakhir'); C(kering + .85, gedebuk(182, 90, .09), .7, 0, .1); klik_kosong(C, kt('dry') + .05, 1.0, .05, 183); C(kt('dry') + .35, tarik_napas(184, .6), .5, 0, .05); C(kering + 1.3, meriam_jauh(185, 1.4), .9, -.4, .3)
# 17 pistol suar
dek_terbuka(C, suar, TBK, .9, 190); mesin_kapal(C, suar, TBK, .7, 191); kokang(C, suar + .30, .6, .1, 192); C.redam(TBK - .08, .08, .2); C(TBK, ledak(193, .55), 1.0, 0, .25, 'PISTOL SUAR'); C(TBK + .02, api_sambar(194, .6), .7, 0, .25); d = akhir - TBK; C(TBK + .05, siul(d, 195, 520, 1250) * np.linspace(1, .25, N(d)), .30, .1, .3, 'suar naik'); C(TBK, angin(d, 196, .4), .45); C(TBK, saring(mesin(d, 197), None, 300), .6)
# 18 suar pecah: seluruh teluk terang, semua menembak
suar_menyala(C, PECAH, 1.15, 0, 200, 2.6); C(PECAH, gedebuk(201, 40, .6), 1.1, 0, .3); d = TOTAL - PECAH; redup = np.linspace(1.0, .2, N(d)); C(PECAH, mesin(d, 202) * redup, .8, 0, .08); C(PECAH, laut(d, 203, 1.) * redup, .5)
[(C(PECAH + .75 + i * .48, meriam_jauh(204 + i, 1.7), 1.25, p, .35, 'meriam dari gelap'), C(PECAH + .77 + i * .48, gedebuk(207 + i, 42, .35), .8, p), tiang_air(C, PECAH + 1.30 + i * .48, .95, p, 210 + i, 1.7)) for i, p in enumerate((.4, -.5, .5))]
[C.redam(kt(w, n) - .06, .36, ke) for w, n, ke in (('her', 1, .10), ('that', 0, .15), ('you', 5, .15), ('and', 3, .15), ('and', 6, .28), ('keep', 0, .28))]   # kata pendek yang tertutup dentuman
C.minggir(F, 13.)
C.simpan(sys.argv[1])
