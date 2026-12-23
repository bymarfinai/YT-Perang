#!/usr/bin/env node
/* Ambil rangka cetakan (assets/tokoh/infantri-tripo.glb) → assets/gerak/rangka-tripo.json.
   Klip assets/gerak/tripo/*.json menyimpan rotasi LOKAL di rangka ini. Rig Tripo lain memakai nama tulang yang sama tetapi arah
   tulang istirahatnya berbeda, jadi YTGerakLapis.alihkan memakai berkas ini untuk menerjemahkan klip ke karakter lain.
     node tools/tripo/rangka-tripo.mjs */
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const b = fs.readFileSync(path.join(ROOT, 'assets/tokoh/infantri-tripo.glb')), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString('utf8'));
const N = j.nodes, par = {}; N.forEach((x, i) => (x.children || []).forEach(c => (par[c] = i)));
const J = j.skins[0].joints, nama = i => N[i].name.replace(/^mixamorig:?/, ''), dalam = i => (par[i] == null ? 0 : 1 + dalam(par[i]));
for (let i = par[J.find(x => nama(x) === 'Hips')]; i != null; i = par[i]) if (N[i].translation || N[i].rotation || N[i].scale || N[i].matrix) throw new Error('induk rangka punya transformasi: ' + N[i].name);
const tulang = [...J].sort((a, c) => dalam(a) - dalam(c)).map(i => ({ n: nama(i), induk: J.includes(par[i]) ? nama(par[i]) : null, t: N[i].translation || [0, 0, 0], q: N[i].rotation || [0, 0, 0, 1] }));
fs.writeFileSync(path.join(ROOT, 'assets/gerak/rangka-tripo.json'), JSON.stringify({ _: 'Rangka cetakan infantri Tripo (menghadap +z, kiri = +x). Sumber klip assets/gerak/tripo; lihat YTGerakLapis.alihkan.', tulang }));
console.log('assets/gerak/rangka-tripo.json', tulang.length, 'tulang');
