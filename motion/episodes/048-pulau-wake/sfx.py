# 048 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan JTH, tTbk, tSal, HK1/HK2/HYM, KISW/KIB di scene.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/048-pulau-wake/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/048-pulau-wake/kata.js'; kt = kata(K); TOTAL = 76.2; C = Campur(TOTAL)
def alas(a, z, v=.5, b=1, n=1.0): v *= .7; C(a - .08, laut(z - a + .16, b, n), v); C(a - .08, angin(z - a + .16, b + 1, .2), v * .55)
def bom(t, v, p, b, s=1.3): v *= .64; C(t - .62, siul(.60, b), .20 * v, p); C(t, ledak(b + 1, s), v, p, .18, 'peluru jatuh'); C(t, gedebuk(b + 2, 46, .28), v * .6, p); C(t + .25, gemericik(1.3, b + 3, 30), .22 * v, p)
def lewat_(t, p, v, b, lama=1.6, cepat=150, f=104): C(t - lama / 2, lintas(b, lama, 8, cepat, f), v, p, .1, 'pesawat lewat')
# 1 pos meriam dihujani peluru, tidak boleh membalas
alas(0, 7.24, .45, 10)
for i, (t, p, v) in enumerate(((.30, .4, 1.1), (.95, .05, 1.0), (1.62, .5, 1.05), (2.25, .2, .95), (3.5, -.4, .85), (4.9, .1, .75), (6.35, -.5, .85))): bom(t, v, p, 20 + 5 * i)
for t, p in ((3.2, -.3), (4.6, .4), (5.95, 0), (7.3, .3)): C(t, saring(ledak(int(t * 9), .9, .8), None, 420), .42, p, .4, 'meriam kapal jauh')
C(2.7, corong(1.9, 60), .16, -.4, .05, 'telepon'); C(5.5, denting(61, (520, 1100, 2100), .05), .14, .2)
# 2 enam meriam, empat pesawat
alas(7.24, 8.65, .5, 62); bom(7.55, .7, -.5, 63); bom(8.25, .7, -.2, 68)
C(8.65, saring(radial(1.42, 72, 54), None, 1400), .34, -.2, .08, 'mesin dipanasi'); C(8.7, langkah(5, .26, 73), .20, .3); C(9.3, denting(74, (700, 1500, 2700), .06), .22, -.3, .1, 'kunci mesin')
# 3 dari geladak kapal musuh; meriam pantai yang menembak terlalu dini
alas(10.04, 12.85, .55, 80, 1.3); C(10.04, belah(2.8, 81), .32); C(10.04, mesin(2.8, 82), .32); C(10.55, ledak(83, 1.3), 1.05, 0, .2, 'meriam kapal'); C(11.75, saring(ledak(84, 1.2, .4), None, 900), .8, .3, .3, 'meriam kapal'); C(12.45, plume(85, .8), .5, -.2)
# 4 teropong: jantung, mesin kapal makin dekat
alas(12.85, 15.36, .30, 90); [C(12.95 + .72 * i, jantung(91), .60, 0, .06, 'jantung') for i in range(4)]; C(12.85, saring(mesin(2.5, 92), None, 200), .45)
# 5 peta
C(15.36, kertas(100, .35), .26); C(15.80, gedebuk(101, 100, .06), .36, -.2, .05, 'paku peta'); C(16.36, gedebuk(103, 90, .06), .32, .3); C(15.36, saring(angin(1.5, 104), None, 500), .22)
# 5b landasan sesudah dibom: api, angin, langkah lari
alas(16.86, 19.48, .4, 105); C(16.86, api(2.6, 106), .62, -.1, .1, 'api'); C(16.95, langkah(9, .24, 107), .30, -.2); C(17.7, denting(108, (420, 930, 1700), .08), .20, .3, .1, 'pelat jatuh'); C(18.5, saring(ledak(109, 1., .7), None, 300), .40, .5, .4, 'ledakan jauh')
# 6 atol dari udara
alas(19.48, 23.41, .55, 110, .8); C(19.5, angin(3.9, 111, .6), .55); [C(t, camar(112 + i), .10, p, .3) for i, (t, p) in enumerate(((20.3, -.4), (21.5, .4), (22.6, .1)))]
# 7 landasan dibom
C(23.41, saring(radial(2.4, 120, 62), None, 480), .45, 0, .2, 'pengebom di atas')
for i, (t, p, v) in enumerate(((23.62, .2, 1.15), (24.2, -.4, 1.05), (24.86, .4, 1.2), (25.4, -.5, 1.0))): bom(t, v, p, 121 + 5 * i, 1.5)
C(23.5, langkah(8, .23, 145), .24, .1); C(23.41, api(2.4, 146), .30, .5)
# 8 berlindung
alas(25.78, 28.15, .4, 150)
for i, (t, p, v) in enumerate(((25.98, -.5, 1.1), (26.75, .3, .95), (27.42, -.2, 1.1))): bom(t, v, p, 151 + 5 * i); C(t + .3, gemericik(1.1, 170 + i, 40), .26, -p)
# 9 kapal berbelok mendekat
alas(28.15, 30.37, .6, 180, 1.4); C(28.15, belah(2.25, 181), .48, .2); C(28.15, mesin(2.25, 182), .30, .2, .05, 'mesin kapal'); C(28.8, erang(1.3, 183, 70), .16, .2)
alas(30.37, 31.45, .25, 190); [C(30.42 + .50 * i, jantung(191), .66, 0, .06, 'jantung') for i in range(2)]; C(30.37, saring(mesin(1.1, 192), None, 220), .6)
# 10 dua mil: menahan
alas(31.45, 34.20, .4, 200); bom(31.9, .85, .3, 201); bom(33.2, .8, -.4, 206); [C(33.55 + .30 * i, denting(211, (2500, 4100), .012), .10 + .03 * i, .1, .02, 'detik') for i in range(6)]; C(32.6, denting(212, (420, 930, 1700), .06), .26, -.1, .06, 'roda bidik')
# 11 perintah
alas(34.20, SLa := 35.50, .3, 220); bom(34.5, .75, .4, 221); C(34.35, corong(.7, 226), .22, -.5); C(kt('comes') + .02, saring(der(.25, 227), 500, 2600, 1) * np.hanning(N(.25)), .30, .2, .05, 'tangan diturunkan'); C(kt('comes') + .25, denting(228, (800, 1900, 3300), .04), .40, .1, .06, 'tali picu')
# 12 tembakan pertama: meletus dengan kecepatan normal, lalu waktunya melambat dan semua menjauh
C(35.50, ledak(233, 1.5), 1.35, -.1, .22, 'MERIAM pertama'); C(35.50, gedebuk(229, 40, .4), .9, -.1); C(35.53, sobek(.22, 228), .20, .1)
C.redam(SLa + .22, .35, .4); d = 37.85 - SLa
C(SLa + .12, tutup(saring(der(d - .12, 230), 60, 300, 1) * lambat(d - .12, 231, 2, .4, 1), .25, .1), .24); C(35.78, tutup(saring(der(1.9, 234), 70, 420, 1) * np.exp(-T(1.9) * 1.0), .10, .25), .55, -.2, .3, 'api')
[C(t, jantung(232 + i), .8, 0, .1, 'jantung') for i, t in enumerate((36.05, 36.95))]; C(36.0, saring(lintas(236, 1.7, 5, 40, 46, .5), None, 600), .50, -.4, .3, 'peluru merayap'); C(37.35, tutup(saring(der(.5, 237), 300, 2400, 1) * np.linspace(0, 1, N(.5)) ** 3, .02, .01), .42, 0, .1, 'waktu kembali')
# 13 semua meriam: dentuman terbesar
for t, p, v, b in ((37.85, 0, 1.7, 240), (37.97, -.5, 1.15, 243), (38.12, .5, 1.1, 246), (38.38, -.3, .8, 249)): C(t, ledak(b, 1.8), v, p, .22, 'MERIAM'); C(t, gedebuk(b + 1, 40, .4), v * .7, p)
C(37.88, sobek(.25, 252), .22); C(38.2, denting(253, (310, 740, 1300, 2200), .22), .30, .2, .1, 'selongsong')
# 14 Hayate
alas(38.85, 44.17, .5, 260, 1.2)
for i, (t, p) in enumerate(((38.98, -.4), (39.3, .4), (39.55, .6), (40.7, -.6))): C(t, plume(261 + i, 1.0), .8, p, .15, 'peluru jatuh di air')
for t, p, b in ((39.75, -.2, 266), (40.32, .2, 269)): C(t, ledak(b, 1.2), 1.15, p, .18, 'Hayate kena'); C(t, sobek(.35, b + 1), .34, p); C(t + .05, kena(b + 2, 6), .4, p)
C(40.95, ledak(272, .8), .5); C.redam(41.02, .15, .5); C(41.18, ledak(273, 2.0), 1.75, 0, .25, 'HAYATE MELEDAK'); C(41.18, gedebuk(274, 36, .5), 1.2); C(41.30, ledak(275, 1.5), 1.0, .3, .2); C(41.38, ledak(276, 1.4), .9, -.3, .2); C(41.35, sobek(.8, 277), .4, .1); C(41.3, plume(278, 1.4), .8)
C(42.1, api(2.1, 279), .55, 0, .1, 'api'); C(42.2, erang(1.9, 280, 58, 1.4), .55, .2, .2, 'lambung tenggelam'); C(42.6, gemericik(1.6, 281, 46), .34, -.2)
# 15 armada lari, awak meriam bersorak
alas(44.17, 45.56, .4, 290); C(44.2, sorak(1.5, 291, 30), .62, 0, .1, 'sorakan'); C(44.9, saring(ledak(292, 1., .7), None, 500), .4, .4, .4)
# 16 empat pesawat mengejar
for i, (t, p) in enumerate(((45.75, -.2), (46.4, .1), (47.0, -.4), (47.55, .4))): lewat_(t, p, .40, 300 + i, 1.9, 75)
C(45.56, saring(radial(2.5, 305, 84, kasar=.9), None, 1600), .26); C(45.8, sorak(1.7, 306, 14), .20, .5)
# 17 menukik, bom, Kisaragi
C(47.94, radial(.9, 310, 96, rpm=lambda u: 1 + .4 * u, kasar=.9), 1.1, 0, .05, 'menukik'); C(47.94, angin(.9, 311, .9), 1.0); C(47.98, saring(meriam(312, 7, .10), None, 2600), .34, .2, .3, 'tembakan kapal'); C(48.1, flak(313), .5, -.4); C(48.42, flak(314), .5, .5)
C(48.50, siul(.62, 315), .55, .1, .1, 'bom jatuh'); lewat_(48.85, .4, .6, 316, 1.4, 170); lewat_(50.15, .1, .8, 318, 1.3, 170); alas(48.62, 52.26, .5, 317, 1.2)
C(49.12, ledak(320, 1.4), 1.30, -.1, .2, 'bom kena'); C(49.12, sobek(.4, 321), .34); C(49.2, plume(322, .9), .6, -.2); C(49.5, api(1.4, 323), .55, 0); C(50.1, erang(.8, 324, 84), .28)
C.redam(50.70, .14, .5); C(50.85, ledak(325, 2.0), 1.75, 0, .25, 'KISARAGI MELEDAK'); C(50.85, gedebuk(326, 36, .5), 1.2); C(51.0, ledak(327, 1.5), .9, -.3, .2); C(51.0, plume(328, 1.4), .8, .1); C(51.3, api(1.0, 329), .5); C(51.3, erang(1.1, 330, 56, 1.4), .5, .1, .2)
# 18 laut kosong: tenang sebentar
alas(52.26, 56.12, .75, 340); C(52.3, angin(3.9, 341, .7), .5); [C(t, camar(342 + i), .12, p, .3) for i, (t, p) in enumerate(((53.1, .4), (54.6, -.4)))]; C(54.9, denting(345, (900, 2100), .04), .12, .2); C(55.3, saring(radial(.95, 346, 60), None, 300) * np.linspace(0, 1, N(.95)), .5, -.3, .2, 'pesawat dari jauh')
# 19 dua belas hari kemudian
C(56.12, radial(2.05, 350, 74, kasar=.8), .5, -.1, .1, 'pesawat datang'); [lewat_(t, p, .5, 351 + i, 1.5, 120) for i, (t, p) in enumerate(((56.6, -.4), (57.15, .3), (57.8, -.1)))]
for i, (t, p) in enumerate(((56.62, .4), (57.1, -.4), (57.65, .2))): bom(t, 1.1, p, 360 + 5 * i, 1.5)
alas(58.09, 61.0, .6, 380, 1.4); C(58.09, mesin(2.9, 381), .45); C(58.09, belah(2.9, 382), .34, .2); [lewat_(t, p, .5, 383 + i, 1.8, 90) for i, (t, p) in enumerate(((58.9, .3), (59.6, -.3), (60.4, .2)))]
# 20 pulau jatuh, tawanan
C(61.0, api(2.45, 390), .60, .3, .1, 'api'); C(61.0, angin(2.45, 391, .5), .55); C(61.9, denting(392, (260, 610, 1200), .25), .20, -.2, .3); C(61.5, saring(ledak(393, 1., .8), None, 300), .45, .5, .5, 'ledakan jauh')
alas(63.44, 66.43, .5, 400); C(63.5, langkah(12, .24, 401), .42, .1, .08, 'langkah tawanan'); C(63.7, langkah(9, .30, 402), .26, -.3)
# 21 kapal penolong, dipanggil pulang
alas(66.43, 68.68, .6, 410, 1.3); C(66.43, mesin(2.3, 411), .45); C(66.43, angin(2.25, 412, .5), .5); C(66.5, belah(2.2, 413), .36)
alas(68.68, TOTAL, .75, 420, 1.2); C(68.68, belah(3.2, 421), .40, .2); C(68.68, saring(mesin(TOTAL - 68.68, 422), None, 260) * np.linspace(1, .35, N(TOTAL - 68.68)), .7, 0, .1, 'mesin menjauh'); C(69.0, erang(1.8, 423, 62), .22, .1, .2, 'lambung berbelok'); C(72.45, angin(TOTAL - 72.45, 424, .9), .7)
C(73.0, tutup(sum(nada(f, 1.9) / k for k, f in ((1, 98), (2, 147), (3, 196))) , .12, .7), .34, -.1, .4, 'peluit kapal jauh'); C(75.0, gedebuk(425, 42, .4), .5, 0, .3)
C.minggir(K, 13)
C.simpan(sys.argv[1])
