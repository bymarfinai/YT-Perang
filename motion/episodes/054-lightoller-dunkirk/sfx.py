# 054 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta adegan di scene (ADEGAN, tSplash, tLewat, tTembak, tLedak, SL).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/054-lightoller-dunkirk/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
KJ = R + '/output/mf/054-lightoller-dunkirk/kata.js'; kt = kata(KJ); TOTAL = kt('titanic') + 4.0; C = Campur(TOTAL)
roda, pantai, antre, papan, navy, owner = kt('and') - .1, kt('up') - .1, kt('so') - .1, kt('its') - .1, kt('navy') - .2, kt('owner') - .22
lepas, pesawat, mainan, lambat_, belok, perusak = kt('and', 2) - .1, kt('plane') - .15, kt('his') - .1, kt('so', 1) - .1, kt('and', 4) - .1, kt('they', 1) - .1
kabin, penuh, ombak, pulang, roda2, titanic = kt('twenty', 1) - .12, kt('then', 1) - .1, kt('shes', 1) - .1, kt('they', 3) - .1, kt('twenty', 2) - .1, kt('he', 3) - .1
tSplash, tLewat, tTembak, tLedak, SLa, SLb = .15, kt('and') - .25, kt('shooting', 1) - .3, kt('dunkirk') - .1, kt('waits') + .32, belok
F0 = 104
def perahu(a, z, v, b, rpm=lambda u: 1. + 0 * u):        # kapal kecil berjalan: mesin, haluan membelah, laut
    C(a - .05, mesin(z - a + .1, b, rpm), .55 * v, 0, .06); C(a, belah(z - a, b + 1), .55 * v, .1); C(a, laut(z - a, b + 2, 1.), .45 * v)
def ciprat(t, b, v=.5, pan=0.):                           # satu peluru masuk air
    d = .3; C(t, tutup(saring(der(d, b), 700, 6000, 1) * turun(d, .06, .001), .001, .1), v, pan, .05)
def dermaga(a, z, v, b): C(a, laut(z - a, b, .5), .35 * v); C(a, angin(z - a, b + 1, .2), .3 * v); [C(a + .8 + 1.7 * i, camar(b + 2 + i), .12 * v, (-1) ** i * .5, .3, 'camar') for i in range(int((z - a - .8) / 1.7) + 1)]
def gumam(a, z, v, b): C(a, saring(sorak(z - a, b, 40), 160, 1300), .22 * v, 0, .2)   # orang banyak, tanpa kata
# 1 peluru menyisir lambung, pesawat lewat di atas
perahu(0, roda, 1.1, 10); [ciprat(tSplash + .07 * i, 11 + i, .55, .6) for i in range(22)]; [ciprat(tSplash + .25 + .08 * i, 40 + i, .35, -.6) for i in range(16)]
C(.2, senapan(.9, 60, 15, .8), .45, -.1, .15, 'tembakan'); C(0, lintas(61, 2.1, 7, 140, F0, .45), .85, 0, .12, 'PESAWAT LEWAT')
# 2 roda kemudi diputar, kayu berderit
perahu(roda, pantai, 1.0, 70); C(roda + .1, erang(1.2, 71, 180, .6), .35, -.2, .05, 'roda berderit'); C(kt('little'), decit(.4, 72), .14, -.2); C(kt('twenty') - .1, gedebuk(73, 120, .05), .25, 0, .05)
# 3 pantai: dentuman di pasir, ombak pecah, orang banyak
C(pantai, laut(antre - pantai + .2, 80, .8), .55); gumam(pantai, papan, 1., 81); C(pantai, angin(papan - pantai, 82, .3), .4)
for i, a in enumerate((pantai + .5, kt('enemy') - .1, kt('sea') - .1)): C(a, plume(83 + i, 1.1), 1.05, (-.4, -.6, .5, -.2)[i], .3, 'BOM DI LAUT')
C(pantai + .2, langkah(10, .42, 87), .3, .3)
# 4 geladak kosong, tangan meraih pagar
C(antre + .2, gedebuk(90, 140, .05), .45, -.3, .05, 'tangan di pagar'); C(antre + .55, gedebuk(91, 150, .05), .4, -.4, .05); C(antre, saring(der(papan - antre, 92), 300, 2500, 1) * .3, .25)
# 5 papan nama dirobohkan ledakan
C(papan, langkah(8, .38, 100), .5, .2, .1, 'sepatu di pasir'); C(papan, angin(navy - papan, 101, .4), .4); C(papan + .3, ledak(102, 1.0, .8), .6, -.5, .35)
C.redam(tLedak - .1, .15, .35); C(tLedak, ledak(103, 1.6), 1.45, .3, .25, 'LEDAKAN'); C(tLedak + .35, erang(.5, 104, 160, .8), .4, .1); C(tLedak + .7, gedebuk(105, 90, .1), .7, .1, .1, 'papan roboh'); C(tLedak + .2, api(navy - tLedak, 106, .7), .35)
# 6 dermaga pagi, sepatu perwira naik ke kapal
dermaga(navy, lepas, 1., 110); C(navy + .25, langkah(3, .45, 111), .55, -.3, .1, 'sepatu di dermaga'); C(navy + 1.5, gedebuk(112, 95, .1), .75, -.1, .1, 'naik ke geladak'); C(navy + 1.55, erang(.6, 113, 150, .5), .3)
# 7 tambang jatuh, tangan di roda
dermaga(owner, lepas, .9, 120); C(owner + .45, gedebuk(121, 70, .14), .6, -.4, .1, 'tambang jatuh'); C(owner + .6, saring(der(.5, 122), 400, 2000, 1) * turun(.5, .15), .25, -.4); C(kt('lightoller') + .1, erang(.8, 123, 200, .5), .3, 0, .05, 'roda')
# 8 mesin menyala, kapal menjauh dari dermaga
dermaga(lepas, pesawat, .7, 130); C(lepas + .1, mesin(pesawat - lepas, 131, lambda u: .5 + .5 * np.minimum(1, u * 2)), .8, 0, .06, 'mesin'); C(lepas + .5, laut(pesawat - lepas - .5, 132, 1.), .45)
# 9 menukik dari atas kap mesin: mesin meraung, senapan
C(pesawat - .1, radial(mainan - pesawat + .1, 140, F0, rpm=lambda u: 1. + .25 * u, kasar=.9), 1.05, 0, .05, 'MESIN MENUKIK'); C(pesawat, angin(mainan - pesawat, 141, .9), .9)
C(tTembak, senapan(1.6, 142, 15, 1.), 1.15, 0, .12, 'TEMBAK'); [ciprat(tTembak + .55 + .06 * i, 143 + i, .35, -.2) for i in range(14)]
# 10 kenangan: ruang makan sunyi, pesawat mainan mendesing di tangan
C(mainan, saring(der(lambat_ - mainan, 150), 60, 400, 1) * .12, .3); C(mainan + .3, nada(np.full(N(.06), 1.)) * 0, 0)
[C(mainan + .6 + 1.0 * i, gedebuk(151 + i, 900, .015), .10, .4, .2, 'jam dinding') for i in range(3)]
C(kt('how', 1) - .3, saring(angin(1.3, 155, .9), 600, 4000), .5, -.3, .1, 'wuuung mainan'); C(kt('attack') + .15, gedebuk(156, 240, .05), .55, .2, .1, 'kapal digeser'); C(kt('attack') + .3, gedebuk(157, 180, .06), .45, -.1, .1, 'pesawat ke taplak')
# 11 gerak lambat: semua teredam, jantung, deret cipratan merayap
C.redam(SLa - .1, .2, .3); z = SLb - SLa; C(lambat_, radial(SLa - lambat_ + .1, 160, F0), .85, 0, .08); C(SLa, tutup(saring(radial(z, 161, 30), None, 240), .05, .05), 1.0, 0, .1, 'raung melambat')
[C(SLa + .1 + .7 * i, jantung(162), .55) for i in range(int(z / .7))]; [C(SLa + .1 + z / 26 * i * 1.0, saring(der(.4, 170 + i), 200, 1200, 1) * turun(.4, .12), .22, 0, .2) for i in range(26)]
# 12 banting kemudi: pesawat lewat di atas lensa, peluru menghujam jalur lama
C(SLb - .05, lintas(180, 1.8, 3, 150, F0, .35), 1.5, 0, .1, 'PESAWAT DI ATAS'); C(SLb, senapan(.8, 181, 15, 1.), 1.0, .2, .1); [ciprat(SLb + .03 * i, 182 + i, .6, (-1) ** i * .3) for i in range(24)]
C(kt('turns') - .05, erang(1.2, 210, 120, 1.4), .7, 0, .1, 'kayu berderit'); C(kt('turns'), belah(1.6, 211), 1.0, .2, .1, 'semburan'); perahu(SLb, perusak, 1., 212)
# 13 perusak di samping: mesin besar, sepatu di tangga besi
C(perusak, mesin(kabin - perusak, 220, lambda u: .45 + 0 * u), .9, -.4, .1, 'perusak'); C(perusak, laut(kabin - perusak, 221, 1.2), .5); gumam(perusak, kabin, 1.1, 222)
[C(kt('climbing') - .4 + .38 * i, denting(223 + i, (280, 640, 1400), .05), .38, -.4, .1, 'tangga') for i in range(7)]; [C(perusak + 1.2 + .5 * i, gedebuk(240 + i, 85, .08), .55, -.2, .1, 'mendarat di geladak') for i in range(5)]
# 14 kabin terisi: sepatu, ransel, napas
C(kabin, saring(sorak(penuh - kabin, 250, 30), None, 900), .35, 0, .15); C(kabin, langkah(int((penuh - kabin) / .14), .14, 251), .55, 0, .1, 'sepatu di kabin')
for w, n in (('forty', 1), ('seventy', 0)): C(kt(w) - .05, gedebuk(252 + len(w), 70, .12), .7, 0, .1, 'angka')
C(kt('seventy') + .2, decit(.5, 255), .25, .3, .1, 'pintu tak bisa menutup')
# 15 geladak penuh: lambung mengerang, makin rendah
perahu(penuh, ombak, .9, 260, lambda u: .9 - .2 * u); C(penuh + .3, erang(ombak - penuh - .3, 261, 60, 1.2), .55, 0, .1, 'lambung mengerang'); gumam(penuh, ombak, .9, 262)
C(kt('hundred') - .05, gedebuk(263, 60, .14), .7); C(kt('hundred', 1) - .05, gedebuk(264, 54, .16), .85)
# 16 ombak perusak menyapu geladak
C(ombak, mesin(pulang - ombak, 270, lambda u: .5 + 0 * u) * np.linspace(.4, 1, N(pulang - ombak)), .8, -.5, .1, 'perusak lewat'); C(kt('passing') - .4, laut(2.5, 271, 2.), 1.2, -.3, .15, 'OMBAK')
C(kt('passing') - .2, gemericik(3.0, 272, 26), .8, 0, .1, 'air di geladak'); C(kt('passing'), erang(1.4, 273, 70, 1.6), .7, 0, .1); C(kt('sink') - .1, decit(.5, 274), .25)
# 17 sampai di Inggris: senja, sepatu tak habis-habis, cangkir diambil
dermaga(pulang, roda2, 1., 280); C(pulang + .3, langkah(int((roda2 - pulang - .3) / .32), .32, 281), .5, .2, .1, 'sepatu turun'); gumam(pulang, roda2, .8, 282)
[C(kt('men') + .35 * i - .1, denting(283 + i, (1900, 3300, 5200), .05), .3, -.2, .05, 'cangkir') for i in range(7)]
# 18 dua puluh delapan tahun: laut tenang, roda
C(roda2, laut(titanic - roda2, 290, .6), .5); C(roda2, angin(titanic - roda2, 291, .3), .35); C(roda2 + .4, erang(.9, 292, 190, .4), .25)
# 19 malam 1912: kapal besar berlampu, sekoci turun, peluit jauh
C(titanic - .1, saring(laut(TOTAL - titanic, 300, .7), None, 1200), .6); C(titanic + .4, erang(2.6, 301, 230, .6), .35, -.3, .2, 'katrol sekoci')
C(titanic + 1.2, tutup(nada(np.full(N(2.2), 82.)) + .5 * nada(np.full(N(2.2), 123.)), .4, .9), .4, 0, .5, 'peluit kapal'); C(titanic, saring(sorak(TOTAL - titanic, 302, 30), 200, 900), .12, .3, .4)
C.minggir(KJ, 11)
C.simpan(sys.argv[1])
