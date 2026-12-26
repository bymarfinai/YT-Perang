# 052 — tiap bunyi menempel ke kejadian di gambar; detiknya sama dengan konstanta di scene (ADEGAN, RT_, T, SL). Sesudah gerak lambat scene memakai JW(tl(..)) + jeda, jadi di sini cukup detik narator + jeda.
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/052-robert-johnson/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
K = R + '/output/mf/052-robert-johnson/kata.js'; kt = kata(K); TOTAL = kt('flying', 3) + 4.2; C = Campur(TOTAL)
A = dict(hook=0, jebak=kt('trapped') - .25, belakang=kt('enemy') - .3, cermin=kt('right') - .1, tak=kt('fight') - .5, harap=kt('so') - .1, kilas=kt('its') - .15, johnson=kt('pilots') - .3, kawal=kt('covering') - .15, enam=kt('when') - .15, macet=kt('his') - .15, celah=kt('opens') - .25,
  s1=kt('german') - .25, s2=kt('comes') - .2, s3=kt('again', 1) - .1, sejajar=kt('then') - .1, lambai=kt('looks') - .1, mundur=kt('drops') - .3, habis=kt('then', 1) - .1, kosong=kt('hes') - .1, salam=kt('so', 1) - .1, pergi=kt('rocks') - .15, tebing=kt('johnson', 1) - .3, empat=kt('four') - .15, hitung=kt('tried') - .3, cahaya=kt('gave') - .2, lagi=kt('five') - .15)
hp, b1, b2, b3, b4, stop = kt('runs') + .02, kt('opens', 1) + .02, kt('does') - .1, kt('again', 1) - .02, kt('starts') - .05, kt('stops') + .04; SLa = kt('stops') + .18
batuk = lambda u: 1 - .07 * (np.sin(TAU * 1.3 * u * 2.4) > .72)                                             # mesin yang rusak: tersendat
def sakit(a, z, v, b): C(a - .05, radial(z - a + .15, b, 50, rpm=batuk, kasar=.95), v, 0, .05); C(a, angin(z - a + .1, b + 5, .35), v * .7)
def kabin(a, z, v, b): C(a - .05, saring(radial(z - a + .15, b, 50, rpm=batuk, kasar=.9), None, 640), v * 1.2, 0, .04); C(a, angin(z - a + .1, b + 5, 1.1), v * 1.1, .1); C(a, saring(der(z - a, b + 9), 1500, 5000, 1) * lambat(z - a, b + 1, 38, 0, 1) ** 5, .16, .3)
def sehat(a, z, v, b, f=60): C(a - .05, radial(z - a + .15, b, f), v, 0, .05); C(a, angin(z - a + .1, b + 5, .2), v * .5)
def tembak(a, z, b, v=.7, dekat=1): x = meriam(b, max(3, int((z - a) / .09)), .09); C(a, x, v, -.1, .12, 'meriam lawan'); C(a, senapan(z - a, b + 1, 13), v * .8, .15, .12, 'senapan lawan')
def tertembak(a, z, b, n, v=.7):
    for i in range(n): t = a + .06 + (z - a) * i / n; C(t, kena(b + i, 2 + i % 2), v * (.7 + .3 * ((i * 7) % 3) / 2), (-.4, .3, 0, .5)[i % 4], .10, 'peluru kena' if not i else '')
# 1-2 terjebak: mesin tersendat, tangan menghantam kanopi, angin lewat lubang
sakit(0, A['jebak'], 1.0, 10); [C(t, gedebuk(12 + i, 92, .07), .6, .1, .08, 'pukul kanopi') for i, t in enumerate((.12, .40, 1.25, 1.65, 1.95))]; C(.72, ledak(11, .6), .8, -.2, .2, 'pelat meledak lepas'); C(.80, sobek(.5, 17), .5, .3, .12); [C(.95 + .22 * i, sobek(.2, 18 + i), .22, (-.4, .4)[i % 2], .15) for i in range(3)]
kabin(A['jebak'], A['belakang'], 1.0, 20); C(A['jebak'] + .3, desis(2.2, 26), .35, 0, .08, 'oli menutup kaca'); [C(A['jebak'] + .25 + .57 * i, gedebuk(21 + i, 84, .08), .75, (-.2, .2)[i % 2], .1, 'pukul kanopi') for i in range(5)]; [C(A['jebak'] + .27 + .57 * i, denting(27 + i, (420, 960, 1900), .05), .22, .1) for i in range(5)]
# 3-4 pemburu lawan muncul di belakang, lalu di cermin
sakit(A['belakang'], A['cermin'], .8, 30); C(A['belakang'] - .1, saring(lintas(31, 2.0, 22, 90, 104, .6), None, 3000), .95, .3, .15, 'lawan masuk')
kabin(A['cermin'], A['tak'], .8, 35); C(A['cermin'], gedebuk(36, 48, .3), .75, 0, .2, 'di cermin'); C(A['cermin'], radial(A['tak'] - A['cermin'], 37, 92, kasar=.9) * np.linspace(.3, 1, N(A['tak'] - A['cermin'])), .5, 0, .1)
# 5 dari belakang ekor lawan: dua mesin, detak
kabin(A['tak'], A['harap'], .8, 40); C(A['tak'], angin(A['harap'] - A['tak'], 41, .9), .7); [(C(A['tak'] + t, gedebuk(42 + i, 78, .12), .95, 0, .08, 'terbentur kanopi'), C(A['tak'] + t + .01, denting(44 + i, (360, 820, 1700), .09), .4, .1, .1)) for i, t in enumerate((.90, 1.62))]; C(A['harap'] - .55, gedebuk(48, 60, .15), .5, 0, .1, 'jatuh ke kursi')
# 6 peluru atau pesawatnya yang habis duluan
C(A['harap'] - .05, radial(A['kilas'] - A['harap'] + .1, 45, 90, kasar=.9), .8, 0, .05); C(A['harap'] + .4, denting(46, (700, 1600, 2900), .03), .2, .1, .08, 'kokang'); tembak(hp, hp + 1.5, 47, .85); tertembak(hp, hp + 1.5, 50, 8, .55)
C(kt('before') - .1, sobek(.8, 60), .4, .3, .15, 'pelat copot'); [C(kt('before') + .25 + .33 * i, sobek(.25, 61 + i), .2, (-.4, .4)[i % 2], .15) for i in range(5)]; C(kt('plane') + .1, erang(1.0, 67, 84, 1.2), .4, .2)
# 7-10 kilas balik: formasi pengebom, Johnson, penembak di pengebom, enam belas pemburu menukik
C(A['kilas'], radial(A['johnson'] - A['kilas'] + .1, 70, 44), 1.0, -.3, .1); C(A['kilas'], radial(A['johnson'] - A['kilas'] + .1, 71, 47), .8, .3, .1); C(A['kilas'], angin(3, 72, .2), .35)
sehat(A['johnson'], A['kawal'], 1.0, 75); C(A['johnson'] + .85, saring(der(.8, 76), 300, 2600, 1) * .5, .5, .1, .08, 'kanopi digeser'); C(A['johnson'] + 1.63, gedebuk(77, 110, .1), .95, 0, .08, 'kanopi menutup'); C(A['johnson'] + 1.65, denting(78, (520, 1150, 2300), .07), .5, .1, .1, 'kunci')
C(A['kawal'] - .05, saring(radial(A['enam'] - A['kawal'] + .1, 80, 44), None, 800), 1.1); [C(A['kawal'] + t, denting(81 + i, (460, 980, 1900), .06), .32, p, .1, 'senapan diputar') for i, (t, p) in enumerate(((.25, -.4), (.7, .4)))]; C(A['kawal'] + .85, senapan(1.1, 84, 11), .85, -.2, .12, 'penembak pengebom')
sehat(A['enam'], A['macet'], .55, 86)
def tukikan(d): t = T(d); return radial(d, 88, 80, rpm=lambda u: 1 + .9 * u ** 1.5, kasar=.9) * np.linspace(.15, 1.2, N(d))
C(A['enam'], tukikan(A['macet'] - A['enam']), 1.25, 0, .15, 'enam belas menukik'); [C(kt('sixteen') + .1 + .42 * i, lintas(90 + i, 1.7, 16, 170, 104, .5), .55, p, .12, 'lewat') for i, p in enumerate((-.5, .4, -.2, .6))]; C(kt('sixteen'), gedebuk(95, 50, .3), .8, 0, .2)
# 11-12 kanopi macet, celah enam inci
sakit(A['macet'], A['celah'], .7, 100); C(A['macet'] + .12, denting(101, (380, 840, 1500), .06), .45, .1, .1, 'tarik'); C(A['macet'] + .2, erang(.85, 102, 170, 1.3), .7, .1, .1, 'bingkai mengerang'); C(A['macet'] + 1.04, gedebuk(107, 96, .1), .8, 0, .1, 'terlepas'); C(A['macet'] + 1.05, denting(108, (420, 900, 1900), .08), .45, .1, .1)
sakit(A['celah'], A['s1'], .7, 112); C(kt('opens') - .02, erang(.95, 113, 160, 1.4), .7, .1, .12, 'kanopi berderit'); C(kt('opens') + .1, angin(A['s1'] - kt('opens'), 114, 1.4) * np.minimum(1, T(A['s1'] - kt('opens')) * 1.4), 1.0, .1); C(kt('inches') + .05, gedebuk(116, 80, .12), .8, 0, .1, 'mentok'); [C(kt('enough') - .1 + .3 * i, gedebuk(117 + i, 96, .06), .5) for i in range(3)]
# 13 serangan pertama
sakit(A['s1'], A['s2'], .8, 120); C(A['s1'], radial(1.9, 121, 100, kasar=.9) * np.linspace(.3, 1, N(1.9)), .6, .1, .1); tembak(b1, b1 + 1.55, 122, 1.0); tertembak(b1 + .1, b1 + 1.55, 125, 12, .85); C(b1 + 1.0, sobek(.4, 138), .5, .3, .12); C(b1 + .8, ledak(139, .5), .5, -.2, .15)
C(A['s2'] - 1.5, lintas(140, 1.7, 6, 120, 108, .5), .6, .4, .1, 'lawan lewat')
# 14 datang lagi: dari dalam kokpit
C(A['s2'] - .1, lintas(145, 1.9, 24, 110, 104, .5), .4, .5, .15, 'lawan berputar'); C(A['s2'], radial(b2 + .2 - A['s2'], 146, 50, rpm=batuk, kasar=.95), .7, -.2); k2 = kt('again') - .1; kabin(k2, A['s3'], 1.0, 147)
tembak(b2, b2 + 1.5, 148, .85); tertembak(b2 + .05, b2 + 1.5, 150, 13, 1.0); C(k2 + .15, kaca(164, .9), .55, .2, .1, 'kaca panel'); [C(k2 + .2 + .3 * i, desis(.5, 165 + i), .12, .3) for i in range(4)]
C(b1 + .75, sobek(.6, 184), .9, .2, .15, 'ekor sobek'); C(b1 + .8, ledak(185, .5), .5, .1, .15)
# 15 lagi: ekor sobek
kabin(A['s3'], A['sejajar'], .9, 170); tembak(b3, b3 + .95, 171, 1.0); tertembak(b3, b3 + .95, 174, 9, .95); C(b3 + .1, saring(angin(1.1, 184, 1.), 900) * np.interp(T(1.1), [0, .06, .5, 1.1], [0, 1, .5, 0]), 1.0, 0, .1, 'oli menyembur'); C(b3 + .4, ledak(185, .6), .6, .1, .15)
# 16-17 berdampingan: tembakan berhenti, dua mesin, angin
sakit(A['sejajar'], A['lambai'], .65, 190); C(A['sejajar'], radial(A['mundur'] - A['sejajar'] + .1, 191, 88) * np.clip(np.linspace(.2, 1.6, N(A['mundur'] - A['sejajar'] + .1)), 0, 1), .6, .5, .08, 'lawan mendekat')
C(A['lambai'], angin(A['mundur'] - A['lambai'], 192, .9), .8); C(A['lambai'], saring(radial(A['mundur'] - A['lambai'], 193, 50, rpm=batuk), None, 500), .5, -.3); C(kt('waves') - .02, denting(194, (880, 1320, 1760), .25), .12, .3, .35)
# 18 mundur, menembak lagi sampai peluru terakhir
sakit(A['mundur'], A['habis'], .8, 200); C(A['mundur'] - .1, lintas(201, 1.8, 10, 70, 96, .4), .8, .4, .1, 'lawan mundur'); tembak(b4, stop - .06, 202, 1.05); tertembak(b4 + .1, stop - .35, 206, 13, .85); C(b4 + .9, sobek(.4, 220), .5, -.3, .12); C(b4 + .5, kaca(221, .8), .4, .2, .1)
C(A['habis'], radial(SLa - A['habis'] + .1, 222, 92, kasar=.9), .7, .1, .05)
# 19 berhenti: klik kosong, lalu hening; mesin berat, detak jantung
[C(stop + .02 + .10 * i, denting(223 + i, (1700, 3300), .014), .62 - .07 * i, .1, .1, 'klik kosong') for i in range(4)]; C.redam(stop + .3, .3, .5)
d = A['kosong'] - SLa + .02; C(SLa, tutup(saring(radial(d, 230, 40, rpm=lambda u: .45 + .55 * np.exp(-u * 9)), None, 240), .02, .10), .85); C(SLa, tutup(saring(der(d - .06, 231), 90, 520, 1) * lambat(d - .06, 232, 2, .4, 1), .3, .12), .14)
[C(SLa + .25 + .62 * i, jantung(233), .66 + .05 * i, 0, .08, 'jantung') for i in range(4)]; [C(SLa + .5 + .55 * i, denting(234 + i, (2100 + 170 * i, 3900), .10), .10, p, .4, 'selongsong') for i, p in enumerate((-.3, .4, .1))]
# 20 waktu kembali: lawan menderu lewat di atas kamera (bunyi terbesar)
k = A['kosong']; C(k - .02, gedebuk(240, 44, .4), 1.0, 0, .2, 'WAKTU KEMBALI'); C(k, saring(radial(A['salam'] - k, 243, 90, kasar=.9), None, 300), .8); [C(k + .08 + .075 * i, denting(244 + i, (900 + 60 * i, 2300, 4100), .03), .55, .3, .06, 'rantai peluru') for i in range(6)]; C(k + .52, denting(251, (420, 1000, 2600), .08), .7, .3, .1, 'pintu laci'); [C(k + .58 + .16 * i, denting(252 + i, (2100, 3900), .05), .34 - .04 * i, -.2 + .05 * i, .2, 'selongsong bergulir') for i in range(6)]
# 21-22 mendekat sekali lagi, goyang sayap, pulang
kabin(A['salam'], A['tebing'], .42, 250); C(A['salam'], radial(A['pergi'] - A['salam'] + 1.0, 251, 88) * np.interp(T(A['pergi'] - A['salam'] + 1.0), [0, 1.6, 3.2, A['pergi'] - A['salam'] + 1.0], [.15, .9, 1, .8]), .60, .45, .08, 'lawan di sebelah jendela'); C(kt('wings') + .1, lintas(252, 1.5, 9, 60, 96, .16), .75, .2, .1, 'membelok pergi'); [C(A['salam'] + .55 + .8 * i, denting(255 + i, (300, 640), .05), .16, .2, .1, 'rangka bergetar') for i in range(5)]
[C(kt('rocks') + .05 + .5 * i, tutup(saring(der(.42, 254 + i), 200, 1400, 1), .15, .2), .75, .4, .1, 'sayap bergoyang') for i in range(2)]; C(kt('rocks') + 1.1, saring(lintas(256, 2.4, 14, 80, 100, .2), None, 2600), .85, .5, .2, 'lawan pulang')
# 23 tebing putih
kabin(A['tebing'], A['tebing'] + 1.2, .8, 260); sakit(A['tebing'] + 1.2, A['empat'], .4, 265); [C(A['tebing'] + t, ledak(270 + i, .3), (.28, .28, .24, .1, .1)[i], .2, .1, 'mesin batuk') for i, t in enumerate((.15, .7, 1.05, 1.55, 2.0))]; C(A['tebing'], laut(A['empat'] - A['tebing'], 261, 1.2), .35); [C(A['tebing'] + t, camar(262 + i), .07, p, .3, 'camar') for i, (t, p) in enumerate(((.5, -.4), (1.3, .5), (1.9, .1)))]
# 24-26 lapangan: angin, burung, langkah, satu tok kecil tiap lubang yang dihitung
def burung(b): d = .16; t = T(d); return tutup(nada(3300 + 900 * np.sin(TAU * (7 + b % 4) * t), d), .01, .06)
C(A['empat'] - .05, angin(A['lagi'] - A['empat'] + .3, 270, .35), .5); [C(A['empat'] + .3 + .47 * i, burung(271 + i), .07, (-.6, .5, .1, -.2)[i % 4], .3) for i in range(14)]; C(A['empat'] + .3, langkah(5, .5, 290), .16, .2, .1); [C(A['empat'] + .18 + .44 * i + .16 * j, saring(der(.14, 280 + 2 * i + j), 1800, 5200, 1) * turun(.14, .1, .01), .42, -.1, .06, 'kapur mencoret') for i in range(4) for j in (0, 1)]; [C(A['empat'] + .18 + .44 * i, gedebuk(288 + i, 170, .04), .3) for i in range(4)]; C(kt('dont') + .1, gedebuk(291, 46, .4), .7, 0, .3, 'satu tersisa')
C(A['hitung'], langkah(5, .46, 292), .15, .1, .1); a, z = A['hitung'] + .25, kt('200') + .05; [C(a + (z - a) * (i / 30) ** .8, kena(300 + i, 1), .06 + .008 * i, (-1) ** i * .4, .12) for i in range(31)]; C(z + .05, gedebuk(340, 60, .2), .9, 0, .2, '200+')
[C(A['hitung'] + .1 + 2.1 * i / 3, denting(341 + i, (980 - 70 * i, 2100), .05), .34, .05, .1, 'jari di lubang') for i in (1, 2, 3)]; [C(A['hitung'] + t, denting(346 + i, (1050, 2600), .04), .16, -.4, .25, 'kunci pas') for i, t in enumerate((3.1, 3.5))]
# 27 terbang lagi
z = TOTAL - A['lagi']; a = A['lagi']; sehat(a, TOTAL, .9, 350); C(a + .55, saring(der(1.0, 356), 300, 2600, 1) * .5, .6, .1, .08, 'kanopi terbuka'); C(a + 1.5, gedebuk(357, 104, .1), .95, 0, .08, 'terbuka penuh'); C(a + 1.52, denting(358, (520, 1150, 2300), .07), .45, .1, .1); C(a + 1.0, angin(z - 1.0, 352, 1.0) * np.minimum(1, T(z - 1.0) * 2), .8, 0, .1, 'angin masuk'); C(a + 1.4, lintas(359, 3.4, 10, 34, 84, .5), .68, .3, .12, 'pesawat kawan berjajar')
C.minggir(K, 8)
C.simpan(sys.argv[1])
