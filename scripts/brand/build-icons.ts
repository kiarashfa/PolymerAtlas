/**
 * App icon generator: writes the raster icons that browsers, home screens and the web manifest
 * read from `public/`.
 *
 *   npm run icons        (or: node scripts/brand/build-icons.ts)
 *
 * The mark is not copied here. Its geometry is read from `src/components/ui/AtlasMark.astro` at
 * run time, so the icons follow the mark whenever it changes. Only the colours are set in this
 * file, and they match the palette of the social card in `brand.config.ts`.
 *
 * It renders with Google Chrome through playwright-core (set CHROME_PATH to use another binary),
 * the same way `brand.ts` does, so the output does not depend on which image tools are installed.
 */
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const at = (p: string) => resolve(root, p);

const colours = {
  paper: '#191511', // ground behind the mark
  lit: '#c9a85c', // lit facets and the ring
  shade: '#7a663a', // shaded facets
};

interface Target {
  file: string;
  size: number;
  /** Inset as a share of the side, so the mark keeps clear of the edge (and of the iOS mask). */
  inset: number;
}

const targets: Target[] = [
  { file: 'public/icon-512.png', size: 512, inset: 0.06 },
  { file: 'public/icon-192.png', size: 192, inset: 0.06 },
  { file: 'public/icon-maskable-512.png', size: 512, inset: 0.22 },
  { file: 'public/apple-touch-icon.png', size: 180, inset: 0.1 },
];

// Geometry from AtlasMark: every <path> between the opening svg tag and its closing tag.
const mark = readFileSync(at('src/components/ui/AtlasMark.astro'), 'utf8');
const body = mark.slice(mark.indexOf('<path'), mark.lastIndexOf('</svg>'));
const paths = body
  .replaceAll('var(--mark-lit)', colours.lit)
  .replaceAll('var(--mark-shade)', colours.shade)
  .replaceAll('var(--paper)', colours.paper);
if (!paths.includes('<path') || paths.includes('var(')) {
  throw new Error('icons: AtlasMark geometry could not be read; check the file layout.');
}

const page = (t: Target) => `<!doctype html><html><head><style>
html,body{margin:0;height:100%;background:${colours.paper}}
svg{position:absolute;left:${t.inset * 100}%;top:${t.inset * 100}%;width:${(1 - 2 * t.inset) * 100}%;height:${(1 - 2 * t.inset) * 100}%;display:block}
</style></head><body><svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">${paths}</svg></body></html>`;

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
try {
  for (const t of targets) {
    const context = await browser.newContext({
      viewport: { width: t.size, height: t.size },
      deviceScaleFactor: 1,
    });
    const p = await context.newPage();
    await p.setContent(page(t), { waitUntil: 'load' });
    const png = await p.screenshot({
      type: 'png',
      clip: { x: 0, y: 0, width: t.size, height: t.size },
    });
    writeFileSync(at(t.file), png);
    console.log(`icons: wrote ${t.file} (${t.size} x ${t.size})`);
    await context.close();
  }
} finally {
  await browser.close();
}
