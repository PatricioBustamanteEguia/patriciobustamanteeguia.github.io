// Lee los RSS de 3 sitios de UX y escribe data/pulse.json (sin API key, sin dependencias).
// Lo corre GitHub Actions cada lunes (.github/workflows/weekly-pulse.yml). También se puede correr a mano: node scripts/fetch-pulse.mjs
import { writeFile, mkdir } from 'node:fs/promises';

const FEEDS = [
  { source: 'Nielsen Norman Group', url: 'https://www.nngroup.com/feed/rss/' },
  { source: 'UX Collective', url: 'https://uxdesign.cc/feed' },
  { source: 'UX Planet', url: 'https://uxplanet.org/feed' },
];

const decode = (s = '') => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/\s+/g, ' ').trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? m[1] : '';
};

const safeUrl = (u) => { try { const x = new URL(u.trim()); return x.protocol === 'https:' ? x.href.split('?')[0] : ''; } catch { return ''; } };

async function latest({ source, url }) {
  const res = await fetch(url, { headers: { 'User-Agent': 'weekly-pulse-bot' } });
  if (!res.ok) throw new Error(`${source}: HTTP ${res.status}`);
  const xml = await res.text();
  const item = (xml.match(/<item[\s>][\s\S]*?<\/item>/i) || [])[0];
  if (!item) throw new Error(`${source}: sin artículos`);
  const link = safeUrl(decode(tag(item, 'link')));
  const date = new Date(decode(tag(item, 'pubDate')) || Date.now());
  let summary = decode(tag(item, 'description'));
  if (summary.length > 160) summary = summary.slice(0, 157).trimEnd() + '…';
  return { source, title: decode(tag(item, 'title')).slice(0, 140), url: link, date: date.toISOString(), summary };
}

const results = await Promise.allSettled(FEEDS.map(latest));
const items = results.filter(r => r.status === 'fulfilled' && r.value.url && r.value.title).map(r => r.value);
results.filter(r => r.status === 'rejected').forEach(r => console.warn('Aviso:', r.reason.message));

if (items.length === 0) {
  console.error('No se pudo leer ningún sitio; se deja data/pulse.json como estaba.');
  process.exit(0);
}

await mkdir('data', { recursive: true });
await writeFile('data/pulse.json', JSON.stringify({ updated: new Date().toISOString(), items }, null, 2) + '\n');
console.log(`data/pulse.json actualizado con ${items.length} artículos.`);
