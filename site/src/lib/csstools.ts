/** csstools.ts: box shadow and border radius generators. Pure and unit-tested. Ported from oriz-apps-oriz-design lib/css-tools.ts. */

const round = (n: number, digits: number) => {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
};

export type ShadowLayer = {
  x: number;
  y: number;
  blur: number;
  spread: number;
  /** #rrggbb */
  color: string;
  /** 0 to 1 */
  alpha: number;
  inset: boolean;
};

function hexAlpha(hex: string, alpha: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m?.[1]) return hex;
  const n = Number.parseInt(m[1], 16);
  return `rgb(${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255} / ${round(Math.min(1, Math.max(0, alpha)), 3)})`;
}

export function shadowLayerCss(l: ShadowLayer): string {
  const parts = [`${l.x}px`, `${l.y}px`, `${l.blur}px`, `${l.spread}px`, hexAlpha(l.color, l.alpha)];
  return `${l.inset ? 'inset ' : ''}${parts.join(' ')}`;
}

export function shadowCss(layers: readonly ShadowLayer[]): string {
  return layers.length === 0 ? 'none' : layers.map(shadowLayerCss).join(', ');
}

/** Soft shadow of `count` stacked layers; offset and blur double each layer, alpha is split. */
export function smoothShadow(count: number, distance: number, alpha: number, color = '#000000'): ShadowLayer[] {
  const n = Math.max(1, Math.round(count));
  return Array.from({ length: n }, (_, i) => {
    const f = 2 ** i / 2 ** (n - 1);
    return {
      x: 0,
      y: round(distance * f, 1),
      blur: round(distance * 2 * f, 1),
      spread: 0,
      color,
      alpha: round(alpha / n + (alpha / n) * (1 - f) * 0.5, 3),
      inset: false,
    };
  });
}

export type RadiusUnit = 'px' | 'rem' | '%';
export type Corners = { topLeft: number; topRight: number; bottomRight: number; bottomLeft: number };

const val = (n: number, unit: RadiusUnit) => (n === 0 ? '0' : `${n}${unit}`);

/** Shortest border-radius shorthand for four corners. */
export function radiusCss(c: Corners, unit: RadiusUnit): string {
  const [tl, tr, br, bl] = [c.topLeft, c.topRight, c.bottomRight, c.bottomLeft].map(n => val(n, unit)) as [
    string,
    string,
    string,
    string,
  ];
  if (tl === tr && tr === br && br === bl) return tl;
  if (tl === br && tr === bl) return `${tl} ${tr}`;
  if (tr === bl) return `${tl} ${tr} ${br}`;
  return `${tl} ${tr} ${br} ${bl}`;
}

/** Organic blob: 8-value elliptical radius in percent. */
export function blobRadiusCss(h: Corners, v: Corners): string {
  const a = radiusCss(h, '%');
  const b = radiusCss(v, '%');
  return a === b ? a : `${a} / ${b}`;
}
