# 050 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (W0, SL, cTEN, cFIVE, cKel, tDSR, tG0, tL24, tL25).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/050-uss-tang/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/050-uss-tang/kata.js'; kt = kata(K); TOTAL = kt('back', 2) + 4.0; C = Campur(TOTAL); ALAS = .38   # ALAS: kekuatan bunyi latar (air, mesin) di bawah narator
anj, atas, cina, tang, msn, ekor, hit = kt('its', 1) - .15, kt('and', 1) - .1, kt('its', 2) - .15, kt('this') - .12, kt('captain') - .22, kt('and', 2) - .1, kt('fifteen') - .15
TEN, FIVE, SLa, SLb = kt('ten') - .10, kt('five') - .10, kt('five') + .45, kt('it') - .09
air, turun_, ruang, api_, alat, lub, kel, naik = kt('men') - .3, kt('goes') - .55, kt('now') - .3, kt('theres', 1) - .12, kt('so', 1) - .15, kt('go') - .55, kt('few') - .18, kt('thirteen') - .15
pagi, semb, taw, akhir, DSR = kt('only', 1) - .1, kt('out', 3) - .12, kt('okanes') - .15, kt('shed') - .15, kt('feet'); W0 = .55; BUR = kt('everything') + .45
tG0 = kt('fired', 1) - .05; tG1 = kt('on', 2) + .1; tL24 = kt('and', 10) - .05; tL25 = kt('back', 2) + .15
def dengung(d, b, f=240., naik=0.):                      # motor listrik torpedo: dengung bernada + desis baling-baling
    t = T(d); u = t / d; g = f * (1 + naik * u); return tutup(norm(sum(nada(g * k * (1 + .004 * lambat(d, b + k, 6))) / k for k in (1, 2, 3, 5)) * .5 + saring(der(d, b), 500, 2600, 1) * lambat(d, b + 9, 28, .3, 1) * .8), .1, .1)
def dalamair(d, b, v=1.): return tutup(coklat(d, b, 160) * .25 * v + saring(der(d, b + 1), 120, 520, 1) * lambat(d, b + 2, 1.5, .3, 1) * .5 * v, .06, .1) * ALAS
def gelembung(d, b, n=30): x = np.zeros(N(d)); q = rg(b); [x.__setitem__(slice(i, i + len(w)), x[i:i + len(w)] + w) for i, w in ((int(q.integers(0, max(1, N(d) - N(.12)))), nada(f * (1 + .5 * T(.1) / .1)) * turun(.1, .03) * q.uniform(.2, 1)) for f in q.uniform(260, 1100, int(n * d)))]; return tutup(norm(x), .03, .1)
def napas(b): d = 1.5; t = T(d); return norm(saring(der(d, b), 380, 2100, 1) * (np.exp(-((t - .35) / .20) ** 2) + .8 * np.exp(-((t - 1.05) / .22) ** 2)))
def diesel(a, z, v, b, k=1.): C(a - .05, mesin(z - a + .12, b, lambda u: k * np.ones_like(u)), v * ALAS, 0, .05)
# 1 torpedo keluar dari tabung, dengungnya menjauh lalu memutar
C(0, dalamair(anj, 1), .75); C(W0 - .12, gedebuk(2, 46, .3), .8, 0, .2, 'tabung'); C(W0 - .05, saring(der(1.3, 3), 180, 2600, 1) * turun(1.3, .32, .02), .8, 0, .15, 'udara'); C(W0, gelembung(2.6, 4, 60), .6)
C(W0 + .1, dengung(anj - W0 - .1, 5, 250, -.12) * np.linspace(1, .45, N(anj - W0 - .1)), .5, .1, .1, 'dengung'); C(kt('turning') - .15, erang(1.1, 6, 95, 1.), .28, .4)
# 2 anjungan
diesel(anj, atas, .75, 10); C(anj, laut(atas - anj, 11, 1.3), .33); C(anj, gedebuk(12, 52, .2), .8); C(anj + .2, langkah(5, .20, 13), .4, -.4); C(anj + .1, dengung(atas - anj - .1, 14, 210, .15) * np.linspace(.3, 1, N(atas - anj - .1)), .28, .5); C(kt('straight') - .05, jantung(15), .6)
# 3 dari atas: dua puluh detik
C(atas, dalamair(cina - atas, 20), .6); C(atas, dengung(cina - atas, 21, 200, .3) * np.linspace(.4, 1, N(cina - atas)), .42, .5, .1, 'mendekat'); C(kt('twenty') - .05, gedebuk(22, 44, .35), 1.0, 0, .2)
[C(kt('twenty') - .05 + i, denting(23 + i, (2300, 4100), .014), .30, (-1) ** i * .2, .06, 'detak') for i in range(int(cina - kt('twenty')) + 1)]
# 4 laut malam; kapal lawan terbakar jauh
C(cina, laut(msn - cina, 30, 1.6), .41); C(cina, api(tang - cina, 31), .35, -.3); [C(cina + t, ledak(32 + i, .9, .85), v, p, .4, 'dentum jauh') for i, (t, v, p) in enumerate(((.15, .75, -.3), (1.25, .5, .1), (2.55, .65, -.4)))]
# 5 Tang
diesel(tang, msn, 1.0, 40, .9); C(tang, belah(msn - tang, 41), .65); C(tang + .6, denting(42, (420, 900, 1700), .07), .25, .4); C(kt('best') - .1, langkah(6, .28, 43), .28, .3)
# 6 semua tenaga
C(msn, laut(ekor - msn, 50, 1.4), .25); diesel(msn, kt('calls'), .8, 51, .8); a = kt('calls'); [C(a - .1 + .17 * i, denting(52 + i, (1650, 2480, 3900), .16), .5, .2, .12, 'lonceng') for i in range(4)]
C(a, mesin(TEN - a, 56, lambda u: .8 + .5 * np.clip(u * 1.6, 0, 1)), .85, 0, .05, 'meraung'); C(BUR, belah(ekor - BUR, 57), .6, 0, .1); C(BUR, gemericik(ekor - BUR, 58, 60), .6)
# 7 buritan mengayun
C(ekor, belah(hit - ekor, 60), .6); C(ekor + .2, erang(1.7, 61, 62, 1.3), .5, -.2); C(ekor, dengung(hit - ekor, 62, 230, .25) * np.linspace(.3, 1, N(hit - ekor)), .55, .6, .1, 'mendekat')
# 8 hitungan: detak makin rapat
C(hit, laut(TEN - hit, 70, 1.5), .28); C(hit + .1, gedebuk(71, 46, .3), 1.0, 0, .2); C(TEN, gedebuk(72, 46, .3), 1.1, 0, .2); C(FIVE, gedebuk(73, 42, .35), 1.25, 0, .2)
t, i = hit + .1, 0
while t < SLa: C(t, denting(74 + i, (2300, 4100), .014), .42, (-1) ** i * .25, .06, 'detak'); t += .30 - .15 * (t - hit) / (SLa - hit); i += 1
C(TEN, dalamair(SLa - TEN, 90), .8); C(TEN, dengung(SLa - TEN, 91, 300, .2) * np.linspace(.6, 1.1, N(SLa - TEN)), .85, .2, .1, 'torpedo'); C(TEN, saring(mesin(SLa - TEN, 92, lambda u: 1.2 + 0 * u), None, 420), 1.0, -.3); C(TEN, gelembung(SLa - TEN, 93, 50), .5)
#   gerak lambat: tinggal dengung berat yang turun nadanya dan detak jantung
d = SLb - SLa; C(SLa - .05, tutup(saring(dengung(d, 95, 95, -.35), None, 700), .15, .08), .7, 0, .2); C(SLa, dalamair(d, 96, 1.2), .7); [C(SLa + .15 + .56 * i, jantung(97), .9 + .1 * i, 0, .08, 'jantung') for i in range(4)]
# 9 KENA: dentuman terbesar
C.redam(SLb - .16, .15, .15); C(SLb, ledak(100, 2.0), 1.9, 0, .25, 'DENTUMAN'); C(SLb, gedebuk(101, 36, .6), 1.6); C(SLb, plume(102, 1.7), 1.15, .1, .2, 'tiang air'); C(SLb + .04, sobek(1.0, 103), .7, .3, .15); C(SLb + .35, erang(1.6, 104, 58, 1.6), .6)
C(SLb + .5, gemericik(air - SLb - .4, 105, 80), .7); [C(SLb + .5 + .23 * i, plume(106 + i, .3), .28, (-1) ** i * .5, .15) for i in range(5)]
# 10 di air
C(air, laut(turun_ - air, 110, 1.5), .41); C(air, api(turun_ - air, 111), .7, -.3); C(air + .1, gemericik(turun_ - air - .1, 112, 40), .5, .3); C(air + .5, erang(1.6, 113, 52, 1.4), .7, -.3); C(air + .2, ledak(114, .8, .7), .5, -.3, .3)
# 11 turun ke dasar
C(turun_, dalamair(ruang - turun_, 120, 1.3), .95); C(turun_, gelembung(ruang - turun_, 121, 80), .7); [C(turun_ + .1 + .75 * i, erang(1.5, 122 + i, 46 + 9 * i, 1.6), .75, (-.4, .4, -.2)[i], .2, 'besi mengerang') for i in range(3)]
C(DSR, gedebuk(126, 34, .6), 1.6, 0, .25, 'DASAR'); C(DSR, ledak(127, 1.0, .7), .8, 0, .2); C(DSR + .1, sobek(.8, 128), .35, .3)
# 12–14 ruang torpedo
def dalam_(a, z, b, v=1.): C(a, coklat(z - a, b, 130) * .05, v); [C(a + .4 + 1.35 * i, erang(1.3, b + 3 + i, 55 + 13 * (i % 3), 1.2), .40 * v, (-1) ** i * .4, .25, 'lambung') for i in range(int((z - a - .6) / 1.35))]; [C(a + .3 + .62 * i, denting(b + 20 + i, (1500, 2700), .025), .16 * v, .4, .2, 'tetes') for i in range(int((z - a - .4) / .62))]
dalam_(ruang, api_, 130); C(ruang + .5, gedebuk(150, 48, .4), 1.1, 0, .25, 'guncang'); C(ruang + .5, denting(151, (300, 640, 1500), .25), .4, .3); C(ruang + .55, kaca(152, .5), .25, -.3); C(ruang + 1.4, napas(153), .25, -.2)
C(api_, saring(api(alat - api_, 160, 1.4), None, 1500), .75, -.2, .1, 'api di balik pintu'); C(api_ + .7, gedebuk(161, 55, .3), 1.0, 0, .2); C(api_ + .1, desis(alat - api_ - .1, 162), .30, -.3); dalam_(api_, alat, 165, .8)
dalam_(alat, lub, 190); C(alat, saring(api(lub - alat, 191), None, 700), .5, -.2); [C(alat + .2 + 1.5 * i, napas(192 + i), .55, (-1) ** i * .25, .1, 'napas') for i in range(int((lub - alat - .2) / 1.5))]; C(alat + .15, denting(200, (700, 1600, 2900), .04), .3); C(kt('bag') - .1, gedebuk(201, 90, .06), .4)
# 15–16 lubang keluar, naik
C(lub, saring(der(kel - lub, 210), 200, 3200, 1) * lambat(kel - lub, 211, 14, .6, 1) * np.linspace(.6, 1, N(kel - lub)), .55, 0, .15, 'air mengisi'); C(lub, gemericik(kel - lub, 212, 70), .8); C(lub + .1, denting(213, (300, 700, 1400), .2), .5); C(kel - .25, gedebuk(214, 56, .2), .9, 0, .2, 'tutup dibuka')
C(kel, dalamair(pagi - kel, 220, 1.1), .8); C(kel, gelembung(pagi - kel, 221, 95), .9, 0, .1, 'gelembung'); [C(t, napas(222 + i), .3, (-1) ** i * .3) for i, t in enumerate((kel + .3, naik - .1))]
# 17 pagi
C(pagi - .05, laut(taw - pagi, 230, 1.5), .41); C(pagi - .05, plume(231, .5), .5); C(pagi, gemericik(semb - pagi, 232, 34), .5); C(pagi + .1, saring(mesin(semb - pagi, 233, lambda u: .5 + .3 * u), None, 380), .8, .4, .1, 'kapal mendekat'); C(pagi + .8, camar(234), .14, -.4, .3)
# 18 jala
C(semb, saring(mesin(taw - semb, 240, lambda u: .5 + 0 * u), None, 420), .8); C(semb, gemericik(taw - semb, 241, 46), .6); [C(semb + .25 + .42 * i, erang(.35, 242 + i, 180 + 20 * (i % 3), 1.), .22, (-1) ** i * .3, .08, 'tali') for i in range(6)]; C(kt('nine') - .05, gedebuk(250, 42, .4), 1.1, 0, .25)
# 19 tawanan
C(taw, angin(akhir - taw + .1, 260, .5), .8); C(taw, saring(mesin(akhir - taw, 261, lambda u: .6 + 0 * u), None, 500), .8); C(taw, laut(akhir - taw, 262, 1.), .22); C(taw + .5, langkah(6, .55, 263), .35, .4, .1, 'penjaga')
# 20 dua puluh tiga garis lurus, satu kembali
C(akhir, dalamair(TOTAL - akhir, 270), .6); [C(tG0 + (tG1 - tG0) * i / 23, saring(der(.4, 271 + i), 300, 1700, 1) * turun(.4, .09, .01), .38, (-1) ** i * .5, .15) for i in range(23)]; [C(tG0 + (tG1 - tG0) * i / 23, gedebuk(300 + i, 70, .07), .28, (-1) ** i * .4) for i in range(0, 23, 2)]
C(tL24, dengung(tL25 - tL24, 330, 210, .35) * np.linspace(.4, 1.2, N(tL25 - tL24)), .75, 0, .15, 'yang terakhir'); C(tL25, gedebuk(331, 36, .7), 1.4, 0, .35, 'kembali'); C(tL25, ledak(332, 1.0, .8), .7, 0, .4); C(tL25 + .1, dengung(2.2, 333, 150, -.3) * np.linspace(1, 0, N(2.2)) ** 2, .35, 0, .3)
C(tL25 + 1.4, jantung(334), .5, 0, .2)
C.minggir(K, 16)
C.simpan(sys.argv[1])

if os.environ.get('CEKT'): print({k: round(float(v), 2) for k, v in dict(anj=anj, atas=atas, cina=cina, tang=tang, msn=msn, ekor=ekor, hit=hit, TEN=TEN, FIVE=FIVE, SLa=SLa, SLb=SLb, air=air, turun=turun_, ruang=ruang, api=api_, alat=alat, lubang=lub, kel=kel, naik=naik, pagi=pagi, semb=semb, taw=taw, akhir=akhir, DSR=DSR, tG0=tG0, tG1=tG1, tL24=tL24, tL25=tL25, TOTAL=TOTAL).items()})
