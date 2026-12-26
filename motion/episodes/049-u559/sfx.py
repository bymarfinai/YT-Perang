# 049 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (ADEGAN, SL, ledakan di 'buru').
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/049-u559/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
import json; KF = R + '/output/mf/049-u559/kata.js'; kt = kata(KF); AKHIR = [k for k in json.loads(open(KF).read().split('window.KATA=')[1].rstrip().rstrip(';'))][-1]['t0']; TOTAL = AKHIR + 4.2; C = Campur(TOTAL)
lompat, naik, apung, buru, muncul, laci, sandi, ambil, oper, kantin = kt('crew') - .3, kt('waters') - .3, kt('nobody') - .15, kt('october') - .35, kt('finally') - .15, kt('somewhere') - .3, kt('havent') - .55, kt('tony') - .3, kt('hand') - .3, kt('works') - .25
trip1, trip2, trip3, SLa, jatuh, tenggelam, bawah, kepala, buku, meja, tutup_ = kt('thats') - .15, kt('two') - .15, kt('higher', 1) - .12, kt('three') + .28, kt('theyre') - .18, kt('sinks') - .3, kt('brown', 1) - .15, kt('free') - .30, kt('saved') - .22, kt('codebreakers') - .35, kt('only') - .3
def ruang(a, z, v, b, deras=.5):   # di dalam kapal selam: air tercurah dari tangga dan pipa, lambung mengerang, tetesan
    v *= .58; d = z - a + .08; C(a - .04, selang(d, b), v * (.45 + .75 * deras), .25, .22); C(a, saring(selang(d, b + 1), None, 700), v * (.6 + deras), -.2, .15); C(a, gemericik(d, b + 2, 26 + 40 * deras), v * .55, -.35, .3); C(a, coklat(d, b + 3, 120), v * .16)
def malam(a, z, v, b, besar=1.): v *= .75; C(a - .04, laut(z - a + .08, b, besar), v); C(a, angin(z - a, b + 1, .3), v * .35)
def erangan(t, d, b, f, v, p=0.): C(t, erang(d, b, f, 1.3), v, p, .35, 'lambung mengerang')
def dayung(a, z, b, v, jeda=1.0):
    t = a
    while t < z - .25: C(t, saring(gemericik(.5, b, 60), 250, 4500), v, .3 if b % 2 else -.3, .1); C(t + .1, erang(.35, b + 1, 210, .8), v * .30, .1, .1); t += jeda; b += 3
# 1 ruang kendali: laci dibuka, air dan kertas
ruang(0, lompat, .62, 10, .35); C(.02, ledak(9, 1.1, .5), .55, .2, .3, 'dentum jauh'); erangan(.15, 2.2, 14, 58, .55); C(kt('inside') + .1, saring(erang(.45, 15, 260, 1.), 200), .42, .25, .15, 'laci digeser'); C(1.75, denting(16, (420, 980, 1900), .07), .34, .25, .2, 'laci mentok'); [C(t, kertas(17 + i, .3), .30, .2, .1) for i, t in enumerate((2.3, 3.1, 3.7, 4.6))]; erangan(3.7, 1.6, 21, 49, .5, -.3); C(4.45, gedebuk(22, 48, .22), .5, -.2, .35)
C(-.04, tutup(selang(2.4, 24), .02, .9), .62, 0, .15, 'air dari palka'); [C(t, gemericik(.5, 25 + i, 80), .34, (-1) ** i * .3, .1, 'air bergolak') for i, t in enumerate((2.5, 3.3, 4.1))]
z = kt('books') - .06; C(z - .06, saring(erang(.24, 26, 300, 1.), 220), .5, .15, .1, 'laci menyentak'); C(z + .10, gedebuk(27, 74, .10), .75, .15, .2, 'laci terbuka'); C(z + .11, denting(28, (420, 980, 1900), .09), .42, .2, .2)
# 2 awaknya melompat; lampu sorot; tali jaring
malam(lompat, naik, .8, 30, 1.2); C(lompat + .05, mesin(naik - lompat, 32), .42, -.3); [C(t, plume(33 + i, .25), v, p, .15, 'ceburan') for i, (t, v, p) in enumerate(((lompat + 1.06, .95, .1), (lompat + 1.44, .70, .4)))]; C(lompat + .3, corong(1.3, 37), .12, -.4, .2)
# 3 air tercurah; roda katup diputar
ruang(naik, apung, .85, 40, .8); [C(t, saring(erang(.42, 44 + i, 330, 1.), 180), .36, -.35, .15, 'roda katup') for i, t in enumerate((naik + .15, naik + .75, naik + 1.25))]; C(naik + .66, denting(48, (520, 1240, 2100), .16), .60, -.3, .2, 'pipa pecah'); C(naik + .68, selang(apung - naik - .68, 49) * np.geomspace(1.3, .6, N(apung - naik - .68)), .80, -.35, .12, 'semburan pipa'); C(naik + .68, gedebuk(46, 80, .10), .6, -.3, .1); erangan(naik + .3, 1.2, 47, 62, .5)
# 4 sekoci menempel di lambung
malam(apung, buru, .85, 50, 1.2); dayung(apung + .2, buru, 52, .42); C(apung + .8, gedebuk(60, 72, .14), .5, .2, .2, 'sekoci membentur lambung'); C(apung + 2.0, gedebuk(61, 66, .14), .42, .2, .2); erangan(apung + .6, 2., 62, 52, .5, .3)
# 5 perburuan: tong bom bergulir, tiga semburan raksasa
C(buru - .04, belah(muncul - buru + .1, 70), .62, .2); C(buru, mesin(muncul - buru, 71), .55, -.1); C(buru, angin(muncul - buru, 72, .4), .4)
for i, t in enumerate((1.7, 3.25, 4.95)): C(buru + t, plume(74 + i, 1.8), 1.35, (-.1, -.3, .1)[i], .25, 'bom laut'); C(buru + t, ledak(78 + i, 1.35), .85, 0, .25); C(buru + t + .02, gedebuk(82 + i, 40, .35), .9)
[C(buru + t, saring(coklat(.8, 86 + i, 320) * lambat(.8, 87 + i, 14, .3, 1), 60), .62, -.2, .1, 'tong bergulir') for i, t in enumerate((.35, 1.7, 3.2))]; [C(buru + t + 1.75, plume(90 + i, .3), .5, -.2, .1, 'tong masuk air') for i, t in enumerate((.35, 1.7, 3.2))]
a, z = kt('16') - 1.5, kt('16') + .02; [C(a + (z - a) * (i / 16) ** .7, denting(95, (2400, 4100), .012), .09 + .006 * i, .2, .03, 'jam') for i in range(17)]; C(z, gedebuk(96, 58, .2), .5)
[C(buru + t, denting(97 + i, (1420, 1480), .5), .13, .4, .5, 'asdic') for i, t in enumerate((.6, 2.7, 4.4, 6.6))]
# 6 haluan menembus permukaan
malam(muncul, laci, .9, 100, 1.4); C(muncul + .05, plume(102, 1.5), 1.1, -.2, .25, 'haluan menembus air'); C(muncul + .1, selang(1.9, 103), .95, -.2, .15); erangan(muncul + .1, 1.7, 104, 44, .9, -.2); C(kt('up') - .02, gedebuk(105, 38, .4), .9, 0, .3)
# 7 laci berisi buku, halaman sandi luntur
ruang(laci, sandi, .75, 110, .45); C(laci + .25, erang(.5, 112, 250, 1.), .36, .2, .15, 'laci'); C(kt('code') - .05, gedebuk(113, 105, .06), .42, .2, .2); C(kt('code') + .4, kertas(114, .3), .3, .2); erangan(laci + 1.3, 1.4, 115, 56, .5, -.3)
ruang(sandi, ambil, .55, 120, .3); [C(t, kertas(122 + i, .34), .34, (-1) ** i * .2, .1, 'halaman') for i, t in enumerate((sandi + .35, sandi + 1.3, sandi + 2.5, sandi + 3.5))]; [C(t - .01, denting(330 + i, (1150, 2300), .03), .30, (-1) ** i * .15, .2, 'tetes di halaman') for i, t in enumerate((kt('havent') + .02, kt('able') - .1, kt('read'), kt('read') + .28, kt('read') + .62, kt('read') + 1.0))]; C(ambil - .62, gedebuk(340, 92, .07), .62, .1, .12, 'buku ditutup'); C(ambil - .45, kertas(341, .3), .30, 0, .1); z = kt('10') + .02; [C(z - 1.1 + .11 * i, denting(127, (2400, 4100), .012), .10 + .006 * i, .2, .03, 'jam') for i in range(11)]; C(z, gedebuk(128, 58, .2), .5); erangan(sandi + 2.7, 1.5, 129, 47, .55, .3)
# 8 Fasson dan Grazier mengambil buku, lalu mengoper ke atas
ruang(ambil, oper, .85, 130, .6); [C(t, gedebuk(134 + i, 100, .06), .40, .15, .15, 'buku ditumpuk') for i, t in enumerate((ambil + .5, ambil + 1.4, ambil + 2.4, ambil + 3.3))]; [C(t, gemericik(.6, 138 + i, 70), .55, -.2, .15, 'langkah di air') for i, t in enumerate((ambil + .2, ambil + 1.1, ambil + 2.0, ambil + 3.0, ambil + 3.8))]; erangan(ambil + 1.6, 1.8, 144, 52, .6)
ruang(oper, kantin, .9, 150, .8); [C(t, denting(152 + i, (310, 720, 1330), .09), .32, .1, .3, 'anak tangga') for i, t in enumerate((oper + .2, oper + .75, oper + 1.3, oper + 1.8))]; C(kt('tommy') - .1, gedebuk(157, 96, .06), .4, .1, .2)
# 9 kantin kapal: hangat dan tenang di antara dua ribut; cangkir digeser, diangkat, ditiup
d = trip1 - kantin; C(kantin - .03, saring(mesin(d + .06, 160), None, 420), .62); C(kantin, saring(coklat(d, 161, 160), None, 260), .22); [C(kantin + t, saring(erang(.34, 162 + i, 520, .8), 400, 5000), .26, p, .08, 'cangkir digeser') for i, (t, p) in enumerate(((.10, -.2), (.34, .2)))]
[C(kantin + t, denting(164 + i, f, .06), v, p, .12, 'cangkir') for i, (t, f, v, p) in enumerate(((.72, (1250, 2700, 4300), .30, -.2), (1.06, (1380, 2950, 4600), .22, -.3), (1.30, (1180, 2600, 4100), .22, .3)))]; C(kantin + .55, erang(1.3, 168, 150, .7), .16, .5, .3, 'lampu kabin berayun')
# 10 tiga kali naik turun: air makin tinggi, makin deras, dentum hitungan makin berat
for i, (a, z) in enumerate(((trip1, trip2), (trip2, trip3), (trip3, SLa))):
    ruang(a, z, .85 + .12 * i, 170 + 10 * i, .5 + .2 * i); C(a + .12, gedebuk(175 + 10 * i, 60 - 7 * i, .22 + .05 * i), .55 + .15 * i, 0, .3, 'trip'); erangan(a + .1, max(.6, z - a), 176 + 10 * i, 60 - 6 * i, .6 + .1 * i, (-1) ** i * .3); C(a + .3, denting(177 + 10 * i, (310, 720, 1330), .09), .34, .1, .3); C(a + .45, plume(178 + 10 * i, .22), .22, -.3, .2)
# 11 gerak lambat: semua menjauh, tinggal jantung, air yang berat, dan bundel berpindah tangan
C.redam(SLa - .05, .2, .5); d = jatuh - SLa + .04; C(SLa, tutup(saring(coklat(d, 200, 120), None, 150), .05, .1), .55); C(SLa, tutup(saring(selang(d, 201), 80, 420, 1) * lambat(d, 202, 2, .4, 1), .2, .15), .55, 0, .4); [C(SLa + .22 + .62 * i, jantung(203), .80 + .06 * i, 0, .08, 'jantung') for i in range(3)]; C(SLa + .1, erang(d - .2, 204, 30, 1.), .55, 0, .5); C(SLa + .95, kertas(205, .5), .22, .1, .3, 'bundel berpindah')
# 12 waktu kembali normal: sekat jebol, DENTUMAN terbesar
C(jatuh, ledak(210, 1.8), 1.5, 0, .25, 'DENTUMAN'); C(jatuh, gedebuk(211, 38, .45), 1.1); C(jatuh, sobek(.7, 212), .55, -.3, .25, 'sekat sobek'); C(jatuh, plume(213, 1.6), 1.1, -.1, .2)
z = tenggelam; C(jatuh, selang(z - jatuh + .1, 214) * np.geomspace(1.3, .20, N(z - jatuh + .1)), 1.2, -.2, .2); C(jatuh, saring(selang(z - jatuh + .1, 215), None, 600), 1.0, .2, .1); erangan(jatuh + .5, z - jatuh - .4, 216, 40, 1.1, .3); [C(jatuh + t, denting(217 + i, (240, 560, 990, 1700), .16), .5, p, .35, 'baut putus') for i, (t, p) in enumerate(((.35, .5), (.8, -.5), (1.35, .4), (1.95, -.2)))]; [C(jatuh + t, kaca(222 + i, .7), .28, p, .25, 'lampu pecah') for i, (t, p) in enumerate(((1.0, .4), (1.7, -.4)))]
# 13 kapal selam turun seperti batu
malam(tenggelam, bawah, .95, 230, 1.4); C(tenggelam, saring(selang(2.6, 232), None, 1600) * np.linspace(1.1, .3, N(2.6)), .9, 0, .2, 'air menutup'); erangan(tenggelam + .1, 2.4, 233, 36, .6); C(tenggelam + .25, plume(234, 1.3), .6, 0, .3); C(tenggelam + 2.6, gedebuk(235, 34, .5), .5, 0, .45, 'dalam'); C(tenggelam + 1.9, gemericik(1.9, 236, 60), .4, 0, .2)
# 14 di bawah air: semua teredam, gelembung, tendangan
d = kepala - bawah; C(bawah - .04, tutup(saring(coklat(d + .1, 240, 160), None, 200), .05, .08), .75); C(bawah, tutup(saring(gemericik(d, 241, 90), None, 900), .1, .08), 1.1, 0, .4, 'gelembung'); erangan(bawah + .2, 2.0, 242, 32, .9); [C(bawah + .35 + .72 * i, jantung(243), .75 + .08 * i, 0, .1, 'jantung') for i in range(3)]; C(kt('kicks') - .02, saring(plume(246, .5), None, 700), .9, 0, .2, 'tendangan')
# 15 kepala menembus permukaan
malam(kepala, buku, .9, 250, 1.2); C(kepala + .26, plume(252, .7), 1.2, 0, .15, 'kepala menembus air'); C(kepala + .26, gemericik(.7, 253, 110), .9, 0, .1)
C(kepala + .60, gedebuk(256, 90, .08), .5, .1, .1, 'dicengkeram'); C(kepala + .42, saring(sobek(.30, 257), 500, 2600), .16, 0, .15, 'napas')
# 16 bundel selamat; laut menutup
malam(buku, meja, .9, 260, 1.1); C(kt('books') - .05, gedebuk(262, 84, .08), .5, 0, .15); dayung(buku + .3, meja, 263, .34)
# 17 meja pemecah sandi: jam dinding, pensil per huruf
d = tutup_ - meja; C(meja, saring(coklat(d, 270, 180), None, 220), .16); [C(meja + .2 + .5 * i, denting(271, (1500, 2900), .014), .13, -.4, .15, 'jam dinding') for i in range(int(d / .5))]; [C(meja + (i + 1) / 3.1, saring(der(.13, 272 + i), 1800, 6000) * lambat(.13, 273 + i, 40, .2, 1), .34, .15, .05, 'pensil') for i in range(12) if (i + 1) / 3.1 < d]; C(meja + .3, kertas(290, .3), .28, .2)
# 18 fajar: laut tenang, mesin jauh, angin; berakhir dengan satu dentang jauh sesudah kalimat terakhir
d = TOTAL - tutup_; C(tutup_ - .04, laut(d, 300, .9) * np.linspace(1, .8, N(d)), .8); C(tutup_, angin(d, 301, .7), .6); C(tutup_, saring(mesin(d, 302), None, 260), .55); [C(tutup_ + t, camar(303 + i), .10, p, .4) for i, (t, p) in enumerate(((1.6, .5), (5.9, -.4)))]; C(kt('16', 1) + .02, gedebuk(306, 52, .25), .55, 0, .3); C(AKHIR + 1.0, denting(307, (330, 662, 1010), 1.0), .42, 0, .6, 'lonceng kapal'); C(AKHIR + 1.02, gedebuk(308, 44, .35), .5, 0, .3)
C.minggir(KF, 13); C.simpan(sys.argv[1])
