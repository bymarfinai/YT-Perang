# 051 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (HT, HG, HP, SL, lintasan pesawat).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/051-penjara-amiens/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/051-penjara-amiens/kata.js'; kt = kata(K); TOTAL = 67.8; C = Campur(TOTAL)
A = lambda w, n=0, d=.1: kt(w, n) - d
perintah, tiang, jam, peta, halaman, rendah, bom = A('and', 1), A('but'), A('its', 0, .32), A('its', 1, .12), A('more'), A('the', 4), A('the', 6)
asap, gedung, pintu, palka, kokpit, tombol, lari, batal = A('nobody'), A('the', 8), A('blow'), A('and', 4), A('up'), A('its', 2, .06), A('running', 0, .06), A('so', 1)
desa, tangkap, sepi, pulang, tutup_ = A('two'), A('and', 7), A('a', 2), A('and', 9), A('and', 10)
HT, HG, HP, SLa = kt('hit'), kt('hit', 1), kt('doors') - .02, A('and', 5) + .62; VB = 26
def dingin(a, z, v, b, s=.35): C(a - .1, angin(z - a + .25, b, s), v, 0, .08)
def ruang(a, z, v, b): C(a - .1, saring(angin(z - a + .25, b, .1), None, 500), v, 0, .2)                        # gema ruang batu
def terbang_(a, z, v, b, f=60, **k): C(a - .05, radial(z - a + .15, b, f, kasar=.8, **k), v, 0, .05); C(a, angin(z - a + .1, b + 5, .3), v * .6)
def kabin(a, z, v, b, **k): C(a - .05, saring(radial(z - a + .15, b, 58, **k), None, 620), v * 1.25, 0, .04); C(a, angin(z - a + .1, b + 5, .3), v * .35, .1)
def lewat_(t, b, v, p=0., f=108, lama=1.7, d=7, laju=150): C(t - lama / 2, lintas(b, lama, d, laju, f), v, p, .12, 'pesawat lewat')
def orang(a, z, v, b, laju=.27, pan=0., n=3):
    for i in range(n): C(a + .07 * i, saring(langkah(max(2, int((z - a) / laju)), laju, b + i), 350, 5200), v, pan + (-.35, 0, .35)[i], .06)
def detik(a, z, v0, v1, dt=.5):
    n = int((z - a) / dt); [C(a + i * dt, denting(700 + i % 2, ((2600, 4300), (2200, 3700))[i % 2], .014), v0 + (v1 - v0) * i / max(1, n), .15, .05, 'detik') for i in range(n)]
# 1 jendela: dengung mendekat, tangan di jeruji
ruang(0, perintah, .8, 1); C(0, saring(radial(perintah, 3, 54, kasar=.9), None, 900) * np.linspace(.35, 1.6, N(perintah)), 1.0, .1, .15, 'dengung mendekat'); C(.02, denting(5, (210, 480, 900), .12), .5, -.1, .25, 'jeruji')
C(kt('bombers') - .02, gedebuk(6, 48, .28), .6, 0, .2); C(1.86, denting(7, (240, 520, 960), .10), .4, .1, .25, 'jeruji'); lewat_(perintah - .1, 8, .5, .2, 112, 2.0, 5)
# 2 lembar perintah: mesin di balik dinding kabin, pensil melingkari lalu menggaris
def pensil(a, z, v, b, f=9): C(a, saring(der(z - a, b), 1700, 6800, 1) * lambat(z - a, b + 1, f, .35, 1), v, .1, .04, 'pensil')
kabin(perintah, tiang, .75, 20); C(perintah + .25, saring(der(.3, 22), 900, 5200, 1) * turun(.3, .1, .05), .22, 0, .05, 'kertas'); pensil(kt('next') - .15, kt('orders'), .28, 24); pensil(kt('bomb') - .12, kt('you', 3) + .15, .20, 27, 6); C(kt('bomb') - .03, gedebuk(29, 44, .34), .7, 0, .2)
# 3 tiang: langkah dua orang di salju, sepatu berhenti, popor senapan
dingin(tiang, jam, .8, 30, .5); orang(tiang + .3, tiang + 2.7, .4, 31, .52, 0, 1); orang(tiang + .4, tiang + 2.9, .3, 33, .50, .3, 1); C(tiang + 2.95, gedebuk(35, 90, .06), .5, 0, .1, 'berhenti'); C(kt('shot') - .55, denting(36, (620, 1400, 2600), .05), .55, .3, .12, 'kokang'); C(kt('shot') - .42, denting(37, (480, 1100, 2100), .06), .55, .3, .12); C(kt('shot') - .03, gedebuk(38, 46, .3), .7, 0, .25)
# 4 jam: jarum menit berlari ke dua belas
ruang(jam, peta, .8, 40); detik(jam + .06, peta, .55, .85, .15); C(kt('noon') - .02, gedebuk(50, 58, .2), .7, 0, .3)
# 5 peta: pesawat kecil menyeberang, benteng kecil jatuh di meja
C(peta, saring(radial(halaman - peta, 55, 58, kasar=.8), 90, 900) * np.linspace(.4, 1.1, N(halaman - peta)), .55, -.1, .08, 'pesawat peta'); C(peta + .1, saring(der(.35, 56), 700, 4200, 1) * turun(.35, .12, .05), .2, 0, .05, 'kertas peta'); C(kt('amiens') + .15, gedebuk(57, 85, .10), .7, .1, .08, 'maket penjara'); C(kt('amiens') + .17, saring(der(.14, 58), 500, 3000, 1) * turun(.14, .05, .02), .3, .1, .05)
# 6 halaman: ratusan langkah berputar, lalu secarik kertas berpindah tangan
hd = kt('and', 3) - .06; dingin(halaman, rendah, .7, 59); [orang(halaman + .05 * i, hd, .40, 60 + 5 * i, .40 + .03 * i, (-.3, .3)[i]) for i in range(2)]; orang(hd, rendah, .34, 72, .5, .2, 1); C(halaman + 1.2, tutup(nada(2350 + 90 * np.sin(TAU * 34 * T(.5))), .02, .1), .10, .3, .3, 'peluit'); C(hd + 1.38, saring(der(.22, 76), 1800, 7000, 1) * turun(.22, .08, .03), .34, 0, .04, 'kertas berpindah'); C(rendah - 1.1, saring(radial(1.1, 64, 54, kasar=.9), None, 420) * np.linspace(.05, 1.1, N(1.1)), .7, 0, .2, 'dengung datang')
# 7 di bawah perut pesawat: mesin penuh di atas kepala, atap dan orang lewat di bawah
terbang_(rendah, bom, 1.55, 70, 62); C(rendah, angin(bom - rendah, 71, .5), 1.1, 0, .05, 'angin lambung'); [C(rendah + t, saring(der(.4, 72 + i), 200, 2600, 1) * np.hanning(N(.4)), .8, p, .06, 'atap lewat') for i, (t, p) in enumerate(((.05, .5), (.38, -.4), (2.05, 0)))]; lewat_(rendah + 1.3, 78, .8, -.6)
# 8 bom kena tembok: yang utama di HT
lewat_(bom + .1, 81, 1.0, .3); C(HT - .30, ledak(82, .9, .2), .8, -.4, .2, 'bom pertama'); [C(HT - s / VB, gedebuk(110 + i, 66 - 6 * i, .13), .75 + .1 * i, 0, .12, 'bom memantul') for i, s in enumerate((39, 17))]; C.redam(HT - .07, .07, .4)
C(HT, ledak(83, 1.9), 1.6, 0, .25, 'DENTUMAN tembok'); C(HT, gedebuk(84, 40, .42), 1.1, 0, .2); C(HT + .05, kena(85, 7), .5, .1); C(HT + .52, ledak(86, 1.2, .1), .95, .4, .2, 'bom ketiga'); C(HT + 1.15, ledak(87, 1., .2), .85, -.3, .2, 'bom keempat')
[C(HT + .55 + .085 * i, gedebuk(90 + i, 95 + 11 * (i % 7), .05), .42 * (1 - i / 26), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(22)]; C(HT + .3, saring(der(1.9, 115), 700, 4200, 1) * turun(1.9, .8, .2), .30, 0, .15, 'puing dan salju')
# 9 dari udara: asap merayap menutup lubang, gemuruh menjauh, dua pesawat berputar
dingin(asap, gedung, .9, 120); C(asap, saring(coklat(gedung - asap, 121, 110), None, 200), .55, 0, .2, 'gemuruh'); C(asap, desis(gedung - asap, 122), .10); C(asap, saring(radial(gedung - asap, 123, 58), None, 700), .6, -.3, .1, 'berputar'); [C(asap + .15 + .3 * i, gedebuk(124 + i, 120 + 25 * (i % 4), .04), .22, (-.4, .4, .1)[i % 3], .2, 'puing') for i in range(6)]; detik(asap + .2, gedung, .12, .2)
# 10 gelombang kedua: ujung gedung runtuh
dingin(gedung, pintu, .5, 135); lewat_(gedung + .55, 136, 1.1, .2); C(HG - .75, siul(.62, 137), .18, -.2); C.redam(HG - .07, .07, .4); C(HG, ledak(138, 1.7), 1.45, 0, .25, 'DENTUMAN gedung'); C(HG, gedebuk(139, 43, .4), 1.0); C(HG + .42, ledak(140, 1.1, .1), .9, -.3, .2, 'bom kedua')
[C(HG + .4 + .07 * i, gedebuk(141 + i, 90 + 12 * (i % 6), .05), .36 * (1 - i / 20), (-.4, .4, 0)[i % 3], .1, 'puing gedung') for i in range(16)]
# 11 pintu: dari dalam sel, lalu daun pintunya terlempar keluar
ruang(pintu, palka, 1.0, 160); C(HP, ledak(161, 1.1), 1.15, 0, .3, 'pintu jebol'); C(HP, sobek(.4, 162), .5, .2, .2, 'engsel sobek'); C(HP + .10, denting(164, (150, 340, 690, 1240), .3), .7, -.3, .3, 'daun pintu'); C(HP + .55, denting(165, (130, 300, 610), .34), .95, .2, .3, 'pintu jatuh'); C(HP + .55, gedebuk(168, 60, .16), .8, 0, .2); C(HP + .3, langkah(5, .3, 166), .6, .2, .25, 'keluar'); C(HP + .5, langkah(4, .32, 167), .5, -.3, .25)
# 12 palka: pintu palka membuka, bom turun, terkunci
terbang_(palka, kokpit, 1.25, 170, 62); C(palka + .45, saring(radial(.85, 171, 95, kasar=.5), 200, 2400), .5, 0, .05, 'motor palka'); C(palka + 1.30, denting(172, (180, 420, 880), .16), .8, 0, .12, 'palka terkunci'); C(palka + .40, denting(173, (300, 700, 1500), .07), .6, 0, .08); C(palka + 1.32, angin(kokpit - palka - 1.32, 174, .6), .9, 0, .05, 'angin masuk'); C(palka + 1.9, denting(175, (260, 610, 1240), .10), .6, .1, .1, 'bom'); C(palka + 1.45, gedebuk(176, 46, .3), .7, 0, .15); detik(palka + .1, kokpit, .30, .42)
# 13 kokpit
kabin(kokpit, SLa, 1.15, 180); detik(kokpit + .1, SLa, .34, .62, .5); C(kokpit, saring(der(SLa - kokpit, 181), 1500, 5000, 1) * lambat(SLa - kokpit, 182, 38, 0, 1) ** 5, .16, .3, .05, 'panel bergetar'); C(kt('hole') - .05, gedebuk(183, 62, .14), .4, 0, .1); C(kt('call') - .03, gedebuk(184, 48, .28), .75, 0, .15); [C(t, denting(185 + i, (900, 2100), .02), .15, .3) for i, t in enumerate((40.3, 41.6, 42.5))]
C(kt('sees') - .1, saring(radial(SLa - kt('sees') + .1, 189, 60, rpm=lambda u: 1 + .12 * u), None, 900), .5)
[C(SLa - .40 + .09 * i, gedebuk(300 + i, 120 + 18 * i, .05), .45, (-.4, .4)[i % 2], .15, 'bata lepas') for i in range(4)]
C(tombol + .12, denting(301, (900, 2300), .03), .5, .1, .03, 'tutup tombol'); C(tombol + .42, denting(302, (520, 1500), .05), .55, .1, .03); [C(tombol + .5 + .32 * i, tutup(nada(np.full(N(.09), 1250.)), .01, .03), .10, .1, .04, 'lampu siap') for i in range(3)]
# 14 gerak lambat: semua menjauh, tinggal jantung
d = lari - SLa; C(SLa - .02, gedebuk(190, 40, .4), .8, 0, .3); C(SLa, tutup(saring(radial(d, 191, 38, rpm=lambda u: .45 + .55 * np.exp(-u * 8)), None, 250), .02, .10), 1.0); C(SLa + .1, tutup(saring(angin(d - .1, 192, .2), None, 800), .3, .1), .45); [C(SLa + .22 + .60 * i, jantung(193), .66 + .05 * i, 0, .08, 'jantung') for i in range(4)]
[C(SLa + .5 + .42 * i, saring(langkah(1, .3, 194 + i), 150, 1400), .22, (-.3, .3)[i % 2], .35, 'langkah lambat') for i in range(4)]
# waktu normal dari udara: puluhan orang lari di padang salju
C(lari - .02, gedebuk(200, 44, .4), .8, 0, .25); lewat_(lari + .5, 201, .55, 0, 114, 2.0, 5, 160); terbang_(lari, batal, .7, 202, 60); orang(lari, batal, .7, 204, .22); dingin(lari, batal, .7, 207); C(lari + .1, saring(sorak(1.5, 208, 16), None, 2400), .28, 0, .2, 'orang berteriak')
# 15 batal: tutup turun, lampu mati
kabin(batal, desa, .85, 210); C(batal + .84, denting(212, (420, 1050, 2100), .09), .95, .1, .05, 'tutup pengaman'); C(batal + .85, gedebuk(213, 80, .08), .6, 0, .05); C(batal + .93, denting(214, (900, 2400), .03), .45, .1, .03, 'lampu mati'); C(kt('off') - .03, gedebuk(216, 52, .25), .6, 0, .2)
# 16 dari dalam rumah: teredam, langkahnya makin dekat
C(desa, saring(angin(tangkap - desa, 220, .4), None, 900), .8); [C(t, langkah(1, .2, 221 + i), .25 + .10 * i, 0, .15, 'langkah mendekat') for i, t in enumerate(np.arange(desa + .05, tangkap - .1, .27))]; [C(desa + .15 + .95 * i, saring(denting(232 + i, (262, 540, 790, 1310), .7), None, 1800), .35, .2, .35, 'lonceng gereja') for i in range(2)]; C(desa + .3, saring(sorak(1.5, 236, 10), None, 1300), .22, .1, .2, 'warga memanggil'); C(tangkap - .22, saring(langkah(1, .2, 237), 60, 900), .9, 0, .1, 'lantai papan')
# 17 tertangkap: senapan diangkat, dikokang, langkahnya berhenti
dingin(tangkap, sepi, .8, 240); orang(tangkap, tangkap + .5, .7, 241, .25, 0, 1); [C(tangkap + .22 + .13 * i, denting(243 + i, ((620, 1400, 2600), (480, 1100, 2100), (560, 1300, 2400))[i], .05), .75, (-.4, .4, 0)[i], .1, 'kokang') for i in range(3)]; C(tangkap + .58, gedebuk(246, 52, .3), .8, 0, .2, 'berhenti'); [C(tangkap + .75 + .5 * i, jantung(247), .45, 0, .08) for i in range(2)]
# 18 sunyi: angin, api kecil di puing, satu lonceng
dingin(sepi, pulang, 1.0, 340, .6); C(sepi, api(pulang - sepi, 241, .5), .32, .3); C(kt('two', 1) - .05, denting(242, (196, 402, 590, 980), 1.0), .5, 0, .45, 'lonceng'); C(kt('killed') + .5, gedebuk(243, 100, .05), .22, .4, .1, 'bata')
# 19 pulang: ditembak dari belakang, mesin batuk
terbang_(pulang, tutup_, 1.0, 250, 60, rpm=lambda u: 1 - .06 * (np.sin(TAU * 4 * u) > .6) - .04 * u); C(pulang + .45, senapan(1.05, 251, 13), .62, .3, .15, 'senapan pemburu'); C(pulang + .75, senapan(1.25, 252, 12), .5, -.3, .15); C(pulang + 1.15, kena(253, 6), .8, 0, .15, 'kena'); C(pulang + 1.16, ledak(254, .9, .1), .8, 0, .2, 'mesin terbakar'); lewat_(pulang + 1.9, 255, .35, .5, 118); C(pulang + 1.9, desis(1.1, 256), .14)
# 20 kertas perintah di depan lubang: kertas bergetar, diturunkan, tinggal angin dan lonceng jauh
kb = kt('for', 1) - .15; dingin(tutup_, TOTAL, 1.1, 260, .8); C(tutup_ + .05, saring(der(kb - tutup_, 261), 1500, 6500, 1) * lambat(kb - tutup_, 262, 11, 0, 1) ** 2, .22, 0, .05, 'kertas bergetar'); C(kb, saring(der(.9, 263), 700, 4500, 1) * np.hanning(N(.9)), .14, 0, .06, 'kertas turun'); [C(t, gedebuk(264 + i, 130 - 15 * i, .045), .24, p, .2, 'bata jatuh') for i, (t, p) in enumerate(((tutup_ + 1.6, -.3), (kb + 1.3, .3)))]; [C(t, saring(denting(267 + i, (262, 540, 790), 1.1), None, 1800), .36, .3, .5, 'lonceng jauh') for i, t in enumerate((kb + .9, kb + 2.3))]
C.minggir(K, 9)   # narator tetap jelas di tengah ledakan
C.simpan(sys.argv[1])
