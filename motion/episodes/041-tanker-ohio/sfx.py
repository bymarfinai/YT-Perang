# 041 — tiap bunyi menempel ke kejadian di gambar; waktunya sama dengan konstanta di scene (tKena, tSisi, tNaik, tBom, tRetak, tDasar).
# Pakai (root repo): <venv numpy+scipy>/python motion/episodes/041-tanker-ohio/sfx.py <keluar.wav>
import sys, os; R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
kt = kata(R + '/output/mf/041-tanker-ohio/kata.js'); C = Campur(67.85)
bawah, telp, kapten, ohio, peta, torp, apii = kt('and') - .1, kt('somebody') - .15, kt('says') - .3, kt('its') - .15, kt('shes') - .15, kt('first') - .2, kt('deck', 1) - .3
tukik, angkat, msn, tarik, patah, gand, srk, pmp, akhir = kt('then') - .15, kt('bombs') - .15, kt('now') - .15, kt('destroyer') - .15, kt('bomb') - .2, kt('so') - .15, kt('whole', 1) - .3, kt('you', 1) - .15, kt('shed') - .2
tKena, tBom, tRetak, tSisi, tNaik, dNaik, tDasar = kt('side') + .06, kt('right') + .12, kt('back') - .28, kt('both') - .12, kt('lift') - .25, 2.45, kt('settles') + .35
# 1 pesawat terbakar di geladak, dua selang
C(0, api(bawah + .2, 1, 1.5), .62, .25); C(0, selang(bawah + .1, 3), .18, -.2); C(.05, erang(1.3, 5, 62), .16, .4)
C(kt('deck') - .02, sobek(.35, 8), .22, .4)
# 2 di bawah geladak: teredam, minyak bergoyang, lambung mengerang
C(bawah, saring(api(telp - bawah, 11), None, 420), .42); C(bawah, saring(laut(telp - bawah, 12, 1.4), None, 700), .55); C(bawah + .05, saring(gedebuk(3, 48, .4), None, 300), .28)
C(kt('feet') - .05, gemericik(telp - kt('feet'), 14, 14), .32); C(kt('10000') + .2, erang(2.0, 15, 48), .26, -.3)
# 3 telepon di geladak
C(telp, api(kapten - telp + .1, 21), .30, .1); C(telp, selang(kapten - telp, 22), .12); C(telp + .05, dering(.42, 1), .13, -.4, .05); C(telp + .55, denting(4, (1900, 3300, 5200), .02), .14, -.4)
# 4 anjungan: sunyi, orang teriak di gagang, cangkir; lalu bangkai Ju 88
C(kapten, saring(laut(2.6, 31), None, 500), .34); C(kapten, mesin(3.0, 32), .10); C(kapten + .15, corong(.95, 33), .075, .3, .03)
JK = kt('weve') - .15; C(JK - .05, laut(ohio - JK, 35), .36); C(JK + .42, denting(6, (2350, 4100, 6700), .06), .07, -.1, .03); C(JK + .55, erang(1.9, 36, 90), .20, .35); C(JK + .35, langkah(7, .52, 37), .16, -.35, .05)
C(kt('foredeck') + .35, denting(39, (310, 720, 1190, 1830), .25), .11, .5)
# 5 Ohio di laut lepas: haluan membelah air, mesin
C(ohio, belah(peta - ohio + .1, 41), .42); C(ohio, laut(peta - ohio, 42, 1.5), .5); C(ohio, mesin(peta - ohio, 43), .30)
# 6 meja peta: kertas, bidak digeser, dua panah
C(peta, saring(laut(torp - peta, 50), None, 260), .30); C(peta, kertas(51, .35), .20); C(kt('malta') - .1, gedebuk(52, 120, .05), .30); C(kt('surrender') - .55, kertas(53, .22), .15, -.3); C(kt('surrender') - .1, gedebuk(54, 95, .07), .34, .1)
# 7 torpedo
d = tKena - torp; C(torp, tutup((nada(np.linspace(150, 210, N(d))) * .5 + nada(np.linspace(452, 634, N(d))) * .22) * lambat(d, 61, 30, .7, 1), .1, .01) * np.linspace(.35, 1, N(d)), .20, -.2); C(torp, gemericik(d, 62, 60) * np.linspace(.4, 1, N(d)), .42, -.2); C(torp, laut(apii - torp, 63), .36)
C(tKena, ledak(64, 1.1), 1.0, .05, .22, 'torpedo kena'); C(tKena + .02, plume(65), .95, -.1, .2); C(tKena + .18, sobek(.55, 66), .35, .2)
# 8 geladak terbakar lalu padam
k = kt('keep'); C(apii, api(k - apii + .3, 71, 1.7), .50, .35); C(apii, selang(k - apii + .2, 72), .16, -.2); C(kt('out') - .35, desis(tukik - kt('out') + .5, 73), .12, .35); C(apii, erang(1.4, 74, 58), .15)
# 9 tiga pembom tukik lewat di atas kamera: nada naik lalu jatuh
for i, (dt, v, p) in enumerate(((.90, 128, .35), (1.40, 132, -.45), (1.95, 130, .05))):
    a, z = tukik - .1, angkat + (.35 if i == 2 else .1); t = np.arange(N(z - a)) / SR + a; r = np.sqrt(((t - tukik - dt) * v) ** 2 + 11 ** 2); C(a, tutup(lewat(r, sirene(80 + i, 500 + 25 * i, 700 + 30 * i), 26), .12, .25), .42, p, .10, 'stuka')
C(tukik + .05, meriam(84, 6, .13), .42, .1, .14, 'meriam'); C(tukik + 1.12, meriam(85, 6, .13), .42, .1, .14)
for i, dt in enumerate((.30, .85, 1.55)): C(tukik + dt, flak(86 + i), .20, (-.5, .5, -.2)[i], .3)
# 10 bom di kedua sisi, kapal terangkat, jatuh kembali
C(angkat - .02, siul(tSisi - angkat + .02, 91, 1900, 900), .30, -.3); C(tSisi, plume(92, 1.2), 1.0, -.45, .2, 'bom kiri'); C(tSisi + .05, plume(93, 1.2), .95, .45, .2, 'bom kanan'); C(tSisi, ledak(94, 1.2, .55), .7, 0, .25)
C(tNaik - .15, plume(95), .55, -.4, .2); C(tNaik - .08, plume(96), .55, .4, .2); C(tNaik, erang(dNaik, 97, 54, 1.5), .26, 0, .2, 'lambung terangkat'); C(tNaik + .2, desis(1.8, 98), .10)
C(tNaik + dNaik, gedebuk(99, 40, .42), .95, 0, .2, 'jatuh ke air'); C(tNaik + dNaik, plume(100) * .8, .75, 0, .2)
# 11 mesin mati
C(msn, mesin(tarik - msn + .2, 111, lambda u: np.clip(1 - u * 1.25, 0, 1) ** 1.3), .75); C(kt('dead') - .25, desis(1.0, 112), .30, .4); C(kt('dead'), denting(113, (260, 610, 1040, 1590), .4), .20, -.2, .2)
# 12 ditarik: tali menegang
C(tarik, laut(patah - tarik, 121, 1.2), .45); C(tarik + .2, erang(1.5, 122, 150), .26, .1); C(tarik, belah(patah - tarik, 123), .16, .1)
# 13 bom jatuh di lubang yang sama, punggung patah
C(patah - .05, siul(tBom - patah + .05, 131, 2300, 760), .26, 0); C(tBom, ledak(132, 1.5), 1.1, 0, .25, 'bom kena'); C(tBom + .03, sobek(.8, 133), .30, -.2, .2)
cp = patah + 2.45; C(tBom + .9, erang(cp - tBom, 134, 50), .30); C(cp - .1, saring(api(gand - cp, 135), None, 1800), .30, -.4)
C(tRetak, sobek(1.0, 136), .62, .1, .25, 'geladak robek'); C(tRetak, gedebuk(137, 44, .3), .75, 0, .2); C(tRetak + .15, erang(1.9, 138, 44, 1.8), .38, 0, .25); C(tRetak + .5, desis(1.1, 139), .12, .3)
# 14 digandeng masuk pelabuhan
C(gand, belah(srk - gand, 141), .30); C(gand, mesin(srk - gand, 142), .26); C(gand + .2, erang(1.8, 143, 60), .22, -.2); C(kt('strap') + .1, gedebuk(144, 70, .12), .40, -.4, .2); C(kt('warships') + .1, gedebuk(145, 66, .12), .40, .4, .2); C(gand + 2.2, camar(1), .025, .5, .4); C(gand + 2.75, camar(2), .02, .4, .4)
# 15 pelabuhan bersorak, lalu berhenti
C(srk - .12, sorak(pmp - srk + .35, 151), .42, 0, .22, 'sorak'); C(srk, laut(pmp - srk, 152), .20)
# 16 pompa, minyak habis, kapal duduk di dasar
C(pmp, pompa(kt('leaves') - pmp + .3, 161), .50, .2); C(pmp, saring(laut(akhir - pmp, 162, 1.3), None, 600), .40); C(kt('leaves') + .15, gemericik(.7, 163, 40), .34, .2); C(tDasar - 1.0, erang(1.6, 164, 42, 1.5), .42)
C(tDasar, gedebuk(165, 38, .5), .95, 0, .2, 'dasar'); C(tDasar + .02, saring(der(1.6, 166), 120, 900, 1) * turun(1.6, .45, .03), .35)
# 17 sore yang tenang
C(akhir, laut(67.85 - akhir, 171), .42); C(akhir + .3, gemericik(67.85 - akhir - .4, 172, 7), .16); [C(akhir + a, camar(i), v, p, .5) for i, (a, v, p) in enumerate(((1.75, .02, -.5), (2.15, .018, -.45), (4.6, .03, .4), (5.0, .026, .45), (5.4, .022, .5)))]; C(akhir + 2.3, erang(1.8, 173, 46), .13, -.3)
C.simpan(sys.argv[1])
