# 053 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (tKempis, L1, KN, tJ/tCb, SL, T1, HENTI).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/053-buang-ly/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
kt = kata(R + '/output/mf/053-buang-ly/kata.js'); TOTAL = kt('sea') + 4.2; C = Campur(TOTAL)
jarum, laut_, induk, peta, radio, putar, tulis, lempar = kt('and', 1) - .1, kt('theres', 1) - .1, kt('then') - .1, kt('its') - .12, kt('they') - .1, kt('so') - .1, kt('so', 1) - .12, kt('and', 4) - .06
surat, bayang, wajah, toa, dorong, jatuh, belok, kawat, datang = kt('it', 2) - .1, kt('captain') - .2, kt('but', 1) - .1, kt('so', 2) - .1, kt('push') - .36, kt('over') - .08, kt('turns') + .16, kt('got') - .45, kt('he', 4) - .1
henti, sorak_, tujuh, sidang, dasar = kt('and', 6) - .1, kt('and', 7) - .1, kt('because') - .1, kt('captain', 1) - .15, kt('and', 8) - .12
kempis, KN, tJ, tCb, SLa, SLb, sentuh = kt('five') + .15, kt('tries') + .12, jatuh, jatuh + .94, kt('once') + .42, henti, kt('bounces') + .05
F0 = 66
def bilah(d, b, laju=11.):                               # baling-baling helikopter: tepukan rendah berulang
    t = T(d); return tutup(norm(coklat(d, b, 260) * (.12 + np.clip(np.sin(TAU * laju * t), 0, 1) ** 5)), .15, .2)
def kabin(a, z, v, b, **k): C(a - .05, saring(radial(z - a + .12, b, F0, **k), None, 700), v * 1.2, 0, .04); C(a, angin(z - a + .1, b + 5, .35), v * .42)       # di dalam: mesin teredam + angin di celah
def dek(a, z, v, b, ramai=1.): C(a - .05, angin(z - a + .12, b, .2), .42 * v); C(a, saring(laut(z - a + .1, b + 1, 1.), None, 900), .30 * v)                  # geladak terbuka
def geletar(a, z, v, b): C(a, saring(der(z - a, b), 1500, 5000, 1) * lambat(z - a, b + 1, 38, 0, 1) ** 5, v, .3)
# 1 kabin sempit; mesin tersendat sekali, seisi kabin terlempar
kabin(0, kempis, 1.0, 10); C(0, lintas(12, 1.4, 6, 60, F0, .15), .5, .2, .1); geletar(0, jarum, .16, 11)
C.redam(kempis - .05, .30, .25); C(kempis, gedebuk(13, 58, .16), 1.0, 0, .10, 'mesin tersendat'); C(kempis + .02, denting(14, (320, 760, 1500), .08), .4, .2); C(kempis + .16, gedebuk(15, 74, .10), .7, -.2); C(kempis + .1, erang(.8, 16, 90, 1.2), .3)
kabin(kempis + .28, jarum, 1.1, 17, rpm=lambda u: 1.14 - .14 * np.minimum(1, u * 3)); C(kempis + .05, langkah(4, .13, 18), .24, .2)
# 2 jarum bensin; tiga ketukan jari di kaca, jarum turun
kabin(jarum, laut_, .80, 20); n = [jarum + .35 + .42 * i for i in range(4)]; [C(t, denting(21 + i, (1500, 2700, 4100), .018), .42, .1, .05, 'ketuk kaca') for i, t in enumerate(n) if t < laut_ - .15]; C(jarum + .1, nada(2450, .9) * np.exp(-T(.9) * 4), .03)
# 3 pesawat meninggalkan kamera sampai jadi titik
C(laut_, saring(radial(.9, 30, F0), None, 900), .7); C(laut_ + .55, lintas(31, max(1.6, induk - laut_ + .1), 5, 34, F0, .16), 1.5, .2, .14, 'pesawat menjauh'); C(laut_, angin(induk - laut_, 32, .6), .55); C(laut_ + .8, laut(induk - laut_ - .7, 33, 1.2), .40)
# 4 kapal induk keluar dari kabut, lalu helikopter mendarat di slot terakhir
i2 = induk + 2.35; C(induk - .05, radial(2.45, 40, F0), .85, -.1); C(induk, angin(2.4, 41, .8), .75); C(induk + .9, mesin(1.6, 42), .6, .1, .2, 'kapal'); C(induk + 1.0, nada(np.full(N(1.3), 88.)) * np.minimum(1, T(1.3) * 5) * np.minimum(1, (1.3 - T(1.3)) * 4), .30, .1, .35, 'peluit kapal jauh')
C(i2 - .1, bilah(peta - i2 + .15, 43, 10.5) * np.linspace(.5, 1.2, N(peta - i2 + .15)), 1.5, 0, .08, 'helikopter turun'); C(i2, desis(peta - i2, 44), .16); C(peta - .75, gedebuk(45, 50, .2), .95, 0, .12, 'mendarat'); C(peta - .74, denting(46, (240, 560, 1200), .1), .35, .2)
# 5 meja peta
C(peta, kertas(50, .4), .30); C(peta, saring(radial(radio - peta, 51, 50), None, 190), .5); C(kt('its') + .45, saring(der(1.0, 52), 200, 900, 1) * lambat(1.0, 53, 20, .2, 1), .16)
[C(peta + 1.2 + .34 * i, gedebuk(54 + i, 105 - 4 * i, .05), .34 + .02 * i, (-1) ** i * .3, .06, 'bidak') for i in range(int((radio - peta - 1.3) / .34))]
# 6 radio: desis, siul frekuensi, sakelar, jarum jatuh
z = putar - radio; C(radio, tutup(saring(der(z, 60), 500, 4200, 1) * lambat(z, 61, 9, .35, 1), .03, .06), .34, 0, .05, 'desis radio'); f = 900 + 500 * np.sin(TAU * .7 * T(z)) + 240 * lambat(z, 62, 6); C(radio, tutup(nada(f) * lambat(z, 63, 5, 0, 1) ** 2), .11); C(radio + .06, denting(64, (900, 2100), .02), .5); C(radio + .3, corong(1.0, 65), .20, 0, .05, 'suara operator'); C(kt('radio') + .05, denting(66, (500, 1100, 2300), .04), .4)
# 7 berputar di atas geladak, lampu menyala
C(putar, lintas(70, tulis - putar + .3, 6, 24, F0, .5), 1.1, .1, .12, 'berputar'); dek(putar, tulis, .9, 71); C(kt('lights') - .05, denting(72, (1300, 2600), .03), .4, .2, .1, 'lampu')
# 8 menulis: goresan pensil per huruf
kabin(tulis, lempar, .62, 80); z = lempar - tulis - .15; C(tulis + .08, tutup(saring(der(z, 81), 2200, 7600, 1) * np.clip(np.sin(TAU * 4.6 * T(z)), 0, 1) ** .7 * lambat(z, 82, 14, .3, 1)), .42, .1, .03, 'pensil')
# 9 tiga lemparan
C(lempar - .05, radial(1.4, 90, F0), 1.0); C(lempar, angin(1.35, 91, 1.), 1.1); C(lempar + .40, kertas(92, .5), .85, .2, .1, 'surat lepas'); C(lempar + .55, siul(.7, 93, 900, 420) * .5, .14, -.3)
b = lempar + 1.28; dek(b, surat, 1.0, 94); C(b, kertas(95, .9), .5, .1); C(b + .05, langkah(7, .16, 96), .46, .2, .1, 'lari'); C(b + .1, saring(sorak(1.1, 97, 14), 300, 2600), .22)
C(b + 1.27, langkah(5, .15, 98), .46, -.2); C(KN, gedebuk(99, 66, .14), .9, 0, .12, 'tangkap'); C(KN, kertas(100, .35), .75); C(KN + .06, decit(.22, 101), .22)
# 10 suratnya dibaca
dek(surat, bayang, .75, 110); C(surat + .05, kertas(111, .45), .7, 0, .05, 'kertas dibuka'); [C(t, kertas(112 + i, .22), .20, (-1) ** i * .3) for i, t in enumerate((surat + 1.6, surat + 3.1, surat + 4.4))]; g = kt('rescue') - .1; C(g, lintas(116, bayang - g + .9, 9, 55, F0, .62), .95, 0, .12, 'pesawat datang rendah')
# 11 yang dibayangkan nakhoda: menghantam air, terbalik, tenggelam (seperti dari jauh)
dek(bayang, wajah, .6, 120); tS = kt('land') + .05; C(tS - 1.4, saring(lintas(121, 1.6, 12, 40, F0, .85), None, 900), .9, -.3, .4); C(tS, plume(122, 1.0), 1.05, -.2, .35, 'hantam air'); C(tS + .02, sobek(.45, 123), .26, -.2, .3); C(tS + .75, gemericik(1.6, 124, 40), .40, -.2, .3); C(tS + 1.0, erang(1.1, 125, 62, 1.2), .28, 0, .4)
# 12 lima muka di jendela
kabin(wajah, toa, .75, 130); [C(wajah + q, gedebuk(131 + i, 120 + 12 * i, .045), .42, (-.3, .3, 0, .4, -.1)[i], .06, 'muka') for i, q in enumerate((.05, .42, .78, 1.12, 1.45))]; [C(wajah + .2 + .72 * i, jantung(137), .5) for i in range(3)]; C(wajah + 1.9, denting(138, (1300, 2500), .025), .30, .2, .05, 'telapak di kaca')
# 13 pengeras suara: denging, tiga nada klakson, orang lari
dek(toa, dorong, 1., 140); C(toa, dering(.95, 141), .55, 0, .3, 'alarm geladak'); C(toa + .05, corong(1.2, 142), .42, 0, .3); C(toa + .4, langkah(18, .07, 143), .60, .1, .15, 'semua lari'); C(toa + .45, langkah(16, .08, 144), .5, -.4, .15)
# 14 dorong
z = jatuh - dorong; dek(dorong, jatuh, 1., 150); C(dorong, sorak(z, 151, 20), .42, 0, .12, 'aba-aba'); C(dorong, langkah(int(z / .12), .12, 152), .55); C(dorong + .05, erang(z, 153, 84, 1.6), .62, 0, .12, 'besi diseret'); C(dorong + .1, saring(der(z - .1, 154), 200, 1500, 1) * lambat(z - .1, 155, 26, .2, 1), .30); C(jatuh - .16, sobek(.5, 156), .42, .1, .15, 'lepas dari tepi')
# 15 jatuh, hantam laut
C(tJ, angin(.95, 160, 1.) * np.linspace(.3, 1.5, N(.95)), 1.1); C(tJ + .05, siul(.85, 161, 700, 260), .28); C(tJ + .15, erang(.7, 162, 60, 1.6), .5); C.redam(tCb - .12, .14, .3); C(tCb, plume(163, 1.6), 1.55, 0, .2, 'HELIKOPTER HANTAM LAUT'); C(tCb, gedebuk(164, 40, .4), 1.25); C(tCb + .03, sobek(.6, 165), .5, .2, .2); C(tCb + .05, kaca(166, 1.1), .5, -.2, .2); C(tCb + .5, gemericik(belok - tCb - .2, 167, 60), .7)
# 16 kapal menikung, tiga helikopter lagi jatuh
z = kawat - belok; C(belok, mesin(z, 170), 1.0, 0, .1, 'mesin kapal penuh'); C(belok, belah(z, 171), .85, 0, .15); C(belok, laut(z, 172, 1.4), .5); C(belok, erang(z, 173, 54, 1.4), .40); [C(belok + d + 1.75, plume(174 + i, .8), .62, p, .25, 'jatuh lagi') for i, (d, p) in enumerate(((0, .3), (.9, .1), (1.5, -.3))) if belok + d + 1.75 < kawat + .3]
# 17 empat kabel baja ditarik
z = datang - kawat; dek(kawat, datang, 1.1, 180); [C(kt(*w) + o - .2, erang(1.1, 181 + i, 120 + 14 * i, 1.8), .55, (-1) ** i * .3, .1, 'kabel diseret') for i, (w, o) in enumerate(((('got',), 0), (('no', 1), .25), (('nothings',), -.1), (('going',), -.05)))]; C(kawat, saring(der(z, 186), 1800, 6500, 1) * lambat(z, 187, 30, 0, 1) ** 3, .34); C(kawat + .1, langkah(int(z / .13), .13, 188), .5); C(kawat + z * .45, lintas(189, z * .55 + .4, 40, 40, F0, .98), .8, -.2, .15, 'pesawat mendekat')
# 18 mendarat: lewat di atas kepala, pantulan, gerak lambat, lalu dentuman pantulan kedua
C(datang - .2, lintas(190, 1.5, 3.2, 26, F0, .28), 1.0, 0, .08, 'lewat di atas kamera'); dek(datang, SLa, 1.1, 191); C(sentuh, gedebuk(192, 46, .28), 1.05, 0, .12, 'PANTULAN 1'); C(sentuh, decit(.40, 193), .65, .1, .15); C(sentuh + .05, denting(194, (210, 480, 990), .12), .4)
C.redam(SLa - .1, .2, .3); z = SLb - SLa; C(SLa, tutup(saring(radial(z, 195, 30, rpm=lambda u: .6 + .4 * np.exp(-u * 8)), None, 240), .03, .10), 1.15); C(SLa, tutup(saring(der(z, 196), 90, 420, 1) * lambat(z, 197, 2, .4, 1), .3, .1), .12); [C(SLa + .22 + .64 * i, jantung(198), .66 + .07 * i, 0, .08, 'jantung') for i in range(3)]; C(SLa + .3, saring(lintas(199, z - .3, 5, 9, 34, .6), None, 700), .9, 0, .3, 'merayap lewat')
C(SLb, gedebuk(200, 40, .42), 1.5, 0, .16, 'PANTULAN 2'); C(SLb, ledak(201, .8), .75, 0, .15); C(SLb, decit(.6, 202), 1.05, .1, .15, 'ban'); C(SLb + .05, erang(.9, 203, 84, 1.4), .42)
# 19 menggelinding, baling-baling berhenti persis di depan kamera
z = sorak_ - SLb; C(SLb, radial(z, 204, F0, rpm=lambda u: np.clip(1 - .86 * u, .14, 1)) * np.clip(np.linspace(1.3, -.05, N(z)), 0, 1.2), 1.35, 0, .06, 'mesin mati'); C(SLb, saring(der(z - .3, 205), 50, 420, 1) * np.linspace(1, .1, N(z - .3)), .30); [C(sorak_ - .55 + .16 * i, gedebuk(206 + i, 84 - 10 * i, .06), .5, 0, .1, 'baling berhenti') for i in range(3)]; dek(SLb, sorak_, .7, 209)
# 20 satu geladak bersorak, helm beterbangan
z = tujuh - sorak_; C(sorak_ - .1, sorak(z + .3, 210, 70), 1.05, 0, .18, 'SORAK'); C(sorak_, sorak(z, 211, 50), .8, -.5, .2); C(sorak_ + .1, langkah(14, .09, 212), .45); [C(sorak_ + .75 + .13 * i, gedebuk(213 + i, 130 + 12 * i, .04), .34, (-1) ** i * .5, .1, 'helm jatuh') for i in range(6)]
# 21 jendela dibuka, sorak masuk ke kabin
z = sidang - tujuh; C(tujuh + .1, decit(.3, 220) * .5, .30, .3); C(tujuh + .25, denting(221, (420, 980, 1900), .06), .5, .3, .08, 'jendela dibuka'); s = saring(sorak(z + .1, 222, 60), None, 1500); C(tujuh, s * np.linspace(.4, 1.1, N(z + .1)), 1.0, 0, .15); C(tujuh, angin(z, 223, .15), .25); C(kt('safe') - .05, sorak(.95, 224, 40), .7, 0, .2)
# 22 ruang sidang: langkah, kursi, detik jam
C(sidang, coklat(dasar - sidang, 230, 120), .10); C(sidang + .05, langkah(3, .34, 231), .72, .1, .35, 'langkah'); C(sidang + 1.55, gedebuk(232, 80, .10), .75, 0, .35, 'duduk'); C(sidang + 1.5, erang(.35, 233, 210, 1.), .34, 0, .3); [C(sidang + .4 + .5 * i, denting(234, (2100, 3900), .012), .20, .3, .3, 'detik') for i in range(int((dasar - sidang - .4) / .5))]; C(kt('trial') + .05, gedebuk(235, 62, .16), .42, 0, .35, 'palu')
# 23 dasar laut, lalu keluar dari air ke satu landasan kosong
tS = kt('sea') + .18; C(dasar, plume(240, .9)[:N(1.4)], .55, 0, .3); C(dasar, tutup(saring(der(tS - dasar, 241), None, 190) , .1, .1), .9); [C(dasar + .3 + .5 * i, saring(gemericik(.5, 242 + i, 26), None, 1200), .55, (-1) ** i * .3, .3, 'gelembung') for i in range(int((tS - dasar - .4) / .5))]; C(kt('dollars') - .1, gedebuk(250, 38, .4), 1.15, 0, .3, 'menyentuh dasar'); C(kt('dollars') + .02, erang(1.5, 251, 48, 1.6), .55, 0, .35)
C(tS, plume(252, 1.1), 1.05, 0, .2, 'keluar dari air'); C(tS, gemericik(1.4, 253, 50), .6); dek(tS + .1, TOTAL, 1.1, 254); C(tS + .4, saring(sorak(TOTAL - tS - .4, 255, 60), None, 2600) * np.linspace(1, .35, N(TOTAL - tS - .4)), .55, 0, .3); [C(tS + q, camar(256 + i), .16, p, .3, 'camar') for i, (q, p) in enumerate(((1.3, .5), (1.75, .4), (2.9, -.4)))]; C(TOTAL - .85, nada(np.full(N(.8), 88.)) * np.minimum(1, T(.8) * 6) * np.minimum(1, (.8 - T(.8)) * 3), .45, 0, .4, 'peluit kapal')
C.minggir(R + '/output/mf/053-buang-ly/kata.js', 8)
C.simpan(sys.argv[1])
