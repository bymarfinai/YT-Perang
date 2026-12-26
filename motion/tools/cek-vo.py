"""Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-vo.py <EP>
Yang dibandingkan: SCENE.audio.vo `at` di naskah adegan, geseran kata.js terhadap words.json. Beda lebih dari 0,05 dtk = GAGAL.
Asalnya: 042 sampai 053 (26 Des 2026) memakai `at: 0` padahal kata.js digeser 0,4 dtk, jadi narator mendahului semuanya."""
import json, pathlib, re, sys
Y = pathlib.Path(__file__).resolve().parents[2]; EP = sys.argv[1]; K = Y / 'output/mf' / EP
S = next((p for p in (K / 'scene.html', K / 'ep.src', Y / 'motion/episodes' / EP / 'scene.ed') if p.exists() and re.search(r'vo: ?\[\{', p.read_text())), None)
k = next((p for p in (K / 'kata.js', Y / 'motion/episodes' / EP / 'kata.js') if p.exists()), None)
if not S or not k: sys.exit(f'cek-vo: {"adegan ber-VO" if not S else "kata.js"} tidak ketemu untuk {EP}')
at = float(re.findall(r'vo: ?\[\{.{0,80}?at: ?([0-9.]+)', S.read_text(), re.S)[-1]); t0 = float(re.search(r't0"?: ?([0-9.]+)', k.read_text()).group(1))
W = json.loads((Y / 'episodes' / EP / 'words.json').read_text()); W = W['words'] if isinstance(W, dict) else W; w0 = W[0][1] if isinstance(W[0], list) else W[0]['start']
b = at - (t0 - w0); print(f'narator mulai {at:g} dtk, subtitle digeser {t0 - w0:.2f} dtk, beda {b:+.2f}: {"LULUS" if abs(b) <= .05 else "GAGAL, samakan `at` di SCENE.audio.vo dengan geseran kata.js"} ({S.name})')
sys.exit(abs(b) > .05)
