import type { BrandConfig } from './brand.ts';

/**
 * Social card of PolymerAtlas: the one image used for link previews and for the GitHub social preview.
 * Edit the values below and run `npm run brand`; the layout itself is in brand.ts.
 * Paths are relative to the folder that holds `public/`.
 */
export default {
  name: 'PolymerAtlas',
  // The wordmark as HTML. The families are the ones listed in `fonts`; an accent letter is a coloured span.
  wordmark: `<span style="font-family:Cormorant;font-weight:600;letter-spacing:.03em">PolymerAtlas</span>`,
  wordmarkSize: 130,
  // One short creative line, specific to this project.
  line: 'The story behind every polymer.',
  background: '#14100b',
  // Accent: rules, diamonds, first glow and most lights. Secondary: second glow and some lights.
  primary: '#c8a858',
  secondary: '#5f8f8a',
  // The icon tile shown on the card.
  icon: 'public/icon-512.png',
  bodyFont: 'Inter',
  fonts: [
    {
      family: 'Cormorant',
      file: 'scripts/brand/fonts/cormorant-garamond-600-normal.woff',
      weight: 600,
    },
    { family: 'Inter', file: 'scripts/brand/fonts/inter-400-normal.woff', weight: 400 },
  ],
  output: 'public/og-image.jpg',
} satisfies BrandConfig;
