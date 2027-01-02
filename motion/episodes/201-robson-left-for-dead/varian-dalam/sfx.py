# 201 — Robson: terkurung di tank yang rusak. Badai di luar terdengar lewat baja, air menetes ke dalam, jantungnya makin rapat, lalu semuanya berhenti.
# Waktunya sama dengan T, TD, dan PETIR di scene. Pakai (root repo): <venv numpy+scipy>/python motion/episodes/201-robson-left-for-dead/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
import suara as _suara
from suasana import senyap, ruang_batu, lonceng_baja
from bahan import derit_baja, derit_engsel, seret, telepon, tarik_napas
from cuaca import hujan_deras, hujan_seng, angin_badai, guntur, tetes_air
K = R + '/output/mf/201-robson-left-for-dead/kata.js'; kt = kata(K); TOTAL = 74.0; C = Campur(TOTAL)
hantam, guncang, kaki, nyala, radio, jari = 6.05, 11.9, 15.74, 20.12, 24.38, 30.58
perintah, dengar, panggul, macet, tombol, besi, pilih = 35.8, 41.57, 46.25, 51.37, 55.66, 60.61, 67.62
BUM = 9.37; SLz = 11.65; tarik_ = kt('and', 2) - .05; tb = kt('but', 2) - .15
def dalam(a, z, v=1., b=1): hujan_seng(C, a, z, .55 * v, b); ruang_batu(C, a, z, .45 * v, b + 1); angin_badai(C, a, z, .28 * v, b + 2)
# 1 mata: sunyi yang mendengung, tarikan napas, lalu orang membidik
dalam(0, hantam, .8, 10); C(0, gedebuk(11, 40, .5), 1.2, 0, .3, 'pembuka'); C(0, tutup(saring(nada(2900, 2.2), 2000, 4000) * np.linspace(1, 0, N(2.2)) ** 2, .05, .4), .05, 0, 0, 'telinga berdenging'); tetes_air(C, .1, 3.3, .5, .2, 12, .55); guntur_teredam(C, .42, .5, .95, .2, 13)
C(.44, tarik_napas(14, .9), 1.0, 0, .05, 'terkejut'); [C(1.0 + .78 * i, jantung(15 + i), .9) for i in range(3)]
C(3.3, saring(der(.35, 16), 900, 6000, 1) * turun(.35, .16), .22, 0, .05, 'layar berkedip'); layar_badai(C, 3.3, hantam, .7, 17); guntur_teredam(C, kt('blow') + .08, .28, 1.4, .1, 18, 2600); guntur_teredam(C, kt('it'), .3, 1.1, -.2, 19, 2200)
# 2 hantam: kabin tenang dan terang, lalu BUM
C(hantam, mesin(BUM - hantam, 20), .30, 0, .1, 'mesin tank'); C(hantam, saring(der(BUM - hantam, 21), 400, 2400, 1), .035); C(hantam + .9, derit_engsel(.4, 22, 150), .35, .1, .1, 'kendali'); [sakelar(C, hantam + 1.3 + .8 * i, .35, -.2, 23 + i) for i in range(2)]
hantaman_kabin(C, BUM)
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
layar_badai(C, perintah, dengar, 1.1, 90); C(perintah, langkah(3, .45, 91), .35, .2, .15); guntur_teredam(C, kt('blow', 1) + .12, .35, 1.3, .2, 92, 2400)
# 9 dengar: pesawat lewat, lalu "Do it"
layar_badai(C, dengar, kt('no') - .22, .8, 100); dalam(dengar, panggul, .7, 101); C(42.55, lintas(102, 2.0, 12, 210, 120, .5), 1.2, -.3, .25, 'JET LEWAT'); C(43.45, gedebuk(103, 42, .4), .9, 0, .3); guntur_teredam(C, kt('do') + .05, .25, 1.6, -.1, 104, 3000); C(kt('do') + .5, jantung(105), 1.1, 0, .06)
# 10 panggul: dari sini jantungnya tidak berhenti
layar_badai(C, panggul, macet, .9, 110); dalam(panggul, macet, .6, 111); C(46.9, seret(.5, 112, 'tanah', .5), .8, 0, .1, 'peluncur diangkat'); C(47.7, denting(113, (420, 980, 2100), .12), .6, .1, .15); C(48.0, gedebuk(114, 90, .1), .9, .1, .1, 'peluncur di bahu'); guntur_teredam(C, kt('launcher') + .15, .3, 1.3, .2, 115, 2600)
jantung_makin_rapat(C, panggul + .4, pilih + 4.1, .98, .40, .55, 1.15)
# 11 macet
dalam(macet, tombol, .7, 120); menara_macet(C, macet + .25, kt('jammed') - .05, .55, 121); C(kt('jammed'), lonceng_baja(122, .8), .8, .1, .15, 'KENDALI TERSANGKUT'); [C(kt('jammed') + .30 * i, gedebuk(123 + i, 130, .06), .9, .1, .1, 'dipaksa') for i in range(1, 4)]; layar_badai(C, kt('pointing') - .2, tombol, .8, 127); guntur_teredam(C, kt('him') + .1, .4, 1.1, -.1, 128, 2400)
# 12 tombol
dalam(tombol, besi, .7, 130); C(tombol + .45, denting(131, (1900, 3200, 4700), .03), .8, .2, .08, 'tutup tombol dibuka'); C(tombol + .6, tutup(nada(np.linspace(300, 900, N(.5))), .05, .3), .05, .2, .1, 'tombol siap'); layar_badai(C, tombol, besi, .6, 132); guntur_teredam(C, kt('alive', 1) + .2, .7, 1.0, .3, 133)
# 13 besi, lalu radio yang tenggelam
dalam(besi, pilih, .85, 140); [besi_diangkat(C, besi + x, .85 + .2 * i) for i, x in enumerate((.80, 1.65, 2.65))]; C(besi + .5, tarik_napas(150, 1.), .8, 0, .05, 'mengejan'); C(tb, gemericik(pilih - tb, 151, 34) * np.linspace(.4, 1, N(pilih - tb)), .5, .2, .1, 'air naik'); tetes_air(C, tb, pilih, .8, .3, 152, .35); C(tb, saring(der(pilih - tb, 153), 900, 3200, 1) * np.linspace(1, .1, N(pilih - tb)) * (.5 + .5 * np.sign(np.sin(np.linspace(0, 60, N(pilih - tb))))), .07, .3, .05, 'radio sekarat'); guntur_teredam(C, kt('never'), .6, 1.0, -.3, 154)
# 14 pilih: membesar, petir terakhir, lalu berhenti
AK = kt('do', 2) + 1.45; layar_badai(C, pilih, TOTAL - 1.0, .7, 160); dalam(pilih, TOTAL - 1.0, .8, 161); guntur_teredam(C, kt('aiming') + .25, .35, 1.3, .2, 162, 2600); C(pilih, tutup(nada(46, AK - pilih) * np.linspace(.1, 1, N(AK - pilih)) ** 2, .3, .05), .55, 0, .2, 'tegang'); detak(C, kt('do', 2) + .1, AK, .35)
guntur_teredam(C, AK, .22, 1.9, 0, 163, 4000); C(AK + .9, tarik_napas(164, .7), .9, 0, .05, 'napas terakhir'); C(AK + 1.35, denting(165, (1500, 2600), .03), .7, 0, .1, 'klik')
for a, b in [(guncang, TOTAL - 1.0), (0, 2.0)]: C(a, tutup(saring(_suara.api(b - a, int(a * 7) + 400, .7), 150, 3800), .15, .15), .20, .2, .12, 'api di dalam kabin')
for i, x in enumerate((.5, 1.5, guncang + .5, guncang + 2.4, kaki + .9, radio + 1, besi + 2.6)): korsleting(C, x, .34, -.3, 420 + 5 * i)
debu_rontok(C, guncang + .55, .4, .1, 460); debu_rontok(C, kt('do') - .08, .6, 0, 463); debu_rontok(C, besi + 2.75, .35, -.1, 466)
for a, l, k in [(41.0, .35, .35), (47.85, .5, .45), (15.85, .3, .5), (48.75, .25, .6), (17.15, .2, .6)]: C.redam(a, l, k)   # kata pendek yang kalah dari efek
C.minggir(K, 22.)
C.simpan(sys.argv[1])
