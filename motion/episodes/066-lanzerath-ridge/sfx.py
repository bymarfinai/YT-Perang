# 066 — Lanzerath Ridge: angin dan sepatu di salju; senapan mesin berat mengisi separuh pertama lalu habis; penutupnya pelatuk yang ditarik lalu senyap (user, 1 Jan 2027: berhenti di adegan 17, tanpa bunyi klik supaya jawabannya tidak bocor).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/066-lanzerath-ridge/sfx.py <keluar.wav>. Batas adegan = ADEGAN di scene (kata dikurangi 0,05).
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from racikan import *
from suasana import dingin, regu_jalan
from bahan import langkah_regu, tarik_napas, teriakan, gumam_orang, derit_kayu, bisikan
KF = R + '/output/mf/066-lanzerath-ridge/kata.js'; kt = kata(KF); TOTAL = 48.3; C = Campur(TOTAL); k_ = lambda w, n=0: kt(w, n) - .05
baris, sabuk, datang, peta, bouck, jalan, ladang, pagar, lagi = k_('there', 1), k_('and'), k_('and', 1), k_('its'), k_('youre', 1), k_('your'), k_('they'), k_('theres'), k_('so', 1)
senja, habis, siap, hutan, satu, punggung, pelatuk = k_('but'), k_('and', 5), k_('so', 2), k_('and', 6), k_('and', 7), k_('one', 1), k_('and', 8); kosong = kt('trigger') + 2.68      # ujung pelatuk, layar lalu gelap
SLa = kt('trigger') + .52
def salju(a, z, v, b, laju=.5, p=0.):      # satu orang melangkah di salju: remukan pendek
    t, i = a, 0
    while t < z: C(t, tutup(saring(der(.17, b + i), 500, 5200, 1) * turun(.17, .05, .02), .012, .05), v, p + (-.12, .12)[i % 2], .03); C(t, gedebuk(b + 60 + i, 82, .05), .55 * v, p, .03); t += laju * (1 + .06 * np.sin(i * 2.1)); i += 1
def mg(a, z, v, b, p=0.): C(a, senapan(z - a, b, 9., 1.25), v, p, .20, 'senapan mesin berat'); C(a, saring(senapan(z - a, b + 1, 9., 1.4), None, 260), .55 * v, p, .1); selongsong(C, a + .25, .20 * v, b + 2, int((z - a) * 6), .16)
def kena_salju(t, v, p, b): C(t, tutup(saring(der(.32, b), 300, 4200, 1) * turun(.32, .07, .003), .001, .1), v, p, .10); C(t, gedebuk(b + 1, 70, .07), .7 * v, p, .08)
# 1 celah: gelap, napas, helm terangkat
dingin(C, 0, baris, 1.0, 10); C(.1, tarik_napas(11, .6), .75, .2, .05, 'napas penembak'); C(.18, seret(.35, 19, 'tanah', .5), .55, .3, .05, 'penembak merapat ke senapan'); C(.58, gedebuk(190, 120, .06), .5, .2, .05); C(.30, derit_kayu(.5, 12, 40), .45, -.2, .1); C(.45, seret(.4, 13, 'tanah', .5), .45, -.3, .05, 'orang naik dari lubang'); C(.95, seret(.4, 14, 'tanah', .5), .4, .3, .05); [C(.12 + .62 * i, jantung(15 + i), .70) for i in range(3)]; C(kt('eighteen') - .02, gedebuk(18, 52, .22), 1.0, 0, .15, 'angka 18')
# 2 lima ratus: tanah bergemuruh oleh langkah, makin penuh
dingin(C, baris, sabuk, 1.0, 20); D = sabuk - baris; C(baris, langkah_regu(int(D / .42) + 1, .42, 21, 16, 'tanah')[:N(D)] * np.linspace(.35, 1.2, N(D))[:len(langkah_regu(int(D / .42) + 1, .42, 21, 16, 'tanah')[:N(D)])], 1.0, 0, .25, 'ratusan langkah'); C(baris, saring(der(D, 22), None, 110) * np.linspace(.2, 1., N(D)), .8, 0, .2, 'gemuruh'); C(kt('five') - .02, gedebuk(23, 44, .35), 1.2, 0, .25, 'angka 500')
# 3 sabuk tersedot habis
kokang(C, sabuk - .02, .6, .1, 30); mg(sabuk + .15, datang - .06, 1.05, 31); C(sabuk + .3, saring(der(datang - sabuk - .35, 34), 1800, 7000, 1) * lambat(datang - sabuk - .35, 35, 9, .2, 1), .20, .3, .03, 'sabuk berdering'); dingin(C, sabuk, datang, .5, 36); C(sabuk + 1.05, tarik_napas(37, .6), .7, .1, .05, 'kaget melihat sabuknya')
# 4 sepatu di depan lensa
dingin(C, datang, peta, .9, 40); regu_jalan(C, datang, peta, .9, 41, .42, 0, 6); [salju(datang + .1 + .17 * i, peta - .1, v, 42 + 9 * i, .47, p) for i, (v, p) in enumerate([(.95, .25), (.6, -.4), (.45, .5)])]; [C(datang + .5 + .9 * i, denting(47 + i, (1500, 2500), .06), .25, .3 - .3 * i, .05, 'perlengkapan') for i in range(4)]; [C(kt('hold') - .5 + .6 * i, jantung(48 + i), .75) for i in range(3)]
# 5 peta: kertas, selongsong diletakkan, panah
C(peta, kertas(50, .45), .8, 0, .06); C(peta, saring(der(bouck - peta, 51), 120, 900, 1), .07); pensil(C, peta + .40, peta + 2.4, .55, 52); [C(peta + .55 + .115 * i, denting(500 + i, (1300 + 40 * (i % 5), 2900, 4300), .05), .24 + .006 * i, -.2 + .02 * i, .05, 'selongsong di peta') for i in range(18)]; C(peta + 2.65, gedebuk(53, 74, .16), .9, .1, .12, 'panah mentok'); C(peta + .35, saring(der(2.5, 54), None, 170) * np.linspace(.15, 1.2, N(2.5)) ** 1.5, .7, .25, .2, 'tekanan merayap dari timur'); C(peta + .5, tutup(saring(der(2.3, 55), 900, 3200, 1) * lambat(2.3, 56, 4, .2, 1), .4, .2), .10, .2, .05, 'warna merembes di kertas')
# 6 Bouck: teropong turun
dingin(C, bouck, jalan, .9, 60); C(bouck + .02, tarik_napas(61, .5), .7, 0, .05); C(kt('lyle') + .15, denting(62, (900, 1700), .05), .35, .1, .05, 'teropong turun'); C(kt('lyle') + .18, seret(.35, 63, 'kayu', .3), .28, .1, .04); [salju(bouck + d, bouck + d + .5, .45, 64 + 5 * i, .3, p) for i, (d, p) in enumerate([(1.0, -.4), (1.35, .3), (1.75, -.1)])]; C(kt('twenty') + .1, bisikan(1.1, 66), .22, .3, .06)
# 7 teropong ke jalan
C(jalan + .12, seret(.35, 77, 'kayu', .3), .45, .1, .04, 'teropong naik'); C(jalan + .44, denting(78, (900, 1700), .05), .5, .1, .05); C(jalan + .5, tutup(gedebuk(70, 160, .04), .001, .02), .6, 0, .03, 'teropong menempel'); dingin(C, jalan, ladang, .55, 71); C(jalan + .4, saring(langkah_regu(6, .36, 72, 16, 'kerikil'), 120, 1500), .60, 0, .35, 'iring-iringan jauh'); C(jalan + .3, saring(der(ladang - jalan - .3, 73), None, 120) * np.linspace(.2, 1, N(ladang - jalan - .3)), .55, 0, .3); [C(jalan + .2 + .75 * i, jantung(74 + i), .6) for i in range(3)]
# 8 naik dari ladang
dingin(C, ladang, pagar, 1.0, 80); salju(ladang + .05, ladang + 1.2, .9, 81, .46); D = pagar - ladang; y = langkah_regu(int(D / .4) + 1, .40, 84, 16, 'tanah')[:N(D)]; C(ladang, y * np.linspace(.3, 1.1, len(y)), .9, 0, .25, 'ratusan langkah'); C(ladang, tutup(angin(D, 85, .8) * np.linspace(.4, 1.2, N(D)), .3, .1), .7, 0, .1)
# 9 pagar: hening di kawat, lalu tembakan dan lari
T9 = kt('nobody') - .12; dingin(C, pagar, lagi, .8, 90); regu_jalan(C, pagar, T9, .95, 91, .42, 0, 6); C(pagar + .35, denting(92, (1700, 2600, 3900), .30), .32, -.2, .25, 'kawat berdenting'); C.redam(T9 - .30, .28, .3); mg(T9 - .13, T9 + 1.32, .85, 93, -.1); [kena_salju(T9 - .20 + .055 * i, .55 + .35 * abs(np.sin(i * 1.7)), .7 * np.sin(i * 2.3), 94 + 2 * i) for i in range(26)]; [C(T9 + x, siul(.22, 150 + i, 2600, 1200), .13, p, .06, 'peluru lewat') for i, (x, p) in enumerate([(.05, .5), (.35, -.5), (.7, .3), (1.0, -.2)])]
C(T9 + .12, teriakan(1.5, 156, 5), .55, .1, .12, 'berteriak kaget'); C(T9 + .5, langkah_regu(7, .23, 157, 10, 'tanah'), 1.05, 0, .1, 'lari balik'); C(T9 + .9, denting(158, (1500, 2400, 3300), .35), .28, .4, .25, 'kawat kena')
# 10 coba lagi: rentetan panjang, laras mendesis, selongsong
kokang(C, lagi - .02, .45, .1, 200); mg(lagi + .15, senja - .78, 1.15, 201); dingin(C, lagi, senja, .4, 205); C(kt('try') + .2, teriakan(1.3, 206, 5), .28, .4, .25, 'teriakan jauh'); selongsong(C, lagi + .5, .30, 207, 20, .13); C(senja - .76, desis(.8, 208), .55, .1, .08, 'laras mendesis'); C(senja - .70, tarik_napas(209, .8), .75, -.1, .05)
# 11 senja: tidak ada tembakan lagi, tinggal yang terluka
dingin(C, senja, habis, 1.25, 210); C(senja, tutup(nada(np.linspace(98, 65, N(2.4))) + .5 * nada(np.linspace(147, 98, N(2.4))), .7, .5), .10, 0, .3, 'nada turun'); [C(senja + a + .15, tarik_napas(214 + i, 1.), .75, p, .08, 'menahan sakit') for i, (a, p) in enumerate([(.75, -.4), (1.3, .4), (1.85, 0.)])]; senapan_jauh(C, senja + .3, senja + 1.1, .22, .6, 217); C(kt('fourteen') - .03, gedebuk(218, 48, .30), 1.05, 0, .25, 'angka 14')
# 12 hampir habis: tiga peluru terakhir, selongsong melayang, laras berasap, penembak tersentak
dingin(C, habis, siap, .7, 220); mg(habis - .02, habis + .30, 1.0, 221); klik_kosong(C, habis + .42, .85, .1, 224); C(habis + .36, desis(.9, 227), .55, .1, .08, 'laras berasap'); C(habis + .48, tarik_napas(228, .5), .6, 0, .05); C(habis + .3, denting(225, (2100, 3400, 5200), .55), .42, 0, .25, 'selongsong terakhir berputar'); klik_kosong(C, habis + .80, .6, .1, 226)
# 13 peluit; di belakangnya bayangan bergerak
dingin(C, siap, hutan, .9, 230); C(siap + .15, seret(.5, 231, 'kayu', .2), .30, -.2, .04, 'tangan naik'); C(siap + .45, denting(232, (2800, 4100), .10), .26, -.1, .06, 'peluit'); C(kt('leave') + .1, tarik_napas(233, .5), .7, 0, .05); [salju(siap + .3 + .2 * i, hutan - .1, .32, 234 + 7 * i, .36, p) for i, p in enumerate([-.5, .4])]; C(siap + 1.05, derit_kayu(.35, 238, 60), .35, .5, .15, 'ranting')
# 14 lewat hutan
dingin(C, hutan, satu, .9, 240); salju(hutan + .05, satu - .05, .95, 241, .35, -.1); salju(hutan + .2, satu - .05, .55, 251, .37, .4); [C(hutan + x, gedebuk(260 + i, 190, .03), .6, p, .1, 'ranting patah') for i, (x, p) in enumerate([(.35, .3), (1.1, -.4), (1.9, .2)])]; [C(hutan + .1 + .62 * i, jantung(263 + i), .6 + .06 * i) for i in range(5)]; C(kt('woods') + .1, bisikan(1.1, 268), .30, .3, .08); C(kt('side') - .05, gedebuk(269, 50, .3), .9, 0, .2, 'lubangnya terbuka')
# 15 satu per satu: bentakan, senapan mengarah, tangan naik
dingin(C, satu, punggung, .9, 270); [salju(satu + .02, x + .15, .75 - .14 * i, 284 + 20 * i, .34, p) for i, (x, p) in enumerate([(kt('one') - .15, -.35), (kt('hole') - .05, 0.), (kt('time', 1) - .1, .35)])]; [(C(x, teriakan(.55, 271 + i, 1), .62 - .12 * i, p, .1, 'bentakan'), C(x + .05, denting(274 + i, (700, 1500, 2300), .06), .55 - .1 * i, p, .08, 'senapan terangkat'), C(x + .2, seret(.3, 277 + i, 'kayu', .3), .4 - .08 * i, p, .05), C(x, gedebuk(280 + i, 62, .14), .8 - .1 * i, p, .12)) for i, (x, p) in enumerate([(kt('one') - .15, -.35), (kt('hole') - .05, 0.), (kt('time', 1) - .1, .35)])]
# 16 senapan di punggung
dingin(C, punggung, pelatuk, .7, 290); salju(punggung + .05, punggung + 1.1, .95, 291, .30, .35); C(kt('gun') + .22, denting(296, (620, 1300, 2100), .07), .75, .1, .08, 'laras menyentuh'); C(kt('gun') + .22, gedebuk(297, 78, .10), 1.0, .05, .08); C(kt('back') + .1, tarik_napas(298, .9), .8, -.2, .05, 'Bouck menahan napas'); [C(punggung + .1 + .55 * i, jantung(299 + i), .7 + .08 * i) for i in range(4)]
# 17 pelatuk; waktu melambat
C(pelatuk, angin(kosong - pelatuk, 310, .4), .45); C(kt('pulls') + .05, seret(.5, 311, 'logam', .15), .28, 0, .05, 'pelatuk mulai ditarik'); [C(pelatuk + .15 + .5 * i, jantung(312 + i), .85) for i in range(2)]; waktu_melambat(C, SLa, 1.0, 315); jantung_lambat(C, SLa + .15, kosong - .30, .95, 316); C(SLa + .5, lambat(1.2, 317, 1.5) * saring(der(1.2, 318), None, 220), .6, 0, .1); C(SLa + .9, tutup(saring(der(.8, 319), 1500, 4200, 1) * np.linspace(0, 1, N(.8)) ** 2, .02, .01), .16, 0, .05, 'pegas pelatuk')
# penutup: pelatuk sampai ujung, lalu senyap
C(kosong - .9, tutup(seret(.9, 330, 'logam', .12) * np.linspace(.3, 1.3, N(.9)), .2, .01), .55, .1, .04, 'pelatuk ditarik habis'); C(kosong - .55, tarik_napas(331, .55), .8, -.2, .05, 'napas tertahan'); C.redam(kosong + .02, TOTAL - kosong - .04, 0.)
for w, n, l, k in [('and', 0, .5, .3), ('field', 0, .6, .5), ('it', 1, .35, .45), ('you', 2, .4, .5), ('through', 0, .35, .55), ('them', 0, .4, .55), ('wounded', 0, .7, .6)]: C.redam(kt(w, n) - .06, l, k)      # kata pendek yang kalah dari efek
C.minggir(KF, 22.)
C.simpan(sys.argv[1])
