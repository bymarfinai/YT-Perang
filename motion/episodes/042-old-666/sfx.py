# 042 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (tPecah, tLmp, tKn, SL, KLIK, SNAP, AT).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/042-old-666/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
kt = kata(R + '/output/mf/042-old-666/kata.js'); TOTAL = kt('straight', 2) + 4.1; C = Campur(TOTAL)
dalam, landas, foto, lurus, sunyi, peta, naik, lomba = kt('and') - .1, kt('but') - .1, kt('until') - .15, kt('only') - .1, kt('this') - .15, kt('theres') - .15, kt('youre', 2) - .15, kt('either') - .15
serang, lemp, bangkit, pilot, tukik, putar, pulang = kt('youre', 3) - .15, kt('bombardier') - .2, kt('hes') - .15, kt('pilot') - .2, kt('now') - .23, kt('40') - .4, kt('then', 1) - .15
darat, lubang, hening, hasil, pantai, kursi = kt('bomber', 1) - .2, 60.43, 63.0, 66.42, 68.18, kt('would') - .2
tPecah, tLmp, tKn, tTmb, SLa, KLIK = 30.53, 33.93, 40.90, kt('keeps') + .05, kt('picture') + .55, tukik - .30
def luar(a, z, v, b, f=56, **k): C(a - .05, radial(z - a + .15, b, f, **k), v, 0, .05); C(a, angin(z - a + .1, b + 5, .25), v * .75)      # di luar pesawat
def dalam_(a, z, v, b, bolong=0, **k): C(a - .05, saring(radial(z - a + .15, b, 56, **k), None, 620), v * 1.25, 0, .04); C(a, angin(z - a + .1, b + 5, .3 + .8 * bolong), v * (.35 + 1.1 * bolong), .1)   # di dalam: teredam; bolong = angin masuk
def geletar(a, z, v, b): C(a, saring(der(z - a, b), 1500, 5000, 1) * lambat(z - a, b + 1, 38, 0, 1) ** 5, v, .3)                      # panel bergetar
# 1 pesawat sendirian di langit, lalu ke dalam hidung kaca
luar(0, dalam, 1.0, 10); C(0, lintas(12, 1.5, 7, 100, 62, .22), .55, .3, .1, 'pesawat melintas')
dalam_(dalam, landas, .9, 14); geletar(dalam, landas, .16, 15); C(kt('22') + .02, gedebuk(16, 74, .10), .42)
# 2 lima pemburu lepas landas, satu demi satu lewat kamera
C(landas, saring(radial(foto - landas + .1, 20, 88, kasar=.9), None, 1500), .60, .2)
for i, (t0, p) in enumerate(((-.35, -.3), (.45, .5), (1.5, -.5), (2.3, .4), (3.1, -.2))): C(landas + t0 - .75, lintas(21 + i, 1.9, 7, 62 + 8 * i, 92 + 3 * i, .42), .46, p, .12, 'pemburu lepas landas')
C(landas + .3, langkah(9, .30, 27), .10, -.4)
# 3 kamera pengintai: rana, film digulung; terbang lurus
dalam_(foto, lurus, .85, 30); geletar(foto, lurus, .14, 31)
for i, t in enumerate([kt('here') - .1, kt('pictures') + .05, kt('work') + .1, kt('fly') + .35, kt('pacific') + .1, kt('invasion') + .1, kt('map') + .1, kt('25000') + .2, kt('climbing') + .3]): C(t, jepret(32 + i), (.55, .55, .42, .42, .28, .28, .28, .34, .28)[i], (-.15, .15)[i % 2], .1, 'jepret')
luar(lurus, sunyi, .72, 44); luar(sunyi, peta, .55, 46)
# 4 meja peta
C(peta, saring(radial(naik - peta, 50), None, 200), .55); C(peta + .02, kertas(51, .4), .26); C(kt('invasion') - .15, gedebuk(52, 105, .06), .36, -.2); C(kt('map') - .1, kertas(53, .3), .22, .3); C(20.12, gedebuk(54, 90, .06), .34, .2)
# 5 dua puluh lima ribu kaki; pemburu mendaki
luar(naik, lomba, .80, 56); C(kt('fighters', 1) - .5, saring(lintas(57, 2.2, 26, 60, 100, .7), None, 2400), .9, -.3, .15, 'pemburu mendaki')
dalam_(lomba, serang, .95, 60); geletar(lomba, serang, .18, 61); [C(lomba + .15 + .5 * i, denting(62, (2600, 4300), .012), .07 + .018 * i, .2, .02, 'detik') for i in range(6)]; C(lomba + .4, denting(63, (420, 900, 1700), .05), .22, -.2); C(kt('they') + .1, denting(64, (380, 840, 1500), .05), .22, .3)
# 6 serangan dari depan: senapan hidung, peluru datang, kaca pecah, pemburu lewat
dalam_(serang, tPecah, 1.0, 70); g1 = serang + .55; C(g1, senapan(tPecah - g1 - .05, 71, 11), .62, .1, .10, 'senapan hidung'); C(tPecah - 1.0, saring(senapan(.95, 72, 11, .6), None, 1500), .34, -.3, .25, 'senapan musuh')
C(tPecah - .02, kaca(73, 1.2), .95, 0, .15, 'kaca pecah'); C(tPecah, kena(74, 9), .85, -.1, .12, 'peluru kena'); C(tPecah, gedebuk(75, 60, .14), .7); C(tPecah + .32, kena(76, 5), .55, .4, .12)
for t, p, v, b in ((30.75, -.4, .85, 77), (31.13, .5, .75, 78), (31.68, -.2, .6, 79)): C(t - .8, lintas(b, 1.6, 7, 185, 112), v, p, .10, 'pemburu lewat')
dalam_(tPecah, tLmp, 1.0, 80, .8); C(tPecah + .55, senapan(tLmp - tPecah - .75, 81, 11), .52, .1, .10, 'senapan hidung')
# 7 ledakan melempar dia ke belakang
C.redam(tLmp - .22, .26, .45); C(tLmp, ledak(84, 1.2), 1.15, .05, .2, 'ledakan'); C(tLmp, kaca(85, 1.4), .7, 0, .15); C(tLmp + .03, sobek(.45, 86), .34, .2); C(tLmp + .42, gedebuk(87, 58, .16), .75, 0, .12, 'jatuh ke lantai'); C(tLmp + .75, langkah(3, .14, 88), .22, .2)
C(34.15 - .7, lintas(89, 1.5, 8, 185, 112), .55, .5, .10, 'pemburu lewat')
# 8 bangkit lagi, menembak lagi
dalam_(tLmp + .05, pilot, .9, 90, 1.); C(bangkit, nada(3100, 1.5) * np.exp(-T(1.5) * 1.8), .035); C(kt('up') - .25, gedebuk(91, 90, .07), .34, -.2); C(kt('gun') + .05, denting(92, (460, 980, 1900), .06), .2)
C(tTmb - .32, denting(93, (700, 1600, 2900), .03), .42, .1, .08, 'kokang'); C(tTmb, senapan(pilot + .75 - tTmb, 94, 11), .78, .1, .10, 'senapan lagi')
for t, p, b in ((35.3, -.5, 95), (37.0, .4, 96), (38.55, -.4, 97)): C(t - .8, lintas(b, 1.6, 8, 180, 112), .55, p, .10, 'pemburu lewat')
for t, n in ((35.0, 3), (36.8, 3), (38.4, 3)): C(t, kena(int(t * 9), n), .42, .3, .1)
# 9 pilot kena, tidak mau berbelok
dalam_(pilot, SLa, .95, 100, .35); C(tKn, kena(101, 8), .9, 0, .12, 'kokpit kena'); C(tKn, kaca(102, .9), .8, .1, .12); C(tKn + .01, ledak(103, .7), .8, 0, .15, 'pecah di kokpit'); C(tKn + .38, kena(104, 4), .5, -.3, .1); C(tKn + .3, desis(1.6, 105), .10, .2)
for t, p, b in ((40.15, .4, 106), (41.18, -.4, 107), (42.7, .5, 108), (44.15, -.5, 109)): C(t - .8, lintas(b, 1.6, 7, 180, 112), .62, p, .10, 'pemburu lewat')
for t in (42.4, 43.9): C(t, kena(int(t * 7), 4), .55, .2, .1)
C(tPecah + 11.6, saring(senapan(1.3, 110, 12), None, 1800), .30, .4, .2); C(kt('not') - .05, saring(senapan(1.4, 111, 12), None, 1500), .28, -.4, .2); C(kt('last') + .02, denting(112, (640, 1500), .02), .16)
# 10 gerak lambat: semua suara menjauh, tinggal mesin yang berat, detak jantung, dan pemburu yang merayap lewat
C(SLa - .22, kena(114, 5), .8, .1, .15, 'kokpit kena'); C(SLa - .20, kaca(115, 1.), .55, -.1, .3)
d = KLIK - SLa + .06; C(SLa, tutup(saring(radial(d, 116, 40, rpm=lambda u: .45 + .55 * np.exp(-u * 9)), None, 260), .02, .12), 1.0); C(SLa + .1, tutup(saring(der(d - .1, 117), 90, 420, 1) * lambat(d - .1, 118, 2, .4, 1), .3, .2), .10)
[C(SLa + .28 + .62 * i, jantung(119), .62 + .06 * i, 0, .08, 'jantung') for i in range(3)]
[C(t - 1.0, saring(lintas(120 + i, 1.7, 9, 34, 40, .6), None, 700), .7, p, .3, 'pemburu merayap') for i, (t, p) in enumerate(((47.1, -.4), (47.64, .5)))]
C(KLIK, jepret(124)[:N(.15)], 1.0, 0, .30, 'JEPRET terakhir')
# 11 waktu kembali normal: dentuman terbesar, lalu menukik
C(tukik, ledak(130, 1.7), 1.45, 0, .22, 'DENTUMAN'); C(tukik, gedebuk(131, 42, .4), 1.0); C(tukik + .02, sobek(.4, 132), .3, .3)
z = putar - tukik; C(tukik, radial(z + .1, 133, 62, rpm=lambda u: 1 + .55 * u ** 1.2, kasar=.9), 1.7, 0, .06, 'menukik'); C(tukik, angin(z + .1, 134, .9) * np.linspace(.6, 1.5, N(z + .1)), 1.2); C(tukik + .8, erang(1.8, 135, 74, 1.3), .30, .2)
C(tukik - .1, lintas(136, 1.6, 6, 190, 112, .4), .95, -.4, .1, 'pemburu lewat'); C(tukik + .35, senapan(1.0, 137, 13), .55, .3, .12, 'senapan punggung'); C(tukik + 1.6, senapan(1.7, 138, 13), .46, -.2, .12); C(tukik + 1.05, saring(senapan(2.0, 139, 11), None, 1700), .34, -.5, .2)
# 12 empat puluh menit rendah di atas laut
z = pulang - putar; luar(putar, pulang, 1.2, 141, 60, rpm=lambda u: 1.05 + .05 * np.sin(9 * u)); C(putar, laut(z, 142, 1.4), .35)
C(putar - .1, senapan(1.05, 143, 12), .62, .1, .1, 'senapan hidung'); C(putar + 1.5, senapan(2.1, 144, 13), .56, -.3, .1, 'senapan punggung'); C(putar + 1.6, senapan(1.0, 145, 12), .45, .3, .1); C(putar + .1, saring(senapan(.8, 146, 11), None, 1700), .32, .5, .2); C(putar + 1.55, saring(senapan(1.0, 147, 11), None, 1700), .32, -.5, .2)
for dt, p, b in ((1.05, .5, 148), (2.75, -.5, 149)): C(putar + dt - .8, lintas(b, 1.6, 8, 170, 112), 1.0, p, .1, 'pemburu lewat')
[C(putar + .5 + .45 * i, plume(150 + i, .4), .18, (-.6, .5, -.3, .6, .2)[i], .2) for i in range(5)]
# 13 pemburu kehabisan bensin; pesawat pulang dengan mesin batuk
z = darat - pulang; C(pulang, radial(z + .1, 160, 52, rpm=lambda u: 1 - .05 * (np.sin(TAU * 1.4 * u * 2.8) > .7)), 1.0, 0, .06); C(pulang, angin(z, 161, .5), .7); [C(pulang + b - .55, saring(lintas(162 + i, 2.2, 16, 95, 104, .3), None, 2600), .6, p, .2, 'pemburu menjauh') for i, (b, p) in enumerate(((.1, .4), (.45, -.5), (.8, .5)))]
# 14 mendarat tanpa rem
tS = darat + .42; C(darat - .1, radial(1.9, 170, 50, rpm=lambda u: 1 - .45 * u), 1.0, .1); C(tS, decit(.55, 171), 1.0, -.1, .15, 'roda menyentuh'); C(tS, gedebuk(172, 48, .26), 1.0, 0, .12); C(tS + .25, gedebuk(173, 56, .18), .6)
C(tS + .05, saring(der(lubang - tS + .2, 174), 50, 420, 1) * lambat(lubang - tS + .2, 175, 22, .4, 1), .30, 0); C(kt('brakes') - .25, decit(.75, 176), .85, .3, .15); C(kt('brakes'), erang(1.0, 177, 90, 1.2), .28)
# 15 lubang dihitung: satu tok kecil tiap lubang baru
C(lubang, angin(hening - lubang + .3, 180, .3), .55); C(lubang, saring(radial(1.6, 181, 40, rpm=lambda u: 1 - .75 * u), None, 700), .55)
a, z = kt('187') - .3, kt('holes') - .1; [C(a + (z - a) * (i / 26) ** .8, kena(182 + i, 1), .10 + .008 * i, (-1) ** i * .4, .12) for i in range(27)]; C(z, gedebuk(210, 66, .12), .5)
# 16 sunyi di samping pesawat
C(hening, angin(pantai - hening + .2, 220, .5), .62); [C(t, denting(221 + i, (1250 - 90 * i, 2600), .03), .05, .4, .3) for i, t in enumerate((63.6, 64.35, 65.35, 66.0))]; C(hening + .2, langkah(3, .7, 224), .09, -.3, .1)
# 17 foto-fotonya dipakai; pendaratan
C(hasil + .1, kertas(230, .3), .3); C(kt('pictures', 1) - .05, gedebuk(231, 110, .05), .34, -.2); C(kt('pictures', 1) + .35, kertas(232, .25), .24, .3)
z = kursi - pantai; C(pantai, laut(z - .05, 240, 1.6), .80); C(pantai, mesin(z, 241), .8, .3); C(pantai + .12, denting(242, (180, 420, 760, 1300), .16), .5, .3, .15, 'pintu perahu jatuh'); C(pantai + .14, gedebuk(243, 56, .18), .6, .3); C(pantai + .2, langkah(11, .24, 244), .34, .1, .08); C(pantai + .2, gemericik(z - .35, 245, 46), .55, .1)
[C(pantai + t, ledak(246 + i, .8, .85), .36, p, .4, 'tembakan jauh') for i, (t, p) in enumerate(((.55, -.6), (1.45, .5), (2.05, -.3)))]
# 18 kursi kosong: angin lewat kaca yang pecah, rantai peluru berayun; berakhir dengan satu jepret pelan sesudah pertanyaannya
C(kursi + .35, angin(TOTAL - kursi - .35, 260, 1.0) * np.linspace(.3, 1, N(TOTAL - kursi - .35)), 1.0); C(kursi, saring(radial(TOTAL - kursi, 261, 50), None, 240) * np.clip(np.linspace(0, (TOTAL - kursi) / 1.2, N(TOTAL - kursi)), 0, 1), .45); [C(kursi + t, denting(262 + i, (1900 + 130 * i, 3700), .03), .09, p, .25) for i, (t, p) in enumerate(((.5, .2), (1.3, -.2), (2.5, .3), (3.6, 0)))]
C(kt('straight', 2) + 1.15, jepret(270), .75, 0, .35, 'jepret penutup'); C(kt('straight', 2) + 1.17, gedebuk(271, 46, .35), .7, 0, .25)
C.minggir(R + '/output/mf/042-old-666/kata.js', 8)   # narator tetap jelas di tengah tembakan
C.simpan(sys.argv[1])
