"""Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri.
Kerangka (renderer, kabut, langit, pasca, kit vegetasi/kendaraan) diambil dari scene.html 003 yang dirakit siapkan.sh
(output/mf/003-great-panjandrum), jadi kode template skill tidak pernah disimpan di repo; resep episode tetap scene.ed (simpan.sh).
ep.src berisi bagian //@@JUDUL, //@@GAYA (css), //@@BODY (html), //@@KEPALA (naskah, waktu, PAL, FONT), //@@PALET (isi objek), //@@ISI (adegan).
Pakai: python3 motion/tools/ep-rakit.py <EP>   →  output/mf/<EP>/scene.html (+ kit disisipkan) lalu mf.py rakit."""
import pathlib, re, subprocess, sys
YTP = pathlib.Path(__file__).resolve().parents[2]; EP = sys.argv[1]; K = YTP / 'output/mf' / EP
DASAR = YTP / 'output/mf/003-great-panjandrum/scene.html'
if not DASAR.exists(): subprocess.run([str(YTP / 'motion/tools/siapkan.sh'), '003-great-panjandrum'], check=True, cwd=YTP)
d = DASAR.read_text(encoding='utf-8')
def antara(a, b): i = d.index(a); j = d.index(b, i); return d[i:j]
gaya = antara('<style>', '</style>')[len('<style>'):]
gaya = gaya[:gaya.index('.judul.kecil')]   # css seri: panggung, selubung, judul, tanya, gelap (dipotong sebelum varian 003)
gaya += ".judul.kecil{font-size:100px}\n.tanya{position:absolute;left:0;width:100%;text-align:center;z-index:6;opacity:0;padding:0 60px;font:400 64px/1.12 'Gloock',serif;white-space:nowrap;color:#F3EEE6;\n  text-shadow:0 4px 6px rgba(5,8,12,.9),0 0 40px rgba(5,8,12,.8)}\n.tanya b{display:block;margin-top:22px;font:800 54px/1.1 'Schibsted Grotesk',sans-serif;letter-spacing:.02em;color:#F2A65A}\n#gelap{position:absolute;inset:0;background:#04060a;opacity:0;pointer-events:none;z-index:9}\n"
kepala = d[:d.index('<style>')].split('\n', 2)[2]   # baris head (font, three, GLTF, chars) tanpa @TITLE/@RASIO
render = antara('/* ============ [2] RENDERER', '/* --- palet per adegan --- */')
alat = antara("let _pk = '';", '/*@KIT forma{*/')
src = (K / 'ep.src').read_text(encoding='utf-8'); B = dict(re.findall(r'//@@(\w+)\n(.*?)(?=\n?//@@|\Z)', src, re.S))
if 'id="vSub"' not in B['BODY']:   # panggung bawaan (selubung judul, selubung subtitle, layar gelap) diambil dari kerangka, isi BODY episode di antaranya
    P = [re.search(rf'<div[^>]*id="{i}"[^>]*></div>', d)[0] for i in ('vJudul', 'vSub', 'gelap')]; B['BODY'] = '\n'.join(P[:2] + [B['BODY'].strip()] + P[2:])
out = (f"<!--@TITLE {B['JUDUL'].strip()}-->\n<!--@RASIO 9:16-->\n" + kepala + '<style>' + gaya + B.get('GAYA', '') + '</style>\n<!--@BODY-->\n' + B['BODY'].strip() + '\n<!--@SCRIPT-->\n'
       + "const KT = window.KATA || [];\nconst kt = (w, n = 0) => { const pas = w[0] === '=', ww = pas ? w.slice(1) : w, k = KT.filter(k => { const b = k.w.toLowerCase().replace(/[^a-z0-9-]/g, ''); return pas ? b === ww : b.startsWith(ww); }); return (k[Math.min(n, k.length - 1)] || {t0: 0}).t0; };\n"
       + 'const C = h => new THREE.Color(h).convertSRGBToLinear(), V3 = (x, y, z) => new THREE.Vector3(x, y, z), DEG = Math.PI / 180;\n'
       + B['KEPALA'].strip() + '\nconst adegan = t => { let i = 0; while (i < ADEGAN.length - 1 && t >= ADEGAN[i + 1][0]) i++; return i; };\nconst ARAH_MATAHARI = V3(.45, .55, -.7).normalize();\n' + render
       + "/* --- palet per adegan --- */\nconst PALET = {\n  meja: {zen: '#000000', mid: '#000000', hor: '#000000', sun: '#FFE2B6', kb: '#000000', ks: '#000000', arah: [-.55, .62, -.56], sI: 2.0, isi: .12, hem: .08, kd: 0, kh: 10},\n"
       + B['PALET'].strip() + '};\n' + alat + '/*@KIT forma*/\n/*@KIT lingkungan*/\n/*@KIT seri*/\n' + B['ISI'].strip() + '\n')
(K / 'scene.html').write_text(out, encoding='utf-8')
subprocess.run(['python3', str(YTP / 'motion/tools/kit-sisip.py'), 'sisip', str(K / 'scene.html')], check=True)
import shutil; MF = pathlib.Path.home() / '.claude/skills/motion-format'; (K / 'assets/audio').mkdir(parents=True, exist_ok=True)
for f in [MF / 'assets/vendor/three.min.js', MF / 'assets/vendor/gsap.min.js', YTP / 'engine/chars.js', YTP / 'engine/chars3d.js']:
    if not (K / f.name).exists() or f.parent.name == 'engine': shutil.copy(f, K / f.name)   # engine selalu disegarkan (chars3d berubah → klip gerak)
subprocess.run(['python3', str(YTP / 'motion/tools/gerak-lib.py'), str(K)], check=True, stdout=subprocess.DEVNULL)
vo = YTP / 'episodes' / EP / 'voice.mp3'
vk = K / 'assets/audio/vo.mp3'
if vo.exists() and not (vk.exists() and vk.read_bytes() == vo.read_bytes()): shutil.copy(vo, vk)  # VO baru menggantikan VO lama/hening
glb = YTP / 'motion/episodes' / EP / 'glb.txt'
if glb.exists() and (not (K / 'glb-data.js').exists() or glb.stat().st_mtime > (K / 'glb-data.js').stat().st_mtime):
    subprocess.run(['python3', str(YTP / 'motion/tools/glb-data.py'), str(K), str(glb)], check=True)
if (YTP / 'motion/episodes' / EP / 'tentara.json').exists():   # tentara stok (kit tentara.js): paketnya dipanggang sekali, dibuat ulang kalau resepnya berubah
    td = K / 'tentara-data.js'; rs = YTP / 'motion/episodes' / EP / 'tentara.json'
    if not td.exists() or max(rs.stat().st_mtime, (YTP / 'tools/tripo/panggang-tokoh.cjs').stat().st_mtime) > td.stat().st_mtime: subprocess.run(['node', str(YTP / 'tools/tripo/panggang-tokoh.cjs'), EP], check=True, cwd=YTP, env={**__import__('os').environ, 'NODE_PATH': subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()})
    h = (K / 'scene.html').read_text(encoding='utf-8'); (K / 'scene.html').write_text(h.replace('<script src="chars.js"></script>', '<script src="tentara-data.js"></script>\n<script src="chars.js"></script>', 1), encoding='utf-8')
if '/*@KIT langit*/' in B['ISI']:   # gambar awan, riak, dan buih (kit langit.js + laut.js); awan bisa dipilih lewat baris `// langit: <nama>` di ep.src
    import base64; LG = YTP / 'assets/langit'; aw = re.search(r'// langit: (\S+)', src); aw = aw[1] if aw else 'cumulus'
    (K / 'langit-data.js').write_text('window.__LANGIT={' + ','.join(f'{k}:"data:image/webp;base64,{base64.b64encode((LG / n).read_bytes()).decode()}"' for k, n in (('awan', f'awan-{aw}.webp'), ('ombak', 'ombak.webp'), ('buih', 'buih.webp'))) + '};\n')
    h = (K / 'scene.html').read_text(encoding='utf-8'); (K / 'scene.html').write_text(h.replace('<script src="chars.js"></script>', '<script src="langit-data.js"></script>\n<script src="chars.js"></script>', 1), encoding='utf-8')
if '/*@KIT alam*/' in B['ISI']:   # tekstur tanah, kulit, dan daun (kit alam.js)
    import base64; AG = YTP / 'assets/alam'; nm = {'tanah': 'tanah', 'tanahN': 'tanah-n', 'serasah': 'serasah', 'serasahN': 'serasah-n', 'kerikil': 'kerikil', 'kerikilN': 'kerikil-n', 'kulit': 'kulit', 'kulitN': 'kulit-n', 'daun': 'daun'}
    (K / 'alam-data.js').write_text('window.__ALAM={' + ','.join(f'{k}:"data:image/webp;base64,{base64.b64encode((AG / (n + ".webp")).read_bytes()).decode()}"' for k, n in nm.items()) + '};\n')
    h = (K / 'scene.html').read_text(encoding='utf-8'); (K / 'scene.html').write_text(h.replace('<script src="chars.js"></script>', '<script src="alam-data.js"></script>\n<script src="chars.js"></script>', 1), encoding='utf-8')
subprocess.run(['python3', str(MF / 'scripts/mf.py'), 'rakit', str(K)], check=True)
print('scene.html', out.count('\n'), 'baris (sebelum kit)')
