// Build one, several, or all episodes into self-contained HTML (dist/<slug>.html).
//   npm run build 001
//   npm run build -- --all
import { listEpisodes, resolveEpisode, buildEpisode } from './lib.mjs';

const args = process.argv.slice(2);
const slugs = args.includes('--all') ? listEpisodes() : args.filter(a => !a.startsWith('--')).map(resolveEpisode);
if (!slugs.length) { console.log('Pakai: npm run build 001   atau   npm run build -- --all'); process.exit(1); }
for (const s of slugs) {
  try { console.log('✔', buildEpisode(s)); }
  catch (e) { console.log('✖', s, '-', e.message); }
}
