# 048 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan JTH, tTbk, tSal, HK1/HK2/HYM, KISW/KIB di scene.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/048-pulau-wake/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/048-pulau-wake/kata.js'; kt = kata(K); TOTAL = 65.8; C = Campur(TOTAL)
def alas(a, z, v=.5, b=1, n=1.0): v *= .7; C(a - .08, laut(z - a + .16, b, n), v); C(a - .08, angin(z - a + .16, b + 1, .2), v * .55)
def bom(t, v, p, b, s=1.3): v *= .64; C(t - .62, siul(.60, b), .20 * v, p); C(t, ledak(b + 1, s), v, p, .18, 'peluru jatuh'); C(t, gedebuk(b + 2, 46, .28), v * .6, p); C(t + .25, gemericik(1.3, b + 3, 30), .22 * v, p)
def lewat_(t, p, v, b, lama=1.6, cepat=150, f=104): C(t - lama / 2, lintas(b, lama, 8, cepat, f), v, p, .1, 'pesawat lewat')
# 1 pos meriam dihujani peluru, tidak boleh membalas
alas(0, 7.24, .45, 10)
for i, (t, p, v) in enumerate(((.30, .4, 1.1), (.95, .05, 1.0), (1.62, .5, 1.05), (2.25, .2, .95), (3.35, -.4, .95), (4.75, .3, 1.0), (6.15, -.2, 1.1))): bom(t, v, p, 20 + 5 * i)
for t, p in ((3.2, -.3), (4.6, .4), (5.95, 0), (7.3, .3)): C(t, saring(ledak(int(t * 9), .9, .8), None, 420), .42, p, .4, 'meriam kapal jauh')
C(2.7, corong(1.9, 60), .16, -.4, .05, 'telepon'); C(5.5, denting(61, (520, 1100, 2100), .05), .14, .2)
# 2 enam laras naik satu per satu, empat mesin hidup satu per satu
alas(7.24, 8.65, .5, 62); a0 = kt('youve') - .1; [C(a0 + .06 + .16 * i, denting(63 + i, (310 + 30 * i, 760, 1500), .09), .50, -.5 + .2 * i, .08, 'laras naik') for i in range(6)]; C(a0, saring(erang(1.3, 70, 110), None, 900), .22)
[(C(8.27 + .27 * i, saring(radial(9.68 - 8.27 - .27 * i, 72 + i, 46 + 5 * i), None, 1500), .34, -.4 + .25 * i, .08, 'mesin hidup'), C(8.27 + .27 * i, gedebuk(78 + i, 90, .10), .5, -.4 + .25 * i)) for i in range(4)]
# 3 dari geladak kapal musuh: kilat di pulau, menara berputar, menembak
a0 = kt('fire') - .12; alas(9.64, 12.45, .55, 80, 1.3); C(a0, belah(2.8, 81), .32); C(a0, mesin(2.8, 82), .32); C(a0 + .62, saring(ledak(83, 1.2, .5), None, 700), .8, 0, .3, 'meriam pulau'); C(a0 + .80, erang(1.0, 84, 90), .34, 0, .05, 'menara berputar'); C(a0 + 1.72, denting(85, (420, 930, 1700), .07), .34); C(a0 + 1.95, ledak(86, 1.5), 1.25, 0, .2, 'meriam kapal'); C(a0 + 2.10, ledak(87, 1.2), .6, -.4, .3); C(a0 + 2.25, ledak(88, 1.2), .6, .4, .3)
# 4 sekoci menabrak pasir
a0 = kt('wait') - .12; alas(12.45, 14.96, .55, 90, 1.2); C(a0, mesin(1.3, 91), .55, 0, .05, 'mesin sekoci'); C(a0, belah(1.3, 92), .36); C(a0 + 1.25, gedebuk(93, 60, .25), 1.0, 0, .1, 'menabrak pasir'); C(a0 + 1.25, gemericik(1.0, 94, 40), .4); C(a0 + 1.27, plume(95, .8), .5); C(a0 + 1.80, gedebuk(96, 80, .18), 1.0, 0, .1, 'pintu jatuh'); C(a0 + 1.80, denting(97, (260, 610, 1200), .16), .42)
# 5 peta: Hawaii terbakar, tanggal berjalan, armada kecil sampai
a0 = kt('its') - .2; C(a0, kertas(100, .35), .26); C(a0, api(1.6, 106), .5, 0, .1, 'Hawaii terbakar'); C(a0, saring(angin(4.1, 104), None, 500), .3); C(a0 + .4, saring(ledak(105, 1., .7), None, 420), .5, 0, .4); [C(a0 + 1.31 + .51 * i, gedebuk(101 + i, 120, .05), .42, 0, .05, 'tanggal') for i in range(4)]; [C(a0 + 1.7 + .1 * i, denting(110 + i, (2500, 4100), .012), .12) for i in range(15)]
# 6 atol dari udara
a0 = kt('this') - .2; alas(19.08, 23.0, .55, 110, .8); C(a0, angin(3.9, 111, .6), .45); C(a0, saring(radial(3.9, 112, 58), None, 1300) * np.linspace(1, .25, N(3.9)), .60, 0, .1, 'pengebom lewat'); [C(a0 + 1.45 + .24 * i, saring(ledak(113 + i, 1., .7), None, 900), .55 + .03 * i, -.4 + .1 * i, .3, 'bom di pulau') for i in range(9)]
# 7 landasan dibom
C(23.41, saring(radial(2.4, 120, 62), None, 480), .45, 0, .2, 'pengebom di atas')
for i, (t, p, v) in enumerate(((23.62, .2, 1.15), (24.2, -.4, 1.05), (24.86, .4, 1.2), (25.4, -.5, 1.0))): bom(t, v, p, 121 + 5 * i, 1.5)
C(23.5, langkah(8, .23, 145), .24, .1); C(23.41, api(2.4, 146), .30, .5)
# 8 berlindung
alas(25.78, 28.15, .4, 150)
for i, (t, p, v) in enumerate(((25.98, -.3, 1.0), (26.75, .1, 1.4))): bom(t, v, p, 151 + 5 * i); C(t + .3, gemericik(1.1, 170 + i, 40), .26, -p)
# 9 satu kapal berbelok sampai memenuhi layar
a0 = kt('ships') - .2; alas(27.75, 31.05, .6, 180, 1.4); C(a0, belah(3.3, 181) * np.linspace(.4, 1.3, N(3.3)), .55, .1); C(a0, mesin(3.3, 182) * np.linspace(.4, 1.4, N(3.3)), .45, 0, .05, 'mesin kapal'); C(a0 + .5, erang(1.6, 183, 70), .26, .2); C(a0 + 1.0, ledak(184, 1.1), .6, .2, .3, 'meriam kapal'); C(a0 + 1.7, ledak(185, 1.1), .5, -.3, .3)
# 10 tangan perwira tertahan, lalu jatuh
alas(31.05, SLa := 35.50, .4, 200); bom(31.9, .85, .3, 201); bom(33.2, .8, -.4, 206); [C(32.4 + .55 * i, jantung(210 + i), .55 + .05 * i, 0, .06, 'jantung') for i in range(4)]; C(32.6, denting(212, (420, 930, 1700), .06), .26, -.1, .06, 'roda bidik')
C(kt('comes') + .02, saring(der(.25, 227), 500, 2600, 1) * np.hanning(N(.25)), .45, .2, .05, 'tangan diturunkan'); C(kt('comes') + .25, denting(228, (800, 1900, 3100), .04), .24)
# 12 tembakan pertama: meletus dengan kecepatan normal, lalu waktunya melambat dan semua menjauh
C(35.50, ledak(233, 1.5), 1.35, -.1, .22, 'MERIAM pertama'); C(35.50, gedebuk(229, 40, .4), .9, -.1); C(35.53, sobek(.22, 228), .20, .1)
C.redam(SLa + .22, .35, .4); d = 37.85 - SLa
C(SLa + .12, tutup(saring(der(d - .12, 230), 60, 300, 1) * lambat(d - .12, 231, 2, .4, 1), .25, .1), .24); C(35.78, tutup(saring(der(1.9, 234), 70, 420, 1) * np.exp(-T(1.9) * 1.0), .10, .25), .55, -.2, .3, 'api')
[C(t, jantung(232 + i), .8, 0, .1, 'jantung') for i, t in enumerate((36.05, 36.95))]; C(36.0, saring(lintas(236, 1.7, 5, 40, 46, .5), None, 600), .50, -.4, .3, 'peluru merayap'); C(37.35, tutup(saring(der(.5, 237), 300, 2400, 1) * np.linspace(0, 1, N(.5)) ** 3, .02, .01), .42, 0, .1, 'waktu kembali')
# 13 semua meriam: dentuman terbesar
for t, p, v, b in ((37.85, 0, 1.7, 240), (37.97, -.5, 1.15, 243), (38.12, .5, 1.1, 246), (38.38, -.3, .8, 249)): C(t, ledak(b, 1.8), v, p, .22, 'MERIAM'); C(t, gedebuk(b + 1, 40, .4), v * .7, p)
C(37.88, sobek(.25, 252), .22); C(38.2, denting(253, (310, 740, 1300, 2200), .22), .30, .2, .1, 'selongsong')
# 14 Hayate
alas(37.85, 43.77, .5, 260, 1.2)
for i, (t, p) in enumerate(((38.98, -.4), (39.3, .4), (39.55, .6), (40.7, -.6))): C(t, plume(261 + i, 1.0), .8, p, .15, 'peluru jatuh di air')
for t, p, b in ((39.75, -.2, 266), (40.32, .2, 269)): C(t, ledak(b, 1.2), 1.15, p, .18, 'Hayate kena'); C(t, sobek(.35, b + 1), .34, p); C(t + .05, kena(b + 2, 6), .4, p)
C(40.95, ledak(272, .8), .5); C.redam(41.02, .15, .5); C(41.18, ledak(273, 2.0), 1.75, 0, .25, 'HAYATE MELEDAK'); C(41.18, gedebuk(274, 36, .5), 1.2); C(41.30, ledak(275, 1.5), 1.0, .3, .2); C(41.38, ledak(276, 1.4), .9, -.3, .2); C(41.35, sobek(.8, 277), .4, .1); C(41.3, plume(278, 1.4), .8)
C(42.1, api(2.1, 279), .55, 0, .1, 'api'); C(42.2, erang(1.9, 280, 58, 1.4), .55, .2, .2, 'lambung tenggelam'); C(42.6, gemericik(1.6, 281, 46), .34, -.2)
# 15 armada berbalik, empat pesawat mengejar
a0 = kt('fleet', 1) - .2; alas(43.77, 47.54, .5, 290); C(a0, saring(mesin(3.7, 291), None, 400), .5); C(a0, sorak(1.6, 292, 24), .30, 0, .2, 'sorakan')
for i, p in enumerate((.4, -.4, .6, -.6)): lewat_(a0 + .98 + .17 * i, p, .75, 300 + i, 1.8, 120)
C(a0 + .9, saring(radial(2.85, 305, 84, kasar=.9), None, 1900), .40)
# 17 menukik, bom, Kisaragi
C(47.94, radial(.9, 310, 96, rpm=lambda u: 1 + .4 * u, kasar=.9), 1.1, 0, .05, 'menukik'); C(47.94, angin(.9, 311, .9), 1.0); C(47.98, saring(meriam(312, 7, .10), None, 2600), .34, .2, .3, 'tembakan kapal'); C(48.1, flak(313), .5, -.4); C(48.42, flak(314), .5, .5)
C(48.50, siul(.62, 315), .55, .1, .1, 'bom jatuh'); lewat_(48.85, .4, .6, 316, 1.4, 170); lewat_(50.15, .1, .8, 318, 1.3, 170); alas(48.62, 52.26, .5, 317, 1.2)
C(49.12, ledak(320, 1.4), 1.30, -.1, .2, 'bom kena'); C(49.12, sobek(.4, 321), .34); C(49.2, plume(322, .9), .6, -.2); C(49.5, api(1.4, 323), .55, 0); C(50.1, erang(.8, 324, 84), .28)
C.redam(50.70, .14, .5); C(50.85, ledak(325, 2.0), 1.75, 0, .25, 'KISARAGI MELEDAK'); C(50.85, gedebuk(326, 36, .5), 1.2); C(51.0, ledak(327, 1.5), .9, -.3, .2); C(51.0, plume(328, 1.4), .8, .1); C(51.3, api(1.0, 329), .5); C(51.3, erang(1.1, 330, 56, 1.4), .5, .1, .2)
# 18 laut kosong: tenang sebentar
a0 = kt('whole') - .25; b0 = kt('twelve') - .15; d = b0 - a0; alas(a0, b0, .75, 340); C(a0, langkah(8, .19, 339), .34, .1, .05, 'lari di pasir'); C(a0 + .5, sorak(d - .5, 341, 30), .62, 0, .1, 'sorakan'); C(a0, saring(mesin(2.4, 342), None, 260) * np.linspace(1, 0, N(2.4)), .5, 0, .2, 'kapal menjauh'); C(a0 + 1.6, camar(343), .12, .4, .3)
# 19 dua belas hari kemudian: pesawat lepas dari geladak satu per satu
a0 = b0; b0 = kt('this', 1) - .15; d = b0 - a0; alas(a0, b0, .6, 380, 1.4); C(a0, gedebuk(350, 42, .5), 1.0, 0, .2); C(a0, mesin(d, 381), .45); C(a0, belah(d, 382), .34, .2); C(a0, saring(radial(d, 383, 74, kasar=.8), None, 1300), .55)
for i in range(4): lewat_(a0 + .25 + .45 * i, (.4, -.4)[i % 2], .62, 351 + i, 1.4, 120)
# 20 pulau jatuh, tawanan
a0 = b0; C(a0, api(1.7, 390), .60, .3, .1, 'api'); bom(a0 + .15, .8, -.5, 394); bom(a0 + .50, 1.5, 0, 399, 1.8); C(a0 + .52, sobek(.4, 396), .4); C(a0 + .92, denting(392, (180, 430, 910), .30), .75, -.1, .2, 'laras jatuh'); C(a0 + .92, gedebuk(393, 55, .3), 1.0); C(a0 + 1.18, denting(397, (210, 480, 990), .20), .35)
a0 = kt('falls') + .25; b0 = kt('rescue') - .15; alas(a0, b0, .5, 400); C(a0, angin(b0 - a0, 391, .5), .5); C(a0 + .05, langkah(6, .23, 401), .46, .1, .08, 'langkah tawanan'); C(a0 + .15, langkah(4, .29, 402), .28, -.3)
# 21 kapal penolong, dipanggil pulang
a0 = b0; b0 = kt('would') - .2; d = b0 - a0; alas(a0, b0, .6, 410, 1.3); C(a0, mesin(d, 411), .45); C(a0, angin(d, 412, .5), .45); C(a0, belah(d, 413), .40); C(a0 + .9, erang(d - .9, 423, 62), .34, .1, .2, 'lambung berbelok')
alas(b0, TOTAL, .75, 420, 1.2); C(b0, saring(mesin(TOTAL - b0, 422), None, 260) * np.linspace(.8, .25, N(TOTAL - b0)), .7, 0, .1, 'mesin menjauh'); C(b0 + .5, langkah(3, .24, 424), .22)
C(kt('around') + .15, tutup(sum(nada(f, 1.3) / k for k, f in ((1, 98), (2, 147), (3, 196))) , .12, .7), .34, -.1, .3, 'peluit kapal jauh')
C.minggir(K, 13)
C.simpan(sys.argv[1])
