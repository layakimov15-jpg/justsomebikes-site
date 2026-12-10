// Social preview images (1200x630) for link shares: WhatsApp, iMessage, X, Facebook.
// - public/og/home.jpg, news.jpg, explained.jpg: "front page" cards with the top story + latest headlines
// - public/og/a/<slug>.jpg: per-article card (real hero photo + headline + logo)
// Usage: node scripts/og.mjs   (run before committing new articles; fonts Anton/Bebas/Inter must be installed)
import sharp from 'sharp';
import { readFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { parse } from 'yaml';

const W = 1200, H = 630, Y = '#FFCC00', RED = '#EB1E28';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KINDS = ['news', 'explained', 'guides', 'gear'];
const LABEL = { news: 'NEWS', explained: 'EXPLAINED', guides: 'GUIDE', gear: 'GEAR' };

const items = [];
for (const kind of KINDS) {
  const dir = `src/content/${kind}`;
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const fm = parse(readFileSync(`${dir}/${f}`, 'utf8').split('---')[1]);
    if (fm.draft) continue;
    items.push({ kind, slug: f.replace(/\.md$/, ''), ...fm, t: new Date(fm.updated ?? fm.date).valueOf() });
  }
}
items.sort((a, b) => b.t - a.t);

// greedy word wrap using an average glyph width factor
function wrap(text, size, maxW, factor, maxLines) {
  const words = text.split(/\s+/); const lines = []; let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (test.length * size * factor > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…'; }
  return lines;
}
const short = (s) => s.split(':')[0].replace(/ Explained$/i, '');
const img = (p) => sharp(`public${p}`);
const logo = await sharp('public/img/logo-badge.svg', { density: 300 }).resize(84, 84).png().toBuffer();

async function photo(p, w, h) {
  return img(p).resize(w, h, { fit: 'cover', position: 'attention' }).toBuffer();
}

// ---- per-article card ----
async function articleCard(it) {
  const head = wrap(it.title.toUpperCase(), 58, 1080, 0.47, 3);
  const y0 = H - 66 - (head.length - 1) * 64;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".95" stop-color="#000" stop-opacity=".93"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="0" y="0" width="${W}" height="8" fill="${Y}"/>
    <rect x="60" y="${y0 - 112}" width="${LABEL[it.kind].length * 17 + 40}" height="40" fill="${it.kind === 'news' ? RED : Y}"/>
    <text x="80" y="${y0 - 82}" font-family="Bebas Neue" font-size="32" letter-spacing="2" fill="${it.kind === 'news' ? '#fff' : '#0A0A0E'}">${LABEL[it.kind]}</text>
    ${head.map((l, i) => `<text x="60" y="${y0 + i * 64}" font-family="Anton" font-size="58" fill="${i === head.length - 1 ? Y : '#fff'}">${esc(l)}</text>`).join('')}
    <text x="${W - 60}" y="${H - 28}" text-anchor="end" font-family="Bebas Neue" font-size="26" letter-spacing="2" fill="#fff" opacity=".85">JUSTSOMEBIKES.COM · READ THE FULL STORY →</text>
  </svg>`;
  const base = it.hero ? await photo(it.hero, W, H) : await sharp({ create: { width: W, height: H, channels: 3, background: '#0A0A0E' } }).png().toBuffer();
  await sharp(base).composite([{ input: Buffer.from(svg) }, { input: logo, top: 28, left: W - 112 }])
    .jpeg({ quality: 82 }).toFile(`public/og/a/${it.slug}.jpg`);
}

// ---- front-page card ----
async function frontCard(file, list, kicker) {
  const hot = list.find((i) => i.hot) ?? list[0];
  const rest = list.filter((i) => i !== hot).slice(0, 3);
  const LW = 700, LH = H - 120;
  const head = wrap(short(hot.title).toUpperCase(), 46, LW - 60, 0.47, 3);
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase();
  const comps = [{ input: logo, top: 14, left: 30 }];
  if (hot.hero) comps.push({ input: await photo(hot.hero, LW, LH), top: 108, left: 30 });
  for (const [i, r] of rest.entries()) if (r.hero) comps.push({ input: await photo(r.hero, 130, 100), top: 118 + i * 168, left: 760 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".95"/></linearGradient></defs>
    <text x="130" y="56" font-family="Anton" font-size="40" fill="#fff">JUST<tspan fill="${Y}">SOME</tspan>BIKES</text>
    <text x="130" y="88" font-family="Bebas Neue" font-size="24" letter-spacing="3" fill="#A3A3B2">${esc(kicker)} · ${today}</text>
    <rect x="${W - 240}" y="34" width="210" height="44" fill="${RED}"/>
    <circle cx="${W - 218}" cy="56" r="7" fill="#fff"/>
    <text x="${W - 202}" y="67" font-family="Bebas Neue" font-size="32" letter-spacing="2" fill="#fff">LATEST NEWS</text>
    <rect x="30" y="108" width="${LW}" height="${LH}" fill="url(#g)"/>
    <rect x="50" y="${H - 52 - head.length * 52 - 46}" width="124" height="36" fill="${RED}"/>
    <text x="64" y="${H - 52 - head.length * 52 - 18}" font-family="Bebas Neue" font-size="28" letter-spacing="2" fill="#fff">TOP STORY</text>
    ${head.map((l, i) => `<text x="50" y="${H - 40 - (head.length - 1 - i) * 52}" font-family="Anton" font-size="46" fill="${i === head.length - 1 ? Y : '#fff'}">${esc(l)}</text>`).join('')}
    ${rest.map((r, i) => {
      const t = wrap(short(r.title), 24, 270, 0.55, 3);
      return `<text x="905" y="${134 + i * 168}" font-family="Bebas Neue" font-size="22" letter-spacing="1.5" fill="${Y}">${LABEL[r.kind]}</text>`
        + t.map((l, j) => `<text x="905" y="${162 + i * 168 + j * 28}" font-family="Inter" font-weight="800" font-size="22" fill="#fff">${esc(l)}</text>`).join('')
        + (i < 2 ? `<rect x="760" y="${236 + i * 168}" width="410" height="1" fill="#2A2A36"/>` : '');
    }).join('')}
    <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${Y}"/>
  </svg>`;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#0A0A0E' } })
    .composite([...comps, { input: Buffer.from(svg), top: 0, left: 0 }]).jpeg({ quality: 82 }).toFile(`public/og/${file}`);
}

mkdirSync('public/og/a', { recursive: true });
for (const it of items) await articleCard(it);
const news = items.filter((i) => i.kind === 'news');
await frontCard('home.jpg', news.length ? [...news, ...items.filter((i) => i.kind !== 'news')] : items, 'MOTORCYCLE NEWS · TECH · GEAR');
await frontCard('news.jpg', news.length ? news : items, 'BIKE NEWS');
await frontCard('explained.jpg', items.filter((i) => i.kind === 'explained'), 'RIDER TECH EXPLAINED');
console.log(`og: ${items.length} article cards + 3 front cards`);
