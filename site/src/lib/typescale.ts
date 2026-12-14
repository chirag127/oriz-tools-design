/** typescale.ts: modular type scale math. Pure and unit-tested. */

export const RATIOS = [
  { id: 'minor-second', label: 'Minor second (1.067)', value: 1.067 },
  { id: 'major-second', label: 'Major second (1.125)', value: 1.125 },
  { id: 'minor-third', label: 'Minor third (1.2)', value: 1.2 },
  { id: 'major-third', label: 'Major third (1.25)', value: 1.25 },
  { id: 'perfect-fourth', label: 'Perfect fourth (1.333)', value: 1.333 },
  { id: 'augmented-fourth', label: 'Augmented fourth (1.414)', value: 1.414 },
  { id: 'perfect-fifth', label: 'Perfect fifth (1.5)', value: 1.5 },
  { id: 'golden', label: 'Golden ratio (1.618)', value: 1.618 },
] as const;

export type ScaleStep = { index: number; name: string; px: number; rem: number };

const round2 = (n: number) => Math.round(n * 100) / 100;
const round3 = (n: number) => Math.round(n * 1000) / 1000;

/**
 * Build a modular scale around a base size.
 * `down` steps below the base, `up` steps above. Sizes are base * ratio^index.
 */
export function typeScale(basePx: number, ratio: number, down = 2, up = 6, rootPx = 16): ScaleStep[] {
  if (!(basePx > 0) || !(ratio > 1) || !(rootPx > 0)) return [];
  const lo = Math.max(0, Math.floor(down));
  const hi = Math.max(0, Math.floor(up));
  const out: ScaleStep[] = [];
  for (let i = hi; i >= -lo; i--) {
    const px = basePx * ratio ** i;
    out.push({ index: i, name: `step-${i}`, px: round2(px), rem: round3(px / rootPx) });
  }
  return out;
}

/** CSS custom properties for a scale, in rem. */
export function scaleToCss(steps: ScaleStep[]): string {
  const lines = [...steps].reverse().map(s => `  --${s.name}: ${s.rem}rem;`);
  return `:root {\n${lines.join('\n')}\n}`;
}

/** Tailwind v4 theme block (--text-* tokens) for a scale. */
export function scaleToTailwind(steps: ScaleStep[]): string {
  const lines = [...steps].reverse().map(s => `  --text-${s.name}: ${s.rem}rem;`);
  return `@theme {\n${lines.join('\n')}\n}`;
}
