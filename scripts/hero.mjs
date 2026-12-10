// Generates labelled "Illustration" hero cards (1600x900 WebP) in the JSB HUD style.
// Usage: node scripts/hero.mjs   (reads scripts/heroes.json)
// Swap any card for an official, credited press photo when available.
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const Y = '#FFCC00', BG = '#0A0A0E';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function svg({ kicker, lines, stat, statLabel }, w = 1600, h = 900) {
  const L = 70, T = 70;
  const corner = (x, y, dx, dy) => `<path d="M${x} ${y + dy * 70} V${y} H${x + dx * 70}" fill="none" stroke="${Y}" stroke-width="10"/>`;
  const scan = Array.from({ length: Math.ceil(h / 6) }, (_, i) => `<rect y="${i * 6}" width="${w}" height="2" fill="#fff" opacity=".018"/>`).join('');
  const grid = Array.from({ length: 17 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="${h}" stroke="#fff" stroke-opacity=".035"/>`).join('')
    + Array.from({ length: 10 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="${w}" y2="${i * 100}" stroke="#fff" stroke-opacity=".035"/>`).join('');
  const fs = lines.some((l) => l.length > 16) ? 104 : 124;
  const title = lines.map((l, i) => `<text x="${L + 40}" y="${330 + i * (fs + 8)}" font-family="Anton" font-size="${fs}" fill="${i === lines.length - 1 ? Y : '#fff'}">${esc(l.toUpperCase())}</text>`).join('');
  const statBlock = stat ? `
    <g transform="translate(${w - 560},${h - 330})">
      <rect width="460" height="220" fill="#13131A" stroke="${Y}" stroke-width="3"/>
      <text x="230" y="140" text-anchor="middle" font-family="Anton" font-size="120" fill="${Y}">${esc(stat)}</text>
      <text x="230" y="190" text-anchor="middle" font-family="Bebas Neue" font-size="38" letter-spacing="3" fill="#fff">${esc(statLabel.toUpperCase())}</text>
    </g>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${BG}"/>${grid}
  <radialGradient id="g" cx=".85" cy=".2" r=".9"><stop offset="0" stop-color="${Y}" stop-opacity=".16"/><stop offset="1" stop-color="${Y}" stop-opacity="0"/></radialGradient>
  <rect width="${w}" height="${h}" fill="url(#g)"/>${scan}
  ${corner(L, T, 1, 1)}${corner(w - L, T, -1, 1)}${corner(L, h - T, 1, -1)}${corner(w - L, h - T, -1, -1)}
  <rect x="${L + 40}" y="150" width="18" height="18" fill="${Y}"/>
  <text x="${L + 72}" y="168" font-family="Bebas Neue" font-size="44" letter-spacing="4" fill="${Y}">${esc(kicker.toUpperCase())}</text>
  ${title}${statBlock}
  <text x="${L + 40}" y="${h - 150}" font-family="Bebas Neue" font-size="34" letter-spacing="4" fill="#fff" opacity=".9">JUSTSOMEBIKES</text>
  <text x="${L + 40}" y="${h - 116}" font-family="Bebas Neue" font-size="26" letter-spacing="3" fill="#A3A3B2">ILLUSTRATION · NOT A PRODUCT PHOTO</text>
</svg>`;
}

const cards = JSON.parse(readFileSync(new URL('./heroes.json', import.meta.url)));
for (const [slug, c] of Object.entries(cards)) {
  const out = slug === '_og' ? 'public/img/og-default.png' : `public/img/${slug}/hero.webp`;
  if (slug !== '_og') mkdirSync(`public/img/${slug}`, { recursive: true });
  const img = sharp(Buffer.from(svg(c)));
  await (slug === '_og' ? img.resize(1200, 675).png() : img.webp({ quality: 82 })).toFile(out);
  console.log('✓', out);
}
