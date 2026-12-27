#!/usr/bin/env python3
"""Pola nilai 9: mengumpulkan semua catatan juri dan penilaian user jadi motion/POLA-9.md, dibaca sesi episode SEBELUM menulis rencana.md.
Sumber: motion/episodes/*/juri/*.json (alasan, usul, janji lawan hasil; ditulis juri.py nilai --simpan), skor.json lama, rencana.md, motion/pola-user.json.
  pola-9.py                 tulis ulang motion/POLA-9.md (otomatis sesudah juri.py nilai --simpan)
  pola-9.py --potret <EP>   sama, plus simpan gambar kecil adegan terbaik episode itu ke qa/pola-9/ (dari lembar juri; paling banyak 4)
  pola-9.py --lama          sekali saja: ambil data juri lama dari papan 049 dan riwayat git branch 054 dan 055
Juri TIDAK BOLEH diberi POLA-9.md atau folder juri/: nilainya harus tetap bersih."""
import collections, glob, json, os, re, subprocess, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')); E = f'{R}/motion/episodes'; HE, HP = 'ABCDES', 'FGHIJ'
NAMA = dict(A='Terbaca', B='Satu pusat', C='Kejadian', D='Bersih', E='Baru', S='Sudut', F='Pembuka', G='Utas dan penutup', H='Suasana', I='Irama', J='Puncak')
# sebab: pola kata di catatan dan usul juri → satu kalimat; yang terakhir (tanpa pola) = sisanya
SEBAB = {
 'A': [('kejadian yang disebut kalimatnya tidak kelihatan (luka, api padam, lompat, isi peti)', r'')],
 'B': [('benda atau muka penting tertutup kepala atau badan orang lain', r'menutup|tertutup|di depannya kepala'), ('beberapa hal bersaing di layar; juri minta sisanya disingkirkan', r'bersaing|disingkir|dibuang|dikeluarkan|dihapus|dikosongkan|dikurangi|ruwet|keluar dari bingkai|banyak'), ('pusatnya terlalu kecil, jauh, atau gelap', r'')],
 'C': [('hanya bergerak, berdiri, atau berpindah; keadaan orang dan bendanya tetap', r'')],
 'D': [('melayang, menembus, atau menempel di tempat yang salah', r'melayang|tembus|menempel di|tidak menapak|menapak'), ('tangan atau genggaman tidak meyakinkan', r'genggam|mencengkeram|\bjari(nya)?\b|\btangan'), ('muka, kepala, atau benda terpotong tepi gambar', r'terpotong|utuh|ubun'), ('pucat, putih, atau kabur', r'pucat|putih|kabur|kabut|memucat|terang'), ('cacat lain (ekspresi salah nada, tertutup, pose kaku)', r'')],
 'E': [('mengulang jenis gambar atau benda dari adegan sebelumnya', r'')],
 'S': [('dari belakang badan orang', r'dari belakang|belakang yang biasa'), ('rapi tapi biasa, setinggi mata; juri minta kamera menempel di benda, rebah di lantai, atau dari mata pelakunya', r'')]}
def sebab(h, s): return SEBAB[h][-1][0] if h == 'S' and s.startswith('usul: ') else next((n for n, p in SEBAB[h] if not p or re.search(p, s, re.I)))
def muat(p): return json.load(open(p))
def ep3(p): return os.path.basename(p)[:3] + (' lama' if '/motion/arsip/' in p else '')   # versi yang diulang dari nol: catatannya di motion/arsip/<EP>/juri, nomor adegannya bukan milik versi baru
def pecah(cat, nilai):  # "A: …; C: …" → per huruf; tanpa huruf → tiap huruf bernilai < 2 yang polanya cocok
    x = dict(re.findall(r'(?:^|; ?)([ABCDES]): ?(.*?)(?=; ?[ABCDES]: |$)', cat))
    if x: return x
    return {h: cat for i, h in enumerate(HE) if (2 if nilai[i] is None else nilai[i]) < 2 and any(p and re.search(p, cat, re.I) for _, p in SEBAB[h])}
def rencana(d):  # nomor → baris rencana.md
    p = f'{d}/rencana.md'; out, hd = {}, None
    if not os.path.exists(p): return out
    for l in open(p):
        if not l.startswith('|'): continue
        b = [x.strip() for x in l.strip().strip('|').split('|')]
        if b[0] == '#': hd = [x.lower() for x in b]
        elif hd and re.match(r'^\d+', b[0]): out[re.match(r'\d+', b[0])[0]] = dict(zip(hd, b))
    return out
def selang(K, m):  # m contoh, bergantian dari tiap episode, yang terbaru dulu
    K = sorted(K, key=lambda k: -int(k[0][:3])); u = collections.Counter(); r = {}
    for k in K: r[k] = u[k[0]]; u[k[0]] += 1
    return sorted(K, key=lambda k: r[k])[:m]
def kol(b, *n): return next((v for k, v in b.items() if any(k.startswith(x) for x in n)), '')
def ptg(s, n): s = re.sub(r'\s+', ' ', s).strip(); return s if len(s) <= n else s[:n].rsplit(' ', 1)[0] + ' …'

def lama():
    g = lambda *a: subprocess.run(['git', '-C', R, *a], capture_output=True, text=True).stdout
    def tulis(ep, x): p = f"{R + '/motion/arsip/055-alur-baru' if ep[:3] == '055' else E + '/' + ep}/juri/{x['gerbang']}-{x['ke']}.json"; os.makedirs(os.path.dirname(p), exist_ok=True); json.dump({'episode': ep, **x}, open(p, 'w'), ensure_ascii=False, indent=1); print(os.path.relpath(p, R))
    t = open(f'{E}/049-u559/papan-claude.md').read()   # 049: alasan 8 adegan terlemah per putaran, dua juri
    for ke, blok in enumerate(re.findall(r'```\n(049-u559 · gerbang jadi.*?)```', t, re.S), 1):
        J = [{'patokan': q, 'adegan': {}, 'catatan': {}, 'usul': {}} for q in ('039', '041')]
        for no, dua in re.findall(r'^ +(\d+)  -[\d.]+  (.*)$', blok, re.M):
            for j, s in zip(J, dua.split(' | ')):
                kd, _, c = s.partition(' '); a = [int(dict(re.findall(r'([A-S])(\d)', kd)).get(h, 2)) for h in HE]; j['adegan'][no] = a if 'S' in kd else a[:5] + [None]; j['catatan'][no] = c
        tulis('049-u559', {'gerbang': 'jadi', 'ke': ke, 'nilai': float(re.search(r'NILAI ([\d.]+)', blok)[1]), 'ket': 'hanya 8 adegan terlemah yang tersimpan (dari papan-claude.md)' + ('; S belum dinilai' if ke == 1 else ''), 'juri': J})
    b, ep = 'origin/claude/eps-055-alur-baru', '055-snuffy-smith'; d = f'motion/episodes/{ep}/'; rd = {}
    for h in reversed(g('log', '--format=%h', b, '--', d + 'skor-kasar.json').split()):
        x = json.loads(g('show', f'{h}:{d}skor-kasar.json')); rd[len(x['riwayat'])] = x   # commit terakhir tiap putaran = yang paling lengkap (usul menyusul)
    JL = json.loads(g('show', f'{b}:{d}jalan.json'))['putaran']
    for ke, x in rd.items():
        jl = next((y for y in reversed(JL) if y['dari_skor_riwayat'] == ke - 1 and y['boleh']), None); hs = (jl or {}).get('hasil')
        jj = {'perkiraan': jl['perkiraan'], 'nilai': x['riwayat'][-1]['nilai'], 'selisih_nilai': round(x['riwayat'][-1]['nilai'] - jl['perkiraan'], 2)} if jl else None
        if hs: jj.update({k: v for k, v in hs.items() if k != 'butir'}); jj['butir'] = {k: {**v, 'dari': jl['janji'][k]['dari'], 'ubah': jl['janji'][k]['ubah']} for k, v in hs['butir'].items()}
        tulis(ep, {'gerbang': 'kasar', 'ke': ke, 'waktu': x['riwayat'][-1]['waktu'], 'nilai': x['riwayat'][-1]['nilai'], 'total': x['total'], 'cerita': x['cerita'], 'sudut': x['sudut'], 'lulus': x['lulus'], 'juri': [{'patokan': m['patokan'], 'adegan': m['a'], 'episode': m['e'], 'catatan': {}, 'usul': m.get('usul') or {}} for m in x['mentah']], **({'janji': jj} if jj else {})})
    b, ep = 'origin/claude/eps-054-lightoller-dunkirk', '054-lightoller-dunkirk'; x = json.loads(g('show', f'{b}:motion/episodes/{ep}/skor.json'))
    tulis(ep, {'gerbang': 'jadi', 'ke': 2, **{k: x[k] for k in ('nilai', 'total', 'cerita', 'sudut')}, 'lulus': False, 'ket': 'angka terendah dari dua juri; catatan disalin dari papan-claude.md branch 054', 'juri': [{'patokan': 'terendah', 'adegan': x['adegan'], 'catatan': {'16': 'C: ancaman tenggelam kurang terasa; B: kapalnya menyatu dengan perusak', '8': 'A: ucapannya tidak terbaca tanpa suara', '18': 'E: mirip adegan 7', '13': 'D: tentara turun tangga tanpa pegangan', '2': 'D: tangan lepas dari kemudi', '10': 'D: pesawat mainan tidak digenggam'}, 'usul': {}}]})

def potret(ep):  # kotak adegan terbaik dari lembar juri → qa/pola-9/
    d = next(iter(glob.glob(f'{E}/{ep}') + glob.glob(f'{E}/{ep[:3]}-*')), None); J = f'{R}/output/mf/{ep}/juri'; F = sorted(glob.glob(f'{J}/a*-0.jpg'))
    if not d or not F or not os.path.exists(f'{d}/skor.json'): print('  (lembar juri tidak ada: gambar contoh dilewati)'); return
    from PIL import Image
    s = muat(f'{d}/skor.json')['adegan']; os.makedirs(f'{R}/qa/pola-9', exist_ok=True)
    for no in sorted((k for k, v in s.items() if sum(v) >= 11 and v[2] == v[4] == 2 and os.path.exists(f'{J}/a{int(k):02}-0.jpg')), key=lambda k: -sum(s[k]))[:4]:
        I = Image.new('RGB', (3 * 160, 284))
        for k in range(3): I.paste(Image.open(f'{J}/a{int(no):02}-{k}.jpg').convert('RGB').resize((160, 284)), (k * 160, 0))
        I.save(f'{R}/qa/pola-9/{ep3(d)}-{int(no):02}.jpg', quality=82)

def buat():
    U = muat(f'{R}/motion/pola-user.json'); PJ = sorted(glob.glob(f'{E}/*/juri/*.json') + glob.glob(f'{R}/motion/arsip/*/juri/*.json')); C = [(ep3(os.path.dirname(os.path.dirname(p))), muat(p)) for p in PJ]
    # nilai terakhir tiap episode (terendah dari dua juri)
    S = {ep3(os.path.dirname(p)): (os.path.dirname(p), muat(p)['adegan']) for p in sorted(glob.glob(f'{E}/*/skor-kasar.json')) + sorted(glob.glob(f'{E}/*/skor.json'))}
    for ep, x in sorted(C, key=lambda c: (c[0], c[1]['gerbang'] == 'jadi', c[1]['ke'])):
        d = glob.glob(f'{R}/motion/arsip/{ep[:3]}-*' if 'lama' in ep else f'{E}/{ep}-*')[0]
        if not any(os.path.exists(f'{d}/{f}') for f in ('skor.json', 'skor-kasar.json')): S[ep] = (d, {k: [min(j['adegan'][k][i] for j in x['juri']) for i in range(6)] for k in x['juri'][0]['adegan']})
    semua = [(ep, k, v) for ep, (_, a) in S.items() for k, v in a.items()]; n = len(semua); suka = {(s['ep'], str(a)) for s in U['suka'] for a in s['adegan']}
    o = ['# Pola nilai 9: apa yang membuat adegan bernilai 2, dan apa yang menjatuhkannya', '',
         '**Dibuat otomatis oleh `motion/tools/pola-9.py`, jangan disunting langsung.** Dibaca sesi episode **sebelum** menulis `rencana.md`. **Juri tidak boleh membacanya.**',
         f'Data: {n} adegan dari {len(S)} episode ({", ".join(sorted(S))}); alasan tertulis juri dari {len({e for e, _ in C})} episode ({", ".join(sorted({e for e, _ in C}))}), selebihnya hanya angka. Penilaian user (`motion/pola-user.json`) selalu menang atas juri.', '',
         '## 1. Kata user (paling berat)', '']
    o += [f'- **{k}** {v}: contoh wujud nilai 9.' + (f' Gambar: `qa/contoh-adegan/patokan-{k}-1.jpg`, `-2.jpg`.' if os.path.exists(f'{R}/qa/contoh-adegan/patokan-{k}-1.jpg') else '') for k, v in U['contoh'].items()]
    o += [f'- **{s["ep"]}**, adegan {", ".join(map(str, s["adegan"]))} disukai: *"{s["kata"]}"*. Gambar: `{s["gambar"]}`.' for s in U['suka']]
    o += [f'- Keluhan {k["ep"]}' + (f' (*"{k["kata"]}"*)' if k['kata'] else '') + f': {k["artinya"]}.' for k in U['keluhan']]
    # 2. sering jatuh di mana + sebabnya
    hit = collections.defaultdict(dict)
    for ep, x in C:
        for j in x['juri']:
            T = [(no, h, s) for no, c in j['catatan'].items() if no in j['adegan'] for h, s in pecah(c, j['adegan'][no]).items()] + [(b.split(':')[0], b.split(':')[1], 'usul: ' + u['ubah']) for b, u in j['usul'].items() if ':' in b and u.get('ubah')]
            for no, h, s in T: hit[h, sebab(h, s)].setdefault((ep, no), s)
    kurang = {h: [sum(v[i] < 2 for _, _, v in semua), sum(v[i] == 0 for _, _, v in semua)] for i, h in enumerate(HE)}
    o += ['', '## 2. Kesalahan yang berulang, dari yang paling sering', '', f'Kolom "di bawah 2": bagian dari {n} adegan. Kolom sebab: jumlah adegan yang alasannya tertulis (satu adegan bisa punya beberapa).', '', '| Kriteria | Di bawah 2 | Nilai 0 | Sebabnya (jumlah adegan, contoh) |', '|---|---|---|---|']
    for h in sorted(HE, key=lambda h: -kurang[h][0]):
        L = sorted(((len(v), s, v) for (hh, s), v in hit.items() if hh == h), key=lambda t: -t[0])
        o.append(f'| **{h} {NAMA[h]}** | {kurang[h][0] / n:.0%} | {kurang[h][1]} | ' + '<br>'.join(f'{m}× {s} (' + '; '.join(f'{e} no. {a}: "{ptg(v[e, a], 70)}"' for e, a in selang(v, 2)) + ')' for m, s, v in L[:4]) + ' |')
    ev = [(ep, x['juri']) for ep, x in C if all(j.get('episode') for j in x['juri'])]; akhir = {ep: J for ep, J in ev}
    if akhir: o += ['', 'Nilai seluruh video (F sampai J) yang tertahan di bawah 2 pada penilaian terakhir: ' + '; '.join(f'{ep}: ' + ', '.join(f'{h} {NAMA[h]} {"/".join(str(j["episode"][h]) for j in J)}' for h in HP if min(j['episode'][h] for j in J) < 2) for ep, J in akhir.items()) + '.']
    # 2b. tembus: sebab yang dicatat cek-tembus.cjs (cara ketat) tiap episode + catatan awal motion/pola-tembus.json
    TB = [(x['ep'], x) for x in muat(f'{R}/motion/pola-tembus.json')] + [(ep3(os.path.dirname(p)), x) for p in sorted(glob.glob(f'{E}/*/tembus.json')) for x in muat(p)]
    if TB:
        kl = collections.defaultdict(list); rapi = lambda s: 'bagian tempatnya (dinding, lantai, ambang)' if re.search(r'lorong|kokpit|kabin|geladak|parit|dinding|lantai|kapal|tank|badan-', s) and 'orang' not in s else 'badan orang lain' if 'orang' in s else 'barang yang sedang dipakai atau di dekatnya'
        for e, x in TB: kl['barang di tangan' if x['bagian'].startswith('barang') else x['bagian'].split('+')[0], rapi(x['benda'])].append((e, x))
        o += ['', '### Yang menembus, dan sebabnya', '', f'{len(TB)} temuan dari episode {", ".join(sorted({e for e, _ in TB}))}. Dicatat otomatis oleh `cek-tembus.cjs` (termasuk yang akhirnya dibetulkan). **Hindari pasangan gerak dan tempat ini di tabel "Orang dan jarak".** Tembus = syarat mutlak: nilai 9 pun tidak lulus.', '', '| Bagian badan | Menembus | Berapa kali | Contoh (gerak dan benda) |', '|---|---|---|---|']
        o += [f'| {b} | {k} | {len(v)} | ' + '; '.join(f'{e} no. {x["no"]}: {x["gerak"] or "gerak tidak tercatat"} lewat {x["benda"].split(" < ")[-1]}' for e, x in v[:3]) + ' |' for (b, k), v in sorted(kl.items(), key=lambda t: -len(t[1]))]
        gk = collections.Counter(x['gerak'] for _, x in TB if x['gerak']).most_common(5); o += ['', 'Gerak yang paling sering tembus: ' + ', '.join(f'`{g}` ({m})' for g, m in gk) + '. Ruang tiap gerak ada di `motion/PUSTAKA-GERAK.md`.'] if gk else []
    # 3. perbaikan yang terbukti
    B = [(ep, x['ke'], b, v) for ep, x in C for b, v in ((x.get('janji') or {}).get('butir') or {}).items()]; rt = lambda a: sum(a) / len(a)
    o += ['', '## 3. Perbaikan yang terbukti menaikkan nilai, dan yang tidak', '']
    if B:
        o += [f'Dari {len(B)} perbaikan yang diusulkan juri, dikerjakan, lalu dinilai ulang juri baru ({", ".join(sorted({b[0] for b in B}))}). "Berhasil" = kedua juri memberi nilai yang dijanjikan.', '', '| Kriteria | Berhasil | Yang berhasil | Yang gagal walau dikerjakan |', '|---|---|---|---|']
        R9 = []
        for h in HE + HP:
            L = [b for b in B if b[2][-1] == h]
            if not L: continue
            ok, no = [b for b in L if b[3]['selisih'] >= 0], [b for b in L if b[3]['selisih'] < 0]; c = lambda X, m: '<br>'.join(f'{e} no. {b.split(":")[0]}: {ptg(next((u for u in v["ubah"] if u), "-"), 130)}' if ':' in b else ptg(next((u for u in v['ubah'] if u), '-'), 130) for e, _, b, v in X[:m]) or '-'
            R9.append((h, len(ok), len(L))); o.append(f'| **{h} {NAMA[h]}** | {len(ok)} dari {len(L)} | {c(ok, 2)} | {c(sorted(no, key=lambda b: b[3]["selisih"]), 2)} |')
        kuat, sulit = [h for h, a, m in R9 if m > 2 and a / m >= .7], [h for h, a, m in R9 if m > 2 and a / m <= .4]
        o += ['', (f'**{", ".join(f"{h} ({NAMA[h]})" for h in kuat)}** gampang diangkat lewat revisi. ' if kuat else '') + (f'**{", ".join(f"{h} ({NAMA[h]})" for h in sulit)}** jarang berhasil diperbaiki belakangan: harus benar sejak rencana dan bidikan pertama.' if sulit else '') + (f' (Baru dari {len({b[0] for b in B})} episode: petunjuk, bukan hukum.)' if len({b[0] for b in B}) < 3 else '')]
    P = [(ep, x['ke'], x['gerbang'], x['janji']) for ep, x in C if x.get('janji')]
    if P: o += ['', 'Perkiraan lawan hasil: ' + '; '.join(f'{ep} {g} ke-{ke}: {j["perkiraan"]:.2f} → {j["nilai"]:.2f} ({j["selisih_nilai"]:+.2f})' for ep, ke, g, j in P) + f'. Rata-rata meleset {rt([j["selisih_nilai"] for *_, j in P]):+.2f}: jangan mengandalkan revisi untuk mengejar jarak jauh.']
    # 4. contoh bernilai 2
    o += ['', '## 4. Contoh adegan yang mendapat 2', '', 'Tiru cara berpikirnya, bukan gambarnya. Nomor = baris `rencana.md` episode itu (nomor versi lengkap sebelum dipotong).']
    RC = {ep: rencana(d) for ep, (d, _) in S.items()}; pakai = collections.Counter(); asal = muat(f'{R}/motion/resep/asal.json')
    nama = {(ep, str(a['no'])): a.get('nama') for ep in asal if ep.isdigit() for a in asal[ep]}
    for h, i, bawa, jud in (('C', 2, ('awal', 'yang berubah'), 'keadaan yang berubah di dalam satu bidikan'), ('E', 4, ('jenis', 'yang dilihat'), 'gambar yang belum pernah muncul'), ('S', 5, ('kamera ada',), 'kamera di tempat yang mengagetkan'), ('B', 1, ('yang dilihat',), 'satu hal yang langsung ditangkap mata')):
        L = sorted(((ep, k, v) for ep, k, v in semua if v[i] == 2 and v[0] == 2 and k in RC[ep] and kol(RC[ep][k], *bawa)), key=lambda t: ((t[0], t[1]) not in suka, -sum(t[2]), pakai[t[0]], t[0], int(t[1]))); out = []
        for ep, k, v in L:
            if pakai[ep, h] or pakai[ep, k]: continue   # satu adegan per episode per kriteria, tiap adegan sekali
            pakai[ep, h] += 1; pakai[ep, k] += 1; pakai[ep] += 1; g = f'qa/pola-9/{ep}-{int(k):02}.jpg'; b = RC[ep][k]
            out.append(f'- **{ep} no. {k}** ({sum(v)}/12) {chr(42) + chr(34) + ptg(kol(b, "kalimat"), 70) + chr(34) + chr(42) if kol(b, "kalimat") else kol(b, "adegan")}: {ptg("; ".join(b[c] for c in b if any(c.startswith(x) for x in bawa)), 200)}' + (f' Gambar: `{g}`.' if os.path.exists(f'{R}/{g}') else ''))
            if len(out) == 5: break
        o += ['', f'**{h} {NAMA[h]}: {jud}**', ''] + out
    o += ['', '**Disukai user dan bernilai penuh di C, E, S:** ' + (', '.join(f'{ep} no. {k}' + (f' `{nama[ep, k]}`' if nama.get((ep, k)) else '') for ep, k, v in semua if (ep, k) in suka and v[2] == v[4] == v[5] == 2) or 'belum ada') + '.']
    o += ['', '## 5. Periksa diri di `rencana.md` (dua kolom wajib, 055 ke atas)', '',
          'Dicek `cek-alur.py`. Tidak bisa diisi = adegannya belum siap dibuat.', '',
          '| Kolom | Isinya | Salah | Benar |', '|---|---|---|---|',
          '| **Yang berubah (keadaan)** | keadaan orang, benda, atau pengetahuan kita di awal → di akhir | "kamera mendekat", "ia berjalan" | "pintu berisi tiga awak → pintu kosong, ia sendirian" |',
          '| **Kejadian kunci di lembar kasar** | benda atau orang yang sudah terlihat di lembar kasar, walau bentuknya kasar | "nanti ditambah efek" | "bara mengecil lalu hilang, papan hitam" |', '',
          'Sebelum lanjut, cocokkan tiap baris dengan bagian 2: ada yang bersaing dengan pusatnya? tertutup kepala? mukanya utuh di layar? tangannya menggenggam? kameranya setinggi mata? sudah mirip adegan lain?', '']
    t = '\n'.join(o); p = f'{R}/motion/POLA-9.md'
    if not os.path.exists(p) or open(p).read() != t: open(p, 'w').write(t)
    print(f'  pola nilai 9: motion/POLA-9.md dari {n} adegan, {len(C)} catatan putaran juri, {len(B)} perbaikan yang sudah diuji')
if __name__ == '__main__':
    if '--lama' in sys.argv: lama()
    if '--potret' in sys.argv: potret(sys.argv[sys.argv.index('--potret') + 1])
    buat()
