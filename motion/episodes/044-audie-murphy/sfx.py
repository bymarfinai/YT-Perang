# 044 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (TBK, BOM, TEMBAK_TK, KENA, SL, AK0).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/044-audie-murphy/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/044-audie-murphy/kata.js'; kt = kata(K); TOTAL = 72.6; C = Campur(TOTAL)
A = lambda w, n=0, d=.1: kt(w, n) - d
sendiri, barisan, senj, prancis, murphy, hutan, telp, tembak, api_, jauh, tentara, kaki = A('and'), A('six'), A('and', 3), A('this', 0, .12), A('the', 2), A('and', 5), A('hes', 1), A('and', 6), A('and', 7), A('the', 7), A('but'), A('he', 1)
jam1, jam2, jam3, belum, habis, turun_, jalan, serbu, mundur, sepi, film, tutup_ = A('ten'), A('thirty'), A('almost'), A('and', 9), A('then'), A('so', 1, .06), A('walks'), A('and', 10), A('and', 11), A('later'), A('ten', 1, .12), A('and', 12, .12)
SLa, SLb, V = 47.92, 50.30, .17                                # sama dengan SL di scene
def _st(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
_N = 1400; _d = (SLb + .05 - SLa) / _N; _T = [SLa]             # jamLambat() dari motion/kit/drama.js
for _i in range(_N): _t = SLa + (_i + .5) * _d; _T.append(_T[-1] + _d * (1 - (1 - V) * _st((_t - SLa) / .38) if _t < SLb - .04 else V + (1 - V) * _st((_t - SLb + .04) / .08)))
def jw(t): return t if t <= SLa else _T[-1] + t - (SLb + .05) if t >= SLb + .05 else _T[int((t - SLa) / _d)]
def tw(w): return w if w <= SLa else SLb + .05 + w - _T[-1] if w >= _T[-1] else SLa + _d * np.interp(w, _T, range(_N + 1))   # jam dunia -> jam asli
W0m, WB, TKL = jw(mundur), jw(SLb), 49.42
def bakar(a, z, v, b, ramai=1.2): C(a - .1, api(z - a + .25, b, ramai), v, 0, .04)
def dingin(a, z, v, b): C(a - .1, angin(z - a + .25, b, .35), v, 0, .08)
def rantai(a, z, v, b, pan=0., tutupi=900):                    # tank merayap: diesel berat + rantai berderak
    d = z - a + .2; x = saring(radial(d, b, 27, kasar=.9), None, tutupi) + .35 * saring(der(d, b + 1), 700, 2600, 1) * lambat(d, b + 2, 15, 0, 1) ** 3; C(a - .1, tutup(x, .15, .25), v, pan, .12, 'tank')
def regu(a, z, v, b, laju=.27, pan=0.):                        # langkah banyak orang di salju
    for i in range(3): C(a + .07 * i, saring(langkah(max(2, int((z - a) / laju)), laju, b + i), 350, 5200), v, pan + (-.35, 0, .35)[i], .05)
def mg(a, z, v, b, **k): C(a, senapan(z - a, b, 9, 1.1), v, k.get('pan', .05), .12, 'senapan mesin')
# api di bawah kakinya: dekat, jauh, dekat
bakar(0, sendiri, .95, 1, 1.6); dingin(0, sendiri, .5, 2); bakar(sendiri, barisan, .5, 4); dingin(sendiri, barisan, .7, 5); regu(sendiri, barisan, .20, 6, .30)
C(kt('blow') - .02, gedebuk(9, 50, .25), .75, 0, .15, 'api menyembur')
# enam tank dan 250 orang
rantai(barisan, senj, .95, 10); rantai(barisan + .1, senj, .7, 14, -.5); regu(barisan, senj, .38, 18, .5); dingin(barisan, senj, .5, 21); C(kt('six') - .06, gedebuk(22, 48, .3), .9, 0, .2); C(kt('two') - .06, gedebuk(23, 42, .34), 1.0, 0, .2)
# senapan: kokang, pita bergemerincing
bakar(senj, prancis, .8, 26, 1.3); C(kt('got') - .05, denting(27, (520, 1100, 2100), .05), .5, .1, .06, 'kokang'); C(kt('got') + .22, denting(28, (420, 900, 1700), .06), .6, .1, .06, 'kokang'); C(kt('machine') - .02, gedebuk(29, 80, .07), .5)
[C(kt('bullets') - .1 + .085 * i, denting(30 + i, (2300 + 170 * (i % 3), 4100), .03), .13, .2, .08) for i in range(9)]; rantai(senj, prancis, .3, 40, 0, 400)
# dari atas ladang
dingin(prancis, murphy, 1.0, 44); bakar(prancis, murphy, .28, 45); rantai(prancis, murphy, .42, 46, 0, 500); bakar(murphy, hutan, .75, 49, 1.4); dingin(hutan, telp, .8, 50); regu(hutan, telp, .5, 51, .29); bakar(hutan, telp, .2, 54)
# telepon dan artileri
bakar(telp, tembak, .65, 56); C(telp + .12, corong(1.7, 57), .26, -.3, .05, 'suara di telepon'); C(telp + .04, denting(58, (900, 2100), .04), .3, -.3); dingin(telp, tembak, .4, 59)
bakar(tembak, api_, .8, 60, 1.5); bakar(api_, jauh, 1.5, 62, 2.2); C(kt('fires') - .05, gedebuk(63, 46, .3), .7, 0, .15, 'api membesar')
# tank menjauh, prajurit terus
rantai(jauh, tentara, 1.0, 66, .3); dingin(jauh, tentara, .7, 69); regu(tentara, kaki, .62, 70, .24); dingin(tentara, kaki, .6, 73); rantai(tentara, kaki, .3, 74, .4, 450)
# kena: tok di pelat, sunyi sekejap, menembak lagi
KENA = kaki + .42; bakar(kaki, jam1, .8, 78, 1.5)
for a, v, b in ((-.25, .45, 1), (-.08, .55, 2), (0, .95, 3), (.22, .5, 4), (.42, .4, 5)): C(KENA + a, kena(80 + b, 2), v, .3 - .15 * b, .12, 'peluru kena pelat')
C(KENA, gedebuk(86, 58, .16), .9, 0, .12, 'dia kena'); C(KENA + .03, desis(.8, 87), .08, .2)
# waktu berjalan: tiap lompatan satu dentum, api makin besar
for i, (a, z) in enumerate(((jam1, jam2), (jam2, jam3), (jam3, belum), (belum, habis))): bakar(a, z, 1.0 + .15 * i, 90 + 3 * i, 1.6 + .3 * i); C(a + .02, gedebuk(103 + i, 52 - 4 * i, .22), .85, 0, .15, 'waktu lompat')
[C(belum + .35 + .22 * i, denting(110 + i, (2600, 4300), .012), .06 + .02 * i, .2, .03, 'detik') for i in range(9)]
bakar(habis, SLa, .9, 122, 1.6)
# senapan mesin: jendela tembak sama dengan TBK di scene
for i, (a, z) in enumerate(((.45, 1.55), (20.7, 22.2), (28.95, 31.3), (31.7, 33.7), (37.6, 39.2), (40.75, 41.7), (41.95, 42.72), (42.95, 43.65), (44.0, 44.7), (45.2, 46.6), (47.25, 47.98))): mg(a, z, .52 if 37 < a < 39.2 else .95 if a < 2 else .66, 130 + i)
[C(a + .07 * j, denting(150 + j, (3100 + 210 * (j % 4), 5200), .025), .10, .3, .08) for a, n in ((.6, 12), (29.3, 24), (42.0, 9), (43.0, 9), (44.1, 9), (47.4, 10)) for j in range(n)]   # selongsong
# artileri: tiap dentuman punya kepulan tanahnya; yang terbesar 30,62
BOM = [(18.6, .3, 2.2), (25.7, .3, 2.2), (28.22, .2, 2.5), (28.75, -.3, 2.1), (30.05, -.4, 2.2), (30.62, .1, 3.3), (32.6, -.4, 2.0), (35.3, .2, 2.2), (36.2, -.3, 2.0), (42.3, -.3, 2.4), (43.25, .3, 2.4), (44.2, -.1, 2.7), (45.9, .4, 2.2), (47.6, -.4, 2.0), (W0m + .10, -.3, 2.7), (W0m + 1.05, .3, 2.6)]
for i, (w, p, b) in enumerate(BOM):
    t = tw(w); besar = b > 3; C(t, ledak(170 + i, b / 1.9, 0 if besar else .3), 1.5 if besar else .46 + .24 * (b - 2) / .7, p, .22, 'DENTUMAN' if besar else 'artileri')
    if b >= 2.4: C(t - .75, siul(.72, 190 + i), .16, p, .1, 'siul')
C(30.62, gedebuk(199, 40, .42), 1.0, 0, .2); C(30.80, saring(der(1.3, 200), 900, 5200, 1) * turun(1.3, .5, .1), .22, 0, .1, 'salju jatuh')
for i, (w, v, p) in enumerate(((9.6, .65, .1), (10.9, .40, -.4), (34.9, .7, .4), (46.2, .4, -.2), (jw(56.7), .4, -.4))): C(tw(w), saring(ledak(210 + i, .9, .2), 60, None), v, p, .3, 'meriam tank')
# bidikan dekat: sepatu di salju (barisan), selongsong di dek (hook), langkah lari lewat (hutan, serbu)
C(barisan + .05, saring(langkah(4, .42, 300), 250, 5200), .65, .1, .06, 'sepatu dekat'); [C(.62 + .11 * i, denting(302 + i, (1900 + 160 * (i % 3), 3600), .05), .22, (-.2, .2)[i % 2], .12, 'selongsong di dek') for i in range(8)]
C(hutan + 1.4, saring(langkah(5, .27, 312), 250, 5200), .6, .1, .06, 'lari lewat'); C(serbu + .1, saring(langkah(5, .26, 314), 250, 5200), .6, 0, .06, 'lari ke kamera')
[C(tentara + .15 + .37 * i, saring(senapan(.09, 320 + i, 9), 150), .5, (-.4, .3, -.1, .5)[i], .2, 'senapan lawan') for i in range(4)]
# gerak lambat 47,92-50,30: tersedot, api dan angin jadi berat, tembakan terakhir satu-satu, selongsong berdenting panjang, jantung; KLIK kosong; lalu dentuman dekat bersama waktu normal
d = SLb - SLa; C(SLa - .05, saring(der(.5, 219), 60, 900) * turun(.5, .3, .02), .5, 0, .2, 'waktu melambat')
C(SLa, tutup(saring(api(d, 220, .8), None, 420), .1, .06), 1.1); C(SLa, tutup(saring(angin(d, 221, .15), None, 700), .3, .06), .55); C(SLa, tutup(saring(der(d, 223), 28, 75, 1), .25, .05), .55, 0, .1)
_w = 47.25 + 1 / 9 * 7
while _w <= jw(TKL) + .001:
    _x = tw(_w)
    if _x > SLa + .12: C(_x, saring(ledak(222, .7, .1), None, 520), .85, .05, .35, 'tembakan lambat'); C(_x, gedebuk(225, 44, .3), .6, 0, .2)
    _w += 1 / 9
for i, b in enumerate((48.03, 48.13, 48.24, 48.33)):
    if tw(b) < SLb - .1: C(tw(b), saring(kena(260 + i, 2), 200, 2600), .38, (-.3, .35)[i % 2], .35, 'percikan di baja')
[C(SLa + .28 + .155 * i, denting(230 + i, (1250 + 130 * (i * 5 % 4), 2300 + 90 * (i % 3), 3900), .16), .13 + .05 * (i % 3 == 0), (-.4, .1, .45)[i % 3], .4, 'selongsong melayang') for i in range(13)]
[C(SLa + .42 + .58 * i, jantung(224), .60, 0, .08, 'jantung') for i in range(3)]
C(TKL + .22, denting(226, (620, 1500, 2900), .05), 1.0, .05, .12, 'KLIK kosong'); C(TKL + .52, denting(227, (560, 1400, 2700), .05), .9, .05, .12, 'KLIK kosong')
C(SLb - .30, siul(.30, 228), .25, -.2, .05); C(SLb, ledak(229, 1.7, 0), 1.45, -.2, .25, 'DENTUMAN'); C(SLb, gedebuk(233, 38, .45), 1.0, 0, .2); C(SLb + .02, api(1.3, 234, 2.2) * turun(1.3, .45, .02), 1.5, .2, .1, 'api menyambar'); C(SLb + .25, saring(der(.9, 235), 900, 5200, 1) * turun(.9, .4, .1), .2, 0, .1, 'salju jatuh')
# normal lagi: lompat dari belakang, mendarat, jalan, balik menyerang
LEPAS, TIBA = turun_ + (1.38 - .72) / 1.38, turun_ + (2.12 - .72) / 1.38
bakar(turun_, jalan, 1.0, 240, 1.8); C(LEPAS - .06, gedebuk(242, 76, .08), .6, 0, .08, 'sepatu menolak dari baja'); C(LEPAS, desis(.35, 243), .10); C(TIBA, gedebuk(241, 62, .16), .95, 0, .12, 'MENDARAT di salju'); C(TIBA, saring(langkah(2, .06, 244), 300, 5200), .7); C(TIBA + .05, denting(248, (900, 2100), .05), .16, .1)
C(jalan, saring(langkah(3, .46, 245), 300, 5200), .62, 0, .06, 'langkah di salju'); bakar(jalan, serbu, .4, 246); dingin(jalan, serbu, .7, 247)
regu(serbu, mundur, .75, 250, .25); bakar(serbu, mundur, .5, 253); dingin(serbu, mundur, .6, 254); C(serbu + .2, saring(sorak(1.7, 255, 20), None, 2600), .34, 0, .25, 'pasukannya maju'); [C(serbu + t, saring(senapan(.09, 256 + i, 9), 200), .42, p, .25, 'senapan') for i, (t, p) in enumerate(((.35, -.5), (.8, .4), (1.15, -.2), (1.55, .5)))]
regu(mundur, sepi, .6, 262, .23); rantai(mundur, sepi, .5, 266, 0, 600); dingin(mundur, sepi, .6, 269)
# ladang yang sepi
bakar(sepi, film, .55, 272, .9); dingin(sepi, film, .9, 273); [C(t, denting(275 + i, (700 - 60 * i, 1500), .07), .07, .1, .3) for i, t in enumerate((59.9, 62.2))]
# lokasi syuting: klaper, kamera berputar, kru
C(kt('movie') - .01, gedebuk(280, 150, .04), .75, .1, .15, 'KLAPER'); C(kt('movie'), denting(281, (980, 2300, 4100), .03), .8, .1, .2, 'KLAPER')
z = TOTAL - film; C(film, saring(der(z, 283), 900, 4200, 1) * lambat(z, 284, 24, 0, 1) ** 3, .30, -.2, .04, 'kamera film berputar'); C(film, angin(z, 285, .2), .40); C(film, api(z, 286, .5), .20, .2)
C(tutup_ + .1, corong(2.4, 288), .10, .4, .15, 'kru'); C(tutup_ + .5, saring(langkah(7, .42, 289), 300, 4800), .22, .4); C(kt('murphy', 1) + .15, gedebuk(290, 92, .07), .4, 0, .08, 'sepatu di baja')
C(TOTAL - 2.6, denting(292, (880, 2000), .05), .22, -.2, .2, 'kamera dimatikan')
C.minggir(K, 10.5)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
