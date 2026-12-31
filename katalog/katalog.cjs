#!/usr/bin/env node
/* Daftar pusat bahan seri Opa Jenderal (YT-Perang): benda 3D, tokoh, pasukan, barang di tangan, gerak, kit dunia dan efek, efek suara, tekstur, resep kamera dan suasana, alat.
   Membaca main dan SEMUA cabang di GitHub, jadi bahan baru dari sesi mana pun ikut tercatat walau belum digabung ke main.
   Hanya berkas yang baru atau berubah yang dibaca ulang; sisanya dari simpanan dist/katalog/simpan.json (tidak di-commit).
     node katalog/katalog.cjs                     tulis katalog/KATALOG.md dan katalog/katalog.json
     node katalog/katalog.cjs cari kapal selam    cari, boleh Indonesia atau Inggris: nama, letak berkas, cabang, nilai resep
     node katalog/katalog.cjs cek                 usul perapihan (tidak mengubah apa pun): dobel, tanpa keterangan, nyangkut di cabang, resep tanpa nilai
     node katalog/katalog.cjs mulai               untuk awal sesi (dipanggil .claude/hooks/session-start.sh): perbarui simpanan, satu baris ringkasan
   Pilihan: --tanpa-ambil (tanpa git fetch) · --semua (cari: tampilkan semua hasil) · --jenis <jenis> (cari: hanya satu jenis, mis. kamera, suasana, gerak, benda)
   Tiap `cari` dicatat ke dist/katalog/cari.log (dibaca motion/tools/cek-resep.py: sesi episode wajib mencari dulu).
   Keterangan diambil dari berkasnya sendiri (nama di DATA kit aset, baris pertama komentar, tabel PUSTAKA-GERAK.md). Kata cari tambahan: katalog/kata.json. */
const { execFileSync, spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
const AKAR = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim(), git = (...a) => execFileSync('git', a, { cwd: AKAR, encoding: 'utf8', maxBuffer: 2 ** 30 });
const arg = process.argv.slice(2), perintah = ['cari', 'cek', 'mulai', 'tulis'].includes(arg[0]) ? arg.shift() : 'tulis';
const iJ = arg.indexOf('--jenis'), saringJenis = iJ >= 0 ? arg.splice(iJ, 2)[1] : '', bendera = new Set(arg.filter(a => a.startsWith('--'))), kataCari = arg.filter(a => !a.startsWith('--'));
const KATA = JSON.parse(fs.readFileSync(path.join(AKAR, 'katalog/kata.json'), 'utf8')), bacaKat = f => { try { return JSON.parse(fs.readFileSync(path.join(AKAR, 'katalog', f), 'utf8')); } catch { return {}; } }, TANGAN = { racikan: {}, gerakKata: {}, benda: {}, ...bacaKat('nama.json') }, SIMPAN = path.join(AKAR, 'dist/katalog/simpan.json');
const versi = (s, i) => require('crypto').createHash('md5').update(String(s.f) + s.re).digest('hex').slice(0, 6) + i;

/* ---------- cabang ---------- */
function cabang() {
  if (!bendera.has('--tanpa-ambil')) spawnSync('git', ['fetch', '-q', '--prune', 'origin'], { cwd: AKAR, timeout: 90000, stdio: 'ignore' });
  const kini = git('rev-parse', '--abbrev-ref', 'HEAD').trim(), R = new Map();
  for (const r of git('for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin').split('\n').filter(Boolean)) { const n = r.replace(/^origin\//, ''); if (n !== 'HEAD' && n !== 'origin') R.set(n, r); }
  if (kini !== 'HEAD') R.set(kini, 'HEAD');   // cabang sesi ini: yang lokal, bisa lebih baru dari GitHub
  if (!R.has('main') && git('rev-parse', '--verify', '-q', 'main').trim()) R.set('main', 'main');
  return [...R].map(([nama, ref]) => ({ nama, ref, sha: git('rev-parse', '--short', ref).trim(), tgl: git('log', '-1', '--format=%cs', ref).trim() })).sort((a, b) => (b.nama === 'main') - (a.nama === 'main') || a.nama.localeCompare(b.nama));
}
const pohon = ref => git('ls-tree', '-r', ref).split('\n').filter(Boolean).map(l => { const [a, p] = l.split('\t'), [, jenis, h] = a.split(' '); return jenis === 'blob' ? [p, h] : null; }).filter(Boolean);
function bacaBanyak(hash) {   // satu proses git untuk semua isi berkas yang perlu dibaca
  if (!hash.length) return {};
  const r = spawnSync('git', ['cat-file', '--batch'], { cwd: AKAR, input: hash.join('\n') + '\n', maxBuffer: 2 ** 31 - 1 }), b = r.stdout, out = {}; let i = 0;
  for (const h of hash) { const nl = b.indexOf(10, i), kp = b.toString('utf8', i, nl).split(' '), n = +kp[2]; out[h] = b.toString('utf8', nl + 1, nl + 1 + n); i = nl + 1 + n + 1; }
  return out;
}

/* ---------- pembaca ---------- */
const kata = s => s.replace(/([a-z])([A-Z])/g, '$1 $2').split(/[-_:/.\s]+/).filter(Boolean).map(x => x.toLowerCase());
const judul = s => { const k = kata(s); return k.length ? k.map((w, i) => i ? w : w[0].toUpperCase() + w.slice(1)).join(' ') : s; };
const besar = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const json = t => { try { return JSON.parse(t); } catch { return null; } };
const kepala = t => { const m = t.match(/^\s*(?:\/\*+([\s\S]*?)\*\/|((?:\s*\/\/[^\n]*\n?)+)|"""([\s\S]*?)"""|((?:#![^\n]*\n)?(?:\s*#[^\n]*\n?)+))/); if (!m) return ''; return (m[1] || m[3] || (m[2] || '').replace(/^\s*\/\/ ?/gm, '') || (m[4] || '').replace(/^#!.*\n/, '').replace(/^\s*# ?/gm, '')).trim(); };
const bersih = s => s.replace(/^=+\s*\[kit\]\s*/i, '').replace(/\s*=+\s*$/, '').replace(/^\[[\w ]+\]\s*/, '');
const kalimat1 = t => bersih(kepala(t).split('\n')[0].replace(/\s+/g, ' ').trim());
const STATUS_ASET = p => /kit-alut-/.test(p) ? 'stok alutsista, disetujui user' : /kit-(argonne|malta)\.mjs/.test(p) ? 'aset 039/041, belum disetujui sebagai stok' : /kit-(old666|johnston|holtzwihr|stnazaire|venturer|raseiniai|wake|u559|tang|amiens|thunderbolt|midway|sundowner|benteng|crijnssen|peenemunde|aru|cabanatuan|peta-cerita)\.mjs/.test(p) ? 'aset cerita, disetujui user' : /kit-(kendaraan|medan|kamp)-perang/.test(p) ? 'stok perang, belum disetujui' : /kit-genggam/.test(p) ? 'barang genggam, disetujui user' : '';
const SUMBER = [
  // benda 3D: dari nama berkas, nama dan kelompok dicocokkan dari DATA generatornya (_nama)
  { re: /^assets\/forma\/[^/]+\.glb$/, f: p => { const k = path.basename(p, '.glb'); if (/-(dalam|papan)$/.test(k)) return [{ j: '_sisi', k: k.replace(/-(dalam|papan)$/, ''), sisi: k.match(/-(dalam|papan)$/)[1] }]; const g = k.split('-')[0]; return [{ j: k.startsWith('isi-') ? 'komponen interior' : 'benda', k, n: judul(k), kel: KATA.kelompok[g] || judul(g) }]; } },
  { re: /^assets\/tokoh\/[^/]+\.glb$/, f: p => [{ j: 'benda', k: path.basename(p, '.glb'), n: judul(path.basename(p, '.glb')) + ' (pahatan Tripo)', kel: 'Tokoh dan senapan pahatan' }] },
  { re: /^tools\/forma\/kit-[\w-]+\.mjs$/, isi: true, f: (t, p) => { const out = [], lihat = new Set();
      for (const m of t.matchAll(/'([a-z0-9][a-z0-9-]+)'\s*,\s*(?:\{\s*)?nama:\s*'([^']+)'(?:,\s*kelompok:\s*(?:'([^']+)'|\w+))?(?:,\s*acuan:\s*'([^']*)')?/g)) if (!lihat.has(m[1])) { lihat.add(m[1]); out.push({ j: '_nama', k: m[1], n: m[2], kel: m[3] || '', acuan: m[4] || '', kit: p }); }
      for (const m of t.matchAll(/'([a-z0-9][a-z0-9-]+)'\s*,\s*\w{1,4}\('([^']+)',\s*'([^']*)'/g)) if (!lihat.has(m[1])) { lihat.add(m[1]); out.push({ j: '_nama', k: m[1], n: m[2], kel: '', acuan: m[3], kit: p }); }
      for (const m of t.matchAll(/(?:new Kit|start)\('([a-z0-9-]+)',\s*'([^']{10,})'/g)) if (!lihat.has(m[1])) out.push({ j: '_ket', k: m[1], ket: m[2] });
      return out; } },
  // tokoh, pasukan, barang di tangan
  { re: /^engine\/(orang-tripo|orang-tambahan)\.js$/, isi: true, f: (t, p) => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)'/gm)].map(m => ({ j: 'tokoh', k: m[1], n: m[2], kel: p.includes('tambahan') ? '62 karakter tambahan (YTOrangTambahan)' : '20 tokoh siap pakai (YTOrangTripo)', ket: p.includes('tambahan') ? "YTOrangTambahan.TOKOH['" + m[1] + "']" : "YTOrangTripo tokoh '" + m[1] + "'" })) },
  { re: /^engine\/orang-cerita\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}'?([\w-]+)'?: \{ \.\.\..*?nama: '([^']+)'/gm)].map(m => ({ j: 'tokoh', k: m[1], n: m[2], kel: 'tokoh cerita 061–077 (YTOrangCerita), ' + (/^penerbangJet/.test(m[1]) ? 'disetujui user' : 'belum disetujui user'), ket: "YTOrangCerita.TOKOH['" + m[1] + "']" })).concat([...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', zaman: '([^']+)'/gm)].map(m => ({ j: 'pasukan', k: m[1], n: m[2] + ' (' + m[3] + ')', kel: 'pasukan cerita 061–077, belum disetujui user', ket: "YTPasukanPerang.rekrut('" + m[1] + "', n) merekrut orang berbeda sebanyak yang dibutuhkan" }))) },
  { re: /^engine\/pasukan-perang\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)'(?:, zaman: '([^']+)')?/gm)].map(m => m[3] ? { j: 'pasukan', k: m[1], n: m[2] + ' (' + m[3] + ')', ket: "pasukanPerang('" + m[1] + "') merekrut tentara berbeda sebanyak yang dibutuhkan" } : { j: 'tokoh', k: 'peran-' + m[1], n: 'Peran pasukan: ' + m[2], kel: 'peran di pasukan perang' }) },
  { re: /^engine\/barang-tangan\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}'?([\w-]+)'?: \{ nama: '([^']+)'(?:, jenis: '([^']+)')?/gm)].map(m => ({ j: 'barang di tangan', k: m[1], n: m[2], kel: m[3] || '', ket: "barang: [['" + m[1] + "']] (docs/GERAK-3D.md bagian Barang di tangan)" })) },
  { re: /^motion\/episodes\/[^/]+\/tentara\.json$/, isi: true, f: (t, p) => { const d = json(t), ep = p.split('/')[2]; if (!d) return []; const out = [];
      for (const [k, v] of Object.entries(d.orang || {})) if (v && typeof v === 'object') out.push({ j: 'tentara episode', k: ep.slice(0, 3) + ':' + k, n: (v.resep || v.pasukan || k) + ' ' + k + ' (' + ep + ')', kel: ep, ket: 'resep ' + (v.resep || '-') + (v.ubah ? ', diubah: ' + Object.keys(v.ubah).slice(0, 6).join(' ') : '') + ' · salin dari ' + p });
      for (const [k, v] of Object.entries(d.klip || {})) if (Array.isArray(v) && v[5] && typeof v[5] === 'object') { const o = v[5], jn = Object.keys(o)[0], kerja = o[jn] && o[jn].kerja; out.push({ j: 'gerak', k: ep.slice(0, 3) + ':' + k, n: besar(k) + ' (racikan ' + (v[0] === 'tripo:sit' ? 'duduk' : v[0] === 'tripo:idle' ? 'berdiri' : v[0]) + (kerja ? ', tangan ' + kerja : '') + ', belum dinamai)', kel: 'racikan episode', ket: `["${v[0]}", ${v[1]}, ${v[2]}, "${v[3]}", ${v[4]}, {${jn}: …}] · salin dari ${p}` }); }
      return out; } },
  // gerak: tabel PUSTAKA-GERAK.md (dibuat motion/tools/pustaka-gerak.py)
  { re: /^motion\/PUSTAKA-GERAK\.md$/, isi: true, f: t => { const out = []; let kel = ''; for (const l of t.split('\n')) { const h = l.match(/^## (.+)/); if (h) { kel = h[1].replace(/\s*\(`[^)]*\)/, '').trim(); continue; } const m = l.match(/^\| `([^`]+)` \| ([^|]*)\|\s*([^|]*)\|(?:\s*([^|]*)\|)?/); if (m && kel && !/^Cara/.test(kel)) out.push({ j: 'gerak', k: m[1], n: besar(m[2].trim().replace(/\.$/, '')) || m[1], kel, ket: 'klip "' + m[1] + '"' + (m[3].trim() ? ' · dipakai ' + m[3].trim() : '') + ((m[4] || '').trim() ? ' · ruang ' + m[4].trim() + (/^\d/.test(m[4].trim()) ? ' m (depan/belakang/samping/tinggi)' : '') : ''), pakai: +m[3] || 0 }); } return out; } },
  // kit dunia dan efek, alat, resep: berkasnya + tiap cara pakai di kepala berkas
  { re: /^motion\/kit\/[\w-]+\.(js|py)$/, isi: true, f: (t, p) => { const out = [{ j: /resep-/.test(p) ? 'alat' : 'kit', k: path.basename(p), n: kalimat1(t).slice(0, 160) || judul(path.basename(p)), kel: 'motion/kit', ket: '/*@KIT ' + path.basename(p).replace(/\.\w+$/, '') + '*/' }], lihat = new Set();
      for (const l of kepala(t).split('\n')) { const m = l.match(/^\s{3,}(?:const \w+ = )?(?:await )?(?:[A-Z]\w*\.)?([a-z]\w*)\(([^)]{0,90})\)?\s{2,}(.{6,})$/); if (!m || lihat.has(m[1])) continue; lihat.add(m[1]); out.push({ j: 'kit', k: path.basename(p) + ':' + m[1], n: m[3].replace(/\s+/g, ' ').slice(0, 150), kel: path.basename(p), ket: m[1] + '(' + m[2].slice(0, 60) + ')' }); }
      const SU = { 'suara.py': 'efek suara tunggal', 'suasana.py': 'bunyi latar dan bunyi panen', 'racikan.py': 'racikan bunyi per kejadian', 'bahan.py': 'bahan bunyi generasi kedua', 'cuaca.py': 'bunyi cuaca' }[path.basename(p)];
      if (SU) for (const m of t.matchAll(/^def ([a-z]\w*)\((.*?)\):(?=\s)(.*)$/gm)) { if (/^(saring|coklat|lambat|turun|tutup|norm|nada|reso|der|rg|kata|lambda_F|rms|resep|latar)$/.test(m[1])) continue; const c = m[3].match(/#\s*([^#]+)$/); out.push({ j: 'suara', k: m[1], n: (c ? c[1] : judul(m[1])).replace(/^(0\d\d[^:]*):\s*(.+)$/, '$2 (asal $1)').trim().slice(0, 150), kel: SU + ' (motion/kit/' + path.basename(p) + ')', ket: m[1] + '(' + m[2].slice(0, 70) + ')' }); }
      return out; } },
  { re: /^motion\/tools\/[\w-]+\.(py|cjs|mjs|sh)$/, isi: true, f: (t, p) => [{ j: 'alat', k: p, n: kalimat1(t).slice(0, 160) || judul(path.basename(p)), kel: 'motion/tools' }] },
  { re: /^tools\/forma\/[\w-]+\.(py|mjs|cjs)$/, isi: true, f: (t, p) => /\/kit-/.test(p) ? [] : [{ j: 'alat', k: p, n: kalimat1(t).slice(0, 160) || judul(path.basename(p)), kel: 'tools/forma' }] },
  // tekstur hasil hitungan sendiri
  { re: /^assets\/(alam|langit)\/[\w-]+\.webp$/, f: p => /-n\.webp$/.test(p) ? [] : [{ j: 'tekstur', k: path.basename(p, '.webp'), n: 'Tekstur ' + judul(path.basename(p, '.webp')), kel: p.split('/')[1], ket: p.includes('alam') ? 'dipakai kit alam.js (motion/tools/panggang-alam.py)' : 'dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py)' }] },
  // resep kamera dan suasana (motion/kit/resep-*.js)
  { re: /^motion\/kit\/resep-kamera\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}(\w+): \{ nama: '([^']+)', ket: '([^']+)', asal: '([^']+)'/gm)].map(m => ({ j: 'kamera', k: m[1], n: m[2], ket: m[3] + " · RK." + m[1] + "({…})", asal: m[4] })) },
  { re: /^motion\/kit\/resep-suasana\.js$/, isi: true, f: t => [...t.matchAll(/^\s{4}'?([\w-]+)'?: \{ nama: '([^']+)', ket: '([^']+)', asal: '([^']+)'/gm)].map(m => ({ j: 'suasana', k: m[1], n: m[2], ket: m[3] + " · RS.pakai('" + m[1] + "')", asal: m[4] })) },
];

/* ---------- nilai resep: asal.json (peta adegan → resep) + skor.json juri + penilaian user ---------- */
function nilaiResep(ref) {
  const baca = p => { const r = spawnSync('git', ['show', ref + ':' + p], { cwd: AKAR, encoding: 'utf8', maxBuffer: 2 ** 28 }); return r.status ? null : r.stdout; };
  const asal = json(baca('motion/resep/asal.json') || 'null'); if (!asal) return {};
  const U = asal._user || {}, N = {};
  for (const [ep, L] of Object.entries(asal)) { if (ep.startsWith('_')) continue;
    const dir = git('ls-tree', '--name-only', ref, 'motion/episodes/').split('\n').find(d => path.basename(d).startsWith(ep + '-')), skor = dir ? json(baca(dir + '/skor.json') || 'null') : null, suka = (U.suka || {})[ep] || [], contoh = (U.contoh || []).includes(ep);
    for (const a of L) for (const [jenis, id] of [['kamera', a.kamera], ['suasana', a.suasana]]) { if (!id) continue; const n = N[jenis + '|' + id] = N[jenis + '|' + id] || { pakai: 0, S: [], E: [], user: [], ep: new Set() };
      n.pakai++; n.ep.add(ep); const s = skor && skor.adegan && skor.adegan[a.no]; if (s) { n.S.push(s[5]); n.E.push(s[4]); }
      n.user.push(contoh || suka.includes(a.no) ? 2 : (U.pilih || []).includes(ep) ? .5 : 1); } }   // 2 = dipilih user / episode contoh, .5 = episode yang adegan sukanya dipilih user tapi adegan ini tidak, 1 = episode disetujui
  const rata = x => x.length ? x.reduce((a, b) => a + b, 0) / x.length : null;
  for (const n of Object.values(N)) { n.rS = rata(n.S); n.rE = rata(n.E); n.rU = rata(n.user); n.ep = [...n.ep].sort();
    n.gabung = n.rU === null ? n.rS : n.rS === null ? n.rU : (2 * n.rU + n.rS) / 3;   // penilaian user dua kali lebih berat dari juri AI
    n.teks = `dipakai ${n.pakai} adegan (${n.ep.join(', ')})` + (n.rS !== null ? `, juri S ${f1(n.rS)} E ${f1(n.rE)}` : ', belum dinilai juri') + `, user ${f1(n.rU)}, gabungan ${f1(n.gabung)}`; }
  return N;
}
const f1 = x => x === null || x === undefined ? '-' : x.toFixed(1).replace('.', ',');

/* ---------- nama dari kunci, untuk benda lama yang generatornya tidak menulis nama ---------- */
const DIRI = new Set('lisbon london belanda inggris islandia eropa honduras amerika soviet yogya jawa colditz vasa whiskey zanzibar malioboro broadway rialto toegoe bletchley park turtle ceko atlantik enigma saturnus swahili jepang jerman prancis italia'.split(' ')), AWAL = { barang: 'Benda', perabot: 'Perabot', genggam: 'Barang genggam', isi: 'Komponen interior' };
// negara ditebak dari tipe acuannya, hanya untuk kata cari (tidak ditampilkan sebagai fakta)
const NEGARA = [
  ['amerika', /\b(USS|USNS|USCGC|Sikorsky|Douglas|Boeing|Grumman|Lockheed|Northrop|Republic|Curtiss|Consolidated|Convair|Vought|Bell|Hughes|Martin|North American|McDonnell|Browning|Winchester|Remington|Colt|Sherman|Abrams|Stryker|HMMWV|Oshkosh|Tomahawk|Minuteman|Polaris|Trident|AIM-\d|AGM-\d|GBU-\d|MIM-\d|RIM-\d|BGM-\d|MGM-\d|UGM-\d|LGM-\d|FIM-\d|M1A\d|B-(17|24|25|26|29|36|47|52)|P-(38|39|40|47|51)|F-(4|14|15|16|18|22|35|86|100|104|105|111|117)|A-(4|6|7|10)|MQ-\d|RQ-\d)/],
  ['inggris', /\b(HMS|RFA|Supermarine|Hawker|Avro|Vickers|Westland|Fairey|Gloster|Handley Page|Bristol|Sopwith|de Havilland|Blackburn|Short S|Churchill|Cromwell|Crusader|Challenger|Centurion|Chieftain|Lee-Enfield|Sten|Bren|Lancaster|Spitfire)/i],
  ['jerman', /\b(U-\d+|U-Boot|Type (II|VII|IX|XIV|XXI|XXIII|2\d\d)|SMS|Bismarck|Tirpitz|Messerschmitt|Junkers|Heinkel|Focke-Wulf|Dornier|Henschel|Arado|Fokker D|Panzer|Pz|Sd\.? ?Kfz|StuG|Tiger|Jagd|Flak|Leopard|Marder|Puma|Krupp|Mauser|Walther|MP ?(18|38|40)|MG ?(08|34|42)|HK|Kar ?98|FuMG|V-[12])\b/],
  ['soviet rusia', /\b(Tupolev|Ilyushin|Yakovlev|Lavochkin|Polikarpov|Petlyakov|Antonov|Sukhoi|Mikoyan|Mil Mi|Kamov|Beriev|Myasishchev|Proyek|MiG-|Su-|Tu-|Il-|Yak-|Mi-|Ka-|An-|T-(26|28|34|35|44|54|55|62|64|72|80|90|14)|KV-|IS-|BT-|SU-|ISU-|BMP-|BTR-|BMD-|BM-|ZSU-|AK-|RPK-|RPG-|DShK|Mosin|S-\d00|Iskander|Topol|Kh-|FAB-)/],
  ['jepang', /\b(Mitsubishi|Nakajima|Kawasaki|Kawanishi|Aichi|Yokosuka|Tachikawa|Mansyu|Kyushu|Yamato|Musashi|Akagi|Kaga|Shokaku|Shōkaku|Zuikaku|Fubuki|Kagero|Kagerō|Nagato|Kongo|Kongō|Fuso|Fusō|Takao|Mogami|Chi-Ha|Ha-Go|Arisaka|Nambu|I-\d+|Ro-\d+|DDH?-1\d\d|Izumo|Sōryū|Hiryū|Matsu|Nagara|Murasame)/],
  ['tiongkok cina', /\b(Chengdu|Shenyang|Xian|Harbin|Shaanxi|Changhe|Dongfeng|DF-|JL-|HQ-|YJ-|PLZ-|PCL-|PHL-|PLL-|PGZ-|ZTZ-|ZBD-|WZ-|GJ-|CJ-|LD-|Norinco|CASIC|AVIC)/],
  ['prancis', /\b(Dassault|Mirage|Rafale|Breguet|Morane|Dewoitine|Potez|SPAD|Nieuport|AMX|Renault|Char|Panhard|Hotchkiss|Exocet|Richelieu|Dunkerque|Le Redoutable|La Fayette|Leclerc|SOMUA)/],
  ['italia', /\b(Fiat|Macchi|Savoia|Beretta|Semovente|Littorio|Agusta|Aermacchi|Carcano|Ariete|Breda|Centauro)/],
  ['indonesia', /\b(KRI|RI |Pindad|TNI|AURI|ALRI|Harimau|Nusantara|IPTN|PT ?DI|PT ?PAL)/], ['belanda', /\b(HNLMS|Hr\. ?Ms|HrMs|Tromp|Zeven Provinci|Holland|Kortenaer|Fokker)/], ['swedia', /\b(Saab|Stridsvagn|Bofors|Visby|Göteborg|Halland)/], ['israel', /\b(Merkava|IAI|IWI|INS (?!V|A)|Sa'ar|Uzi|Galil)/], ['turki', /\b(Bayraktar|TAI|TCG|Kılıç|Roketsan)/], ['korea', /\b(Hyunmoo|KDX|FFX|Hwasong|Pongae|KN-|KAI|K2 Black)/], ['india', /\b(HAL|DRDO|BrahMos|INS (V|A)|Arjun|Pinaka|Agni)/],
];
function namaDariKunci(k) {
  let [d, ...s] = k.split('-'); const awal = (AWAL[d] || ['kota', 'mr'].includes(d) || (d === 'kendaraan' && s[0] !== 'radio') || (d === 'ruang' && s[0] === 'ruang')) && s.length; if (!awal) s = [d, ...s];
  s = s.map((w, i) => w === 'la42' ? 'Los Angeles 1942' : w === 'la' ? 'Los Angeles' : w === 'abad18' ? 'abad 18' : w === '5inci' ? '5 inci' : /^amerika50/.test(w) ? 'Amerika 1950-an' + ({ b: ' 2', c: ' 3' }[w[9]] || '') : w === '40an' ? '1940-an' : w === 'spanish' ? 'gaya Spanyol' : i && i === s.length - 1 && /^\d\d$/.test(w) ? (+w > 26 ? '19' : '20') + w : DIRI.has(w) ? besar(w) : ['v2', 'kv', 'crt', 'tts', 'tnt', 'vhs'].includes(w) ? w.toUpperCase() : w.replace(/^([a-z]+)(\d)$/, '$1 $2').replace(/^(ceko|eropa) /, x => besar(x)).replace(/^kantor12$/, 'kantor 2'));
  return besar(s.join(' ')) + (d === 'genggam' ? ' (untuk digenggam)' : '');
}

/* ---------- rakit daftar ---------- */
function rakit() {
  const C = cabang(), lama = fs.existsSync(SIMPAN) ? JSON.parse(fs.readFileSync(SIMPAN, 'utf8')) : {}, baru = {}, perlu = new Set(), tiap = [];
  for (const c of C) { const L = []; for (const [p, h] of pohon(c.ref)) SUMBER.forEach((s, i) => { if (s.re.test(p)) { L.push([p, h, i]); if (s.isi && !lama[h + ':' + versi(s, i)]) perlu.add(h); } }); tiap.push([c, L]); }
  const isi = bacaBanyak([...perlu]), M = new Map(), NAMA = {}, SISI = {}, KET = {}, NB = bacaKat('nama-benda.json');
  for (const [c, L] of tiap) for (const [p, h, i] of L) {
    const s = SUMBER[i], kunci = h + ':' + versi(s, i); let X;
    if (s.isi) { X = lama[kunci] || s.f(isi[h], p); baru[kunci] = X; } else X = s.f(p);
    for (const x of X) {
      if (x.j === '_ket') { KET[x.k] = x.ket; continue; }
      if (x.j === '_nama') { if (!NAMA[x.k] || c.nama === 'main') NAMA[x.k] = x; continue; } if (x.j === '_sisi') { (SISI[x.k] = SISI[x.k] || new Set()).add(x.sisi); continue; }
      const id = x.j + '|' + (['gerak', 'suara', 'tekstur'].includes(x.j) ? x.kel + '|' : '') + x.k; let a = M.get(id);
      if (!a) M.set(id, a = { ...x, letak: p, ada: [] }); else if (c.nama === 'main') Object.assign(a, x, { letak: p, ada: a.ada });
      if (!a.ada.includes(c.nama)) a.ada.push(c.nama);
    }
  }
  fs.mkdirSync(path.dirname(SIMPAN), { recursive: true }); fs.writeFileSync(SIMPAN, JSON.stringify(baru));
  const NS = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '../motion/resep/nilai-suara.json'), 'utf8')); } catch { return { bagus: [], versi: {}, diganti: {} }; } })();
  const NR = nilaiResep(C.find(c => c.nama === 'main') ? (C.some(c => c.ref === 'HEAD') ? 'HEAD' : 'main') : 'HEAD'), D = [...M.values()];
  for (const a of D) {
    if (a.j === 'benda' || a.j === 'komponen interior') { const nb = NB[a.k], d = NAMA[a.k] || (nb && { n: nb[0], kel: nb[1], acuan: nb[2], kit: 'tools/forma/' + nb[4] }), tn = TANGAN.benda[a.k]; if (nb && nb[3] && d && /^kit-alut/.test(nb[4]) && !/\b(1[5-9]|20)\d\d\b/.test(d.n)) d.n += ' (' + nb[3] + ')'; if (d) { a.n = d.n; if (d.kel) a.kel = d.kel; a.ket = [d.acuan && 'mirip ' + d.acuan, SISI[a.k] && 'ada versi ' + [...SISI[a.k]].join(' + ')].filter(Boolean).join(' · '); a.status = STATUS_ASET(d.kit); a.kit = d.kit; const ng = d.acuan && NEGARA.filter(([, r]) => r.test(d.acuan)).map(([n]) => n).join(' '); if (ng) a.kata = ng; } else { a.n = tn ? tn[0] : namaDariKunci(a.k); a.ket = [tn && tn[1], KET[a.k], SISI[a.k] && 'ada versi ' + [...SISI[a.k]].join(' + ')].filter(Boolean).join(' · '); } if (tn) a.kata = tn[2]; }
    if (a.j === 'gerak') { const r = TANGAN.racikan[a.k]; if (r) { a.n = r[0]; a.kata = r[1]; a.nama = 1; } else if (TANGAN.gerakKata[a.k]) a.kata = TANGAN.gerakKata[a.k]; }
    if (a.j === 'suara') { const g = NS.diganti[a.k], v = NS.versi[a.k]; a.status = g ? 'dinilai user kurang, pakai ' + g : NS.bagus.includes(a.k) || NS.bagus.includes(a.k + '@' + (v || 2)) ? 'disetujui user (27 Des)' : v && !NS.bagus.includes(a.k + '@' + v) ? 'dibuat ulang, versi ' + v + ' belum dinilai user' : v ? 'disetujui user' : 'belum dinilai user'; a.usang = !!g; }
    if (a.j === 'kamera' || a.j === 'suasana') { const n = NR[a.j + '|' + a.k]; a.nilai = n ? { pakai: n.pakai, S: n.rS, E: n.rE, user: n.rU, gabung: n.gabung, ep: n.ep } : null; a.ket = (n ? n.teks : 'belum dipakai adegan mana pun') + ' · ' + a.ket; a.status = /^uji-cuaca/.test(a.asal || '') ? 'belum dinilai user' : 'disetujui user (27 Des)'; }
    a.ket = a.ket || KATA.ket[a.j + '|' + a.k] || '';
    if (!a.status) a.status = a.ada.includes('main') ? ((KATA.status.find(([p]) => a.letak.startsWith(p)) || [])[1] || '') : 'belum di main';
    if (!a.ada.includes('main')) a.status = 'belum di main';
    a.cari = cariTeks(a);
  }
  return { C, D: D.sort((a, b) => a.j.localeCompare(b.j) || (a.kel || '').localeCompare(b.kel || '') || String(a.n).localeCompare(String(b.n))) };
}

/* ---------- cari ---------- */
const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const SEPELE = new Set('yang di ke dari dan atau dengan untuk sambil sedang lagi the a an of in on with and para seorang ada'.split(' '));
const JENIS_KATA = { gerak: 'gerak gerakan animasi tentara prajurit orang', 'tentara episode': 'tentara prajurit orang seragam', tokoh: 'tokoh orang karakter', kamera: 'kamera sudut bidikan', suara: 'suara bunyi efek sfx' };
function akar(w) {   // akar kata Indonesia seperlunya: menembak → tembak, berlari → lari, tembakan → tembak
  const R = new Set(), tambah = x => { if (x.length >= 4) R.add(x); }, buang = [[/^meny/, 's'], [/^meng/, ''], [/^meng/, 'k'], [/^mem/, ''], [/^mem/, 'p'], [/^men/, ''], [/^men/, 't'], [/^me/, ''], [/^ber/, ''], [/^ter/, ''], [/^di/, ''], [/^peny/, 's'], [/^peng/, ''], [/^pem/, ''], [/^pen/, 't']];
  for (const x of [w, w.replace(/(kan|an|i|nya)$/, '')]) { if (x !== w) tambah(x); for (const [r, g] of buang) if (r.test(x)) tambah(x.replace(r, g)); } R.delete(w); return [...R];
}
const PADAN = (() => { const M = {}, t = (a, b) => { if (a && b && a !== b && !b.includes(' ')) (M[a] = M[a] || new Set()).add(b); }; for (const [k, L] of Object.entries(KATA.kata)) for (const v of L) { t(norm(k), norm(v)); t(norm(v), norm(k)); } return M; })();
function cariTeks(a) { const dasar = norm([a.j === 'kit' && a.k.includes(':') ? a.k.split(':')[1] : a.k, a.n, a.kel, a.j].join(' ')), W = [...new Set((dasar + ' ' + norm(a.kata)).split(' '))], tambah = [a.kata, JENIS_KATA[a.j]];
  for (const w of W) { if (KATA.kata[w]) tambah.push(...KATA.kata[w]); tambah.push(...akar(w)); }
  return { dasar: ' ' + dasar + ' ', kuat: ' ' + norm(tambah.join(' ')) + ' ', lemah: ' ' + norm([a.ket, a.letak, a.asal].join(' ')) + ' ' }; }
const jarak = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
// Hasil: { H: cocok semua kata, dekat: cocok sebagian (kata yang jarang paling berat), hilang: kata yang tidak ada di mana pun, ganti: salah ketik }
function cari(D, q, jenis = saringJenis) {   // kata di nama dan kunci paling berat, lalu kata cari tambahan (kata.json, nama.json), lalu keterangan dan letak
  const Q = norm(q), T0 = Q.split(' ').filter(Boolean), T = T0.filter(t => !SEPELE.has(t)).length ? [...new Set(T0.filter(t => !SEPELE.has(t)))] : T0, di = (x, t) => x.includes(' ' + t + ' ') ? 1 : t.length >= 3 && x.includes(' ' + t) ? .8 : 0, pas = (x, t) => x.includes(' ' + t + ' ') ? 1 : 0;
  const X = D.filter(a => !jenis || a.j.startsWith(jenis)), ganti = {}, v0 = (c, t) => 3 * di(c.dasar, t) || 2 * di(c.kuat, t) || (di(c.lemah, t) ? 1 : 0), v1 = (c, t) => v0(c, t) || Math.max(0, ...akar(t).map(r => 1.9 * pas(c.dasar + c.kuat, r)), ...[...(PADAN[t] || [])].map(p => 1.6 * pas(c.dasar + c.kuat, p) || .8 * pas(c.lemah, p)));
  for (const t of T) if (t.length > 3 && !D.some(a => v1(a.cari, t))) { let b = null, m = t.length > 6 ? 3 : 2; const V = new Set(); for (const a of D) for (const w of (a.cari.dasar + a.cari.kuat).split(' ')) V.add(w); for (const w of V) if (w[0] === t[0] && Math.abs(w.length - t.length) < m && w.length > 3) { const j = jarak(t, w); if (j < m) { m = j; b = w; } } if (b) ganti[t] = b; }
  const N = T.map(() => 0), R = X.map(a => { const v = T.map((t, i) => { const y = v1(a.cari, t) || (ganti[t] ? v1(a.cari, ganti[t]) : 0); if (y) N[i]++; return y; }); return { a, v }; }), idf = N.map(n => Math.log(1 + X.length / (n + 1)));
  const urut = (x, y) => y.s - x.s || String(x.a.n).localeCompare(String(y.a.n)), H = [], dekat = [];
  for (const { a, v } of R) { const tipe = /\d/.test(Q) && T.length > 1 && (' ' + a.cari.dasar + a.cari.lemah).includes(' ' + Q); if (tipe) v.fill(6); const kena = v.filter(Boolean).length;   // tipe seperti "Su-35" dicocokkan utuh
     if (!kena) continue; const c = a.cari; let s = kena === T.length ? v.reduce((x, y) => x + y, 0) : v.reduce((x, y, i) => x + y * idf[i], 0);
    if (T.length > 1) s += c.dasar.includes(' ' + Q + ' ') ? 5 : c.kuat.includes(' ' + Q + ' ') ? 2 : 0; if (norm(a.n).startsWith(T.length > 1 ? T[0] + ' ' + T[1] : T[0])) s += 2; if (a.ada.includes('main')) s += 1; if (a.j === 'kamera' || a.j === 'suasana') s += 1.5 + (a.nilai ? a.nilai.gabung || 0 : 0) * .3; if (a.j === 'alat') s -= .5; if (a.usang) s *= .5;
    (kena === T.length ? H : dekat).push({ a, s, kurang: T.filter((t, i) => !v[i]) }); }
  return { H: H.sort(urut), dekat: dekat.sort(urut), hilang: T.filter((t, i) => !N[i]), ganti };
}
const ada = a => a.ada.includes('main') ? 'main' + (a.ada.length > 1 ? ' +' + (a.ada.length - 1) + ' cabang' : '') : 'cabang ' + a.ada.join(', ');

/* ---------- tulis ---------- */
const sel = s => String(s || '').replace(/\|/g, '/').replace(/\n/g, ' ');
const pendek = (s, n = 110) => (s = sel(s)).length > n ? s.slice(0, n - 1) + '…' : s;
const URUT = ['kamera', 'suasana', 'benda', 'komponen interior', 'tokoh', 'pasukan', 'tentara episode', 'barang di tangan', 'gerak', 'kit', 'suara', 'tekstur', 'alat'];
const JUDUL = { kamera: 'Resep kamera (sudut khas)', suasana: 'Resep suasana (cahaya, cuaca, warna, bunyi latar)', benda: 'Benda 3D (GLB)', 'komponen interior': 'Komponen interior (isi-*)', tokoh: 'Tokoh dan karakter stok', pasukan: 'Pasukan perang', 'tentara episode': 'Tentara racikan episode', 'barang di tangan': 'Barang di tangan', gerak: 'Gerak (PUSTAKA-GERAK.md)', kit: 'Kit dunia dan efek (motion/kit)', suara: 'Efek suara (suara.py)', tekstur: 'Tekstur hasil hitungan sendiri', alat: 'Alat' };
const BESAR = new Set(['benda', 'komponen interior']);   // terlalu banyak untuk satu baris per aset: diringkas per kelompok
function tulis({ C, D }) {
  const hari = C.map(c => c.tgl).sort().pop(), J = j => D.filter(a => a.j === j), L = [];
  L.push('# Daftar pusat bahan seri Opa Jenderal', '', `Dibuat otomatis oleh \`katalog/katalog.cjs\` (isi sampai ${hari}), dari ${C.length} cabang. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.`, '',
    '**Cari dulu sebelum membuat sudut kamera, suasana, gerak, atau benda** (Indonesia atau Inggris, ikut mencari di semua cabang):', '```', 'node katalog/katalog.cjs cari kapal selam', 'node katalog/katalog.cjs cari --jenis kamera torpedo', 'node katalog/katalog.cjs cari --jenis suasana malam laut', 'node katalog/katalog.cjs cek          # usul perapihan', '```', '',
    'Nilai resep: dari `motion/resep/asal.json` (adegan 039–053 yang memakai resep itu) dan `skor.json` juri (S = sudut, E = baru, 0–2). Penilaian user (0–2: 2 = adegan yang dipilih user atau episode contoh 039/041/042) dihitung dua kali lebih berat: gabungan = (2 × user + S) / 3.', '',
    '| Jenis | Di main | Hanya di cabang |', '|---|---|---|');
  for (const j of URUT) { const x = J(j); if (x.length) L.push(`| [${JUDUL[j]}](#${norm(JUDUL[j]).replace(/ /g, '-')}) | ${x.filter(a => a.ada.includes('main')).length} | ${x.filter(a => !a.ada.includes('main')).length} |`); }
  const belum = D.filter(a => !a.ada.includes('main') && !BESAR.has(a.j));
  L.push('', '## Baru di cabang, belum di main', '', 'Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.', '');
  if (belum.length) { L.push('| Jenis | Nama | Kunci | Letak | Cabang |', '|---|---|---|---|---|'); for (const a of belum.slice(0, 300)) L.push(`| ${a.j} | ${pendek(a.n, 80)} | \`${sel(a.k)}\` | \`${a.letak}\` | ${a.ada.join(', ')} |`); } else L.push('Tidak ada.');
  const bb = D.filter(a => BESAR.has(a.j) && !a.ada.includes('main')); if (bb.length) L.push('', `Benda 3D yang hanya ada di cabang: ${bb.length} (${[...new Set(bb.flatMap(a => a.ada))].join(', ')}); lihat \`katalog.json\`.`);
  for (const j of URUT) {
    const x = J(j); if (!x.length) continue; L.push('', '## ' + JUDUL[j], '');
    if (BESAR.has(j)) { const K = {}; for (const a of x) (K[a.kel || '-'] = K[a.kel || '-'] || []).push(a);
      L.push(`${x.length} berkas di \`assets/forma/<kunci>.glb\`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): \`katalog/katalog.json\`, atau \`node katalog/katalog.cjs cari <kata>\`.`, '', '| Kelompok | Jumlah | Contoh kunci |', '|---|---|---|');
      for (const k of Object.keys(K).sort((a, b) => K[b].length - K[a].length || a.localeCompare(b))) L.push(`| ${sel(k)} | ${K[k].length} | ${K[k].slice(0, 4).map(a => '`' + a.k + '`').join(', ')} |`); continue; }
    const pakaiKel = new Set(x.map(a => a.kel || '')).size > 1;
    L.push(`| ${pakaiKel ? 'Kelompok | ' : ''}Nama | Kunci | Keterangan | Letak | Ada di |`, `|${pakaiKel ? '---|' : ''}---|---|---|---|---|`);
    for (const a of x) L.push(`| ${pakaiKel ? sel(a.kel) + ' | ' : ''}${pendek(a.n, 90)} | \`${sel(a.k)}\` | ${pendek(a.ket, j === 'kamera' || j === 'suasana' ? 260 : 110)} | \`${a.letak}\` | ${ada(a)}${a.status && a.ada.includes('main') ? ' · ' + a.status : ''} |`);
  }
  fs.writeFileSync(path.join(AKAR, 'katalog/KATALOG.md'), L.join('\n') + '\n');
  fs.writeFileSync(path.join(AKAR, 'katalog/katalog.json'), JSON.stringify({ dibuat: hari, cabang: C.map(({ ref, ...c }) => c), aset: D.map(({ cari, ada, ...a }) => Object.assign(a, ada.includes('main') ? { main: 1, cabang: ada.length - 1 } : { cabang: ada })) }, null, 0).replace(/\},\{"j"/g, '},\n{"j"') + '\n');
}

/* ---------- cek: usul perapihan, tidak mengubah apa pun ---------- */
function cek({ C, D }) {
  const out = [], tok = s => new Set(norm(s).split(' ').filter(w => w.length > 3));
  const tanpaNama = D.filter(a => a.j === 'benda' && a.ada.includes('main') && !a.kit && !TANGAN.benda[a.k]);
  out.push(`Benda 3D yang namanya masih diturunkan dari nama berkas: ${tanpaNama.length}. Kalau tidak jelas, tulis di katalog/nama.json bagian "benda".`);
  const gr = D.filter(a => a.j === 'gerak' && a.kel === 'racikan episode' && !a.nama); out.push('', `Gerak racikan episode yang belum diberi nama di katalog/nama.json bagian "racikan": ${gr.length}` + (gr.length ? ' (' + gr.map(a => a.k).join(', ') + ')' : ''));
  const sama = {}; for (const a of D.filter(a => a.j === 'benda' && a.kit)) (sama[norm(a.n)] = sama[norm(a.n)] || []).push(a.k);
  const dobel = Object.entries(sama).filter(([, k]) => k.length > 1); out.push('', `Benda bernama sama persis (mungkin dobel, cek dulu): ${dobel.length}`); for (const [n, k] of dobel.slice(0, 15)) out.push(`  - "${n}": ${k.join(', ')}`);
  const g = D.filter(a => a.j === 'gerak' && !a.ket); out.push('', `Gerak tanpa keterangan: ${g.length}`);
  const kit = D.filter(a => a.j === 'kit' && !a.k.includes(':')), kitT = kit.filter(a => !D.some(b => b.j === 'kit' && b.k.startsWith(a.k + ':'))); out.push('', `Kit tanpa daftar cara pakai di kepala berkas: ${kitT.length}` + (kitT.length ? ' (' + kitT.map(a => a.k).join(', ') + ')' : ''));
  const r = D.filter(a => (a.j === 'kamera' || a.j === 'suasana') && !a.nilai); out.push('', `Resep yang belum punya nilai (belum dipakai adegan di asal.json): ${r.length}` + (r.length ? ' (' + r.map(a => a.k).join(', ') + ')' : ''));
  const lemah = D.filter(a => a.nilai && a.nilai.gabung !== null && a.nilai.gabung < 1.2); out.push('', `Resep bernilai rendah (gabungan < 1,2: pakai hati-hati atau perbaiki): ${lemah.length}` + (lemah.length ? ' (' + lemah.map(a => a.k + ' ' + f1(a.nilai.gabung)).join(', ') + ')' : ''));
  out.push('', 'Cabang yang punya bahan belum di main:');
  for (const c of C) { if (c.nama === 'main') continue; const n = D.filter(a => !a.ada.includes('main') && a.ada.includes(c.nama)).length; if (n) out.push(`  - ${c.nama}: ${n} bahan, commit terakhir ${c.tgl}`); }
  out.push('', 'Kode pakai-ulang yang masih tinggal di folder episode: jalankan `python3 motion/tools/cek-panen.py <EP>` (dipanggil juga oleh gerbang.sh).');
  return out.join('\n');
}

/* ---------- jalan ---------- */
if (perintah === 'tulis') {   // nama benda diambil ulang dari generatornya hanya kalau ada kit yang berubah
  const F = path.join(AKAR, 'tools/forma'), h = require('crypto').createHash('md5'); for (const f of fs.readdirSync(F).filter(f => /^(kit|stok|alat)-.*\.mjs$/.test(f)).sort()) h.update(f).update(fs.readFileSync(path.join(F, f)));
  const kini = h.digest('hex'); if (bacaKat('nama-benda.json')._ !== kini) { const r = spawnSync(process.execPath, [path.join(AKAR, 'katalog/nama-benda.mjs'), kini], { cwd: AKAR, encoding: 'utf8' }); console.log(r.status ? 'nama-benda.mjs gagal, nama lama dipakai: ' + r.stderr.slice(0, 300) : r.stdout.trim()); }
}
const K = rakit();
if (perintah === 'cari') {
  if (!kataCari.length) { console.log('Pakai: node katalog/katalog.cjs cari [--jenis kamera|suasana|gerak|benda|…] <kata…>'); process.exit(1); }
  const q = kataCari.join(' '), { H, dekat, hilang, ganti } = cari(K.D, q), n = bendera.has('--semua') ? H.length : 12, D2 = H.length < 5 ? dekat.slice(0, 8 - H.length) : [];
  try { fs.appendFileSync(path.join(AKAR, 'dist/katalog/cari.log'), JSON.stringify({ t: new Date().toISOString(), cabang: git('rev-parse', '--abbrev-ref', 'HEAD').trim(), jenis: saringJenis, q, hasil: H.length }) + '\n'); } catch {}
  const cetak = ({ a, kurang }, i) => console.log(`${a.j} · ${pendek(a.n, 70)}  [${a.k}]  ${a.letak}  (${ada(a)}${a.status ? ', ' + a.status : ''})${kurang.length ? '  tanpa: ' + kurang.join(', ') : ''}${a.ket ? '\n    ' + pendek(a.ket, a.nilai ? 260 : 130) : ''}`);
  for (const [t, w] of Object.entries(ganti)) console.log(`"${t}" tidak ada, dicari sebagai "${w}".`);
  let lain = 0; if (saringJenis && !H.length) { const L = cari(K.D, q, '').H.slice(0, 4); lain = L.length; if (L.length) { console.log(`Tidak ada di jenis "${saringJenis}", tapi ada di jenis lain:`); L.forEach(cetak); } }
  H.slice(0, n).forEach(cetak); if (H.length > n) console.log(`… ${H.length - n} lagi (--semua)`);
  if (D2.length) { console.log(H.length ? '\nYang mendekati (tidak semua kata cocok):' : 'Tidak ada yang cocok dengan semua kata. Yang terdekat:'); D2.forEach(cetak); }
  if (hilang.length && !lain) console.log(`\nKata yang tidak ada di ${saringJenis ? 'jenis ' + saringJenis : 'katalog'}: ${hilang.join(', ')}. Coba padanannya sebelum menyimpulkan bahannya belum ada.`);
  if (!H.length && !D2.length && !lain) console.log('Tidak ketemu. Coba kata lain (Indonesia atau Inggris), atau lihat katalog/KATALOG.md.');
} else if (perintah === 'cek') console.log(cek(K));
else { if (perintah === 'tulis') tulis(K); const b = K.D.filter(a => !a.ada.includes('main')).length, J = {}; for (const a of K.D) J[a.j] = (J[a.j] || 0) + 1;
  const r = `[YT-Perang] Daftar pusat bahan: ${K.D.length} dari ${K.C.length} cabang (${['benda', 'gerak', 'kamera', 'suasana', 'kit', 'suara'].map(j => (J[j] || 0) + ' ' + j).join(', ')}), ${b} belum di main. WAJIB sebelum membuat sudut kamera, suasana, gerak, atau benda: node katalog/katalog.cjs cari <kata>`;
  console.log(r + (perintah === 'tulis' ? '\nDitulis: katalog/KATALOG.md, katalog/katalog.json' : '')); }
