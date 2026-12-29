# 056 — kapal pulau: siang = angin, daun, orang menahan napas; malam = mesin dan laut. Waktunya sama dengan konstanta di scene (_T, T_PALM, T_TERANG, T_GO, SL).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/056-kapal-pulau/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import alas_laut, malam_laut, dek_terbuka, mesin_kapal, regu_jalan
from bahan import derit_kayu, seret, langkah_regu
kt = kata(R + '/output/mf/056-kapal-pulau/kata.js'); TOTAL = kt('island', 3) + 4.0; C = Campur(TOTAL)
ungkap, turun_, muka, pilot, peta, plb = kt('warship') - .02, kt('theres') - .16, kt('holding') - .22, kt('and', 2) - .12, kt('its', 1) - .10, kt('the', 1) - .10
lambat_, sendiri, tebang, cat, terang, gelap = kt('this') - .12, kt('she') - .14, kt('so') - .10, kt('and', 6) - .06, kt('the', 5) - .14, kt('when', 1) - .06
pindah, langit, mana = kt('and', 7) - .08, kt('go', 2) - .06, kt('wheres') - .06
BLK, OVER, LEDAK = kt('extra') + .1, kt('over', 1), kt('beaten') + .36
PALM, GO, SIANG, SLa, SLb = kt('down') - .12, kt('go', 1) - .04, kt('light') - .02, kt('island', 3) + .56, kt('island', 3) + 2.95
def daun(a, z, v, b, hz=2.2): C(a, tutup(saring(der(z - a, b), 1800, 7200, 1) * lambat(z - a, b + 1, hz, .15, 1) ** 1.6, .06, .15), v, (b % 5 - 2) * .15, .04)      # gesekan daun kena angin
def gesek(t, d, v, b, p=0.): C(t, tutup(saring(der(d, b), 1200, 6500, 1) * np.sin(np.linspace(0, PI_, N(d))) ** .7, .01, .05), v, p, .05, 'daun digesek')
def tebas(t, v, b, p): C(t, gedebuk(b, 190, .045), v, p, .10, 'tebasan'); C(t, derit_kayu(.16, b + 1, 90), .5 * v, p, .1); C(t + .004, saring(der(.05, b + 2), 900, 5200, 1) * turun(.05, .014), .8 * v, p, .08)
# 1 tiga pesawat menukik: kamera ikut di belakangnya
C(0, radial(ungkap + .2, 10, 82, rpm=lambda u: 1 + .55 * u, kasar=.8), .80, 0, .06, 'tiga pesawat'); C(0, radial(ungkap + .2, 11, 77, rpm=lambda u: 1 + .5 * u), .38, .5, .1); C(0, angin(ungkap + .1, 12, .9), .55); C(.9, lintas(13, 1.5, 7, 60, 96, .5), .55, -.4, .1)
# 2 muka di sela daun, lalu kapalnya kelihatan
C.redam(ungkap - .12, .22, .3); gesek(ungkap, .5, .65, 20, .2); dek_terbuka(C, ungkap, turun_, .85, 21); daun(ungkap, turun_, .42, 24); C(ungkap + .9, lintas(26, 1.9, 34, 70, 96, .55), 1.25, -.2, .25, 'pesawat di atas'); [C(ungkap + .15 + .62 * i, jantung(27), .5) for i in range(2)]; C(kt('island') - .02, gedebuk(28, 44, .35), .75, 0, .25, 'terungkap')
# 3 kamera menembus daun
gesek(turun_ + .75, 1.1, .50, 30, -.2); gesek(turun_ + 1.3, .7, .35, 31, .3); dek_terbuka(C, turun_, muka, .65, 32); daun(turun_, muka, .3, 35, 3.); C(turun_, lintas(36, 3.4, 70, 60, 92, .4), .6, .3, .3); n = kt('forty'); detak(C, n, n + .75, .14, None, .075); C(n + .75, gedebuk(37, 62, .18), .8, 0, .2, '45'); C(n + 1.2, derit_kayu(.6, 38, 46), .35, -.3, .1)
# 4 daun jatuh di hidung: hampir senyap
alas_laut(C, muka, pilot, .28, 40); [C(muka + .1 + .5 * i, jantung(41), .72) for i in range(3)]; C(muka + .70, gedebuk(42, 210, .03), .5, 0, .05, 'daun menempel'); gesek(muka + .66, .16, .5, 43)
# 5 pesawat berbelok dan lewat tepat di atas
dek_terbuka(C, pilot, peta, .7, 50); daun(pilot, peta, .4, 53); C(pilot, saring(radial(BLK - pilot, 55, 78), None, 900) * np.linspace(.25, .55, N(BLK - pilot)), .8, .3, .2, 'pesawat jauh'); C(BLK - .05, radial(peta - BLK + .12, 56, 80, rpm=lambda u: 1 + .8 * u ** 1.4, kasar=.9) * np.linspace(.3, 1.7, N(peta - BLK + .12)) ** 1.3, 1.45, 0, .1, 'BERBELOK KE KITA'); C(OVER - .1, gemericik(.6, 57, 30), .12)
# 6 meja peta: penanda mengepung
C.redam(peta - .06, .16, .15); C(peta, kertas(60, .45), .5); C(peta + .02, gedebuk(61, 58, .3), .8, 0, .2); [(C(peta + 1.25 + .17 * i, gedebuk(62 + i, 118 - 7 * i, .055), .72, (-.5, -.3, -.1, .1, .3, .45, -.4)[i], .08, 'penanda'), C(peta + 1.25 + .17 * i, denting(70 + i, (900, 1900), .012), .22)) for i in range(7)]; C(peta + .55, seret(2.2, 63, 'kayu', .15), .22, .1, .05, 'kapal digeser'); C(peta, saring(coklat(plb - peta, 64, 160), None, 160), .55)
# 7 pelabuhan: orang lari, tangki meledak
regu_jalan(C, plb, lambat_ - .5, 1.6, 71, .15); C(plb, api(lambat_ - plb, 72, 1.1), .55, .2, .2); C(plb, angin(lambat_ - plb, 73, .4), .4); teriak(C, plb + .1, .42, -.3, 74, 1.3); C(LEDAK - .55, siul(.5, 75, 1700, 700), .30, .3); C.redam(LEDAK - .1, .12, .2); C(LEDAK, ledak(76, 1.7), 1.6, .15, .3, 'TANGKI MELEDAK'); C(LEDAK, gedebuk(77, 38, .45), 1.25, 0, .2); C(LEDAK + .12, plume(78, 1.2), .8, .3, .2); C(LEDAK + .3, sobek(.7, 79), .5, .3, .3); C(LEDAK + .9, gemericik(1.9, 80, 38), .55, .2, .2, 'serpihan jatuh'); C(LEDAK + .1, api(lambat_ - LEDAK - .1, 81, 1.8), .85, .2, .15); teriak(C, LEDAK + .7, .36, .2, 82, 1.5); peluit_kapal(C, LEDAK + 2.0, .55, -.3)
# 8 kapalnya sendiri: mesin tua yang terengah
mesin_kapal(C, lambat_, sendiri, 1.1, 90); [C(lambat_ + .10 + .34 * i, gedebuk(93 + i, 70, .07), .46, .1, .05) for i in range(int((sendiri - lambat_) / .34))]; C(lambat_, belah(sendiri - lambat_, 91), .30, 0, .1); peluit_kapal(C, lambat_ + .2, .32, .5); C(lambat_ + .5, lintas(92, 3.0, 14, 9, 46, .6), .5, -.6, .1, 'kapal lain menyalip'); C(kt('abraham') - .05, gedebuk(94, 50, .3), .6, 0, .25, 'judul')
# 9 yang lain pergi satu-satu
mesin_kapal(C, sendiri, sendiri + 2.6, .9, 100); C(sendiri, angin(tebang - sendiri, 101, .8), .75); C(sendiri, laut(tebang - sendiri, 102, 1.), .5); [C(sendiri + .5 + .4 * i, saring(lintas(103 + i, 2.6, 40, 34, 48, .25), None, 700), .85, (0, -.5, .5)[i], .3, 'pergi') for i in range(3)]; peluit_kapal(C, sendiri + 1.5, .34, .4); C(kt('alone') - .02, gedebuk(106, 42, .4), .6, 0, .3, 'sendirian')
# 10 menebang; batangnya rebah ke lensa
alas_laut(C, tebang, cat, .55, 110); daun(tebang, cat, .4, 111); t = tebang - .35 + .02
[tebas(t + .42 * i, .95, 112 + 4 * i, (-.25, .25)[i % 2]) for i in range(12) if tebang <= t + .42 * i < PALM + .25]
C(PALM - .1, derit_kayu(.9, 160, 34), 1.2, 0, .15, 'batang retak'); C(PALM + .1, sobek(.5, 161), .6, 0, .15); C(PALM + .35, tutup(saring(der(.98, 162), 500, 5200, 1) * np.linspace(0, 1, N(.98)) ** 2, .02, .02), 1.0, 0, .1, 'rebah'); C(PALM + 1.32, gedebuk(163, 42, .38), 1.55, 0, .2, 'POHON MENGHANTAM PASIR'); C(PALM + 1.32, ledak(164, .5), .5, 0, .15); gesek(PALM + 1.30, .7, 1.1, 165); C(PALM + 1.5, saring(der(.8, 166), 1500, 7000) * turun(.8, .25), .28)
# 11 kuas di pelat baja
alas_laut(C, cat, terang, .5, 170); [C(cat + .06 + .41 * i, tutup(saring(der(.30, 171 + i), 700, 4200, 1) * np.sin(np.linspace(0, PI_, N(.30))), .02, .05), .48, (-.3, .1, .35)[i % 3], .08, 'kuas') for i in range(int((terang - cat) / .41))]; C(cat + .4, derit_kayu(.7, 180, 52), .5, .3, .1, 'papan gantung'); C(cat + 1.4, derit_kayu(.6, 181, 60), .4, -.2, .1); C(cat + 1.0, denting(182, (640, 1500, 2600), .06), .32, .3, .15, 'kaleng'); [C(cat + q, camar_, .16, p, .3) for q, p, camar_ in ((.5, .5, camar(183)), (1.8, -.5, camar(184)))]
# 12 masih kerja, lalu terang: semuanya berhenti
alas_laut(C, terang, gelap, .4, 190); regu_jalan(C, terang, SIANG, 1.4, 191, .24); C(terang + .2, seret(1.0, 192, 'kayu', .4), .5, .3, .1, 'dahan diseret'); C(terang + .5, denting(193, (380, 900, 1900), .09), .5, 0, .2, 'laras dilap'); cangkir(C, terang + .3, .35, -.4, 194)
C(SIANG - .30, tutup(saring(der(.3, 195), 800, 6000, 1) * np.linspace(0, 1, N(.3)) ** 2, .01, .005), .5); C(SIANG, denting(196, (520, 1040, 1560, 2600), .25), .42, 0, .3, 'TERANG'); C(SIANG, gedebuk(197, 52, .25), .95, 0, .2); [C(SIANG + .35 + .55 * i, jantung(198), .62) for i in range(3)]; C(SIANG + .9, lintas(199, 1.1, 90, 60, 92, .6), .18, .4, .4, 'pesawat sangat jauh')
# 13 gelap: jalan
C(gelap, gedebuk(200, 40, .4), 1.0, 0, .25, 'GELAP'); malam_laut(C, gelap, pindah, .8, 201); C(GO - .02, denting(203, (700, 1400), .25), .5, 0, .25, 'telegraf mesin'); C(GO + .10, denting(204, (700, 1400), .25), .5, 0, .25); mesin_kapal(C, GO, pindah, 2.1, 205); regu_jalan(C, GO, pindah, 1.7, 208, .14); daun(GO, pindah, .6, 209, 4.)
# 14 malam jalan, pagi menempel, dua kali
P = [(pindah, kt('morning') + .45), (kt('they', 2) - .05, kt('hide') + .35)]
malam_laut(C, pindah, langit, .55, 220)
for i, (a, z) in enumerate(P): d = z - a; C(a, mesin(d, 221 + i, rpm=lambda u: 1.15 - .55 * u ** 2) * np.clip(np.linspace(1.5, .15, N(d)), 0, 1.1), .65, 0, .08, 'jalan malam'); C(a, belah(d, 224 + i) * np.linspace(1, .2, N(d)), .7); C(z - .05, gedebuk(226 + i, 56, .25), .85, 0, .2, 'menempel ke pulau'); gesek(z - .05, .5, .7, 228 + i); [C(z + .25 + .28 * j, camar(230 + 3 * i + j), .15, (-.4, .4)[j], .3) for j in range(2)]
# 15 langitnya keburu terang
mesin_kapal(C, langit, mana, 1.5, 240); C(langit, angin(mana - langit, 243, .9), .6); daun(langit, mana, .5, 244, 4.); k = kt('skys') + .05; gesek(k, .35, .5, 246); C(k + .55, gedebuk(247, 90, .06), .5, .1, .08, 'teropong turun'); C(k, tutup(nada(np.linspace(196, 233, N(1.5))) + .6 * nada(np.linspace(294, 349, N(1.5))), .7, .3), .10, 0, .4, 'langit berubah'); [C(k + .1 + .46 * i, jantung(248), .72 + .05 * i) for i in range(3)]
# 16 di mana pulaunya; gerak lambat; satu pesawat
mesin_kapal(C, mana, SLa, 1.4, 260); C(mana, angin(TOTAL - mana, 263, .7) * np.linspace(1, .55, N(TOTAL - mana)), .6); C(mana, laut(TOTAL - mana, 264, 1.1), .42)
C(SLa, tutup(saring(mesin(SLb - SLa, 265, rpm=lambda u: .45 + .5 * np.exp(-u * 7)), None, 260), .03, .2), 1.3, 0, .1, 'waktu melambat'); jantung_lambat(C, SLa, SLb, .72, 266); C(SLa + .7, saring(lintas(267, TOTAL - SLa - .7, 120, 26, 88, .85), None, 1100), 1.3, .4, .4, 'satu pesawat di kejauhan'); C(SLb, mesin(TOTAL - SLb, 268), .4)
C.minggir(R + '/output/mf/056-kapal-pulau/kata.js', 13.)
C.simpan(sys.argv[1])
