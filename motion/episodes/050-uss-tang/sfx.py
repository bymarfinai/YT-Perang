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
# 2 torpedo tepat ke arah kita, di bawah air: dengungnya naik sampai lewat di depan muka
d = atas - anj; C(anj, dalamair(d, 11, 1.1), .8); C(anj, dengung(d, 14, 190, .55) * np.linspace(.3, .8, N(d)) ** 1.4, .5, .15, .1, 'mendekat'); C(anj, gelembung(d, 16, 50) * np.linspace(.3, 1, N(d)), .32); C(kt('straight') - .05, jantung(15), .6); C(atas - .10, gedebuk(12, 44, .35), 1.1, .2, .2, 'lewat')
# 3 menunggang torpedo yang memutar balik: air membelah, dengung dekat, dua puluh detik
C(atas + 1.5, belah(cina - atas - 1.5, 24), .7); C(atas + 1.5, gemericik(cina - atas - 1.5, 25, 60), .55)
C(atas, dalamair(cina - atas, 20), .6); C(atas, dengung(cina - atas, 21, 200, .3) * np.linspace(.4, 1, N(cina - atas)), .42, .5, .1, 'mendekat'); C(kt('twenty') - .05, gedebuk(22, 44, .35), 1.0, 0, .2)
[C(kt('twenty') - .05 + i, denting(23 + i, (2300, 4100), .014), .30, (-1) ** i * .2, .06, 'detak') for i in range(int(cina - kt('twenty')) + 1)]
# 4 laut malam; kapal lawan terbakar jauh
C(cina, laut(msn - cina, 30, 1.6), .41); C(cina, api(tang - cina, 31), .35, -.3); [C(cina + t, ledak(32 + i, .9, .85), v, p, .4, 'dentum jauh') for i, (t, v, p) in enumerate(((.15, .75, -.3), (1.25, .5, .1), (2.55, .65, -.4)))]
# 5 Tang: tiap siluet kapal = satu ketukan cap, makin rapat; yang terakhir dikuas
diesel(tang, msn, .8, 40, .8); C(tang, laut(msn - tang, 41, 1.0), .22); a0, a1 = tang + .25, kt('ever'); [C(a0 + (a1 - a0) * ((i - 1) / 32) ** (1 / 1.35), gedebuk(400 + i, 120 + 5 * (i % 7), .05), .42, (i % 5 - 2) * .15, .08, 'cap') for i in range(1, 33)]; [C(a0 + (a1 - a0) * ((i - 1) / 32) ** (1 / 1.35), denting(440 + i, (900, 1700), .02), .16, (i % 5 - 2) * .15, .06) for i in range(1, 33)]
C(kt('had') - .05, gedebuk(480, 70, .18), .8, .2, .15, 'terakhir'); [C(kt('had') - .5 + .22 * i, saring(der(.18, 481 + i), 1800, 6000, 1) * turun(.18, .06, .02), .30, .3) for i in range(3)]
# 6 semua tenaga
C(msn, laut(ekor - msn, 50, 1.4), .25); diesel(msn, kt('calls'), .8, 51, .8); a = kt('calls'); [C(a - .1 + .17 * i, denting(52 + i, (1650, 2480, 3900), .16), .5, .2, .12, 'lonceng') for i in range(4)]
C(a, mesin(TEN - a, 56, lambda u: .8 + .5 * np.clip(u * 1.6, 0, 1)), .85, 0, .05, 'meraung'); C(BUR, dalamair(ekor - BUR, 57, 1.1), .8); C(BUR, gelembung(ekor - BUR, 58, 95), .9, 0, .1, 'baling-baling'); C(BUR, saring(mesin(ekor - BUR, 59, lambda u: 1.3 + .3 * u), None, 500), 1.0)
# 7 buritan mengayun
C(ekor, laut(hit - ekor, 63, 1.5), .35); C(ekor, belah(hit - ekor, 60), .6); C(ekor + .2, erang(1.7, 61, 62, 1.3), .5, -.2); C(ekor, dengung(hit - ekor, 62, 230, .25) * np.linspace(.3, 1, N(hit - ekor)), .55, .6, .1, 'mendekat')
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
dalam_(ruang, api_, 130); C(ruang, saring(der(2.1, 150), 160, 2800, 1) * lambat(2.1, 151, 12, .6, 1) * np.linspace(1, .5, N(2.1)), .6, 0, .15, 'air masuk'); C(ruang, gemericik(2.2, 152, 80), .6); [(C(ruang + a, gedebuk(153 + i, 50, .3), 1.0, .2, .2, 'lampu padam'), C(ruang + a, denting(155 + i, (2100, 3300), .05), .35, .2)) for i, a in enumerate((.50, 1.65))]; C(ruang + 2.0, denting(157, (240, 520, 1300), .3), .55, 0, .25, 'sekat ditutup'); [C(ruang + 2.6 + .75 * i, napas(158 + i), .35, (-1) ** i * .3) for i in range(3)]
C(api_, saring(api(alat - api_, 160, 1.4), None, 1500), .75, -.2, .1, 'api di balik pintu'); C(api_ + .7, gedebuk(161, 55, .3), 1.0, 0, .2); C(api_ + .1, desis(alat - api_ - .1, 162), .30, -.3); dalam_(api_, alat, 165, .8)
dalam_(alat, lub, 190); C(alat, saring(api(lub - alat, 191), None, 700), .4, -.2); [(C(alat + .35 + 1.05 * i, napas(192 + i), .75, 0, .08, 'tiup'), C(alat + .35 + 1.05 * i + .40, saring(der(.5, 196 + i), 300, 1500 + 500 * i, 1) * np.hanning(N(.5)), .45, 0, .08, 'kantong mengembang')) for i in range(4)]; C(kt('bag') - .1, gedebuk(201, 90, .06), .3)
# 15–16 lubang keluar, naik
C(lub, saring(der(kel - lub, 210), 200, 3200, 1) * lambat(kel - lub, 211, 14, .6, 1) * np.linspace(.6, 1, N(kel - lub)), .55, 0, .15, 'air mengisi'); C(lub, gemericik(kel - lub, 212, 70), .8); C(lub + .1, denting(213, (300, 700, 1400), .2), .5); C(kel - .25, gedebuk(214, 56, .2), .9, 0, .2, 'tutup dibuka')
C(kel, dalamair(pagi - kel, 220, 1.1), .8); C(kel, gelembung(pagi - kel, 221, 95), .9, 0, .1, 'gelembung'); [C(t, napas(222 + i), .3, (-1) ** i * .3) for i, t in enumerate((kel + .3, naik - .1))]
# 17 pagi
C(pagi - .05, laut(taw - pagi, 230, 1.5), .41); C(pagi, gemericik(semb - pagi, 232, 34), .5); C(pagi + .1, saring(mesin(semb - pagi, 233, lambda u: .5 + .3 * u), None, 380), .8, .4, .1, 'kapal mendekat'); C(pagi + .8, camar(234), .14, -.4, .3)
# 18 jala
C(semb, saring(mesin(taw - semb, 240, lambda u: .5 + 0 * u), None, 420), .5); C(semb, gemericik(taw - semb, 241, 46), .4); [C(semb + .25 + .42 * i, erang(.35, 242 + i, 180 + 20 * (i % 3), 1.), .22, (-1) ** i * .3, .08, 'tali') for i in range(6)]; C(kt('nine') - .05, gedebuk(250, 42, .4), 1.1, 0, .25)
# 19 sel: langkah masuk, pintu jeruji berderit lalu terkunci, hari-hari lewat
TTP = kt('prisoners') + .10; C(taw, angin(akhir - taw + .1, 260, .4), .5); C(taw + .05, langkah(2, .45, 263), .7, 0, .2, 'langkah'); C(taw + .4, erang(TTP - taw - .4, 264, 210, .8), .5, .2, .15, 'engsel'); C(TTP, gedebuk(265, 60, .3), 1.3, 0, .3, 'PINTU'); C(TTP, denting(266, (380, 830, 1900, 3100), .35), .8, .1, .3); C(TTP + .16, denting(267, (1300, 2600), .06), .6, .2, .15, 'gembok')
[C(TTP + .3 + (akhir - TTP - .3) * i / 3, denting(268 + i, (520, 1040), .5), .22, 0, .3, 'hari') for i in range(3)]
# 20 dua puluh tiga melesat, yang terakhir pergi lalu kembali; dasar laut dan topi putih
CUT = kt('back', 2) + .74; C(akhir, dalamair(TOTAL - akhir, 270), .7)
for i in range(23): a = tG0 + (tG1 - tG0) * (i / 22) ** .8; C(a, saring(der(.5, 271 + i), 260, 1900, 1) * turun(.5, .12, .01), .45, .3 + .3 * (i % 2), .12); C(a, gedebuk(300 + i, 66, .08), .40, 0, .05)
C(tL24, saring(der(.8, 325), 220, 2200, 1) * turun(.8, .2, .01), .8, .3, .15, 'yang terakhir'); C(tL24, gedebuk(326, 50, .25), 1.0); C(tL24, dengung(.7, 327, 250, -.2) * np.linspace(1, .2, N(.7)), .5, .5)
d = CUT - tL24 - .50; C(CUT - d, dengung(d, 330, 170, .7) * np.linspace(.2, 1.3, N(d)) ** 1.5, 1.0, .15, .1, 'kembali'); C(CUT - d, gelembung(d, 331, 50), .4, .2); C(CUT - .08, gedebuk(332, 34, .8), 1.5, 0, .35, 'potong ke dasar')
C(CUT + .2, erang(2.0, 333, 44, 1.5), .45, -.2, .3); C(CUT, gelembung(TOTAL - CUT - .4, 334, 14), .35); C(CUT + 1.75, gedebuk(335, 80, .10), .5, 0, .2, 'topi hinggap'); C(CUT + 1.75, saring(der(.6, 336), 200, 1200, 1) * turun(.6, .2, .03), .25)
C.minggir(K, 16)
C.simpan(sys.argv[1])

if os.environ.get('CEKT'): print({k: round(float(v), 2) for k, v in dict(anj=anj, atas=atas, cina=cina, tang=tang, msn=msn, ekor=ekor, hit=hit, TEN=TEN, FIVE=FIVE, SLa=SLa, SLb=SLb, air=air, turun=turun_, ruang=ruang, api=api_, alat=alat, lubang=lub, kel=kel, naik=naik, pagi=pagi, semb=semb, taw=taw, akhir=akhir, DSR=DSR, tG0=tG0, tG1=tG1, tL24=tL24, tL25=tL25, TOTAL=TOTAL).items()})
