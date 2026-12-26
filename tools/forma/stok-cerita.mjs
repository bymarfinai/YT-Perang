// Aset khusus cerita 042–048 (bukan stok alutsista): gabungan DATA dari kit per episode, bentuk datanya sama dengan stok-alutsista.mjs.
// Dipakai potret.mjs dan nanti adegan: poros, gerak, anak, titik, draf tiap aset ada di sini. Tidak menulis berkas apa pun saat diimpor.
import fs from 'node:fs';
export const KIT = { '042': 'kit-old666.mjs', '043': 'kit-johnston.mjs', '044': 'kit-holtzwihr.mjs', '045': 'kit-stnazaire.mjs', '046': 'kit-venturer.mjs', '047': 'kit-raseiniai.mjs', '048': 'kit-wake.mjs', peta: 'kit-peta-cerita.mjs' };
export const DATA = {}, ASAL = {};
for (const [ep, k] of Object.entries(KIT)) {
  const u = new URL(k, import.meta.url);
  if (!fs.existsSync(u)) continue;
  try {
    for (const [kunci, d] of Object.entries((await import(u)).DATA || {})) { DATA[kunci] = d; ASAL[kunci] = ep; }
  } catch (e) { console.error('kit dilewati:', k, e.message.split('\n')[0]); }
}
const ada = k => fs.existsSync(new URL(`../../assets/forma/${k}.glb`, import.meta.url));
export const STOK = Object.entries(DATA).map(([kunci, d]) => { const r = { kunci, halus: 24, kotor: .5, poros: {}, anak: {}, gerak: {}, titik: {}, buka: [], ...d }; r.isi = d.isi ?? (ada(kunci + '-dalam') ? kunci + '-dalam' : undefined); return r; });
