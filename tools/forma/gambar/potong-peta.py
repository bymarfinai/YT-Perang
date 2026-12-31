#!/usr/bin/env python3
"""Potong data alam untuk peta kertas (tools/forma/kit-peta-cerita.mjs) dan simpan ke tools/forma/gambar/peta-cerita.json.
  python tools/forma/gambar/potong-peta.py <folder data> <id…>      butuh shapely, pillow, numpy
Sumber: garis pantai, pulau kecil, sungai, danau = Natural Earth 1:10 juta (domain publik); gunung = ketinggian Terrain Tiles (AWS Open Data: SRTM, ETOPO1, GMTED).
<folder data> di luar repo; berkas yang belum ada diunduh ke sana. Hanya id yang disebut yang ditulis ulang; peta lama tidak disentuh.
Isi tiap peta: kotak [bujur0, lintang0, bujur1, lintang1]; darat, danau = cincin titik; sungai = cincin pita; kisi = [x, y, panjang, tegak]; gunung = [x, y, besar]. Titik dalam meter di lembar 0,84 × 0,56, tengah = 0."""
import heapq, json, math, os, sys, urllib.request
import numpy as np
from PIL import Image
from shapely.geometry import shape, box, Point, LineString, Polygon
from shapely.ops import unary_union, linemerge
W, H = .84, .56
# Danau hanya digambar kalau diminta (danau=1 semua, atau daftar nama): banyak danau di data ini waduk yang baru ada sesudah tahun ceritanya. hindari = jalur rute (boleh beberapa), tanpa tanda gunung di dekatnya.
# jejak = sungai kecil yang tidak ada di Natural Earth, ditelusuri dari dasar lembah di data ketinggian lewat titik-titik yang disebut (hulu ke hilir). waduk = titik di permukaan danau yang datar di data ketinggian.
# id: (bujur tengah, lintang bawah, lintang atas, pilihan). Lebar bujur dihitung supaya bentuknya tidak gepeng di lintang itu.
PETA = {
    'hanoi-laos': (104.3, 17.3, 23.3, dict(sungai=7, gunung=62, terkecil=3e-6, hindari=[(105.85, 21.55), (104.75, 20.85), (103.55, 20.1)])),
    'kreta': (24.9, 34.35, 36.65, dict(sungai=0, gunung=22, terkecil=3e-6, mulai=900)),
    'laut-utara': (5, 50.9, 56.2, dict(sungai=8, gunung=0, terkecil=4e-6, danau=['IJsselmeer'])),
    'belgia': (5.25, 49.4, 51.95, dict(sungai=8, gunung=34, terkecil=6e-6, mulai=430, hindari=[(7.9, 50.4), (6.3, 50.36), (5.55, 50.62), (4.4, 51.2)])),
    'atlantik': (-37, 10, 57, dict(sungai=0, gunung=0, terkecil=6e-6)),
    'solomon': (156.3, -11.5, -3, dict(sungai=0, gunung=20, terkecil=4e-6, mulai=900, hindari=[(152.2, -4.2), (160.05, -9.45)])),
    'katanga': (27.3, -13.1, -8, dict(sungai=8, gunung=26, terkecil=6e-6, mulai=1350, danau=1, hindari=[(27.48, -11.66), (26.73, -10.98), (25.47, -10.72)])),
    'sumatra': (100.6, -7.2, 6.5, dict(sungai=9, gunung=44, terkecil=5e-6, mulai=900, danau=['Danau Toba'], hindari=[(103.3, -4.4), (105.3, -5.4)])),
    'korea': (127.6, 33.9, 43, dict(sungai=8, gunung=52, terkecil=5e-6, mulai=800, waduk=[(127.228, 40.505)], hindari=[(129.6, 39.3), (127.1, 40.6)])),
    'garis-batas': (107.02, 16.42, 17.36, dict(sungai=0, gunung=34, terkecil=5e-6, mulai=250, jejak=[[(106.78, 16.73), (106.99, 16.812), (107.1, 16.828), (107.19, 16.908)], [(106.66, 16.93), (107.05, 17.004), (107.112, 17.021)]], hindari=[(107, 16.84), (106.99, 16.8)])),
    'teluk-persia': (52.6, 23.6, 30.6, dict(sungai=6, gunung=30, terkecil=5e-6, mulai=1200)),
    'baghdad': (44.35, 32.35, 34.2, dict(sungai=7, gunung=0, terkecil=5e-6, danau=['Lake Habbaniyah', 'Buhayrat ath Tharthar', 'Lake Razazah'])),
    'nuristan': (70.7, 33.7, 36.3, dict(sungai=3, gunung=80, terkecil=5e-6, mulai=1800, jejak=[[(71.8, 35.8), (71.15, 34.87), (70.5, 34.42)], [(71.18, 35.62), (71.33, 35.425), (71.53, 35.3)], [(69.25, 34.55), (70.5, 34.42), (71.5, 34.15)]], hindari=[(70.5, 34.4), (71.33, 35.42)])),
    'bosnia': (16, 42.3, 46.6, dict(sungai=8, gunung=54, terkecil=5e-6, mulai=800, hindari=[(12.6, 46.03), (15.3, 45.1), (16.75, 44.5), (15.3, 43.1)])),
}
SITUS = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'


def buka(folder, nama):
    f = f'{folder}/{nama}.geojson'
    if not os.path.exists(f):
        urllib.request.urlretrieve(SITUS + nama + '.geojson', f)
    return json.load(open(f))['features']


def tinggi(folder, k, z=0):
    """ketinggian (meter) di kotak k: fungsi (bujur, lintang)"""
    z = z or max(4, min(9, int(math.log2(360 / (k[2] - k[0]))) + 2))
    n = 2 ** z
    X = lambda b: (b + 180) / 360 * n
    Y = lambda l: (1 - math.asinh(math.tan(math.radians(l))) / math.pi) / 2 * n
    x0, x1, y0, y1 = int(X(k[0])), int(X(k[2])), int(Y(k[3])), int(Y(k[1]))
    A = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256))
    for i in range(x0, x1 + 1):
        for j in range(y0, y1 + 1):
            f = f'{folder}/t-{z}-{i}-{j}.png'
            if not os.path.exists(f):
                urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{i}/{j}.png', f)
            q = np.asarray(Image.open(f).convert('RGB')).astype(float)
            A[(j - y0) * 256:(j - y0 + 1) * 256, (i - x0) * 256:(i - x0 + 1) * 256] = q[..., 0] * 256 + q[..., 1] + q[..., 2] / 256 - 32768
    return lambda b, l: A[min(A.shape[0] - 1, max(0, int((Y(l) - y0) * 256))), min(A.shape[1] - 1, max(0, int((X(b) - x0) * 256)))]


def telusur(folder, L, n=340):
    """sungai kecil: jalan paling rendah di data ketinggian dari titik ke titik (naik dihukum berat)"""
    hasil = []
    for (b0, l0), (b1, l1) in zip(L, L[1:]):
        m = .12 * max(abs(b1 - b0), abs(l1 - l0)) + .02
        x0, x1, y0, y1 = min(b0, b1) - m, max(b0, b1) + m, min(l0, l1) - m, max(l0, l1) + m
        d = max(x1 - x0, y1 - y0) / n
        h = tinggi(folder, [x0, y0, x1, y1], min(12, int(math.log2(360 / d / 256)) + 1))
        nx, ny = int((x1 - x0) / d) + 1, int((y1 - y0) / d) + 1
        A = [[h(x0 + i * d, y0 + j * d) for i in range(nx)] for j in range(ny)]
        a, z = (round((b0 - x0) / d), round((l0 - y0) / d)), (round((b1 - x0) / d), round((l1 - y0) / d))
        dasar, jarak, dari, q = min(map(min, A)), {a: 0}, {}, [(0, a)]
        while q:
            c, p = heapq.heappop(q)
            if p == z:
                break
            if c > jarak[p]:
                continue
            for u in (-1, 0, 1):
                for v in (-1, 0, 1):
                    r = (p[0] + u, p[1] + v)
                    if (u or v) and 0 <= r[0] < nx and 0 <= r[1] < ny:
                        t, s = A[r[1]][r[0]], A[p[1]][p[0]]
                        e = c + math.hypot(u, v) * (1 + (t - dasar) / 60) + max(0, t - s) * .8
                        if e < jarak.get(r, 1e18):
                            jarak[r], dari[r] = e, p
                            heapq.heappush(q, (e, r))
        P = [z]
        while P[-1] != a:
            P.append(dari[P[-1]])
        hasil += [(x0 + i * d, y0 + j * d) for i, j in P[::-1]]
    # haluskan tangga kotak
    for _ in range(6):
        hasil = [hasil[0]] + [tuple((p[i] + 2 * q[i] + r[i]) / 4 for i in (0, 1)) for p, q, r in zip(hasil, hasil[1:], hasil[2:])] + [hasil[-1]]
    return LineString(hasil)


def datar(folder, b, l, m=.3, d=.0022):
    """permukaan danau: petak yang tingginya sama dengan titik itu"""
    h = tinggi(folder, [b - m, l - m, b + m, l + m], 11)
    t, isi, q = h(b, l), {(0, 0)}, [(0, 0)]
    while q:
        i, j = q.pop()
        for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            r = (i + u, j + v)
            if r not in isi and abs(r[0] * d) < m and abs(r[1] * d) < m and abs(h(b + r[0] * d, l + r[1] * d) - t) < 2.5:
                isi.add(r)
                q.append(r)
    print('waduk', b, l, 'tinggi', round(t), 'petak', len(isi))
    return unary_union([box(b + (i - .6) * d, l + (j - .6) * d, b + (i + .6) * d, l + (j + .6) * d) for i, j in isi]).buffer(d).buffer(-d)


def belah(q):
    """pita yang mengelilingi pulau dibelah di tengah pulaunya, supaya cincinnya tidak terisi penuh"""
    if not q.interiors:
        return [q]
    x, (a, b, c, d) = q.interiors[0].centroid.x, q.bounds
    return [r for k in (box(a - 1, b - 1, x + .00012, d + 1), box(x - .00012, b - 1, c + 1, d + 1)) for t in [q.intersection(k)] for p in (t.geoms if hasattr(t, 'geoms') else [t]) if p.geom_type == 'Polygon' and p.area > 1e-9 for r in belah(p)]


def potong(folder, id):
    bt, l0, l1, o = PETA[id]
    lb = (l1 - l0) * W / H / math.cos(math.radians((l0 + l1) / 2))
    k = [round(bt - lb / 2, 3), l0, round(bt + lb / 2, 3), l1]
    B = box(*k)
    T = lambda p: [round(((p[0] - k[0]) / lb - .5) * W, 5), round(((p[1] - l0) / (l1 - l0) - .5) * H, 5)]
    lem = (l1 - l0) / H   # derajat per meter lembar
    halus = .0009 * lem
    poli = lambda g: [g] if g.geom_type == 'Polygon' else [q for q in getattr(g, 'geoms', []) if q.geom_type == 'Polygon']
    darat = unary_union([shape(f['geometry']).buffer(0).intersection(B) for n in ('ne_10m_land', 'ne_10m_minor_islands') for f in buka(folder, n) if shape(f['geometry']).intersects(B)])
    danau = [shape(f['geometry']).buffer(0).intersection(B) for f in (buka(folder, 'ne_10m_lakes') if o.get('danau') else []) if (o['danau'] == 1 or f['properties']['name'] in o['danau']) and shape(f['geometry']).intersects(B)]
    danau = [Polygon(q.exterior) for g in danau for q in poli(g) if q.area / lem ** 2 > 1.5e-5] + [q for p in o.get('waduk', []) for q in poli(datar(folder, *p)) if q.area / lem ** 2 > 2e-6]
    # pulau di dalam danau ikut jadi air (Flevoland di IJsselmeer baru dikeringkan sesudah perang)
    for d in danau:
        darat = darat.difference(d.buffer(0))   # danau = lubang di daratan; kertas lautnya kelihatan
    cincin, lubang = [], []
    for q in poli(darat):
        if q.area / lem ** 2 < o['terkecil']:
            continue
        s = q.simplify(halus)
        if s.is_empty or s.geom_type != 'Polygon':
            continue
        cincin.append([T(p) for p in list(s.exterior.coords)[:-1]])
        lubang += [[T(p) for p in list(r.coords)[:-1]] for r in s.interiors if len(r.coords) > 4]
    hasil = dict(kotak=k, darat=cincin)
    if lubang:
        hasil['danau'] = lubang
    # garis kisi hanya di laut: [x, y, panjang, tegak?]
    st, D2, hasil['kisi'] = next(s for s in (.1, .25, .5, 1, 2, 5, 10, 20) if lb / s < 9), unary_union([Polygon(c).buffer(0) for c in cincin]), []
    for tegak, a0, a1 in ((1, k[0], k[2]), (0, l0, l1)):
        v = math.ceil(a0 / st) * st
        while v < a1:
            x, y = T((v, l0)) if tegak else T((k[0], v))
            g = LineString([(x, -H / 2), (x, H / 2)] if tegak else [(-W / 2, y), (W / 2, y)]).difference(D2)
            for q in (g.geoms if hasattr(g, 'geoms') else [g]):
                if q.length > .002:
                    hasil['kisi'].append([*[round(c, 5) for c in q.centroid.coords[0]], round(q.length, 5), tegak])
            v += st
    berair = o['sungai'] or o.get('jejak')
    if berair:
        L = [telusur(folder, q) for q in o.get('jejak', [])]
        for f in buka(folder, 'ne_10m_rivers_lake_centerlines'):
            if f['geometry'] and f['properties']['scalerank'] <= o['sungai'] and 'Lake' not in f['properties']['featurecla']:
                g = shape(f['geometry']).intersection(B)
                L += [q for q in (g.geoms if hasattr(g, 'geoms') else [g]) if q.geom_type == 'LineString' and not q.is_empty]
        m = linemerge(L) if len(L) > 1 else L[0]
        # tiap sungai jadi satu pita utuh selebar 1,7 mm; sudutnya ditumpulkan dua kali (Chaikin)
        G = []
        for q in (m.geoms if hasattr(m, 'geoms') else [m]):
            if q.length / lem < .02:
                continue
            P = [T(p) for p in q.simplify(halus * .9).coords]
            for _ in range(2):
                P = [P[0]] + [[A[i] * u + C[i] * (1 - u) for i in (0, 1)] for A, C in zip(P, P[1:]) for u in (.75, .25)] + [P[-1]]
            G.append(LineString(P))
        pita = unary_union(G).buffer(.00085, quad_segs=2).intersection(box(-W / 2, -H / 2, W / 2, H / 2)).simplify(.00006).difference(unary_union([Polygon(q).buffer(-.0006) for q in lubang]))
        garis = unary_union(G)
        hasil['sungai'] = [[[round(v, 5) for v in p] for p in list(r.exterior.coords)[:-1]] for q in poli(pita) for r in belah(q)]
    if o['gunung']:
        h, calon, d = tinggi(folder, k), [], .012 * lem
        air = garis if berair else None
        for i in range(int(lb / d)):
            for j in range(int((l1 - l0) / d)):
                b, l = k[0] + (i + .5) * d, l0 + (j + .5) * d
                C = [(h(b + a * d / 3, l + c * d / 3), b + a * d / 3, l + c * d / 3) for a in (-1, 0, 1) for c in (-1, 0, 1)]
                q = max(C)
                if q[0] > o.get('mulai', 700):
                    calon.append((q[0], q[1], q[2]))
        calon.sort(reverse=True)
        pilih = []
        puncak = calon[0][0] if calon else 1
        jalur = LineString([T(p) for p in o['hindari']]) if o.get('hindari') else None
        for t, b, l in calon:
            x, y = T((b, l))
            if jalur is not None and jalur.distance(Point(x, y)) < .03:
                continue
            if len(pilih) >= o['gunung']:
                break
            if abs(x) > W / 2 - .02 or abs(y) > H / 2 - .02 or any(math.hypot(x - a, (y - c) * 1.3) < .034 for a, c, _ in pilih):
                continue
            if air is not None and air.distance(Point(x, y)) < .008 or not darat.contains(Point(b, l).buffer(.012 * lem)):
                continue
            pilih.append([x, y, round(.55 + .45 * t / puncak, 2)])
        hasil['gunung'] = pilih
    return hasil


if __name__ == '__main__':
    folder, F = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), 'peta-cerita.json')
    D = json.load(open(F))
    for id in sys.argv[2:]:
        D[id] = q = potong(folder, id)
        print(id, q['kotak'], {n: len(q[n]) for n in ('darat', 'danau', 'sungai', 'gunung') if n in q}, 'titik', sum(map(len, q['darat'])))
    json.dump(D, open(F, 'w'), separators=(',', ':'))
