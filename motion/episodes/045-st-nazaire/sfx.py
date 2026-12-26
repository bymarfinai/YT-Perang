# 045 — tiap bunyi menempel ke kejadian di gambar; detiknya sama dengan konstanta di scene (SL, AIRL, AIRD, MLD, T10b, …).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/045-st-nazaire/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
KF = R + '/output/mf/045-st-nazaire/kata.js'; kt = kata(KF)
def K(w, d):                                             # kata w yang diucapkan paling dekat dengan detik d
    L, n = [], 0
    while True:
        try: L.append(kt(w, n)); n += 1
        except (Exception, SystemExit): break
    return min(L, key=lambda x: abs(x - d))
dek, sorot, isyarat, peta, dok, gempur, kemudi, meter = K('and', 4.56) - .1, K('and', 8.78) - .1, K('so', 13.75) - .12, K('this', 17.9) - .15, K('theres', 21.77) - .1, K('six', 27.31) - .12, K('the', 33.35) - .1, K('and', 38.1) - .08
SLa, HTM = 39.02, K('you', 41.6) - .22; turunk, tembak, sisa, timer = K('commandos', 43.98) - .1, K('fight', 45.41) - .25, K('more', 47.77) - .1, K('and', 50.33) - .1
pagi, naik, MLD, kosong, akhir = K('but', 52.5) - .1, K('so', 55.13) - .1, K('goes', 59.13) + .1, K('was', 61.0) - .05, K('the', 63.59) - .12; TOTAL = K('empty', 68.18) + 4.2; C = Campur(TOTAL)
def kapal(a, z, v, b, **k): C(a - .05, saring(mesin(z - a + .15, b, **k), None, 900), v, 0, .05)
def air_(a, z, v, b): C(a, belah(z - a + .1, b), v, .2)
def der_(a, z, v, b, laju=11, p=0, jauh=2200): C(a, saring(senapan(max(.3, z - a), b, laju), None, jauh), v, p, .22)
def dalam(a, z, v, b): C(a, saring(mesin(z - a + .1, b), None, 330), v, 0, .06)
# 1 ruang peledak, lalu keluar: haluan membelah air
dalam(0, 1.7, 1.3, 1); C(.45, denting(2, (520, 1180, 2300), .05), .20, -.2, .1, 'kunci sumbu'); C(1.05, denting(3, (640, 1500), .04), .16, -.1, .1); C(K('explosives', 2.84) - .1, gedebuk(4, 44, .4), .95, 0, .2, 'dentum peledak'); kapal(1.6, dek, .95, 5); air_(1.5, dek, .8, 6); C(K('crash', 5.48), gedebuk(7, 52, .25), .55)
# 2 geladak: mesin, air, kain dan besi; detik jam pertama
kapal(dek, sorot, 1.0, 10); air_(dek, sorot, .75, 11); [C(dek + .5 + .8 * i, denting(12 + i, (900 + 200 * i, 2100), .03), .07, (-.5, .3, -.2, .5)[i], .1) for i in range(4)]; [C(K('twelve', 7.38) + .5 * i, denting(16, (2600, 4300), .012), .13, .2, .02, 'detik') for i in range(3)]
# 3 lampu sorot menyala: sakelar, busur mendesis, engsel; lampu demi lampu
C(sorot + .12, denting(20, (300, 720, 1500), .10), .8, -.1, .15, 'sakelar lampu sorot'); C(sorot + .14, gedebuk(21, 70, .14), .8); C(sorot + .2, desis(2.3, 22), .34, -.1); C(sorot + .3, erang(1.2, 23, 150, .7), .16, -.2, .1, 'engsel berputar'); laut_ = laut(isyarat - sorot, 24, 1.); C(sorot, laut_, .55)
for i in range(3): C(sorot + 1.05 + .3 * i + .55, denting(25 + i, (280, 690, 1400), .09), .42, (-.5, .5, .2)[i], .25, 'lampu menyala'); C(sorot + 1.6 + .3 * i, gedebuk(28 + i, 74, .10), .4, (-.5, .5, .2)[i], .2)
kapal(sorot + 2, isyarat, .85, 31); [C(K('pretending', 11.54) + .62 * i, jantung(33), .42, 0, .1, 'jantung') for i in range(3)]
# 4 lampu isyarat: bilah penutup berderak sesuai kedipnya; lalu semua menahan napas
kapal(isyarat, peta, .55, 40); a0 = K('flash', 14.02) - .25
for r in (0, 2.3):
    for i, d in enumerate((0, .16, .30, .62, .92, 1.06, 1.38, 1.52, 1.66, 2.0)):
        t = a0 + r + d
        if t < peta: C(t, denting(41 + i, (1100, 2500, 3600), .018), (.40 if t < K('and', 15.62) else .10) * (1 if i % 2 == 0 else .7), .1, .06, 'bilah isyarat')
C(K('and', 15.62) - .1, laut(2.4, 52, .8), .6); C(K('while', 16.2), denting(53, (240, 610), .08), .42, .4, .3, 'lampu padam'); C(K('works', 16.8), denting(54, (240, 610), .08), .36, -.3, .3, 'lampu padam'); [C(K('little', 15.97) + .5 * i, denting(55, (2600, 4300), .012), .10, .2, .02, 'detik') for i in range(4)]
# 5 peta: kertas, rute digambar
C(peta, saring(mesin(dok - peta, 60), None, 200), .5); C(peta + .02, kertas(61, .4), .30); [C(peta + .45 + .27 * i, kertas(62 + i, .12), .16, -.3 + .06 * i, .03, 'garis rute') for i in range(10)]; C(K('saint-nazaire', 18.26), gedebuk(73, 58, .22), .6, 0, .15)
# 6 dok dan kapal raksasa
C(dok, angin(gempur - dok, 80, .3), .5); C(dok, laut(gempur - dok, 81, .8), .5); C(K('big', 22.6), erang(2.6, 82, 46, 1.), .42, .1, .3, 'raksasa'); C(K('battleship', 24.35), gedebuk(83, 40, .45), .8, 0, .3); C(K('gone', 26.25) - .1, saring(plume(84, .5), None, 900), .4, 0, .3); C(dok + .4, langkah(8, .55, 85), .06, -.4, .2)
# 7 semua meriam membuka tembakan
kapal(gempur, kemudi, 1.2, 90, rpm=lambda u: .9 + .5 * u); air_(gempur, kemudi, .9, 91); C(gempur - .02, ledak(92, 1.0), .95, -.2, .2, 'tembakan pertama')
for i, (p, l, d) in enumerate(((-.7, 9, 0), (.7, 10, .12), (-.4, 11, .24), (.5, 8, .36))): der_(gempur + d, kemudi, .55, 93 + i, l, p)
for i, p in enumerate((.25, -.25)): C(gempur + .5 + .1 * i, meriam(97 + i, 14, .14), .62, p, .12, 'senapan kapal membalas'); C(gempur + 3.0 + .1 * i, meriam(99 + i, 18, .14), .55, p, .12)
AIRL = [(.5, .4), (1.3, -.5), (2.1, .5), (2.9, .3)]; b2 = K('so', 30.84) - .1
for i, (d, p) in enumerate(AIRL): C(gempur + d, plume(101 + i, .8), .95, p, .15, 'tiang air')
for i, (d, p) in enumerate(((.55, .4), (1.35, -.4), (2.0, .4))): C(b2 + d, plume(106 + i, .8), .9, p, .15, 'tiang air')
for i in range(8): C(gempur + .37 * 2 * i + .12, kena(110 + i, 2), .40, (-1) ** i * .4, .1, 'peluru kena pelat')
C(b2 - .05, mesin(kemudi - b2 + .1, 120, rpm=lambda u: 1 + .6 * u), 1.0, 0, .05, 'mesin dipacu')
# 8 ruang kemudi: tertutup, tembakan teredam, pelat dihujani
dalam(kemudi, meter, 1.5, 130); der_(kemudi, meter, .40, 131, 10, -.5, 800); der_(kemudi, meter, .34, 132, 9, .5, 800); tA, tH, tC = K('next', 35.44) - .1, K('hit', 36.01), K('grabs', 37.44) - .28
for i, t in enumerate((kemudi + .35, kemudi + .95, tH - .02, tH + .6, tC + .5)): C(t, kena(133 + i, 4), 1.0 if i == 2 else .7, (i - 2) * .2, .1, 'pelat kemudi kena')
C(kemudi + .1, erang(1.8, 140, 120, .6), .34, 0, .08, 'kemudi berputar kosong'); [C(kemudi + .15 * 1.13 ** i * i, denting(141, (700, 1700), .015), .16 * .93 ** i, 0, .04) for i in range(11)]
C(tA + .15, gedebuk(143, 95, .06), .55, 0, .06, 'tangan menangkap kemudi'); C(tH + .55, gedebuk(144, 60, .15), .7, -.3, .1, 'jatuh'); C(tH + .1, erang(1.2, 145, 120, .6), .30); C(tC + .22, gedebuk(146, 88, .09), .8, 0, .06, 'tangan lain'); C(tC + .24, denting(147, (420, 960, 1900), .06), .4)
# 9 beberapa meter terakhir: normal, lalu semuanya menjauh
kapal(meter, SLa + .2, 1.3, 150, rpm=lambda u: 1.5 + 0 * u); air_(meter, SLa + .2, 1.0, 151); der_(meter, SLa + .2, .6, 152, 11, -.5); der_(meter, SLa + .2, .5, 153, 10, .5); C(meter + .3, plume(154, .8), .9, .4, .15, 'tiang air')
d = HTM - SLa; C(SLa, tutup(saring(mesin(d, 160, rpm=lambda u: .45 + .55 * np.exp(-u * 9)), None, 240), .02, .10), 1.25, 0, .05, 'gerak lambat'); C(SLa + .05, tutup(saring(belah(d, 161), None, 480), .2, .15), .6)
[C(SLa + .22 + .66 * i, jantung(162), .85 + .07 * i, 0, .1, 'jantung') for i in range(4) if SLa + .22 + .66 * i < HTM - .25]; [C(t, saring(kena(163 + i, 1), None, 700), .5, p, .35, 'peluru merayap') for i, (t, p) in enumerate(((39.7, -.4), (40.5, .4), (40.95, -.2)))]
# haluan menyentuh gerbang (awal gerak lambat): retak dan kayu patah, lalu semua teredam
C(SLa - .02, saring(ledak(400, .9), None, 1400), .85, 0, .12, 'haluan menyentuh'); C(SLa, saring(sobek(.5, 401), None, 1800), .5, .1, .1, 'balok patah'); C(SLa + .45, saring(erang(1.7, 402, 40, 1.4), None, 320), .55, 0, .2, 'baja merayap'); C(SLa + .7, saring(kaca(403, .9), None, 900), .3, -.2, .3)
# 10 HANTAM
C.redam(HTM - .12, .12, .2); C(HTM, ledak(170, 1.8), 1.1, 0, .22, 'BENTURAN'); C(HTM, gedebuk(171, 36, .55), .95); C(HTM + .01, denting(172, (92, 176, 311, 540, 870), .55), .8, 0, .25, 'gerbang berdentang'); C(HTM + .04, sobek(1.0, 173), .62, -.1, .15, 'haluan remuk'); C(HTM + .2, erang(2.3, 174, 58, 1.6), .42, .1, .2, 'baja mengerang'); C(HTM + .05, plume(175, 1.), .9, .4, .15); C(HTM + .12, plume(176, .9), .8, -.4, .15)
[C(HTM + .16 * i + .1, kena(177 + i, 2), .5, (-1) ** i * .3, .12, 'percikan') for i in range(8)]; der_(HTM + .5, turunk, .42, 186, 10, -.5); C(HTM + 1.1, kaca(187, .8), .35, .3, .2); C(HTM + .3, api(turunk - HTM, 188), .5, .5)
# 11 komando turun lewat tangga, berlari, menembak sampai habis
C(turunk, api(timer - turunk, 190), .55, .5, .1); der_(turunk, sisa, .42, 191, 9, .6); [C(turunk + .02 + .05 * i, langkah(8, .28, 192 + i), .30, (.2, -.2, 0)[i], .06, 'sepatu di tangga') for i in range(3)]
for i in range(14): t = tembak + .15 + i * .165 + .05 * (i % 3); C(t, saring(ledak(200 + i, .25), 120)[:N(.7)], .62 if i % 2 else .5, (-.3, .3, .1)[i % 3], .15, 'senapan komando') if t < sisa else None
der_(tembak, sisa, .40, 215, 8, .5); C(tembak + .3, langkah(9, .24, 216), .3, .3, .06)
C(sisa + .1, denting(217, (900, 2100, 3300), .03), .5, -.1, .1, 'kokang kosong'); C(sisa + .5, denting(218, (850, 1900, 3100), .03), .42, .15, .1, 'kokang kosong'); der_(sisa + .9, timer - .6, .20, 219, 6, .6, 900); C(sisa + .2, angin(timer - sisa, 220, .3), .5)
# 12 dalam haluan: sunyi, detak kedua
C(timer, saring(coklat(pagi - timer, 230, 90) * .1, None, 120), .8); C(timer + .2, gemericik(pagi - timer - .2, 231, 6), .22, .2, .3); [C(timer + .15 + .5 * i, denting(232 + i % 2, (1900, 3300), .014), .42, 0, .10, 'detak sumbu') for i in range(5)]; C(timer + .7, erang(1.3, 234, 62, .8), .25, -.2, .3)
# 13 pagi: detak habis, tidak terjadi apa-apa; camar, air, langkah di baja
C(K('time', 52.67) + .1, denting(240, (1250, 2600), .06), .5, 0, .2, 'detak terakhir'); C(pagi, laut(MLD - pagi, 241, .9), .70); C(pagi, angin(MLD - pagi, 242, .2), .35); [C(t, camar(243 + i), .30, p, .3, 'camar') for i, (t, p) in enumerate(((53.1, -.5), (53.5, -.4), (54.7, .5), (56.9, .4), (57.4, .5)))]
[C(naik + .2 + .625 * i, denting(250 + i, (380, 860, 1700), .05), .30, 0, .1, 'kaki di tangga') for i in range(5)]; C(naik + .3, langkah(6, .56, 256), .26, .3, .1, 'langkah di baja'); C(K('around', 57.58), langkah(3, .5, 257), .18, -.3, .1); C(naik + .1, erang(1.6, 258, 66, .5), .14, 0, .2)
# 14 meledak, satu kali; gemanya panjang, tanpa sorak
C.redam(MLD - .35, .33, .15); C(MLD, ledak(260, 2.6), 1.15, 0, .3, 'LEDAKAN'); C(MLD, gedebuk(261, 30, .8), 1.0); C(MLD + .06, ledak(262, 1.6, .5), 1.0, -.2, .3); C(MLD + .1, plume(263, 1.5), 1.0, -.3, .2, 'tiang air'); C(MLD + .2, plume(264, 1.3), .9, .3, .2); C(MLD + .35, sobek(.8, 265), .4, .2, .3); C(MLD + 1.0, gemericik(1.8, 266, 40), .5, 0, .2, 'puing jatuh')
# 15 dok tanpa gerbang; 16 kapal yang sama saat fajar
C(kosong, laut(akhir - kosong + .1, 270, .8), .62); C(kosong + .1, gemericik(akhir - kosong, 271, 8), .22); C(kosong + .7, gedebuk(272, 110, .05), .12, .3, .2, 'papan beradu')
z = TOTAL - akhir; C(akhir, laut(z, 280, .8) * np.linspace(1, .5, N(z)), .60); C(akhir, angin(z, 281, .2), .30); [C(t, camar(282 + i), .22, p, .35, 'camar') for i, (t, p) in enumerate(((64.5, -.5), (66.2, .5), (69.6, -.4), (70.0, -.3)))]; C(akhir + 1.2, erang(2.2, 286, 52, .5), .16, .1, .3); C(K('empty', 68.18) + 1.5, denting(287, (140, 330, 610), .8), .32, .1, .4, 'lonceng kapal jauh')
C.minggir(KF, 8)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
