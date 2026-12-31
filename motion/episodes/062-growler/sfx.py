# 062 — The Open Hatch: di atas = laut malam, angin, peluru; di dalam = dengung motor dan lampu darurat. Waktunya sama dengan konstanta di scene (ADEGAN, SL, T_DLM).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/062-growler/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import malam_laut, ruang_selam, mesin_kapal, napas
from bahan import derit_baja, derit_engsel, seret, langkah_regu, gumam_orang, tarik_napas, tembus_pelat, teriakan
kt = kata(R + '/output/mf/062-growler/kata.js'); TOTAL = kt('dive', 1) + 4.2; C = Campur(TOTAL)
tuas, jangkau, lubang, haluan, gilmore = kt('and') - .05, kt('hatch') - .2, kt('so') - .1, kt('one') - .22, kt('howard') - .2
teropong, berputar, tunggu, tabrak, laras, topi = kt('sneaking') - .2, kt('but', 1) - .05, kt('time') - .5, kt('hit') - .2, kt('then') - .05, kt('two') - .05
bubar, turun_, menunggu, langit, terbuka = kt('yell') - .1, kt('everybody') - .1, kt('second') - .1, kt('as') - .05, kt('nobody') - .05
SLa, SLb = kt('way') + .5, kt('hit') - .2; D0, D1 = SLb + .85, SLb + 2.1; g = np.random.default_rng(62)
def desing(t, v, p, b): C(t, saring(lintas(b, .5, 5, 300, 170, .4), 300, 5200), v, p, .1, 'peluru lewat')
def besi(t, v, p, b): C(t, tembus_pelat(b, 1), v, p, .12, 'kena besi'); C(t, denting(b + 1, (640 + 40 * (b % 5), 1500, 2700), .10), .5 * v, p, .15)
# 1 rebah: detak jantung, peluru lewat di atas badan
malam_laut(C, 0, tuas, 1., 10); C(.0, angin(tuas, 11, .5), .5); C(.02, gedebuk(12, 66, .14), 1.1, .1, .1, 'tangan menghantam tiang'); [C(x, jantung(13), .75) for x in (.35, 1.25, 2.15, 3.05)]
C(.45, tarik_napas(14, .9), .9, 0, .05, 'napas berat'); C(2.0, tarik_napas(15, .8), .7, 0, .05); senapan_jauh(C, .25, 1.3, .6, .5, 16); senapan_jauh(C, 1.9, 3.7, .7, .5, 17); [desing(x, .42, p, 20 + i) for i, (x, p) in enumerate([(.5, .6), (1.35, -.5), (2.3, .4), (3.3, -.4)])]; besi(2.55, .5, -.3, 30); besi(3.62, .5, .3, 31)
# 2 tuas: di dalam, tangan mengunci tuas
ruang_selam(C, tuas, jangkau, 1.1, 40); C(tuas + .35, seret(.45, 41, 'logam', .3), .4, .2, .08); C(tuas + .92, gedebuk(42, 120, .07), .9, .2, .12, 'tangan mengunci tuas'); C(tuas + .94, denting(43, (420, 990, 1800), .10), .5, .2, .15); senapan_jauh(C, tuas + .2, jangkau, .30, 0, 44, 11, 700)
# 3 jangkau: seluruh deret peluru ke geladak kayu dan besi
malam_laut(C, jangkau, lubang, 1., 50); C(jangkau + .3, tarik_napas(51, .9), .8, 0, .05); C(jangkau + .4, seret(1.2, 52, 'tanah', .3), .5, .1, .05, 'badan bergeser'); [C(jangkau + .3 + .8 * i, jantung(53), .7) for i in range(3)]
z = kt('get') + .05; senapan_jauh(C, z, lubang, .75, .5, 54, 11); t = z + .34; i = 0
while t < lubang - .05: (besi if i % 3 == 0 else lambda x, v, p, b: C(x, gedebuk(b, 150, .04), 1.2 * v, p, .08, 'peluru kena papan'))(t, float(g.uniform(.45, .8)), float(g.uniform(-.4, .4)), 60 + i); t += .182; i += 1
# 4 lubang: sepatu melangkah, lalu sunyi
ruang_selam(C, lubang, haluan, 1., 90); C(lubang + .15, langkah_regu(3, .3, 91, 1), 1., 0, .15, 'melangkah ke tangga'); C(lubang + .7, gedebuk(92, 130, .05), .7, .1, .15, 'tangan ke tangga'); C(lubang + 1.0, tarik_napas(93, .5), .6, 0, .08); senapan_jauh(C, lubang, haluan, .22, 0, 94, 9, 600)
# 5 haluan: mundur waktu, laut dan mesin
C.redam(haluan - .05, .12, .3); C(haluan, gedebuk(100, 38, .6), 1.1, 0, .3, 'mundur waktu'); malam_laut(C, haluan, gilmore, 1.1, 101); mesin_kapal(C, haluan, gilmore, .8, 102); L = gilmore - haluan; C(haluan, tutup(belah(L, 103) * np.linspace(.3, 1.6, N(L)) ** 1.5, .2, .06), 1.2, 0, .08, 'haluan membelah air')
# 6 gilmore
malam_laut(C, gilmore, teropong, .9, 110); mesin_kapal(C, gilmore, teropong, .75, 111); C(gilmore + .5, seret(.5, 112, 'logam', .2), .25, 0, .05); C(kt('captain') - .1, gedebuk(113, 48, .3), .8, 0, .2)
# 7 teropong
malam_laut(C, teropong, berputar, .7, 120); C(teropong, mesin(berputar - teropong, 121, lambda u: .8 + 0 * u), .28, .4, .2, 'mesin kapal lawan'); sakelar(C, teropong + .02, .5, 0, 122); [C(teropong + .3 + .85 * k, jantung(123), .75) for k in range(3)]
# 8 berputar: ia melihat kita
malam_laut(C, berputar, tunggu, 1., 130); mesin_kapal(C, berputar, tunggu, .9, 131); L = tunggu - berputar; C(berputar, tutup(mesin(L, 132, lambda u: .7 + .4 * u) * np.linspace(.4, 1.4, N(L)), .05, .05), .8, .4, .15, 'lawan menambah laju'); teriak(C, kt('saw') + .1, .42, -.3, 133, 1.2); peluit_kapal(C, kt('turned') + .05, .5, .4, 1.1)
# 9 tunggu: jaraknya habis, lalu waktu melambat
malam_laut(C, tunggu, SLb, .9, 140); L = SLa - tunggu; mesin_kapal(C, tunggu, SLa + .1, 1.1, 141); C(tunggu, tutup(belah(L + .3, 142) * np.linspace(.6, 1.7, N(L + .3)), .05, .25), 1.2, 0, .1); peluit_kapal(C, tunggu + .15, .55, .1, 1.5); lonceng_selam(C, tunggu + .55, .5, -.2, 143, 7)
waktu_melambat(C, SLa, 1.1, 144); jantung_lambat(C, SLa + .1, SLb - .2, .95, 145); C(SLa + .2, saring(gemericik(SLb - SLa - .3, 146, 26), 300, 2600), .55, 0, .3, 'air menggantung'); C(SLb - .75, tutup(coklat(.75, 147, 240) * np.linspace(0, 1, N(.75)) ** 3, .01, .01), .8, 0, .15)
# 10 tabrak: puncaknya
C.redam(SLb - .10, .10, .1); C(SLb, ledak(150, 2.0), 1.75, 0, .28, 'TABRAKAN'); benturan_baja(C, SLb, 1.35, 151); C(SLb, gedebuk(155, 32, .7), 1.4, 0, .2); C(SLb + .05, sobek(1.0, 156), .95, .2, .2); tiang_air(C, SLb + .12, .7, -.3, 157, 1.6)
C.redam(kt('hit') - .15, .26, .28)   # kata "You" tidak tenggelam di dentum
malam_laut(C, SLb, laras, .8, 160); C(SLb + .3, derit_baja(1.2, 161, 30, 1.4), 1.1, -.1, .2)
C(D0, gedebuk(162, 58, .3), 1.3, .1, .25, 'awak terhempas'); C(D0 + .1, teriakan(1.0, 163, 2), .55, .2, .15); [C(D0 + .15 + .16 * k, denting(164 + k, (520, 1240, 2300), .09), .5, (-.4, .4)[k % 2], .15, 'barang jatuh') for k in range(5)]; lampu_padam(C, D0 + .25, .4, 170)
C(D1, derit_baja(laras - D1, 171, 24, 1.8) * np.linspace(.7, 1.3, N(laras - D1)), 1.5, 0, .22, 'haluan melipat'); C(kt('front') - .1, sobek(1.2, 172), 1.05, .2, .2); C(kt('bends') - .05, ledak(173, .9, .4), .9, 0, .25); C(kt('bends') + .15, derit_baja(.9, 174, 20, 1.5), 1.2, .1, .25); [C(D1 + .3 + .31 * k, gemericik(.5, 175 + k, 50), .4, (-.4, .3)[k % 2], .1) for k in range(8)]
# 11 laras: hening sebentar, lalu menyembur
malam_laut(C, laras, topi, .8, 180); C(laras + .25, seret(.45, 181, 'logam', .3), .5, 0, .08, 'laras membidik'); kokang(C, kt('machine') - .02, .9, 0, 182); z = kt('open') - .1; C.redam(z - .08, .08, .3); C(z, senapan(topi - z, 183, 16, 1.2), 1.5, 0, .2, 'SENAPAN MESIN'); selongsong(C, z + .2, .35, 184, 9, .09)
# 12 topi: suara lain hilang
C.redam(topi - .03, .1, .12); C(topi, angin(bubar - topi, 190, .5), .55); C(topi, saring(laut(bubar - topi, 191, .6), None, 700), .5); senapan_jauh(C, topi, topi + 1.1, .24, .4, 192, 9, 700); C(topi + .12, gedebuk(193, 105, .06), .8, -.1, .15, 'topi jatuh'); C(topi + .15, seret(.6, 194, 'kayu', .2), .35, 0, .1); C(topi + .34, gedebuk(195, 115, .05), .6, .2, .15); [C(topi + .55 + .82 * k, jantung(196), .95) for k in range(2)]; C(kt('hit', 1) - .02, gedebuk(197, 54, .28), 1.3, 0, .2, 'kena'); besi(kt('hit', 1), .8, .1, 198)
# 13 bubar
malam_laut(C, bubar, turun_, .9, 200); teriak(C, kt('yell') + .02, .55, 0, 201, 1.0); lonceng_selam(C, bubar + .15, .42, .2, 202, 8); senapan_jauh(C, bubar, turun_, .75, .4, 203); C(bubar + .35, langkah_regu(4, .24, 204, 2), 1.1, 0, .1, 'awak ke palka'); [besi(bubar + .3 + .37 * k, .6, (-.4, .3)[k % 2], 205 + k) for k in range(4)]; [desing(bubar + .2 + .6 * k, .4, (.5, -.5)[k % 2], 212 + k) for k in range(3)]
# 14 turun: tapak di anak tangga besi
ruang_selam(C, turun_, menunggu, 1.1, 220); senapan_jauh(C, turun_, menunggu, .34, 0, 221, 11, 700); [(C(turun_ + .15 + .33 * k, gedebuk(222 + k, 140, .05), .85, (-.2, .2)[k % 2], .18, 'anak tangga'), C(turun_ + .16 + .33 * k, denting(230 + k, (480, 1130, 2050), .08), .38, (-.2, .2)[k % 2], .2)) for k in range(7)]; C(turun_ + .3, gumam_orang(1.6, 238, 5), .3, .2, .15)
# 15 menunggu: makin sepi
ruang_selam(C, menunggu, langit, 1., 240); senapan_jauh(C, menunggu, menunggu + 1.6, .22, 0, 241, 9, 500); C(menunggu + .5, tarik_napas(242, .6), .75, 0, .1); tetes(C, menunggu + .9, .32, 243, 4, .62); [C(menunggu + .4 + .85 * k, jantung(244), .7) for k in range(3)]; C(menunggu + 1.7, derit_baja(1.3, 245, 22, .8), .45, .2, .3, 'lambung mengerang')
# 16 langit: lubang kosong
ruang_selam(C, langit, terbuka, .8, 250); C(langit, saring(angin(terbuka - langit, 251, .7), 200, 2200), .6, 0, .2, 'angin lewat lubang'); C(langit, saring(laut(terbuka - langit, 252, .8), None, 900), .4, 0, .15); [desing(langit + .45 + .5 * k, .40, (.5, -.5)[k % 2], 253 + k) for k in range(3)]; C(langit + .2, jantung(257), .8); C(langit + 1.1, jantung(257), .85)
# 17 terbuka: naik, tinggal laut
C.redam(terbuka - .04, .1, .4); malam_laut(C, terbuka, TOTAL, 1.1, 260); C(terbuka, angin(TOTAL - terbuka, 261, .7) * np.linspace(.6, 1.2, N(TOTAL - terbuka)), .75, 0, .15); senapan_jauh(C, terbuka + .2, terbuka + 1.3, .35, .4, 262); senapan_jauh(C, kt('dive', 1) + .9, kt('dive', 1) + 2.0, .28, .5, 263, 9, 900)
C(kt('dive', 1) + .45, gedebuk(264, 34, .8), 1.25, 0, .4, 'penutup'); derit = kt('dive', 1) + 1.0; C(derit, derit_baja(1.8, 265, 18, 1.2), .6, -.1, .4, 'lambung bengkok mengerang'); [C(kt('dive', 1) + .9 + .95 * k, jantung(266), .95 - .2 * k) for k in range(3)]; lonceng_kapal(C, kt('dive', 1) + 2.0, .30, 0, 267)
for x, l, k in [(46.50, .5, .25), (24.08, .4, .35), (20.66, .3, .35), (36.75, .35, .5), (33.58, .3, .5), (.36, .3, .55), (25.62, .3, .6), (24.55, .25, .6), (30.40, .25, .7)]: C.redam(x, l, k)   # kata pendek yang tenggelam
C.minggir(R + '/output/mf/062-growler/kata.js', 20.)
C.simpan(sys.argv[1])
