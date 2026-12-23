#!/usr/bin/env node
/* Ambil rangka 21 tulang badan Opa v3 (assets/tokoh/opa-badan.glb) → assets/gerak/rangka-opa.json.
   Klip assets/gerak/v3/*.json menyimpan rotasi LOKAL tiap tulang di rangka ini (+ tinggi pinggul px),
   jadi pemindah gerak (engine/gerak-lapis.js) cukup tahu hirarki & pose istirahatnya, tanpa memuat GLB.
     node tools/tripo/rangka-opa.mjs */
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const b = fs.readFileSync(path.join(ROOT, 'assets/tokoh/opa-badan.glb')), n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString('utf8'));
const N = j.nodes, par = {}; N.forEach((x, i) => (x.children || []).forEach(c => (par[c] = i)));
const J = j.skins[0].joints, nama = i => N[i].name;
const r = a => a && a.map(x => +x.toFixed(6));
const tulang = J.map(i => ({ n: nama(i), induk: J.includes(par[i]) ? nama(par[i]) : null, t: r(N[i].translation || [0, 0, 0]), q: r(N[i].rotation || [0, 0, 0, 1]) }));
const out = { _: 'Rangka badan Opa v3 (px, menghadap +z, kiri = +x). Dipakai engine/gerak-lapis.js untuk memindah klip assets/gerak/v3 ke rig Mixamo lain.', tulang };
fs.writeFileSync(path.join(ROOT, 'assets/gerak/rangka-opa.json'), JSON.stringify(out));
console.log('assets/gerak/rangka-opa.json', tulang.length, 'tulang');
