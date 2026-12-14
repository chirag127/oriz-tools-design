/**
 * colorblind.ts: pure color-vision-deficiency simulation.
 * Machado, Oliveira and Fernandes (2009) matrices at full severity, applied in linear RGB.
 */
import { differenceCiede2000, formatHex, parse } from 'culori';

export type Vision = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia';

export const VISIONS: readonly { id: Vision; label: string; note: string }[] = [
  { id: 'normal', label: 'Normal vision', note: 'Reference colors.' },
  { id: 'protanopia', label: 'Protanopia', note: 'No red cones. About 1% of men.' },
  { id: 'deuteranopia', label: 'Deuteranopia', note: 'No green cones. About 1% of men.' },
  { id: 'tritanopia', label: 'Tritanopia', note: 'No blue cones. Very rare.' },
  { id: 'achromatopsia', label: 'Achromatopsia', note: 'No color vision. Shades of gray only.' },
];

type Matrix = readonly [readonly number[], readonly number[], readonly number[]];

const MATRICES: Record<'protanopia' | 'deuteranopia' | 'tritanopia', Matrix> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

const toLinear = (v: number): number => {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (v: number): number => {
  const c = Math.min(1, Math.max(0, v));
  const s = c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055;
  return Math.round(s * 255);
};

export type Rgb255 = [number, number, number];

/** Simulate one RGB triple (0..255). */
export function simulateRgb([r, g, b]: Rgb255, vision: Vision): Rgb255 {
  if (vision === 'normal') return [r, g, b];
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  if (vision === 'achromatopsia') {
    const y = fromLinear(0.2126 * lr + 0.7152 * lg + 0.0722 * lb);
    return [y, y, y];
  }
  const m = MATRICES[vision];
  return [
    fromLinear(m[0][0] * lr + m[0][1] * lg + m[0][2] * lb),
    fromLinear(m[1][0] * lr + m[1][1] * lg + m[1][2] * lb),
    fromLinear(m[2][0] * lr + m[2][1] * lg + m[2][2] * lb),
  ];
}

/** Simulate any CSS color. Returns a hex string, or null if the input is not a color. */
export function simulateColor(input: string, vision: Vision): string | null {
  const c = parse(input.trim());
  if (!c) return null;
  const rgb = parse(formatHex(c) as string);
  if (!rgb || rgb.mode !== 'rgb') return null;
  const out = simulateRgb([Math.round(rgb.r * 255), Math.round(rgb.g * 255), Math.round(rgb.b * 255)], vision);
  return formatHex({ mode: 'rgb', r: out[0] / 255, g: out[1] / 255, b: out[2] / 255 }) ?? null;
}

/** Simulate RGBA pixel bytes (for example ImageData.data) in place and return the same array. */
export function simulateImageData(data: Uint8ClampedArray, vision: Vision): Uint8ClampedArray {
  if (vision === 'normal') return data;
  for (let i = 0; i + 3 < data.length; i += 4) {
    const [r, g, b] = simulateRgb([data[i], data[i + 1], data[i + 2]], vision);
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
  return data;
}

/** Split free text into color tokens (one per line or separated by commas or semicolons). */
export function parseColorList(text: string): string[] {
  return text
    .split(/[\n;]|,(?![^(]*\))/)
    .map(s => s.trim())
    .filter(Boolean);
}

const deltaE = differenceCiede2000();

/** True when two colors look too alike (CIEDE2000 under 10) under the given vision. */
export function confusable(a: string, b: string, vision: Vision): boolean {
  const sa = simulateColor(a, vision);
  const sb = simulateColor(b, vision);
  if (!sa || !sb) return false;
  const ca = parse(sa);
  const cb = parse(sb);
  if (!ca || !cb) return false;
  return deltaE(ca, cb) < 10;
}

/** Pairs (by index) that look alike under `vision` but are distinct for normal vision. */
export function confusablePairs(colors: readonly string[], vision: Vision): [number, number][] {
  if (vision === 'normal') return [];
  const out: [number, number][] = [];
  for (let i = 0; i < colors.length; i++) {
    for (let j = i + 1; j < colors.length; j++) {
      if (!confusable(colors[i], colors[j], 'normal') && confusable(colors[i], colors[j], vision)) out.push([i, j]);
    }
  }
  return out;
}
