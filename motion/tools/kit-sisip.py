"""Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode.
  sisip <scene.html> : ganti tiap penanda /*@KIT nama*/ dengan isi motion/kit/<nama>.js, dibungkus /*@KIT nama{*/ … /*}@KIT*/
  lipat <in> <out>    : kebalikannya (dipakai simpan.sh sebelum membuat scene.ed, jadi isi kit tidak ikut tersimpan)"""
import pathlib, re, sys
YTP = pathlib.Path(__file__).resolve().parents[2]
mode, src = sys.argv[1], pathlib.Path(sys.argv[2]); s = src.read_text(encoding='utf-8')
if mode == 'sisip':
    s = re.sub(r'/\*@KIT (\w[\w-]*)\*/', lambda m: f'/*@KIT {m[1]}{{*/\n' + (YTP / 'motion/kit' / f'{m[1]}.js').read_text(encoding='utf-8') + '/*}@KIT*/', s)
    src.write_text(s, encoding='utf-8')
else:
    s = re.sub(r'/\*@KIT (\w[\w-]*)\{\*/.*?/\*\}@KIT\*/', lambda m: f'/*@KIT {m[1]}*/', s, flags=re.S)
    pathlib.Path(sys.argv[3]).write_text(s, encoding='utf-8')
