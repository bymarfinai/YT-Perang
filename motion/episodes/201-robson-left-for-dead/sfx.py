# 201 — Robson: terkurung di tank yang rusak. Badai di luar terdengar lewat baja, air menetes ke dalam, jantungnya makin rapat, lalu semuanya berhenti.
# Waktunya sama dengan T, TD, dan PETIR di scene. Pakai (root repo): <venv numpy+scipy>/python motion/episodes/201-robson-left-for-dead/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
import suara as _suara
from suasana import senyap, ruang_batu, lonceng_baja
from bahan import derit_baja, derit_engsel, seret, telepon, tarik_napas
from cuaca import hujan_deras, hujan_seng, angin_badai, guntur, tetes_air
K = R + '/output/mf/201-robson-left-for-dead/kata.js'; kt = kata(K); TOTAL = round(kt('do', 2) + 3.8, 2); C = Campur(TOTAL)
_a = lambda n: kt('and', n)
hantam, guncang, kaki, nyala, radio, jari = kt('youre', 1) - .22, kt('so', 0) - .28, kt('he', 0) - .15, kt('then', 0) - .12, kt('radios') - .28, kt('but', 0) - .15
perintah, dengar, panggul, macet, tombol, besi, pilih = kt('then', 1) - .15, kt('sir') - .2, kt('so', 2) - .2, kt('gun') - .25, kt('so', 3) - .15, kt('or', 0) - .15, _a(11) - .15
# detik yang sama dengan scene: jet mulai, rudal lepas, rudal dari dekat, kena dari luar, dentum dari dalam
JT, LPS, KNA, BUL, BUM = hantam + 1.0, kt('ago') + .42, kt('something') - .1, kt('hit') + .05, guncang - 1.95; RDL = LPS + .72; DLB = BUM - .06; SLz = guncang - .25; tarik_ = _a(2) - .05; tb = kt('but', 2) - .15
KEL, COL, JWB, LWT, DOI, AKR, TLT, MUK = _a(3) - .1, kt('robson', 1) - .2, kt('im', 0) - .12, kt('alive', 0) + .28, kt('do', 0) - .18, kt('so', 4) - .35, _a(10) - .1, _a(8) - .15
LUR = [(_a(0) - .1, hantam), (JT, DLB), (KEL, radio), (COL, JWB), (perintah, DOI), (panggul, macet), (_a(7) - .05, tombol), (MUK, besi), (TLT, AKR)]   # bidikan di luar tank
def _potong(a, z):   # bagi a..z jadi potongan (awal, akhir, di luar?)
    T = sorted({a, z} | {x for q in LUR for x in q if a < x < z}); return [(x, y, any(p - .01 <= x and y <= q + .01 for p, q in LUR)) for x, y in zip(T, T[1:]) if y - x > .05]
def dalam(a, z, v=1., b=1):   # hujan di baja waktu di dalam, hujan terbuka waktu kameranya di jalan
    for x, y, l in _potong(a, z):
        if l: hujan_deras(C, x - .05, y + .05, .10 * v, b); angin_badai(C, x, y, .07 * v, b + 2)
        else: hujan_seng(C, x, y, .55 * v, b); ruang_batu(C, x, y, .45 * v, b + 1); angin_badai(C, x, y, .28 * v, b + 2)
def api(a, z, v=1., b=1): C(a, tutup(saring(coklat(z - a, b, 900) * lambat(z - a, b + 1, 9, .4, 1), 120, 2600), .15, .2), .5 * v, -.2, .1, 'tank terbakar')
# 1 mata: sunyi yang mendengung, tarikan napas, lalu orang membidik
dalam(0, hantam, .8, 10); C(0, gedebuk(11, 40, .5), 1.2, 0, .3, 'pembuka'); C(0, tutup(saring(nada(2900, 2.2), 2000, 4000) * np.linspace(1, 0, N(2.2)) ** 2, .05, .4), .05, 0, 0, 'telinga berdenging'); tetes_air(C, .1, 3.3, .5, .2, 12, .55); guntur_teredam(C, .42, .5, .95, .2, 13)
C(.44, tarik_napas(14, .9), 1.0, 0, .05, 'terkejut'); [C(1.0 + .78 * i, jantung(15 + i), .9) for i in range(3)]
C(3.3, saring(der(.35, 16), 900, 6000, 1) * turun(.35, .16), .22, 0, .05, 'layar berkedip'); layar_badai(C, 3.3, hantam, .7, 17); guntur_teredam(C, kt('blow') + .08, .28, 1.4, .1, 18, 2600); guntur_teredam(C, kt('it'), .3, 1.1, -.2, 19, 2200)
# 2 hantam: kabin tenang dan terang, lalu BUM
C(hantam, mesin(JT - hantam, 20), .30, 0, .1, 'mesin tank'); C(hantam, saring(der(JT - hantam, 21), 400, 2400, 1), .035); C(hantam + .9, derit_engsel(.4, 22, 150), .35, .1, .1, 'kendali'); [sakelar(C, hantam + 1.3 + .8 * i, .35, -.2, 23 + i) for i in range(2)]
# jet menukik, rudalnya lepas dan menyala, terbang dalam gerak lambat, lalu kena
dalam(JT, KNA, .55, 200); C(JT - .1, lintas(201, 2.6, 16, 90, 105, .42), 1.05, -.2, .25, 'JET MENUKIK'); C(LPS, gedebuk(202, 120, .10), .9, .1, .1, 'rudal lepas'); C(LPS + .05, denting(203, (700, 1500), .05), .5, .1, .1); C(LPS + .24, tutup(saring(der(RDL - LPS + .1, 204), 180, 5200, 1) * np.linspace(.5, 1, N(RDL - LPS + .1)), .02, .12), .52, .1, .2, 'MOTOR RUDAL')
waktu_melambat(C, RDL - .05, 1.0, 205); C(RDL, tutup(saring(coklat(KNA - RDL, 206, 700) * lambat(KNA - RDL, 207, 7, .5, 1), 40, 900), .2, .1), .85, 0, .25, 'rudal, gerak lambat'); jantung_lambat(C, RDL + .05, KNA, .9, 208)
C(KNA - .05, tutup(saring(der(BUL - KNA + .05, 209), 300, 7000, 1) * np.linspace(.25, 1, N(BUL - KNA + .05)) ** 2, .05, .01), .9, .3, .1, 'rudal datang'); C.redam(BUL - .05, .05, .1)
rudal_kena(C, BUL, DLB - BUL - .25, 210); waktu_melambat(C, BUL + .2, .8, 214)
hantaman_kabin(C, BUM, .8)
waktu_melambat(C, BUM + .35, 1.0, 30); jantung_lambat(C, BUM + .45, SLz - .1, .85, 31); C(BUM + .2, tutup(saring(nada(3100, 2.3), 2000, 5000) * np.linspace(1, .1, N(2.3)), .02, .5), .07, 0, 0, 'telinga berdenging'); C(SLz - .15, gedebuk(32, 52, .22), 1.3, -.3, .2, 'besi menimpa'); lampu_padam(C, SLz - .05, .5, 33)
# 3 guncang: hujan mulai masuk
dalam(guncang - .2, kaki, .9, 40); tetes_air(C, guncang, kaki, .55, -.4, 41, .5); [C(guncang + .75 + .5 * i, seret(.22, 42 + i, 'tanah', .4), .8, .2, .05, 'kain diguncang') for i in range(4)]; guntur_teredam(C, kt('miller') - .5, .6, 1.0, -.3, 46); C(guncang + .2, tarik_napas(47, .6), .6, 0, .05)
# 4 kaki
dalam(kaki, nyala, .85, 50); tetes_air(C, kaki, nyala, .6, -.4, 51, .45); C(kaki + .1, derit_baja(1.3, 52, 30), .5, -.3, .3, 'lambung mengerang'); [besi_diangkat(C, tarik_ - .35 + x, .8 + .2 * i) for i, x in enumerate((.7, 1.5, 2.4))]; C(tarik_ + .3, tarik_napas(59, 1.), .6, 0, .05, 'mengejan')
# 5 nyala: layar hidup, kota dan badainya
C(nyala + .25, saring(der(.5, 60), 700, 7000, 1) * turun(.5, .2), .35, 0, .05, 'layar menyala'); C(nyala + .3, tutup(nada(np.linspace(60, 15600 / 12, N(.35))), .01, .1), .07, 0, .05); layar_badai(C, nyala + .2, radio, 1.0, 61); dalam(nyala, radio, .5, 62); guntur_teredam(C, kt('comes') + .95, .45, 1.5, .1, 63, 3200)
# 6 radio: suara Cole lewat pengeras kecil
dalam(radio, jari, .75, 70); tetes_air(C, radio, jari, .6, .3, 71, .5); C(radio + .2, saring(der(jari - radio - .2, 72), 1100, 3400, 1), .05, .2, .05, 'desis radio'); [C(x, saring(der(.10, 73), 900, 5000, 1) * turun(.10, .04), .5, .2, .05, 'klik radio') for x in (kt('robson', 1) - .18, kt('me') + .42)]; guntur_teredam(C, kt('here') + .3, .8, .9, -.3, 74)
# 7 jari
dalam(jari, perintah, .7, 80); tetes_air(C, jari, perintah, .6, .3, 81, .55); C(jari, saring(der(perintah - jari, 82), 1100, 3400, 1), .035, .2, .05); C(kt('reach') - .1, seret(1.3, 83, 'tanah', .3), .6, .1, .05, 'kain teregang'); C(kt('close') + .1, tarik_napas(84, .9), .8, 0, .05, 'hampir sampai'); [C(kt('reach') + .5 + .5 * i, jantung(85 + i), .7 + .1 * i) for i in range(4)]
# 8 perintah
dalam(perintah, dengar, .8, 90); C(perintah, langkah(3, .45, 91), .35, .2, .15); guntur_teredam(C, kt('blow', 1) + .12, .35, 1.3, .2, 92, 2400)
# 9 dengar: pesawat lewat, lalu "Do it"
dalam(dengar, panggul, .8, 101); C(LWT + .74 - 1.1, lintas(102, 2.4, 9, 190, 120, .46), 1.15, 0, .25, 'JET LEWAT'); C(LWT + 1.0, ledak(103, 1.9, .35), 1.0, -.3, .3, 'bom di ujung jalan'); C(LWT + 1.22, ledak(106, 1.6, .4), .9, .3, .3); guntur_teredam(C, kt('do') + .05, .25, 1.6, -.1, 104, 3000); C(kt('do') + .5, jantung(105), 1.1, 0, .06)
# 10 panggul: dari sini jantungnya tidak berhenti
dalam(panggul, macet, .6, 111); C(panggul + .65, seret(.5, 112, 'tanah', .5), .8, 0, .1, 'peluncur diangkat'); C(panggul + 1.45, denting(113, (420, 980, 2100), .12), .6, .1, .15); C(panggul + 1.75, gedebuk(114, 90, .1), .9, .1, .1, 'peluncur di bahu'); guntur_teredam(C, kt('launcher') + .15, .3, 1.3, .2, 115, 2600)
jantung_makin_rapat(C, panggul + .4, kt('do', 2) + 1.45, .98, .40, .42, 1.05)
# 11 macet
dalam(macet, tombol, .7, 120); menara_macet(C, macet + .25, kt('jammed') - .05, .55, 121); C(kt('jammed'), lonceng_baja(122, .8), .8, .1, .15, 'KENDALI TERSANGKUT'); [C(kt('jammed') + .30 * i, gedebuk(123 + i, 130, .06), .9, .1, .1, 'dipaksa') for i in range(1, 4)]; layar_badai(C, kt('pointing') - .2, tombol, .8, 127); guntur_teredam(C, kt('him') + .1, .4, 1.1, -.1, 128, 2400)
# 12 tombol
dalam(tombol, besi, .7, 130); C(tombol + .45, denting(131, (1900, 3200, 4700), .03), .8, .2, .08, 'tutup tombol dibuka'); C(tombol + .6, tutup(nada(np.linspace(300, 900, N(.5))), .05, .3), .05, .2, .1, 'tombol siap'); layar_badai(C, tombol, besi, .6, 132); guntur_teredam(C, kt('alive', 1) + .2, .7, 1.0, .3, 133)
# 13 besi, lalu radio yang tenggelam
dalam(besi, pilih, .85, 140); [besi_diangkat(C, besi + x, .85 + .2 * i) for i, x in enumerate((.80, 1.65, 2.65))]; C(besi + .5, tarik_napas(150, 1.), .8, 0, .05, 'mengejan'); C(tb, gemericik(pilih - tb, 151, 34) * np.linspace(.4, 1, N(pilih - tb)), .5, .2, .1, 'air naik'); tetes_air(C, tb, pilih, .8, .3, 152, .35); C(tb, saring(der(pilih - tb, 153), 900, 3200, 1) * np.linspace(1, .1, N(pilih - tb)) * (.5 + .5 * np.sign(np.sin(np.linspace(0, 60, N(pilih - tb))))), .07, .3, .05, 'radio sekarat'); guntur_teredam(C, kt('never'), .6, 1.0, -.3, 154)
# 14 pilih: di luar waktu melambat sampai hampir berhenti, lalu kembali ke mukanya
waktu_melambat(C, kt('now') - .5, .9, 220)
AK = kt('do', 2) + 1.45; layar_badai(C, AKR, TOTAL - 1.0, .7, 160); dalam(pilih, TOTAL - 1.0, .8, 161); guntur_teredam(C, kt('aiming') + .25, .35, 1.3, .2, 162, 2600); C(pilih, tutup(nada(46, AK - pilih) * np.linspace(.1, 1, N(AK - pilih)) ** 2, .3, .05), .55, 0, .2, 'tegang'); detak(C, kt('do', 2) + .1, AK, .35)
guntur_teredam(C, AK, .22, 1.9, 0, 163, 4000); C(AK + .9, tarik_napas(164, .7), .9, 0, .05, 'napas terakhir'); C(AK + 1.35, denting(165, (1500, 2600), .03), .7, 0, .1, 'klik')
# kabin yang terbakar dan hancur: api di balik sobekan dinding, kabel korslet, puing rontok (detik yang sama dengan GTR dan percikan di scene)
for a, b, l in _potong(guncang, TOTAL - 1.0) + [(0, _a(0) - .1, False)]:
    if not l and b - a > .5: C(a, tutup(saring(_suara.api(b - a, int(a * 7) + 400, .7), 150, 3800), .15, .15), .20, .2, .12, 'api di dalam kabin')
for i, x in enumerate((.5, 1.5, guncang + .5, guncang + 2.4, kaki + .9, radio + 1, besi + 2.6)):
    if not any(p <= x < q for p, q in LUR): korsleting(C, x, .34, -.3, 420 + 5 * i)
debu_rontok(C, guncang + .55, .4, .1, 460); debu_rontok(C, DOI + .1, .6, 0, 463); debu_rontok(C, besi + 2.75, .35, -.1, 466)
for a, b in LUR[:1] + LUR[2:]: api(a, min(b, TOTAL), .18, int(a * 3) + 300)
_g = lambda t: t + 2.6 * (t > 8.33) + 1.1 * (t > 44.0) + 1.5 * (t > 69.55)   # detik sebelum tiga jeda disisipkan
for a, l, k in [(41.0, .35, .35), (47.85, .5, .45), (15.85, .3, .5), (48.75, .25, .6), (17.15, .2, .6)]: C.redam(_g(a), l, k)   # kata pendek yang kalah dari efek
for a, l, k in [(BUL + .16, .5, .28), (40.05, .45, .5), (53.75, .25, .5), (51.55, .6, .5), (52.45, .3, .5), (45.10, .3, .5), (69.65, .5, .6), (18.45, .3, .6), (40.65, .6, .6)]: C.redam(a, l, k)
C.diam(43.66, .42, .12); C.diam(BUL + .17, .42, .2); C.diam(51.5, .7, .45); C.diam(40.05, .5, .4); C.diam(52.45, .35, .4); C.diam(45.05, .4, .5)
C.minggir(K, 22.)
C.simpan(sys.argv[1])
