// Aset khusus cerita 039, 041–077 (bukan stok alutsista): gabungan DATA dari kit per episode, bentuk datanya sama dengan stok-alutsista.mjs.
// Dipakai potret.mjs dan nanti adegan: poros, gerak, anak, titik, draf tiap aset ada di sini. Tidak menulis berkas apa pun saat diimpor.
import fs from 'node:fs';
export const KIT = { '039': 'kit-argonne.mjs', '041': 'kit-malta.mjs', '042': 'kit-old666.mjs', '043': 'kit-johnston.mjs', '044': 'kit-holtzwihr.mjs', '045': 'kit-stnazaire.mjs', '046': 'kit-venturer.mjs', '047': 'kit-raseiniai.mjs', '048': 'kit-wake.mjs', '049': 'kit-u559.mjs', '050': 'kit-tang.mjs', '051': 'kit-amiens.mjs', '052': 'kit-thunderbolt.mjs', '053': 'kit-midway.mjs', '054': 'kit-sundowner.mjs', '055': 'kit-benteng.mjs', '056': 'kit-crijnssen.mjs', '057': 'kit-peenemunde.mjs', '058': 'kit-aru.mjs', '059': 'kit-cabanatuan.mjs', '060': 'kit-selat-sunda.mjs', '061': 'kit-selat-lombok.mjs', '062': 'kit-growler.mjs', '063': 'kit-phantom.mjs', '064': 'kit-thrasher.mjs', '065': 'kit-tindih.mjs', '067': 'kit-porter.mjs', '068': 'kit-zero.mjs', '070': 'kit-tujuh-provinsi.mjs', '072': 'kit-corsair.mjs', '074': 'kit-roberts.mjs', '075': 'kit-kargo.mjs', '077': 'kit-jet-belah.mjs', 'darat': 'kit-darat-cerita.mjs', 'darat2': 'kit-darat-benda.mjs', 'jam': 'kit-jam-panel.mjs', 'peta': 'kit-peta-cerita.mjs' };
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
