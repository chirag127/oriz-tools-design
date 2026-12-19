/** scale.ts: 11-step color scale (50 to 950) in oklch, plus token export. Pure and unit-tested. */
import { converter, formatHex } from 'culori';
import { normalizeHex } from './color';

const toOklch = converter('oklch');

export const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
const LIGHTNESS = [0.975, 0.935, 0.875, 0.8, 0.71, 0.62, 0.53, 0.45, 0.38, 0.3, 0.22];

export type ScaleSwatch = { step: number; hex: string };

/** Keep hue, set lightness per step, taper chroma at the ends where the gamut is narrow. */
export function colorScale(base: string): ScaleSwatch[] {
  const hex = normalizeHex(base);
  if (!hex) return [];
  const o = toOklch(hex);
  if (!o) return [];
  return SCALE_STEPS.map((step, i) => {
    const l = LIGHTNESS[i] ?? 0.5;
    const taper = 1 - Math.min(1, Math.abs(l - 0.6) * 1.4) ** 2;
    const c = Math.max(0, (o.c ?? 0) * (0.35 + 0.65 * taper));
    return { step, hex: formatHex({ mode: 'oklch', l, c, h: o.h ?? 0 }) };
  });
}

export function cleanToken(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'brand'
  );
}

export type ExportKind = 'tailwind' | 'css' | 'json';

export function scaleTokens(steps: ScaleSwatch[], name: string, kind: ExportKind): string {
  const n = cleanToken(name);
  if (kind === 'tailwind') return ['@theme {', ...steps.map(s => `  --color-${n}-${s.step}: ${s.hex};`), '}'].join('\n');
  if (kind === 'css') return [':root {', ...steps.map(s => `  --${n}-${s.step}: ${s.hex};`), '}'].join('\n');
  return JSON.stringify({ [n]: Object.fromEntries(steps.map(s => [String(s.step), s.hex])) }, null, 2);
}
