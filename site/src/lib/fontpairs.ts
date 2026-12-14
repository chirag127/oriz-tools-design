/** fontpairs.ts: curated Google Fonts pairs and helpers. Pure and unit-tested. */

export type FontPair = {
  id: string;
  heading: string;
  body: string;
  headingWeight: number;
  bodyWeight: number;
  moods: readonly string[];
  serif: boolean;
};

export const PAIRS: readonly FontPair[] = [
  {
    id: 'playfair-source',
    heading: 'Playfair Display',
    body: 'Source Sans 3',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['elegant', 'editorial', 'luxury', 'wedding'],
    serif: true,
  },
  {
    id: 'montserrat-merriweather',
    heading: 'Montserrat',
    body: 'Merriweather',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['modern', 'news', 'blog', 'trustworthy'],
    serif: true,
  },
  {
    id: 'poppins-inter',
    heading: 'Poppins',
    body: 'Inter',
    headingWeight: 600,
    bodyWeight: 400,
    moods: ['friendly', 'startup', 'saas', 'modern'],
    serif: false,
  },
  {
    id: 'lora-roboto',
    heading: 'Lora',
    body: 'Roboto',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['calm', 'editorial', 'wellness', 'blog'],
    serif: true,
  },
  {
    id: 'space-grotesk-inter',
    heading: 'Space Grotesk',
    body: 'Inter',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['tech', 'bold', 'startup', 'developer'],
    serif: false,
  },
  {
    id: 'dm-serif-dm-sans',
    heading: 'DM Serif Display',
    body: 'DM Sans',
    headingWeight: 400,
    bodyWeight: 400,
    moods: ['elegant', 'boutique', 'fashion', 'luxury'],
    serif: true,
  },
  {
    id: 'oswald-lato',
    heading: 'Oswald',
    body: 'Lato',
    headingWeight: 600,
    bodyWeight: 400,
    moods: ['bold', 'sports', 'strong', 'poster'],
    serif: false,
  },
  {
    id: 'raleway-open-sans',
    heading: 'Raleway',
    body: 'Open Sans',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['clean', 'corporate', 'minimal', 'trustworthy'],
    serif: false,
  },
  {
    id: 'abril-poppins',
    heading: 'Abril Fatface',
    body: 'Poppins',
    headingWeight: 400,
    bodyWeight: 400,
    moods: ['bold', 'fashion', 'magazine', 'playful'],
    serif: true,
  },
  {
    id: 'fraunces-work-sans',
    heading: 'Fraunces',
    body: 'Work Sans',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['warm', 'food', 'craft', 'friendly'],
    serif: true,
  },
  {
    id: 'jetbrains-ibm-plex',
    heading: 'JetBrains Mono',
    body: 'IBM Plex Sans',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['developer', 'tech', 'technical', 'docs'],
    serif: false,
  },
  {
    id: 'crimson-nunito',
    heading: 'Crimson Text',
    body: 'Nunito Sans',
    headingWeight: 600,
    bodyWeight: 400,
    moods: ['calm', 'education', 'books', 'wellness'],
    serif: true,
  },
  {
    id: 'bebas-roboto',
    heading: 'Bebas Neue',
    body: 'Roboto',
    headingWeight: 400,
    bodyWeight: 400,
    moods: ['bold', 'poster', 'sports', 'event'],
    serif: false,
  },
  {
    id: 'cormorant-montserrat',
    heading: 'Cormorant Garamond',
    body: 'Montserrat',
    headingWeight: 600,
    bodyWeight: 400,
    moods: ['luxury', 'wedding', 'elegant', 'boutique'],
    serif: true,
  },
  {
    id: 'rubik-karla',
    heading: 'Rubik',
    body: 'Karla',
    headingWeight: 600,
    bodyWeight: 400,
    moods: ['playful', 'friendly', 'kids', 'app'],
    serif: false,
  },
  {
    id: 'merriweather-inter',
    heading: 'Merriweather',
    body: 'Inter',
    headingWeight: 700,
    bodyWeight: 400,
    moods: ['news', 'trustworthy', 'finance', 'legal'],
    serif: true,
  },
];

/** Every mood tag used by at least one pair, sorted. */
export function allMoods(pairs: readonly FontPair[] = PAIRS): string[] {
  return [...new Set(pairs.flatMap(p => p.moods))].sort();
}

/** Pairs that have the mood. An empty mood returns all pairs. */
export function filterByMood(mood: string, pairs: readonly FontPair[] = PAIRS): FontPair[] {
  const m = mood.trim().toLowerCase();
  if (!m) return [...pairs];
  return pairs.filter(p => p.moods.includes(m));
}

/** Pick the pair whose mood tags match the most words in a free text. Falls back to the first pair. */
export function pickPair(text: string, pairs: readonly FontPair[] = PAIRS): FontPair {
  const words = new Set(text.toLowerCase().match(/[a-z]+/g) ?? []);
  let best = pairs[0];
  let bestScore = 0;
  for (const p of pairs) {
    const score = p.moods.filter(m => words.has(m)).length;
    if (score > bestScore) {
      best = p;
      bestScore = score;
    }
  }
  return best;
}

const family = (name: string, weight: number) =>
  `family=${name.trim().replace(/\s+/g, '+')}:wght@${weight === 400 ? '400' : `400;${weight}`}`;

/** Google Fonts CSS2 URL that loads both fonts of a pair. */
export function googleFontsUrl(pair: FontPair): string {
  const parts = [family(pair.heading, pair.headingWeight), family(pair.body, pair.bodyWeight)];
  if (pair.heading === pair.body) parts.pop();
  return `https://fonts.googleapis.com/css2?${parts.join('&')}&display=swap`;
}

/** CSS a developer can paste: font-family rules plus the @import line. */
export function pairToCss(pair: FontPair): string {
  const fallback = (serif: boolean) => (serif ? 'serif' : 'sans-serif');
  return [
    `@import url('${googleFontsUrl(pair)}');`,
    '',
    ':root {',
    `  --font-heading: '${pair.heading}', ${fallback(pair.serif)};`,
    `  --font-body: '${pair.body}', sans-serif;`,
    '}',
    'h1, h2, h3 {',
    '  font-family: var(--font-heading);',
    `  font-weight: ${pair.headingWeight};`,
    '}',
    'body {',
    '  font-family: var(--font-body);',
    `  font-weight: ${pair.bodyWeight};`,
    '}',
  ].join('\n');
}
