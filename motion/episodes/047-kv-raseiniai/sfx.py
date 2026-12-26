# 047 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (KN, DN, TPAK, TBL, TMR, BOOM, TPG, T88, TT1/TT2, SL, RED).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/047-kv-raseiniai/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
KF = R + '/output/mf/047-kv-raseiniai/kata.js'; kt = kata(KF); TOTAL = kt('names') + 4.0; C = Campur(TOTAL)
celah, incar, hujan, getar, besar, antre, kv = kt('and') - .1, kt('so') - .15, kt('shell') - .2, kt('nothings') - .1, kt('but') - .15, 16.21, kt('and', 2) - .1
pak, kenaA, menara, balas, mundur, putar, malam = kt('first') - .2, 29.15, kt('then') - .15, 32.94, kt('next') - .2, kt('gets') - .62, kt('then', 1) - .2
BOOM = kt('big') - .08; ledakM, pagi, ringan, siap, tembus, dekat = BOOM - .34, 49.42, kt('light') - .35, kt('while') - .1, kt('goes') - .65, kt('soldiers', 1) - .2
SLa, SLb, GR = 61.72, 63.86, kt('push') - .42; makam = kt('commander') - .6; RED = 67.2; T88, TT1, TT2 = kt('goes') - .87, kt('goes') - .30, kt('through', 1) + .30
def senyap(d, b=1): return tutup(angin(d, b, .15) * .5 + saring(der(d, b + 7), 3800, 5200, 1) * lambat(d, b + 8, 9, 0, 1) ** 3 * .25, .1, .2)   # angin ladang + serangga
def pelat(b, f=1.): return norm(kena(b, 2) + .8 * np.pad(denting(b + 1, (310 * f, 790 * f, 1370 * f, 2350 * f), .28), (0, max(0, len(kena(b, 2)) - len(denting(b + 1, (310 * f, 790 * f, 1370 * f, 2350 * f), .28)))))[:len(kena(b, 2))])
def lonceng(b, f=1.): return denting(b, (240 * f, 610 * f, 1180 * f, 1990 * f, 3300 * f), .42)             # peluru memantul dari baja tebal: badan tank berdengung
def hantam(t, b, v=1., p=0., f=1.): C(t, lonceng(b, f), .85 * v, p, .2, 'peluru memantul'); C(t, ledak(b + 1, .8), .8 * v, p, .15); C(t + .02, kena(b + 2, 3), .5 * v, p, .1); C(t + .05, siul(.35, b + 3, 3200, 900), .16 * v, -p, .2)
def dalamnya(a, z, v, b): C(a, tutup(saring(mesin(z - a, b), None, 420), .05, .05), v, 0, .1); C(a, erang(z - a, b + 1, 58, .5), .07, .2)
def tank(d, b, v=1.): return tutup(norm(mesin(d, b) + .5 * saring(der(d, b + 1), 900, 4200, 1) * lambat(d, b + 2, 19, 0, 1) ** 2 * .6), .15, .2) * v
def tembak(t, b, s=1.4, p=0.): C(t, ledak(b, s), 1.15, p, .22, 'meriam'); C(t, gedebuk(b + 1, 46, .28), .8, p)
# 1-2 di dalam tank: mesin pelan, tuas, lalu lewat celah: truk terbakar, tembakan, teriakan jauh
dalamnya(0, celah, .9, 1); C(.55, denting(3, (380, 910), .05), .25, -.2); C(1.9, gedebuk(4, 80, .08), .3, .3); [C(t, ledak(5 + i, .8, .85), .42, p, .4, 'ledakan jauh') for i, (t, p) in enumerate(((.15, -.5), (1.6, .5), (2.7, -.3)))]
dalamnya(celah, incar, .6, 8); C(celah, saring(api(incar - celah, 9), None, 1800), .45); C(celah + .1, langkah(7, .28, 10), .14, .3); [C(t, senapan(.35, 12 + i, 9), .34, p, .3) for i, (t, p) in enumerate(((3.9, .5), (5.2, -.5)))]
C(1.46, saring(lonceng(400, .7), None, 1700), .9, -.4, .3, 'hantaman di dalam'); C(1.46, gedebuk(401, 46, .25), .8); C(5.12, ledak(402, 1.3), .9, .3, .2, 'ledakan di belakang yang lari'); C(5.4, kena(403, 4), .3, .3, .2); C(4.5, langkah(6, .24, 404), .3)
# 3 mereka mengincar
C(incar, api(hujan - incar, 14), .5, .3); [C(t, ledak(15 + i, 1.0), .85, p, .2, 'tembakan') for i, (t, p) in enumerate(((6.95, -.4), (7.75, .4)))]; C(7.2, ledak(18, 1.4), .95, .4, .2); [C(t, senapan(.12, 405 + i, 9), .6, p, .15, 'senapan') for i, (t, p) in enumerate(((6.62, .2), (7.5, -.3), (8.15, .2)))]; C(7.25, denting(19, (700, 1500, 2600), .03), .2)
# 4 empat hantaman di pelat, 5 dirasakan dari dalam
for i, (t, p) in enumerate(((8.98, .3), (9.52, -.1), (10.02, .35), (10.42, .1))): hantam(t, 20 + 5 * i, (1., 1., .95, .32)[i], p, 1 - .06 * i)
dalamnya(getar, besar, .8, 42)
for i, (t, p, v) in enumerate(((11.12, -.5, .85), (11.72, .5, .5), (12.2, 0, .7))): C(t, saring(lonceng(44 + i, .7), None, 1500), 1.0 * v, p, .35, 'hantaman dari dalam'); C(t, gedebuk(48 + i, 44, .3), .95 * v); C(t + .08, saring(der(1.1, 52 + i), 1800, 6000, 1) * turun(1.1, .3, .02), .10 * v, p)
# 6 meriam 88 didorong
C(besar, senyap(antre - besar, 60), .5); C(besar, erang(antre - besar, 61, 84, .8), .42, -.2, .1, 'meriam didorong'); C(besar, tutup(saring(der(antre - besar, 62), 80, 600, 1) * lambat(antre - besar, 63, 7, .3, 1), .1, .1), .30); C(besar + .1, langkah(9, .33, 64), .22, .2); [C(besar + .5 + 1.0 * i, gedebuk(66 + i, 70, .09), .4) for i in range(3)]
# 7 barisan truk tertahan, 8 KV berdiri di jalan
C(antre, mesin(kv - antre, 70), .8, .2, .1, 'truk'); C(antre, mesin(kv - antre, 71, rpm=lambda u: .8 + .1 * np.sin(5 * u)), .45, -.4); C(antre + .1, langkah(17, .30, 72), .20, -.2); C(antre + .02, gedebuk(74, 48, .3), .6); C(18.75, denting(75, (330, 660), .10), .16, .4)
C(kv, senyap(pak - kv, 78), .5); C(kv + .02, gedebuk(79, 42, .4), .9, 0, .3); C(kt('kv') - .05, gedebuk(80, 40, .45), .95, 0, .3, 'KV'); C(kv + .5, saring(mesin(pak - kv - .5, 81), None, 260), .7)
# 9 TRY 1: empat meriam, 10 semuanya memantul
[C(t + .05, gedebuk(90 + i, 90, .07), .42, 0, .1, 'TRY') for i, t in enumerate((pak, mundur, malam, ringan))]
for i, (t, p) in enumerate(zip((26.86, 27.42, 27.98, 28.62), (-.4, -.1, .2, .5))): tembak(t, 100 + 3 * i, 1.0, p); C(t + .28, denting(112 + i, (900, 2100, 3300), .05), .22, p, .1, 'selongsong')
for i, (t, p) in enumerate(((29.42, -.1), (29.8, .35), (30.18, .3), (30.58, -.2), (30.98, .3))): hantam(t, 120 + 5 * i, .95, p, 1.05 - .05 * i)
# 11 menara berputar, 12 empat tembakan balasan
C(menara, erang(33.1 - menara, 150, 66, 1.3), .55, 0, .2, 'menara berputar'); C(menara, tutup(saring(mesin(33.1 - menara, 151, rpm=lambda u: 1.6 + 0 * u), 120, 1600), .1, .1), .4); C(32.72, gedebuk(152, 64, .12), .6)
for i, (t, p) in enumerate(zip((33.12, 33.66, 34.26, 34.86), (.4, .15, -.2, -.45))): tembak(t, 160 + 3 * i, 1.6, 0); C(t + .13, ledak(175 + i, 1.5, .35), .95, p, .3, 'meriam musuh hancur'); C(t + .3, sobek(.3, 180 + i), .16, p, .2)
# 13 TRY 2: diam-diam, 14 tank menoleh dan menembak duluan
C(mundur, senyap(putar - mundur, 190), .55); C(mundur + .2, erang(putar - mundur - .2, 191, 88, .6), .30, -.2, .1); C(mundur + .2, tutup(saring(der(putar - mundur - .2, 192), 80, 500, 1) * lambat(putar - mundur - .2, 193, 6, .3, 1), .1, .1), .22); C(mundur + .1, langkah(9, .40, 194), .16, .2)
C(putar, erang(41.4 - putar, 200, 64, 1.5), .75, 0, .2, 'menara menoleh'); C(41.36, gedebuk(201, 60, .10), .7); C.redam(41.44, .16, .5)
tembak(41.62, 205, 1.6, -.2); C(41.71, ledak(208, 1.9), 1.35, .1, .25, 'meriam 88 hancur'); C(41.75, sobek(.6, 209), .35, .2, .2); C(42.2, kena(210, 6), .35, -.3, .2); C(42.0, langkah(6, .24, 211), .2, .3); C(42.0, api(malam - 42.0, 212), .45)
# 15 TRY 3: malam, jangkrik, merayap, peledak diikat
d = ledakM - malam; t_ = T(d); C(malam, tutup(sum(nada(f, d) * (np.sin(TAU * r * t_ + r) > .2) for f, r in ((4150, 13), (4420, 11.3))) * .5, .1, .1), .045, .3, .2, 'jangkrik'); C(malam, angin(d, 220, .3), .35); C(malam, saring(api(d, 221), None, 1200), .16, -.5)
C(malam + .2, tutup(saring(der(1.9, 222), 900, 4200, 1) * lambat(1.9, 223, 3, 0, 1) ** 2, .1, .1), .22, .2, .05, 'merayap di rumput'); [C(46.5 + .42 * i, kertas(224 + i, .22), .24, .2) for i in range(5)]; C(46.9, denting(230, (700, 1700), .02), .2); C(47.8, desis(.8, 231), .22, .1, .1, 'sumbu')
# 16 ledakan malam, terbesar di episode
C.redam(BOOM - .20, .20, .3); C(BOOM, ledak(240, 2.2), 1.6, .1, .28, 'LEDAKAN'); C(BOOM, gedebuk(241, 38, .5), 1.1); C(BOOM + .03, sobek(.6, 242), .45, .2, .2); C(BOOM + .5, kena(243, 9, .09), .4, -.2, .2, 'serpihan jatuh'); C(BOOM + .1, langkah(4, .22, 244), .2)
# 17 paginya masih melawan
C(pagi, senyap(ringan - pagi, 250), .5); C(pagi + .2, erang(1.4, 251, 66, 1.2), .5, 0, .2); C(50.92, gedebuk(252, 62, .1), .55); tembak(51.22, 254, 1.7); C(51.38, ledak(257, 1.3, .4), .8, .3, .3)
# 18 TRY 4: tank ringan berputar mengelilingi, 19 meriam 88 kedua siap
C(ringan, tank(siap - ringan, 260), 1.1, -.1, .1, 'tank ringan'); C(ringan, tank(siap - ringan, 264), .6, .5, .1)
for i, (t, p) in enumerate(((52.25, -.2), (52.95, .4), (53.35, -.4), (53.75, -.1))): C(t, ledak(270 + i, .9), .9, p, .2, 'meriam kecil'); C(t + .09, lonceng(275 + i, 1.2), .4, 0, .3)
C(52.7, ledak(280, 1.3), .9, .2, .2); C(53.6, ledak(281, 1.2), .85, .4, .2)
C(siap, saring(tank(tembus - siap, 285), None, 500), .45, -.3, .3); [C(t, ledak(286 + i, .8, .8), .4, p, .4) for i, (t, p) in enumerate(((54.7, -.4), (55.4, .1)))]; C(siap + .9, denting(290, (420, 980, 1900), .07), .5, .2, .12, 'peluru masuk laras'); C(siap + 1.25, gedebuk(291, 88, .08), .6, .2)
C.redam(T88 - .24, .24, .35); tembak(T88, 295, 2.0, .2)
# 20 kali ini tembus
for i, t in enumerate((TT1, TT2)): C(t, sobek(.5, 300 + i), .75, 0, .2, 'TEMBUS'); C(t, lonceng(303 + i, .62), .9, 0, .3); C(t, ledak(306 + i, 1.3), 1.1, 0, .2); C(t + .05, gedebuk(309 + i, 44, .35), .8)
C(tembus + .4, desis(dekat - tembus, 312), .12)
# 21 mendekat; menara bergerak; gerak lambat
C(dekat, senyap(SLa - dekat, 320), .55); C(dekat + .1, langkah(11, .42, 321), .24, 0, .08); C(60.68, erang(SLa - 60.68, 323, 72, 2.0), .9, 0, .2, 'menara bergerak lagi'); C(60.68, gedebuk(324, 48, .28), .9)
C(61.16, sobek(SLa - 61.16, 325), .55, .1, .15, 'cincin menara menggesek'); C(61.2, kena(326, 6), .4, -.2, .2, 'serpih berhamburan'); C(61.42, langkah(4, .08, 327), .5, 0, .1, 'mereka meloncat mundur')
d = SLb - SLa; C.redam(SLa - .02, .10, .3); C(SLa, gedebuk(328, 34, .7), 1.1, 0, .4, 'waktu melambat'); C(SLa, tutup(saring(erang(d, 330, 30, 1.8), None, 380), .05, .05), 1.0, 0, .4, 'menara pelan'); C(SLa, tutup(saring(angin(d, 331, .1), None, 300), .1, .05), .8); [C(SLa + .15 + .62 * i, jantung(332), .75 + .08 * i, 0, .08, 'jantung') for i in range(3)]
C(SLb, tutup(saring(erang(.35, 333, 72, 2.0), 80, 2600), .02, .1), .8, 0, .2, 'waktu kembali'); [C(63.95 + .06 * i, gedebuk(334 + i, 72 - 5 * i, .12), .75, (-.3, .2, .4)[i], .1, 'mendarat') for i in range(3)]; C(63.93, kena(338, 5), .35, .2, .2)
# 22 waktu normal kembali: sepatu di atas pelat, granat didorong, ledakan teredam di dalam
C(GR, gedebuk(340, 56, .25), 1.0, 0, .2, 'naik ke tank'); C(GR + .04, denting(341, (260, 640, 1100), .2), .55, 0, .2); C(GR + .25, langkah(3, .16, 342), .3); C(GR + .85, denting(343, (520, 1250, 2300), .06), .4, -.2, .1, 'granat masuk'); C(GR + 1.2, denting(344, (480, 1150, 2100), .06), .4, .2, .1); C(66.05, langkah(4, .18, 345), .28, -.3); C(66.62, gedebuk(346, 78, .14), .6, .3)
C.redam(RED - .2, .2, .3); C(RED, saring(ledak(350, 1.8), None, 520), 1.6, 0, .25, 'ledakan di dalam'); C(RED, gedebuk(351, 40, .45), 1.1); C(RED + .05, lonceng(352, .5), .6, 0, .4); C(RED + .2, desis(1.0, 353), .16)
# 23 makam: angin, burung, sunyi; satu dentang pelan di akhir
C(makam, angin(TOTAL - makam, 360, .5) * np.linspace(.8, 1, N(TOTAL - makam)), .85); C(makam, senyap(TOTAL - makam, 361), .35); C(68.6, kertas(362, .4), .10)
[C(t, tutup(nada(f + 600 * np.sin(TAU * 9 * T(.22)), .22), .03, .08), .035, p, .4) for t, f, p in ((69.4, 3300, -.5), (69.75, 3500, -.5), (72.1, 3100, .6), (72.45, 3400, .6), (76.3, 3200, -.4))]
C(kt('names') + 1.1, denting(370, (196, 392, 588, 790), .9), .30, 0, .45, 'dentang penutup')
C.minggir(KF, 11)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
