# 046 — tegang yang sunyi: tidak ada tembakan. Dengung motor listrik, detak baling-baling yang makin rapat, bisikan, desis torpedo lewat, sunyi, satu dentuman dalam.
# Detiknya sama dengan konstanta di scene (TL4, TH, SL, tPan, tLol, tMes, tMen).  Pakai (root repo): <venv>/python motion/episodes/046-venturer-u864/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
kt = kata(R + '/output/mf/046-venturer-u864/kata.js'); TOTAL = 78.0; C = Campur(TOTAL)
dalam, buru, nor, uboat, dengar, jam, peta, titik, putus, luncur, hindar, kena_, hilang, pulang, akhir = kt('you') - .15, kt('its') - .15, kt('its', 1) - .15, kt('the') - .1, kt('the', 1) - .1, kt('one', 1) - .12, kt('but', 1) - .1, kt('hes', 2) - .12, kt('he', 2) - .15, kt('all') + .1, kt('now') - .12, 60.35, kt('all', 1) + .55, kt('launders', 1) - .15, kt('and', 8) - .2
tPan, tLol, tMes, tLaut, tTab, tKru, tMen, SLa, TH = kt('batteries') - .12, kt('and', 2) - .08, kt('but') - .1, kt('its', 4) - .1, kt('fires') - .1, kt('on', 1) + .1, kt('make') - .1, 58.1, (54.85, 56.25, 57.36)
tSon = kt('use') + .10; tBuru, B2, tPg, tLns, tDen, tUa, tUb, tDlm = kt('hunting') - .10, kt('and', 1) - .10, kt('gets') - .20, kt('off') - .30, kt('into') + .06, kt('now') - .12 + .55, kt('dodge') - .02, kt('submarine', 3) - .08
def rms(x, r): return x * r / (np.sqrt(np.mean(x ** 2)) + 1e-9)
def dalamair(d, b): return rms(saring(der(d, b), None, 190) * lambat(d, b + 1, .7, .6, 1) + .10 * saring(der(d, b + 2), 260, 900, 1) * lambat(d, b + 3, 1.3, .3, 1), .045)                                  # gemuruh laut dari dalam
def motor(d, b, f=62.): t = T(d); return rms(sum(nada(f * k * (1 + .003 * np.sin(TAU * .4 * t + k))) / k ** 1.1 for k in (1, 2, 3, 5)) * lambat(d, b, 2, .85, 1) + .25 * saring(der(d, b + 1), 90, 500, 1), .040)      # motor listrik merayap
def baling(d, b, hz, f=170., batuk=0.):                                                                                                                                                                  # baling-baling di dalam air: syuh-syuh-syuh; hz boleh fungsi u 0..1
    t = T(d); k = np.broadcast_to(np.asarray(hz(t / d) if callable(hz) else hz, float), t.shape); ph = np.cumsum(k) / SR; e = np.exp(-((ph % 1) * 4.2)) * np.minimum(1, (ph % 1) * 14); aks = 1 - .4 * ((np.floor(ph) % 3) > 0)
    x = (saring(der(d, b), 180, 1100, 1) + .8 * nada(f * .5, d) * .5 + .4 * coklat(d, b + 1, 160) * .3) * e * aks
    if batuk: x = x * (1 - batuk * (np.sin(TAU * 1.05 * t) + np.sin(TAU * 1.73 * t + 1) > .9))
    return rms(x, .045)
def torpedo(b, lama, v, dekat, pas=.5):                                                                                                                                                                 # desis + siul baling-baling; paling dekat di pas*lama
    t = T(lama) - lama * pas; j = np.sqrt((t * v) ** 2 + dekat ** 2)
    s = lambda d: .55 * saring(der(d, b), 900, 5200, 1) + .5 * saring(der(d, b + 1), 220, 900, 1) + .16 * (nada(410 * (1 + .01 * lambat(d, b, 30))) + .6 * nada(823, d)) * lambat(d, b + 2, 60, .4, 1); return tutup(lewat(j, s, 12), .15, .3)
def bisik(d, b): t = T(d); e = np.clip(np.sin(TAU * 3.3 * t + 1.4 * np.sin(TAU * .8 * t + b)), 0, 1) ** .7; return tutup(rms(reso(der(d, b), [900, 1700, 2900], 5) * e, .05), .04, .12)
def detik(b, v=1.): return denting(b, (2100, 3700), .012) * v
def embus(b, d=.9): t = T(d); return tutup(norm(saring(der(d, b), 160, 2600, 1) * np.minimum(1, t / .03) * np.exp(-t / .30) + .9 * nada(70 * np.exp(-t * 5) + 34) * turun(d, .22, .004)), .002, .2)    # udara mampat menendang torpedo
def ruang(a, z, v=1., b=0): C(a, motor(z - a + .1, 200 + b), .85 * v); C(a, dalamair(z - a + .1, 230 + b), .55 * v)
# 1 dari gelap: laut dalam, satu kapal merayap
ruang(0, tBuru, 1.0, 1); C(.05, saring(baling(tBuru, 2, 3.4), 250, 1700, 1), .9, .3, .1, 'detak di pengeras telinga'); C(.12, denting(3, (196, 294, 392), 1.1), .16, 0, .5); z = dalam - tBuru
C(tBuru, dalamair(z + .1, 1), 1.5); C(tBuru, baling(z + .1, 9, lambda u: 4.4 + 1.0 * u), 1.3, -.1, .15, 'U-864 di depan haluan'); C(tBuru + .02, denting(8, (147, 220, 330), .8), .20, 0, .5); C(1.9, erang(1.5, 4, 58, .8), .32, -.3, .4, 'lambung mengerang')
# 2 ruang kendali, panel baterai
ruang(dalam, buru, 1.1, 1); C(tPan + .5, tutup(rms(nada(np.linspace(150, 88, N(1.4))) + .5 * nada(np.linspace(300, 176, N(1.4))), .035), .1, .3), .75, 0, .1, 'daya turun'); C(dalam + .45, bisik(.6, 6), .22, -.4, .2); C(tPan, denting(7, (480, 1130, 2100), .05), .22, .1); C(tPan, tutup(rms(nada(118, buru - tPan) + .5 * nada(236, buru - tPan), .03), .1, .1), .6); C(kt('running') + .05, denting(8, (900, 1700), .03), .20, .2, .1, 'jarum turun')
# 3 kejar-kejaran: detak lawan makin rapat, lalu lolos menjauh
z = tLol - buru; C(buru, dalamair(z + .1, 10), 1.2); C(buru, baling(z + .1, 11, lambda u: 4.2 + 1.2 * u), .85, .15, .12, 'baling-baling U-864'); C(buru, baling(z + .1, 12, 2.4, 120), .55, -.4); C(kt('changing') - .5, torpedo(13, 2.0, 7, 9), .30, .4, .3); C(11.6, erang(1.2, 14, 64, .9), .30, .3, .4)
C(B2, baling(tLol - B2, 18, lambda u: 5.2 + .8 * u), .6, .2, .15)
[C(a, erang(.9, 19 + i, 70, 1.0), .16, (-.3, .3, -.3)[i], .3, 'lambung musuh berbelok' if i == 0 else '') for i, a in enumerate((7.1, 9.3, 11.6))]
z = nor - tLol; C(tLol, dalamair(z, 15), 1.2); C(tLol, baling(2.3, 26, lambda u: 6.5 * (1 - .92 * u)) * np.linspace(1.5, .5, N(2.3)), 1.2, 0, .1, 'baling-baling kita melambat lalu berhenti'); C(tLol + .1, tutup(rms(nada(np.linspace(124, 40, N(2.1))) + .5 * nada(np.linspace(248, 80, N(2.1))), .04), .05, .3), .8, 0, .1, 'motor listrik mati'); C(tLol, baling(z, 16, 5.0, 210) * np.linspace(.9, .06, N(z)), .8, -.2, .25, 'lolos'); C(tLol + 2.2, erang(.9, 27, 50, 1.2), .20, .2, .4)
# 4 permukaan Norwegia: angin, laut, pipa napas
z = uboat - nor; C(nor, laut(z + .15, 20, 1.4), 1.05); C(nor, angin(z + .15, 21, .6), .75); C(nor, saring(mesin(z + .1, 22, lambda u: .9 + 0 * u), None, 420), .55, -.3); C(nor + .1, denting(23, (147, 220, 330), 1.3), .18, 0, .5); C(nor + .28, belah(1.3, 25), .75, .1, .1, 'periskop memecah air'); C(nor + .5, gemericik(1.6, 24, 70), .85, .1, 0, 'air mengalir turun'); C(tLns - .04, gedebuk(28, 120, .04), .5, 0, .1); C(tLns, denting(29, (900, 1700), .04), .2, 0, .1, 'lensa')
# 5 peta dunia: garis merah merayap ke Jepang; lalu di ruang mesin, diesel batuk keras
z = tMes - uboat; C(uboat, saring(der(z, 30), 200, 1200, 1) * .004, 1); C(uboat + .05, gedebuk(31, 110, .05), .5, 0, .1, 'pion diletakkan'); C(uboat + .2, saring(kertas(32, z - .8), 1700, 6500, 1) * np.linspace(.6, 1, N(z - .8)), .45, .1, .06, 'rute merayap'); C(tMes - .55, gedebuk(37, 130, .04), .6, .2, .1, 'sampai di Jepang'); C(uboat, denting(38, (147, 220, 330), 1.6), .16, 0, .5)
z = dengar - tMes; C(tMes, saring(mesin(z + .05, 33, lambda u: 1.5 + 0 * u), None, 2400), 1.15, 0, .15, 'ruang mesin diesel'); C(tMes, dalamair(z + .05, 34), .4)
t, i = tMes + .12, 0
while t < dengar - .05: C(t, gedebuk(35 + i, 74, .10), 1.0, (-.2, .3)[i % 2], .2, 'mesin batuk' if i < 3 else ''); C(t, saring(ledak(60 + i, .35), 120, 2600), .55, .3, .15); C(t + .02, denting(50 + i, (233, 377, 610), .16), .40, .2, .2); C(t + .05, desis(.35, 70 + i), .30, .3, .1); t += (.52, .30, .74, .26, .48, .92, .34)[i % 7]; i += 1
# 6 mendengarkan: semua orang menahan suara
ruang(dengar, jam, .8, 5); C(dengar + .3, bisik(.8, 60), .20, -.5, .2, 'bisik'); C(dengar + .1, tutup(rms(nada(620, tSon - dengar) + .4 * nada(1240, tSon - dengar), .012), .1, .02), .7, .2, .1, 'sonar menyala'); C(tSon, gedebuk(61, 150, .05), .8, .2, .08, 'tuas sonar dimatikan'); C(tSon + .02, denting(61, (640, 1500), .04), .30, .2); C(tSon + .05, tutup(rms(nada(np.linspace(620, 180, N(.5))), .014), .02, .2), .7, .2, .1)
z = jam - kt('so'); C(kt('so') - .1, saring(baling(z + .2, 62, lambda u: 3.2 + .8 * u, batuk=.6), 250, 1700, 1), .85, .35, .1, 'detak di pengeras telinga')
# 7 satu, dua, tiga jam: detik jam makin rapat, baling-baling makin dekat
ruang(jam, peta, .75, 7)
t = jam + .05
while t < peta - .1: C(t, detik(70), .42 + .16 * (t - jam) / (peta - jam), .1, .05, 'detik jam' if t < jam + .2 else ''); t += .5 - .24 * (t - jam) / (peta - jam)
for k, w in enumerate((kt('one', 1), kt('two'), kt('three'))): C(w - .02, denting(72 + k, (330 - 40 * k, 660 - 80 * k, 1010), .30), .34, 0, .3, 'jam lewat'); C(w, gedebuk(75 + k, 62, .12), .42)
C(jam, saring(baling(peta - jam + .1, 78, lambda u: 3.8 + 2.4 * u), 200, 1500, 1), .75, .3); C(kt('dropping'), nada(np.linspace(330, 150, N(.7))) * turun(.7, .3, .02), .16, 0, .2, 'jarum jatuh'); C(kt('needle') + .1, jantung(79), .5); C(kt('dropping') + .1, jantung(79), .55)
# 8 peta: pensil menggores tiap belokan
ruang(peta, tLaut, .75, 9); a, z = kt('working') - .55 + .15, kt('stops') - .1
[C(a + (z - a) * i / 8, saring(kertas(80 + i, (z - a) / 8 * .85), 1700, 6500, 1), .30, .15 * (-1) ** i, .05, 'pensil' if i == 0 else '') for i in range(8)]; C(peta + .3, bisik(.5, 89), .16, .4, .2); C(peta, saring(baling(titik - peta, 90, 5.0), 200, 1300, 1), .42, .3)
[C(titik - .05 + (tLaut - .2 - titik) * i / 7, saring(kertas(91 + i, .09), 1500, 6500, 1), .36, 0, .05) for i in range(7)]; C(tLaut - .22, gedebuk(99, 120, .03), .4, 0, .1, 'silang')
z = putus - tLaut; C(tLaut, dalamair(z + .1, 100), 1.2); C(tLaut, baling(z + .1, 101, 5.0), 1.0, .1); C(tLaut + .02, denting(102, (262, 392, 523), .7), .24, 0, .5, 'titik kosong di laut')
# 9 tidak bisa menunggu
ruang(putus, tTab, .9, 11); [C(putus + .1 + .52 * i, jantung(103), .24 + .05 * i, 0, .06, 'jantung' if i == 0 else '') for i in range(3)]; C(putus + .1, saring(baling(tTab - putus, 104, 5.6), 200, 1300, 1), .55, .3)
ruang(tTab, luncur, .9, 12); C(tTab + .16, gedebuk(106, 84, .10), 1.0, -.1, .12, 'tuas tembak ditarik'); C(tTab + .16, denting(105, (420, 900, 1700), .07), .5, -.2, .1); [C(tTab + .26 + .10 * k, denting(108, (980 + 90 * k, 1960), .05), .22, -.2, .05) for k in range(4)]; C(tTab + .22, desis(.6, 107), .7, .2, .1); C(tTab + .24, embus(109), .6, 0, .15)
# 10 empat torpedo, satu demi satu, lalu menyelam (0,86 dtk pertama dari dalam tabung)
C(luncur, saring(embus(180), 90, 900, 1), 1.0, 0, .45, 'dari dalam tabung'); C(luncur + .04, gedebuk(181, 70, .16), .8, 0, .4); C(luncur + .25, gemericik(.7, 182, 60), .5, 0, .35)
z = hindar - luncur; C(luncur, dalamair(z + .1, 110), 1.2); C(luncur, baling(z + .1, 111, lambda u: 2.8 + 1.8 * u), .4)
for i in range(4): a = luncur + .02 + .62 * i; C(a, embus(112 + i), .52, (-.3, .3, -.15, .15)[i], .15, f'torpedo {i + 1} keluar'); C(a + .05, torpedo(116 + i, 2.6, 20, 7, .45), .24, (-.6, .4, -.4, .3)[i], .12)
a = kt('dives') - .35; C(a, gemericik(hindar - a, 120, 60), .14, 0, .1, 'tangki terisi'); C(a + .2, erang(1.3, 121, 54, 1.), .08, -.2, .3)
# 11 menghindar: tiga torpedo lewat
z = SLa - hindar; C(hindar, dalamair(z, 130), 1.0); C(hindar, baling(z, 131, lambda u: 5.0 + 1.6 * u), .30, .1); C(hindar, saring(baling(tUb - hindar, 132, lambda u: 4 + 5 * u), 220, 1400, 1) * np.linspace(.3, 1, N(tUb - hindar)), .8, .2, .1)
for i, (w, p) in enumerate(zip(TH, (.5, -.5, .3))): C(w - 1.05, torpedo(133 + i, 2.0, 46, 5, .525), (.46, .46, .55)[i], p, .15, f'torpedo {i + 1} lewat'); C(w - .55, erang(1.0, 137 + i, 66, 1.1), .10, -p, .3)
# di dalam U-864: mendengar baling-baling, lalu ruangan miring
ruang(tUa, tUb, .8, 21); C(tUa, saring(baling(tUb - tUa, 190, lambda u: 6 + 3 * u), 220, 1400, 1), .75, .35, .1, 'baling-baling torpedo terdengar dari dalam'); C(tUa + .55, erang(1.1, 191, 48, 1.1), .30, -.2, .3, 'lambung mengerang, ruangan miring'); C(tUa + .72, gedebuk(192, 58, .16), .5, .3, .1, 'awak terbanting'); C(tUa + .95, gedebuk(193, 74, .10), .4, -.3, .1); C(tUa + .8, saring(gemericik(.7, 194, 40), 1800, 6000, 1), .16, .3, .1)
C(57.60, torpedo(139, 1.2, 46, 9, .8), .46, -.2, .15, 'torpedo 4 melesat')
# 12 gerak lambat: hampir sunyi. dengung rendah, jantung, desis yang ditahan
d = 60.35 - SLa; C.redam(SLa - .05, .12, .4); C(SLa, tutup(rms(coklat(d, 140, 90), .05), .08, .02), .9); C(SLa, tutup(rms(saring(der(d, 141), 300, 900, 1) * lambat(d, 142, 5, .5, 1), .02) * np.linspace(.3, 1.3, N(d)), .3, .01), .8, 0, .2, 'desis lambat'); [C(SLa + .22 + .68 * i, jantung(143), .60 + .10 * i, 0, .10, 'jantung') for i in range(3)]
# 13 kena: satu dentuman dalam, lalu gelembung dan besi
C(60.35, plume(150, 1.6), 1.5, 0, .35, 'DENTUMAN BAWAH AIR'); C(60.35, saring(ledak(151, 1.9), None, 900), 1.35, 0, .30); C(60.35, gedebuk(152, 36, .5), 1.1); C(60.47, plume(153, 1.), .6, .3, .4)
z = tDen - 60.35; C(60.55, gemericik(z, 154, 90), .34, 0, .2, 'gelembung'); C(60.4, dalamair(z, 157), .9)
ruang(tDen, hilang, .7, 13); C(tDen + .16, saring(plume(158, 1.5), None, 420), .85, 0, .35, 'dentuman sampai ke ruang kendali'); C(tDen + .18, gedebuk(159, 44, .4), .9); C(tDen + .26, saring(gemericik(1.3, 151, 60), 1800, 6000, 1), .22, .2, .1, 'debu dan kaca lampu bergetar'); C(62.3, erang(1.3, 156, 38, 1.4), .15, .3, .4)
# 14 air kosong, lalu ruang yang diam
z = pulang - hilang; C(hilang, dalamair(z + .1, 160), .9); C(hilang, gemericik(z + .1, 161, 26), .75, 0, .3)
C(hilang + .3, erang(1.4, 162, 42, 1.3), .32, -.3, .4, 'bangkai tenggelam'); C(tKru, gemericik(pulang - tKru, 163, 14), .45, .2, .4)
# 15 pulang: haluan memecah permukaan, camar
z = akhir - pulang; C(pulang, laut(z + .2, 170, 1.6), .5); C(pulang + .05, belah(1.9, 171), .6, .2, .15, 'haluan memecah air'); C(pulang + .12, gedebuk(172, 48, .28), .8, 0, .2); C(pulang + .5, gemericik(1.2, 173, 70), 1.0, .3)
C(tMen, belah(akhir - tMen, 174), .9, -.2); C(tMen, angin(akhir - tMen + .1, 175, .3), .6); C(tMen + .12, belah(.9, 179), .8, .1, .05, 'air menyiram menara'); C(tMen + .3, gemericik(1.0, 25, 60), .5, .2); C(tMen + .25, camar(176), .22, .5, .3, 'camar'); C(tMen + .85, camar(177), .16, .3, .3); C(tMen, saring(mesin(akhir - tMen, 178, lambda u: .8 + 0 * u), None, 500), .5)
# 16 garis pensil sampai ke titik, lalu berhenti
ruang(akhir, tDlm, .45, 16); a, b = akhir + .12, tDlm - .28; C(a, saring(kertas(180, b - a), 1700, 6500, 1) * np.linspace(1, .55, N(b - a)), .55, .1, .06, 'garis pensil'); C(b, gedebuk(181, 130, .03), .45, 0, .1, 'berhenti di titik')
z = TOTAL - .2 - tDlm; C(tDlm, dalamair(z, 195) * np.linspace(1, .5, N(z)), 1.1, 0, 0, 'laut dalam'); C(tDlm, baling(z, 196, lambda u: 3.0 - .1 * u) * np.linspace(1, .15, N(z)), .55, .3, .15, 'Venturer menjauh'); C(tDlm + .3, gemericik(z - .5, 197, 34) * np.linspace(1, .3, N(z - .5)), .5, -.3, .2, 'udara terakhir naik'); C(tDlm + 1.4, erang(2.6, 198, 34, 1.4), .24, -.2, .5, 'lambung yang tenggelam'); C(74.4, erang(2.4, 199, 28, 1.4), .22, .1, .6); C(tDlm + .05, denting(183, (147, 220, 294), 1.6), .22, 0, .6)
[C.redam(t, d, .55) for t, d in ((45.75, .45), (50.38, .6), (53.55, .7), (56.6, .3), (61.5, .9), (72.4, .4))]   # narator tetap jelas di bagian yang paling ramai
C.minggir(R + '/output/mf/046-venturer-u864/kata.js', 11, bebas=[(60.2, 61.0)])
C.simpan(sys.argv[1])
