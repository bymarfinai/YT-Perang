# 068 — Saburo Sakai: kokpit bolong (angin, mesin tersendat) lawan pagi yang mulus. Waktunya sama dengan ADEGAN dan SL di scene.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/068-saburo-sakai/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import alas_laut, kabin_pesawat, kokpit_rusak, geletar
from bahan import tarik_napas, derit_baja, seret
KT = R + '/output/mf/068-saburo-sakai/kata.js'; kt = kata(KT); TOTAL = kt('try', 1) + 4.0; C = Campur(TOTAL)
kabur, jauh, lumpuh, bensin, peta = kt('barely') - .36, kt('home') - .20, kt('cant') - .27, kt('know') - .48, kt('august') - .23
sakai, delapan, bomber, arah, kaca_ = kt('saburo') - .22, kt('saw') - .27, kt('bombers') - .51, kt('all') - .52, kt('pointing') + 1.05
balik, gelap, tarik, ragu, pulang = kt('plane', 1) - .31, kt('see', 1) - .54, kt('pull') - .25, kt('think') - .33, kt('turn') - .21
PECAH, SLa, SLb, TEMBAK = kaca_ + .55, kaca_ + .30, balik, kt('pointing') + .32
def napas_(t, v, b, berat=.7): C(t, tarik_napas(b, berat), v, .05, .05, 'napas')
# 1 baru saja tertembak: pecahan masih jatuh, mesin tersendat, angin masuk lubang
C(0, kaca(1, 1.2), 1.1, 0, .15, 'kaca pecah'); C(0, ledak(2, .8), .9, 0, .2); kokpit_rusak(C, 0, kabur, .95, 3); C(.35, gemericik(.7, 5, 30), .3, .2); napas_(kt('shot') - .1, .8, 6, 1.); mesin_batuk(C, 1.5, .5, .2, 7)
C.redam(.36, .24, .28)
# 2 pandangan mengabur: dunia meredam, jantung maju
C(kabur, saring(radial(jauh - kabur + .1, 20, 50, rpm=lambda u: 1 - .1 * u, kasar=.8), None, 420), 1.2, 0, .1); C(kabur, angin(jauh - kabur, 21, 1.), .75 ); [C(kabur + .20 + .62 * i, jantung(22), .85) for i in range(2)]; C(kabur + .62, saring(der(.35, 23), 200, 1400, 1) * np.sin(np.linspace(0, PI_, N(.35))), .4, 0, .1, 'kedip')
# 3 mundur jauh: pesawatnya makin kecil di laut kosong
C(jauh, saring(radial(lumpuh - jauh, 30, 54, kasar=.8), None, 1800) * np.linspace(1.2, .22, N(lumpuh - jauh)) ** 1.3, 1.1, 0, .2, 'pesawat menjauh'); C(jauh, angin(lumpuh - jauh, 31, .8), .7); alas_laut(C, jauh + .8, lumpuh, .45, 32); C(kt('six') - .06, gedebuk(33, 46, .4), .9, 0, .25, '640'); mesin_batuk(C, jauh + .2, .35, .1, 34)
# 4 tangan kiri lepas dari tuas gas
kokpit_rusak(C, lumpuh, bensin, .85, 40); geletar(C, lumpuh, bensin, .25, 41); C(kt('left') - .10, seret(.25, 42, 'logam', .3), .5, -.2, .05, 'tangan terlepas'); C(kt('left') + .24, gedebuk(43, 92, .09), 1.0, -.1, .08, 'jatuh ke paha'); napas_(lumpuh + .15, .7, 44, .9); C(kt('body') + .1, jantung(45), .7)
# 5 jarum bensin turun
kokpit_rusak(C, bensin, peta, .7, 50); [C(bensin + .15 + .30 * i, denting(51 + i % 2, (1900, 3300), .012), .24 + .012 * i, .1, .05, 'jarum') for i in range(13)]; C(kt('fuel') + .05, gedebuk(53, 64, .22), .75, 0, .2, 'hampir habis'); mesin_batuk(C, kt('fuel') + .35, .55, .1, 54); napas_(kt('try') + .35, .65, 55, .5); C(kt('try') + .1, jantung(56), .7)
# 6 meja peta
C.redam(peta - .06, .16, .15); C(peta, kertas(60, .45), .5); C(peta + .02, gedebuk(61, 58, .3), .8, 0, .2); C(peta + .1, saring(radial(sakai - peta - .1, 62, 66), 120, 1500), .34, -.1, .15, 'pesawat kecil'); C(peta + .3, saring(der(3.0, 63), 900, 3800, 1) * lambat(3.0, 64, 4, .2, 1), .10, .1); [C(peta + .35 + .24 * i, denting(65, (1300, 2600), .01), .12, -.3 + .05 * i, .05, 'garis') for i in range(12)]; C(kt('guadalcanal') + .20, gedebuk(66, 120, .06), 1.0, .2, .1, 'paku'); C(kt('guadalcanal') + .20, denting(67, (900, 2100), .05), .45, .2, .1)
# 7 keluar dari awan, berguling mulus
C(sakai, tutup(saring(der(1.0, 70), 200, 2600, 1) * np.linspace(1, .1, N(1.0)), .01, .2), .8, 0, .1, 'keluar awan'); C(sakai, radial(delapan - sakai, 71, 84, rpm=lambda u: 1 + .16 * np.sin(PI_ * np.clip(u / .42, 0, 1)), kasar=.35), 1.0, 0, .08, 'mesin mulus'); C(sakai, angin(delapan - sakai, 72, .7), .55); C(sakai + .35, lintas(73, 1.8, 7, 70, 84, .5), .8, -.3, .15, 'berguling'); C(sakai + .2, saring(radial(delapan - sakai - .2, 74, 80), None, 900), .35, .5, .2)
# 8 delapan titik
kabin_pesawat(C, delapan, bomber, .8, 80, f=82); [C(kt('eight') - .15 + .11 * i, denting(81 + i, (1100 + 60 * i, 2500 + 90 * i), .05), .26, -.35 + .1 * i, .15, 'titik') for i in range(8)]; C(delapan + 2.4, tutup(nada(np.linspace(110, 165, N(1.7))) + .6 * nada(np.linspace(166, 247, N(1.7))), 1.1, .1), .13, 0, .4, 'mendekat'); [C(delapan + 1.9 + .55 * i, jantung(82), .5 + .07 * i) for i in range(4)]
# 9 senapan kembar turun ke lensa
C.redam(bomber - .10, .14, .2); C(bomber, gedebuk(90, 40, .5), 1.2, 0, .25, 'ternyata pengebom'); C(bomber, radial(arah - bomber, 91, 72, kasar=.6), .85, .1, .12); C(bomber, angin(arah - bomber, 92, .9), .6); C(kt('with') - .22, derit_baja(.75, 93, 46), .75, -.1, .1, 'laras diputar'); kokang(C, kt('machine') + .10, .95, .1, 94); C(kt('back') + .1, jantung(95), .8)
# 10 semuanya menembak
C(arah, radial(kaca_ - arah + .1, 100, 74, kasar=.6), .85, 0, .12); C(arah, angin(kaca_ - arah, 101, .9), .55); [C(arah + .08 + .12 * i, derit_baja(.4, 102 + i, 50 + 6 * i), .4, (-.5, .1, .5)[i], .12, 'laras berputar') for i in range(3)]; C(kaca_ - 1.3, lintas(106, 1.6, 26, 80, 90, .8), .8, .2, .2, 'Zero mendekat'); C(TEMBAK, senapan(SLa - TEMBAK, 107, 15, 1.1), 1.35, -.25, .15, 'SEMUA MENEMBAK'); C(TEMBAK + .06, senapan(SLa - TEMBAK - .06, 108, 13, 1.2), 1.1, .3, .2); C(TEMBAK + .12, senapan(SLa - TEMBAK - .12, 109, 17, .8), .8, .5, .25)
C.redam(kt('at') + .10, .30, .45)   # kata 'you.' sangat pelan: senapan memberi ruang sebentar
# 11 kaca pecah, gerak lambat
kabin_pesawat(C, kaca_, SLa + .05, 1., 110, f=84); [C(kaca_ + .05 + .08 * i, siul(.12, 111 + i, 3400, 1500), .35, .3 - .3 * i, .05, 'peluru lewat') for i in range(3)]
C(SLa, tutup(saring(radial(SLb - SLa, 114, 26, kasar=.4), None, 240), .05, .1), 1.3, 0, .15, 'waktu melambat'); C.redam(PECAH - .10, .12, .25); kaca_melayang(C, PECAH, 1., 115); jantung_lambat(C, PECAH + .15, SLb, .8, 130)
# 12 terbalik, jatuh
dentuman_puncak(C, balik, .95, 140); C(balik + .06, kaca(141, 1.), .7, .2, .15); menukik(C, balik, gelap + .05, 1.25, 142); C(balik, angin(gelap - balik, 143, 1.2) * np.linspace(.4, 1.3, N(gelap - balik)), .95, 0, .1); C(balik + .30, lintas(144, 1.3, 5, 90, 70, .5), .7, -.4, .1, 'dunia berputar'); C(balik + .9, derit_baja(1.4, 145, 40), .55, .2, .15, 'badan pesawat mengerang'); mesin_batuk(C, balik + .5, .5, .1, 146)
# 13 gelap: semuanya teredam, lalu satu mata terbuka
C(gelap, saring(radial(tarik - gelap, 150, 84, rpm=lambda u: 1 + .35 * u, kasar=.8), None, 380), 1.3, 0, .1); C(gelap, saring(angin(tarik - gelap, 151, 1.), None, 700), 1.0); [C(gelap + .12 + .56 * i, jantung(152), .85) for i in range(4)]; napas_(kt('anything') + .35, .75, 153, 1.)
t = kt('tears'); C(t + .05, gemericik(1.1, 154, 16), .40, -.3, .15, 'air mata'); d = tarik - kt('eyes') + .3; C(kt('eyes') - .3, angin(d, 155, 1.3) * np.linspace(.2, 1.3, N(d)), 1.0, 0, .1, 'jernih lagi'); C(kt('eyes') - .3, radial(d, 156, 96, rpm=lambda u: 1 + .15 * u, kasar=.9) * np.linspace(.2, 1.1, N(d)), .85, 0, .1); C(kt('eyes') + .05, gedebuk(157, 50, .3), .9, 0, .2, 'LAUT')
# 14 mendatar tepat di atas air
C(tarik, radial(ragu - tarik + .3, 160, 92, rpm=lambda u: 1.15 - .35 * u, kasar=.9), 1.1, 0, .1); lewat_atas_air(C, tarik + .16, .9, 161); alas_laut(C, tarik, ragu, .7, 163); C(tarik + .5, derit_baja(.7, 164, 44), .5, -.2, .15)
# 15 sunyi di kokpit
kokpit_rusak(C, ragu, pulang, .6, 170); napas_(ragu + .1, .7, 171, .4); [C(ragu + .35 + .8 * i, jantung(172), .55) for i in range(2)]
# 16 berbelok pulang
d = TOTAL - pulang; C(pulang, radial(d, 180, 60, rpm=lambda u: 1 + .10 * np.sin(PI_ * np.clip(u / .4, 0, 1)), kasar=.6) * np.interp(np.linspace(0, 1, N(d)), [0, .35, .8, 1], [1.1, .9, .35, 0]), 1.0, 0, .15, 'mesin tua pulang'); C(pulang, angin(d, 181, .6) * np.interp(np.linspace(0, 1, N(d)), [0, .8, 1], [1, .6, 0]), .65, 0, .2); alas_laut(C, pulang, TOTAL, .40, 182); mesin_batuk(C, kt('try') + .5, .30, .1, 183); C(kt('try') + .50, gedebuk(184, 44, .5), .85, 0, .3, '640'); C(kt('try') + .55, tutup(nada(np.full(N(2.9), 146.8)) + .7 * nada(np.full(N(2.9), 220.)) + .4 * nada(np.full(N(2.9), 293.7)), .8, 1.6), .13, 0, .5, 'penutup')
C.minggir(KT, 11.)
C.simpan(sys.argv[1])
