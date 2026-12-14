/** brandkit.ts: pure helpers for the AI brand kit tool. */
import { luminance, normalizeHex } from './color';

export const BRAND_SYSTEM =
  'You are a brand designer. Return ONLY a JSON array of exactly 5 hex color strings for the brand, for example ["#0a0a0a","#ffffff","#ff4d00","#123456","#e8e8e8"]. No prose, no markdown.';

export function brandPrompt(description: string): string {
  return `Brand or mood: "${description.trim()}". Design a 5-color palette that fits it.`;
}

/** Pull valid, unique hex colors out of a model reply. Accepts 3 and 6 digit hex. */
export function parseBrandPalette(reply: string, max = 8): string[] {
  const found = reply.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) ?? [];
  const out: string[] = [];
  for (const raw of found) {
    const hex = normalizeHex(raw);
    if (hex && !out.includes(hex)) out.push(hex);
    if (out.length >= max) break;
  }
  return out;
}

export type BrandRoles = {
  surface: string;
  text: string;
  primary: string;
  secondary: string;
  accent: string;
};

/**
 * Assign roles: lightest is the surface, darkest is the text, the rest fill primary, secondary and accent in order.
 * Returns null when fewer than 3 colors are given.
 */
export function assignRoles(colors: readonly string[]): BrandRoles | null {
  const valid = colors.map(c => normalizeHex(c)).filter((c): c is string => !!c);
  if (valid.length < 3) return null;
  const ranked = [...valid].sort((a, b) => (luminance(b) ?? 0) - (luminance(a) ?? 0));
  const surface = ranked[0];
  const text = ranked[ranked.length - 1];
  const middle = valid.filter(c => c !== surface && c !== text);
  const mid = middle.length ? middle : [text];
  return {
    surface,
    text,
    primary: mid[0],
    secondary: mid[1] ?? mid[0],
    accent: mid[2] ?? mid[1] ?? mid[0],
  };
}

/** CSS variables for a brand. Uses the role names. */
export function brandCss(roles: BrandRoles): string {
  return [
    ':root {',
    `  --brand-surface: ${roles.surface};`,
    `  --brand-text: ${roles.text};`,
    `  --brand-primary: ${roles.primary};`,
    `  --brand-secondary: ${roles.secondary};`,
    `  --brand-accent: ${roles.accent};`,
    '}',
  ].join('\n');
}
