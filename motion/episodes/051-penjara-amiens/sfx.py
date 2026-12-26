# 051 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (HT, HG, HP, SL, lintasan pesawat).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/051-penjara-amiens/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/051-penjara-amiens/kata.js'; kt = kata(K); TOTAL = 67.8; C = Campur(TOTAL)
A = lambda w, n=0, d=.1: kt(w, n) - d
romb, sel, lorong, jam, udara, halaman, rendah, bom = A('and', 1), A('but'), A('some'), A('its', 0, .32), A('its', 1, .12), A('more'), A('the', 4), A('the', 6)
asap, gedung, pintu, kejar, kokpit, lihat, lari, batal = A('nobody'), A('the', 8), A('blow'), A('and', 4), A('up'), A('and', 5), A('running', 0, .06), A('so', 1)
desa, tangkap, sepi, pulang, tutup_ = A('two'), A('and', 7), A('a', 2), A('and', 9), A('and', 10)
HT, HG, HP, SLa = kt('hit'), kt('hit', 1), kt('blow') + .08, 45.62
def dingin(a, z, v, b, s=.35): C(a - .1, angin(z - a + .25, b, s), v, 0, .08)
def ruang(a, z, v, b): C(a - .1, saring(angin(z - a + .25, b, .1), None, 500), v, 0, .2)                        # gema ruang batu
def terbang_(a, z, v, b, f=60, **k): C(a - .05, radial(z - a + .15, b, f, kasar=.8, **k), v, 0, .05); C(a, angin(z - a + .1, b + 5, .3), v * .6)
def kabin(a, z, v, b, **k): C(a - .05, saring(radial(z - a + .15, b, 58, **k), None, 620), v * 1.25, 0, .04); C(a, angin(z - a + .1, b + 5, .3), v * .35, .1)
def lewat_(t, b, v, p=0., f=108, lama=1.7, d=7, laju=150): C(t - lama / 2, lintas(b, lama, d, laju, f), v, p, .12, 'pesawat lewat')
def orang(a, z, v, b, laju=.27, pan=0., n=3):
    for i in range(n): C(a + .07 * i, saring(langkah(max(2, int((z - a) / laju)), laju, b + i), 350, 5200), v, pan + (-.35, 0, .35)[i], .06)
def detik(a, z, v0, v1, dt=.5):
    n = int((z - a) / dt); [C(a + i * dt, denting(700 + i % 2, ((2600, 4300), (2200, 3700))[i % 2], .014), v0 + (v1 - v0) * i / max(1, n), .15, .05, 'detik') for i in range(n)]
# 1 jendela: dengung mendekat, tangan di jeruji, goresan di dinding
ruang(0, romb, .8, 1); C(0, saring(radial(romb, 3, 54, kasar=.9), None, 900) * np.linspace(.35, 1.5, N(romb)), 1.0, .1, .15, 'dengung mendekat'); C(.02, denting(5, (210, 480, 900), .12), .5, -.1, .25, 'jeruji')
C(kt('bombers') - .02, gedebuk(6, 48, .28), .6, 0, .2); [C(.6 + .59 * i, saring(der(.2, 8 + i), 1800, 6500, 1) * lambat(.2, 9 + i, 40, .3, 1), .10, -.5, .15, 'goresan') for i in range(6)]
# 2 rombongan di atas salju
terbang_(romb, sel, 1.0, 20, 60); C(romb, radial(3.4, 21, 60, kasar=.95) * np.linspace(.15, 1.1, N(3.4)), .7, 0, .08, 'mendekat'); lewat_(romb + 3.43, 22, 1.35, 0, 112, 2.0, 5); lewat_(romb + 3.95, 23, .8, .5); C(kt('bomb') - .03, gedebuk(25, 44, .34), .95, 0, .2)
# 3 sel, 4 lorong
ruang(sel, lorong, 1.0, 30); [C(sel + .35 + .59 * i, saring(der(.2, 31 + i), 1800, 6500, 1) * lambat(.2, 35 + i, 40, .3, 1), .22, -.5, .2, 'goresan') for i in range(4)]; C(sel + .2, saring(langkah(4, .52, 39), 200, 2600), .4, .4, .35, 'langkah penjaga')
ruang(lorong, udara, 1.0, 40); C(lorong, saring(der(jam - lorong, 41), 300, 2600, 1) * lambat(jam - lorong, 42, 13, .1, 1) ** 2, .30, 0, .2, 'roda troli'); [C(lorong + .25 + .5 * i, denting(43 + i, (1350 + 90 * i, 2900), .05), .16, (-.3, .3)[i % 2], .25, 'mangkuk') for i in range(5)]; C(lorong + .1, langkah(5, .5, 48), .34, .1, .3, 'langkah penjaga')
C(kt('shot') - .03, denting(49, (170, 390, 760, 1300), .28), .75, .2, .35, 'pintu besi')
# 5 jam
detik(jam + .1, udara, .5, .75, .45); C(kt('noon') - .02, gedebuk(50, 58, .2), .6, 0, .3)
# 6 udara, 7 halaman
dingin(udara, halaman, 1.0, 55, .6); C(udara + .2, saring(denting(56, (262, 540, 790, 1310), .8), None, 2600), .28, .4, .4, 'lonceng jauh'); C(halaman - .55, saring(langkah(3, .4, 57), None, 2000), .1)
dingin(halaman, rendah, .7, 58); orang(halaman, rendah, .42, 60, .44); C(halaman + 1.2, tutup(nada(2350 + 90 * np.sin(TAU * 34 * T(.5))), .02, .1), .10, .3, .3, 'peluit'); C(halaman + 1.6, saring(radial(rendah - halaman - 1.6, 64, 54, kasar=.9), None, 420) * np.linspace(.05, 1.1, N(rendah - halaman - 1.6)), .7, 0, .2, 'dengung datang')
# 8 pesawat menyapu di atas kepala (lewat 2,08 dtk sesudah adegan mulai)
dingin(rendah, bom, .6, 70); C(rendah, radial(bom - rendah + .2, 71, 62, kasar=.95) * np.linspace(.2, 1.3, N(bom - rendah + .2)), .9, 0, .06, 'mendekat'); lewat_(rendah + 2.08, 73, 1.5, 0, 112, 2.0, 5); lewat_(rendah + 2.28, 74, .9, -.6); lewat_(rendah + 2.60, 75, .8, .6)
C(rendah + 1.05, saring(der(.35, 76), 400, 3000, 1) * turun(.35, .12, .05), .4, -.2, .1, 'menjatuhkan diri'); C(rendah + 1.36, denting(77, (620, 1330, 2450), .10), .5, .1, .12, 'sepeda jatuh'); C(rendah + 1.38, gedebuk(78, 85, .08), .6, .1, .1); C(rendah + 1.62, gedebuk(79, 70, .10), .55, -.2, .1, 'badan jatuh')
# 9 bom kena tembok: yang utama di HT
C(HT - .95, siul(.62, 80), .20, .2, .1, 'siul'); lewat_(bom + .8, 81, .9, .3); C(HT - .30, ledak(82, .9, .2), .8, -.4, .2, 'bom pertama'); [C(HT - s / 62, gedebuk(110 + i, 66 - 6 * i, .13), .75 + .1 * i, 0, .12, 'bom memantul') for i, s in enumerate((39, 17))]; C.redam(HT - .07, .07, .4)
C(HT, ledak(83, 1.9), 1.6, 0, .25, 'DENTUMAN tembok'); C(HT, gedebuk(84, 40, .42), 1.1, 0, .2); C(HT + .05, kena(85, 7), .5, .1); C(HT + .52, ledak(86, 1.2, .1), .95, .4, .2, 'bom ketiga'); C(HT + 1.15, ledak(87, 1., .2), .85, -.3, .2, 'bom keempat')
[C(HT + .55 + .085 * i, gedebuk(90 + i, 95 + 11 * (i % 7), .05), .42 * (1 - i / 26), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(22)]; C(HT + .3, saring(der(1.9, 115), 700, 4200, 1) * turun(1.9, .8, .2), .30, 0, .15, 'puing dan salju')
# 10 dalam sel: teredam, telinga berdenging, puing dari langit-langit
ruang(asap, gedung, 1.0, 120); C(asap, tutup(nada(3150, gedung - asap), .1, .6), .030); C(asap, saring(coklat(gedung - asap, 121, 110), None, 160), .30); [C(asap + .15 + .23 * i, gedebuk(122 + i, 120 + 25 * (i % 4), .04), .26, (-.4, .4, .1)[i % 3], .2, 'puing') for i in range(8)]; C(asap + .4, saring(langkah(4, .33, 131), 200, 2600), .32, .2, .2); detik(asap + .2, gedung, .10, .18)
# 11 gelombang kedua: ujung gedung runtuh
dingin(gedung, pintu, .5, 135); lewat_(gedung + .55, 136, 1.1, .2); C(HG - .75, siul(.62, 137), .18, -.2); C.redam(HG - .07, .07, .4); C(HG, ledak(138, 1.7), 1.45, 0, .25, 'DENTUMAN gedung'); C(HG, gedebuk(139, 43, .4), 1.0); C(HG + .42, ledak(140, 1.1, .1), .9, -.3, .2, 'bom kedua')
[C(HG + .4 + .07 * i, gedebuk(141 + i, 90 + 12 * (i % 6), .05), .36 * (1 - i / 20), (-.4, .4, 0)[i % 3], .1, 'puing gedung') for i in range(16)]
# 12 pintu sel terlempar
ruang(pintu, kejar, 1.0, 160); C(HP, ledak(161, 1.1), 1.15, 0, .3, 'pintu jebol'); C(HP, sobek(.4, 162), .5, .2, .2, 'engsel sobek'); C(HP + .02, kaca(163, 1.2), .65, 0, .2, 'kaca atap'); C(HP + .10, denting(164, (150, 340, 690, 1240), .3), .7, -.3, .3, 'daun pintu'); C(HP + .55, denting(165, (130, 300, 610), .34), .95, .2, .3, 'pintu jatuh'); C(HP + .3, langkah(6, .22, 166), .6, .2, .25, 'lari'); C(HP + .42, langkah(5, .24, 167), .5, -.3, .25)
# 13 gelombang terakhir, 14 kokpit
terbang_(kejar, kokpit, 1.15, 170, 62); C(kejar, gedebuk(171, 46, .3), .7, 0, .15); lewat_(kejar + 1.4, 172, .5, -.5); detik(kejar + .1, kokpit, .30, .42)
kabin(kokpit, SLa, 1.15, 180); detik(kokpit + .1, SLa, .34, .62, .5); C(kokpit, saring(der(SLa - kokpit, 181), 1500, 5000, 1) * lambat(SLa - kokpit, 182, 38, 0, 1) ** 5, .16, .3, .05, 'panel bergetar'); C(kt('hole') - .05, gedebuk(183, 62, .14), .4, 0, .1); C(kt('call') - .03, gedebuk(184, 48, .28), .75, 0, .15); [C(t, denting(185 + i, (900, 2100), .02), .15, .3) for i, t in enumerate((40.3, 41.6, 42.5))]
C(kt('sees') - .1, saring(radial(SLa - kt('sees') + .1, 189, 60, rpm=lambda u: 1 + .12 * u), None, 900), .5)
[C(SLa - .40 + .09 * i, gedebuk(300 + i, 120 + 18 * i, .05), .45, (-.4, .4)[i % 2], .15, 'bata lepas') for i in range(4)]
# 15 gerak lambat: semua menjauh, tinggal jantung
d = lari - SLa; C(SLa - .02, gedebuk(190, 40, .4), .8, 0, .3); C(SLa, tutup(saring(radial(d, 191, 38, rpm=lambda u: .45 + .55 * np.exp(-u * 8)), None, 250), .02, .10), 1.0); C(SLa + .1, tutup(saring(angin(d - .1, 192, .2), None, 800), .3, .1), .45); [C(SLa + .22 + .60 * i, jantung(193), .66 + .05 * i, 0, .08, 'jantung') for i in range(4)]
[C(SLa + .5 + .42 * i, saring(langkah(1, .3, 194 + i), 150, 1400), .22, (-.3, .3)[i % 2], .35, 'langkah lambat') for i in range(4)]
# 16 waktu normal: tiga pesawat menderu di atas pelari = kejadian terbesar di detik itu
C(lari - .02, ledak(200, 1.3), .9, 0, .25, 'DENTUMAN lintasan'); lewat_(lari + .62, 201, 1.45, 0, 114, 2.0, 5, 160); lewat_(lari + 1.03, 202, 1.1, -.5); lewat_(lari + 1.20, 203, 1.0, .5); orang(lari, batal, .85, 204, .22); dingin(lari, batal, .6, 207); C(lari + .1, saring(sorak(1.5, 208, 16), None, 2400), .26, 0, .2, 'orang berteriak')
# 17 berbelok pergi
terbang_(batal, desa, 1.0, 210, 60, rpm=lambda u: 1 - .06 * u); lewat_(batal + .5, 212, .7, -.4); orang(batal, desa, .3, 213, .25); C(kt('off') - .03, gedebuk(216, 52, .25), .7, 0, .2)
# 18 desa
dingin(desa, tangkap, .75, 220); orang(desa, tangkap, .7, 221, .25); [C(desa + .15 + .95 * i, denting(224 + i, (262, 540, 790, 1310), .7), .35, .2, .35, 'lonceng gereja') for i in range(3)]; C(desa + .5, saring(sorak(1.3, 228, 10), None, 2600), .22, .1, .2, 'warga memanggil')
# 19 tertangkap: truk mengerem, senapan dikokang
dingin(tangkap, sepi, .7, 230); C(tangkap - .05, saring(radial(sepi - tangkap, 231, 30, rpm=lambda u: 1 - .28 * u, kasar=.9), None, 900), .95, .4, .1, 'truk'); C(tangkap + .7, decit(.5, 232), .30, .4, .12, 'rem truk'); C(tangkap + .35, denting(233, (620, 1400, 2600), .04), .5, -.1, .1, 'kokang'); C(tangkap + .47, denting(234, (480, 1100, 2100), .05), .5, -.1, .1); orang(tangkap, sepi, .3, 235, .5)
# 20 sunyi: angin, api kecil di puing, satu lonceng
dingin(sepi, pulang, 1.0, 240, .6); C(sepi, api(pulang - sepi, 241, .5), .32, .3); C(kt('two', 1) - .05, denting(242, (196, 402, 590, 980), 1.0), .5, 0, .45, 'lonceng'); C(kt('killed') + .5, gedebuk(243, 100, .05), .22, .4, .1, 'bata')
# 21 pulang: ditembak dari belakang, mesin batuk
terbang_(pulang, tutup_, 1.0, 250, 60, rpm=lambda u: 1 - .06 * (np.sin(TAU * 4 * u) > .6) - .04 * u); C(pulang + .45, senapan(1.05, 251, 13), .62, .3, .15, 'senapan pemburu'); C(pulang + .75, senapan(1.25, 252, 12), .5, -.3, .15); C(pulang + 1.15, kena(253, 6), .8, 0, .15, 'kena'); C(pulang + 1.16, ledak(254, .9, .1), .8, 0, .2, 'mesin terbakar'); lewat_(pulang + 1.9, 255, .35, .5, 118); C(pulang + 1.9, desis(1.1, 256), .14)
# 22 lubang di tembok: angin, bata terakhir, lonceng jauh
dingin(tutup_, TOTAL, 1.1, 260, .8); [C(t, gedebuk(261 + i, 130 - 15 * i, .045), .24, p, .2, 'bata jatuh') for i, (t, p) in enumerate(((tutup_ + 1.1, -.3), (tutup_ + 3.2, .3)))]; [C(t, saring(denting(265 + i, (262, 540, 790), 1.1), None, 1800), .34, .3, .5, 'lonceng jauh') for i, t in enumerate((64.6, 66.0))]; C(tutup_ + .3, saring(langkah(3, .7, 268), 250, 3500), .2, .2, .1, 'penjaga')
C.minggir(K, 9)   # narator tetap jelas di tengah ledakan
C.simpan(sys.argv[1])
