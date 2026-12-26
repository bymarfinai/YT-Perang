# 043 — tiap bunyi menempel ke kejadian di gambar. Waktu kejadian dibaca dari waktu.json (dicetak dari adegan: sudah jam NARATOR, gerak lambat sudah dihitung).
# Pakai (root repo): motion/tools/suara.sh 043-uss-johnston
import sys, os, json; D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(D + '/../../..'); sys.path.insert(0, R + '/motion/kit')
from suara import *
kt = kata(R + '/output/mf/043-uss-johnston/kata.js'); J = json.load(open(D + '/waktu.json')); A = J['adegan']; TOTAL = J['total']; C = Campur(TOTAL)
U = list(A); akhir = lambda n: A[U[U.index(n) + 1]] if n != U[-1] else TOTAL
def jauh(b, besar=1.): return saring(ledak(b, besar, .9), None, 900)                       # meriam raksasa di cakrawala: gemuruh, tanpa ketajaman
def datang(t, b, v=.3, p=0., d=.75): C(t - d, saring(lintas(b, d + .35, 9, 260, 150, d / (d + .35)), 200, 3400), v, p, .1, 'peluru datang')   # desau peluru besar yang jatuh
def tiang(t, b, s, v, p): C(t, plume(b, .55 + .22 * s), v, p, .22, 'tiang air'); C(t, gedebuk(b + 1, 44, .22), v * .75, p); C(t + .75, saring(der(1.3, b + 2), 700, 5200, 1) * turun(1.3, .5, .2), v * .16, p)
def kapal(n, v=1., b=0, f=None):                                                          # mesin turbin + haluan membelah air + angin, sepanjang adegan
    a, z = A[n], akhir(n); d = z - a + .12; x = mesin(d, b); C(a - .05, saring(x, None, f) if f else x, .32 * v, 0, .04); C(a, belah(d, b + 1) if not f else saring(belah(d, b + 1), None, f * 2), .20 * v); C(a, angin(d, b + 2, .35), .13 * v)
def hujan(n, v, b): C(A[n], saring(der(akhir(n) - A[n] + .1, b), 2600, 9000, 1) * lambat(akhir(n) - A[n] + .1, b + 1, 9, .7, 1), v)
# meriam musuh di cakrawala (offset sama dengan kilat() di adegan), bunyinya menyusul kilat
for n, L in dict(hook=(2.2, 3.3, 4.3), kabur=(.1, .6, 1.1, 1.8), kapten=(.2, 1.2, 1.8), balik=(.15, .7, 1.2), dekat=(.2, .55, 1.0, 1.5, 1.9, 2.3), gelap=(.5,), lagi=(.4, 1.1, 1.9)).items():
    for i, o in enumerate(L): C(A[n] + o + .06, jauh(int(A[n] * 7) + i, 1.4), .85 if n in ('dekat', 'hook') else .62, (-.4, .4, -.2, .3, 0, .2)[i], .3, 'meriam jauh')
# tiang air: tepat di waktu gambarnya
for i, (n, t, x, z, s) in enumerate(b for b in J['bom'] if b[0] != 'hujan' or b[1] > A['hujan'] - .3):
    dkt = {'hook': .52, 'balik': .30, 'maju': .95, 'hujan': 1.05, 'dekat': .8, 'kena': .85, 'kapten': .66}.get(n, .6); p = {'maju': .4, 'hujan': -.5}.get(n, (-.45 if i % 2 else .45)); dkt *= .45 if (n, i) == ("hook", 3) or (n == "balik" and t > A["balik"] + 1.4) else 1; datang(t, 300 + i, .30 * dkt, p); tiang(t, 340 + 3 * i, s, dkt, p)
# 1 hook: anjungan, laut kelabu, raksasa di cakrawala
C(0, erang(1.0, 699, 64, 1.3), .5, 0, .1, 'laras raksasa terangkat')
for i, o in enumerate((.98, 1.06, 1.14)): C(o, ledak(700 + i, 1.9), (1.45, .85, .85)[i], (0, -.35, .35)[i], .25, 'salvo raksasa'); i == 0 and C(o, gedebuk(710, 34, .5), 1.2, 0, .2)      # bidikan 1: tiga laras persis di depan kamera
kapal('hook', .9, 1); hujan('hook', .05, 4); C(kt('biggest') - .05, gedebuk(5, 38, .5), .8, 0, .25); C(kt('nineteen') - .05, gedebuk(6, 60, .16), .5); C(1.1, erang(1.6, 7, 58), .14, .4)
# 2 tabung torpedo berputar ke luar
kapal('tabung', .7, 11); C(A['tabung'], erang(1.5, 15, 118, 1.2), .34, -.2, .08, 'tabung berputar'); [C(A['tabung'] + .08 + .15 * i, denting(16 + i, (520, 1240, 2300), .02), .14, .2) for i in range(8)]; C(A['tabung'] + 1.25, gedebuk(31, 72, .14), .8, 0, .12, 'terkunci'); C(A['tabung'] + 1.0, angin(2.0, 33, .6), .30); C(A['tabung'] + 1.3, tutup(saring(der(1.8, 34), 300, 1500, 1) * np.linspace(1, .25, N(1.8)), .1, .6), .22, 0, .1, 'lingkaran melebar'); C(kt('six') - .08, gedebuk(35, 58, .2), .7); C(kt('six') - .08, denting(32, (330, 760, 1500), .2), .3)
# 3 semua kabur
C(A['kabur'], laut(akhir('kabur') - A['kabur'] + .1, 41, 1.5), .5); C(A['kabur'], mesin(akhir('kabur') - A['kabur'] + .1, 42), .5, .2); C(A['kabur'] + .25, dering(1.0, 43), .20, -.4, .3, 'bel bahaya'); C(A['kabur'] + 1.4, dering(.8, 43), .16, -.4, .3)
# 4 kapten memutar haluan
kapal('kapten', .9, 51); C(A['kapten'] + .1, erang(1.8, 54, 74, 1.4), .34, .1, .12, 'kemudi'); [C(A['kapten'] + .2 + .2 * i, denting(55 + i, (240, 610), .03), .13, -.1) for i in range(8)]; C(kt('turned') - .05, dering(.45, 64), .18, .4); C(A['kapten'] + .15, belah(1.9, 57), .55, -.3); C(A['kapten'] + .3, erang(1.6, 58, 48, 1.5), .36, .2, .15, 'lambung miring')
# 5 satu kapal berbalik
C(A['balik'], belah(akhir('balik') - A['balik'], 71), .62, -.2); C(A['balik'], mesin(akhir('balik') - A['balik'], 72, lambda u: .8 + .25 * u), .6); C(A['balik'], angin(akhir('balik') - A['balik'], 73, .5), .3); C(A['balik'], tutup(saring(mesin(1.7, 75), None, 700) * np.hanning(N(1.7)), .05, .1), .75, -.5, .1, 'kapal induk lewat berlawanan'); C(kt('straight') - .04, gedebuk(74, 48, .3), .75, 0, .2)
# 6 Samar
d = akhir('samar') - A['samar']; C(A['samar'], laut(d + .1, 81, 1.2), .50); C(A['samar'], saring(mesin(.95, 82), None, 700), .55, .3); C(A['samar'] + .02, belah(.8, 83), .5, .2); C(A['samar'] + .30, gedebuk(84, 48, .28), .8, .2, .1, 'lunas menyentuh pasir'); C(A['samar'] + .30, tutup(saring(der(.8, 85), 300, 2600, 1) * turun(.8, .3, .03)), .4, .2); C(A['samar'] + .62, erang(.45, 86, 150, 1.2), .35, .3); C(A['samar'] + 1.04, gedebuk(87, 70, .2), 1.0, .3, .12, 'pintu jatuh'); C(A['samar'] + 1.04, denting(88, (260, 610, 1150, 1900), .25), .5, .3); C(A['samar'] + 1.05, langkah(12, .2, 89), .5, .1); C(A['samar'] + 1.3, langkah(10, .22, 92), .4, -.2); C(A['samar'] + 1.9, camar(80), .10, -.5)
# 7 meja peta
C(A['peta'], saring(laut(akhir('peta') - A['peta'], 90), None, 260), .34); C(A['peta'], kertas(91, .4), .24); C(kt('big'), gedebuk(92, 90, .07), .4, .2); C(kt('got') - .1, tutup(saring(der(1.5, 93), 300, 1800, 1) * .5, .2, .4), .20, .5, .05, 'bidak digeser'); C(A['peta'] + .35, tutup(saring(der(1.9, 301), 250, 1500, 1) * .6, .3, .4), .26, .3, .05, 'tiga bidak bergeser'); C(kt('away', 2) + .1, gedebuk(302, 80, .08), .4, .3)
d = akhir('induk') - A['induk']; C(A['induk'], laut(d + .1, 94, 1.1), .46); C(A['induk'], angin(d, 95, .7), .24); C(A['induk'], saring(mesin(d, 96, lambda u: .8 + 0 * u), None, 300), .30, .2)
for i, (k, n) in enumerate((('handful', 0), ('ships', 0), ('all', 1), ('between', 0), ('them', 0))): C(kt(k, n) + .1, saring(erang(1.8, 97 + i, 40 - 2 * i, 1.4), None, 420), .42 + .06 * i, (-.4, .4, .5, -.5, 0)[i], .4, 'raksasa muncul'); C(kt(k, n) + .85, jauh(140 + i, 1.4), .7, (-.4, .4, .5, -.5, 0)[i], .3)
C(kt('landing') - .02, gedebuk(98, 52, .22), .5)
# 8 maju: angka jarak turun, tiap angka satu dentum
kapal('maju', 1.25, 101); C(A['maju'], laut(akhir('maju') - A['maju'], 104, 1.6), .45)
for w, b in (('fifteen', 105), ('twelve', 106), ('nine', 107), ('enough', 108)): C(kt(w) - .08, gedebuk(b, 50, .22), .72, 0, .15, 'angka')
C(A['maju'] + .85, plume(720, 1.5), .95, 0, .15, 'air menyapu haluan'); C(A['maju'] + 1.0, saring(der(1.5, 721), 700, 6000, 1) * turun(1.5, .55, .08), .42, .1)
# 9 hujan peluru: orang mengoper peluru
kapal('hujan', 1.15, 111); [C(A['hujan'] + .35 + 1.75 * i, belah(1.3, 115 + i), .45, (-.4, .4, -.3)[i]) for i in range(3)]; C(A['hujan'], angin(akhir('hujan') - A['hujan'], 119, .6), .2)
# 10 sudah dekat
kapal('dekat', .8, 141); C(A['dekat'] + .1, jantung(142), .45); C(A['dekat'] + 1.0, jantung(142), .5); C(kt('evans') - .1, jantung(142), .55)
# 11 sepuluh torpedo: lima di waktu biasa, lalu semua menjauh dan melambat
a, z = J['slow']; C(A['torpedo'], mesin(a - A['torpedo'] + .1, 151), .45); C(A['torpedo'], belah(a - A['torpedo'] + .1, 152), .35)
def lepas(b, k=1.): d = .8 / k; return tutup(norm(saring(der(d, b), 260 * k, 3200 * k, 1) * turun(d, .16 / k, .004) + .9 * nada(70 * k + 60 * k * np.exp(-T(d) * 18 * k)) * turun(d, .12 / k, .003)), .002, .1)
for i, t in enumerate(J['torpedo']):
    if t < a: C(t, lepas(153 + i), .95, .2, .14, 'torpedo lepas'); C(t, denting(163 + i, (300, 720, 1350), .08), .22)
    else: C(t, saring(lepas(153 + i, .42), None, 900), 1.05, -.2, .35, 'torpedo lepas (lambat)'); C(t + .03, saring(denting(173 + i, (150, 340, 610), .22), None, 1200), .30, .2, .4)
for i, t in enumerate(J['air']): C(t, plume(183 + i, .35), .34, .3, .2, 'masuk air') if t < a else C(t, saring(plume(183 + i, 1.1), None, 1500), .62, .3, .25, 'masuk air (lambat)')
C.redam(a + .02, .25, .5); C(a, tutup(saring(coklat(z - a, 190, 120), None, 160), .1, .06), .24); C(a + .1, tutup(saring(der(z - a - .1, 191), 90, 420, 1) * lambat(z - a - .1, 192, 2, .4, 1), .3, .1), .10); [C(a + .30 + .60 * i, jantung(193), .60 + .07 * i, 0, .08, 'jantung') for i in range(4)]
# 12 haluan penjelajah pecah: dentuman terbesar
t = z; C(t, ledak(201, 1.9), 1.55, 0, .25, 'DENTUMAN'); C(t, gedebuk(202, 36, .5), 1.2, 0, .1); C(t + .02, plume(203, 1.6), 1.0, -.2, .25); C(t + .10, sobek(1.1, 204), .60, -.2, .2, 'haluan sobek'); C(t + .35, erang(1.9, 205, 44, 1.8), .42, 0, .25); C(t + .55, ledak(206, 1.1), .85, .4, .2); C(t + .55, plume(207, 1.), .6, .4, .2)
C(t + .9, ledak(208, .8), .55, .3, .2); C(t + 1.35, plume(209, 1.4), .85, -.35, .25, 'haluan jatuh ke laut'); C(t + 1.7, ledak(210, .8), .5, .3, .2); C(t + .3, api(akhir('pecah') - t - .3, 211, 1.5), .40)
# 13 tabung kosong
kapal('habis', .55, 221); hujan('habis', .05, 224); C(A['habis'], desis(1.5, 225), .20); [C(A['habis'] + .2 + .42 * i, denting(226 + i, (190, 430, 800), .16), .13, .2, .2) for i in range(3)]; [C(A['habis'] + .45 + .12 * i, denting(232 + i, (210, 480, 900), .10), .34, (.4, -.4)[i], .5, 'tangan di bibir tabung') for i in range(2)]; C(kt('none') - .02, denting(231, (150, 360, 690, 1200), .5), .42, 0, .3, 'kosong')
# 14 dihantam tiga kali
kapal('kena', .8, 241)
for i, t in enumerate(J['kena']): datang(t, 250 + i, .5, .4, .6); C(t, ledak(254 + i, 1.45), 1.30, (.4, 0, -.4)[i], .2, 'KENA'); C(t, gedebuk(258 + i, 42, .3), .95); C(t + .04, sobek(.55, 262 + i), .42, (.4, 0, -.4)[i], .15); C(t + .12, kena(266 + i, 9), .45, (.5, .1, -.5)[i], .12, 'serpihan')
C(J['kena'][0], api(A['gelap'] - J['kena'][0], 271, 1.4), .35)
# 15 listrik mati
kapal('gelap', .6, 281, 600); m = J['mati']; C(A['gelap'], saring(api(akhir('gelap') - A['gelap'], 284), None, 1200), .30); C(m, denting(285, (900, 2100, 3600), .03), .40, 0, .1, 'putus'); [C(m + .10 * i + .02, denting(288 + i, (1500, 3300, 5200), .02), .34, (0, -.3, .3)[i], .05, 'lampu padam') for i in range(3)]; C(m, nada(np.linspace(180, 38, N(.9))) * turun(.9, .45, .005), .42, 0, .1, 'dengung turun'); C(m + .02, gedebuk(286, 54, .2), .6); C(m - .5, erang(1.1, 287, 52, 1.4), .22)
# 16 geladak belakang terbakar: selang, rantai peluru, teriakan perintah
d = akhir('luka') - A['luka']; C(A['luka'], saring(api(d + .1, 291, 1.6), None, 1800), .42, .3); C(A['luka'], saring(selang(d, 292), None, 2500), .12, .3); C(A['luka'], saring(mesin(d, 293), None, 600), .35); [C(A['luka'] + .02 + .28 * i, tutup(saring(der(.22, 294 + i), 900, 5200, 1) * np.hanning(N(.22))), .34, .2 * (-1) ** i, .02, 'kain dililit') for i in range(5)]; C(A['luka'] + 1.34, sobek(.16, 299), .10); C(A['luka'] + 1.36, tutup(saring(der(.12, 300), 700, 4200, 1) * turun(.12, .05)), .5, 0, .02, 'ditarik kencang'); C(A['luka'] + 1.75, gedebuk(301, 66, .16), .75, 0, .1)
# 17 berbalik menyerang lagi: haluannya menembus tembok asap
kapal('lagi', 1.25, 401); C(A['lagi'] + .3, belah(akhir('lagi') - A['lagi'] - .3, 402) * np.linspace(.3, 1.4, N(akhir('lagi') - A['lagi'] - .3)), .7, 0, .1, 'haluan menembus asap'); C(kt('back') - .04, gedebuk(403, 46, .3), .8, 0, .2); C(A['lagi'], api(akhir('lagi') - A['lagi'], 404, 1.4), .34)
C(A['lagi'] + 1.0, erang(1.5, 409, 52, 1.5), .42, .2, .15, 'lambung menghantam ombak'); C(A['lagi'] + 1.9, plume(410, 1.3), .85, 0, .15, 'ombak haluan pecah di depan kamera')
# 18 peta: armada bayangan
d = akhir('hantu') - A['hantu']; C(A['hantu'], laut(d + .1, 420, .9), .34); C(A['hantu'], gemericik(d, 421, 14), .26, .1); C(A['hantu'], angin(d, 422, .5), .20); C(A['hantu'], saring(mesin(d, 423, lambda u: .7 + 0 * u), None, 260), .34)
C(kt('works') - .03, gedebuk(424, 58, .2), .5); [C(A['hantu'] + a, saring(plume(425 + i, 1.1), None, 1400), .40, [-.4, .4, -.3, .3][i], .3, 'salvo dan tiang air') for i, a in enumerate([1.0, 2.0, 3.1])]
C(kt('found') - .3, erang(2.2, 429, 40, 1.5), .42, 0, .3, 'kapal bayangan membesar'); [C(kt('main') - .15 + .22 * i, gedebuk(430 + i, 60 - 7 * i, .16), .44 + .06 * i, -.3 + .3 * i, .15) for i in range(3)]
# 19 seluruh armada berputar pulang
d = akhir('mundur') - A['mundur']; C(A['mundur'], belah(d, 431), .55); C(A['mundur'], mesin(d, 432, lambda u: .75 + 0 * u), .7); C(A['mundur'], erang(d, 433, 38, 1.5), .34, .2, .25); C(A['mundur'], laut(d, 434, 1.6), .4); C(kt('off') - .03, gedebuk(435, 46, .3), .7, 0, .2)
# 20 rakit: tenang; kapal mengerang lalu hilang
d = akhir('rakit') - A['rakit']; C(A['rakit'], laut(d + .1, 441, .9), .42); C(A['rakit'], gemericik(d, 442, 9), .15, -.2); C(kt('sinks') - .5, saring(erang(2.4, 443, 36, 1.8), None, 700), .42, .2, .4, 'kapal tenggelam'); C(kt('sinks') + .5, saring(plume(444, 1.2), None, 900), .34, .2, .4); C(A['rakit'] + .3, angin(d - .3, 445, .5), .16)
# 21 raksasa itu yang pergi
d = TOTAL - A['tutup']; C(A['tutup'], laut(d, 451, 1.2), .50); C(A['tutup'], saring(mesin(d, 452, lambda u: .7 + 0 * u), None, 420) * np.linspace(1, .25, N(d)), .8); C(A['tutup'], angin(d, 453, .7), .22); C(kt('biggest', 1) - .05, gedebuk(454, 38, .5), .75, 0, .25); C(kt('turned', 1) - .04, gedebuk(455, 46, .3), .6, 0, .2); C(kt('away', 3) + .75, saring(erang(2.2, 456, 40, 1.4), None, 500), .26, 0, .5); C(A['tutup'] + .4, erang(3.0, 457, 36, 1.5), .45, .2, .4, 'lambung raksasa memutar'); C(A['tutup'] + .2, belah(4.2, 458), .30, .1)
C.minggir(R + '/output/mf/043-uss-johnston/kata.js', 11)
C.simpan(sys.argv[1])
