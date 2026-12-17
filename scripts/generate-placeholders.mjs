/**
 * Generates the neutral placeholder images used before the client supplies
 * official photos, logo and QRIS. Run once with `node scripts/generate-placeholders.mjs`;
 * the output is committed, so the build does not depend on this script.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as lucide from 'lucide';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (path) => join(root, 'public', path);

const C = {
  brand50: '#eff8f2',
  brand100: '#d9efe1',
  brand200: '#b4dec4',
  brand600: '#17794a',
  brand700: '#11613b',
  brand800: '#0f4d31',
  gold400: '#f0c74b',
  ink500: '#5f6f66',
};
const FONT = "'Plus Jakarta Sans', 'Segoe UI', Roboto, Arial, sans-serif";

/** Renders a lucide icon node as SVG elements scaled into a box. */
function icon(name, { x, y, size, color, stroke = 1.75 }) {
  const node = lucide[name];
  if (!node) throw new Error(`Unknown icon ${name}`);
  const scale = size / 24;
  const children = node
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${children}</g>`;
}

function dots(width, height, gap, color) {
  return `<defs><pattern id="dots" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="${color}"/></pattern></defs><rect width="${width}" height="${height}" fill="url(#dots)"/>`;
}

function write(path, svg) {
  mkdirSync(dirname(out(path)), { recursive: true });
  writeFileSync(out(path), svg.trim() + '\n');
}

/** 16:9 content image: tinted background, icon tile and a small "contoh" caption. */
function contentImage(path, iconName, label) {
  const w = 1200;
  const h = 675;
  const tile = 176;
  const tx = (w - tile) / 2;
  const ty = (h - tile) / 2 - 36;
  write(
    path,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
<rect width="${w}" height="${h}" fill="${C.brand50}"/>
${dots(w, h, 32, C.brand100)}
<rect x="${tx}" y="${ty}" width="${tile}" height="${tile}" rx="40" fill="#ffffff" stroke="${C.brand200}" stroke-width="2"/>
${icon(iconName, { x: tx + 40, y: ty + 40, size: 96, color: C.brand600 })}
<text x="${w / 2}" y="${ty + tile + 64}" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="600" fill="${C.brand800}">${label}</text>
<text x="${w / 2}" y="${ty + tile + 104}" text-anchor="middle" font-family="${FONT}" font-size="22" fill="${C.ink500}">Gambar contoh, ganti dengan foto resmi</text>
</svg>`,
  );
}

const programs = {
  pendidikan: 'GraduationCap',
  kesehatan: 'HeartPulse',
  ekonomi: 'Store',
  kemanusiaan: 'HandHeart',
  dakwah: 'BookOpen',
};
for (const [key, name] of Object.entries(programs)) {
  contentImage(`uploads/contoh/program-${key}.svg`, name, `Program ${key[0].toUpperCase()}${key.slice(1)}`);
}

const news = {
  kegiatan: 'CalendarDays',
  penyaluran: 'HandCoins',
  pengumuman: 'Megaphone',
  artikel: 'Newspaper',
};
for (const [key, name] of Object.entries(news)) {
  contentImage(`uploads/contoh/berita-${key}.svg`, name, `Berita ${key[0].toUpperCase()}${key.slice(1)}`);
}

// Logo placeholder: square mark with "LOGO" so nobody mistakes it for the official logo.
write(
  'uploads/placeholder/logo.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Logo placeholder">
<rect width="96" height="96" rx="22" fill="${C.brand600}"/>
<rect x="8" y="8" width="80" height="80" rx="16" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 5"/>
<text x="48" y="56" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" letter-spacing="1" fill="#ffffff">LOGO</text>
<rect x="34" y="66" width="28" height="4" rx="2" fill="${C.gold400}"/>
</svg>`,
);

// Favicon placeholder.
write(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
<rect width="32" height="32" rx="8" fill="${C.brand600}"/>
${icon('HandCoins', { x: 5, y: 5, size: 22, color: '#ffffff', stroke: 2.25 })}
</svg>`,
);

// QRIS placeholder.
write(
  'uploads/placeholder/qris.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480" role="img" aria-label="QRIS placeholder">
<rect width="480" height="480" rx="24" fill="#ffffff"/>
<rect x="12" y="12" width="456" height="456" rx="18" fill="none" stroke="${C.brand200}" stroke-width="3" stroke-dasharray="12 10"/>
${icon('QrCode', { x: 150, y: 110, size: 180, color: C.brand600, stroke: 1.5 })}
<text x="240" y="350" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="${C.brand800}">QRIS belum tersedia</text>
<text x="240" y="386" text-anchor="middle" font-family="${FONT}" font-size="18" fill="${C.ink500}">Ganti dengan gambar QRIS resmi</text>
</svg>`,
);

// Board member photo placeholder (an icon, not a photo of a person).
write(
  'uploads/placeholder/pengurus.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" role="img" aria-label="Foto pengurus belum tersedia">
<rect width="400" height="400" fill="${C.brand50}"/>
${dots(400, 400, 28, C.brand100)}
<circle cx="200" cy="184" r="96" fill="#ffffff" stroke="${C.brand200}" stroke-width="2"/>
${icon('UserRound', { x: 140, y: 124, size: 120, color: C.brand600, stroke: 1.5 })}
<text x="200" y="336" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="600" fill="${C.ink500}">Foto belum tersedia</text>
</svg>`,
);

// Default social sharing image (PNG, because social networks do not read SVG).
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.brand700}"/>
${dots(1200, 630, 36, '#1a7048')}
<rect x="80" y="80" width="1040" height="470" rx="32" fill="${C.brand800}" stroke="#2b8457" stroke-width="2"/>
<rect x="140" y="160" width="112" height="112" rx="26" fill="${C.brand600}"/>
${icon('HandCoins', { x: 164, y: 184, size: 64, color: '#ffffff', stroke: 2 })}
<text x="140" y="356" font-family="${FONT}" font-size="60" font-weight="700" fill="#ffffff">BAZNAS Kabupaten Tanah Laut</text>
<text x="140" y="416" font-family="${FONT}" font-size="30" fill="#cfe8d9">Zakat, infak, dan sedekah untuk kemaslahatan umat</text>
<rect x="140" y="456" width="96" height="8" rx="4" fill="${C.gold400}"/>
</svg>`;
await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(out('og-default.png'));

console.log('Placeholder images generated.');
