/** favicon.ts: ICO container with PNG entries, web manifest and head tags. Pure, no DOM. Ported from oriz-apps-oriz-design lib/favicon.ts. */

export const PNG_SIZES = [16, 32, 48, 180, 192, 512] as const;
export const ICO_SIZES = [16, 32, 48] as const;

export type PngImage = { size: number; data: Uint8Array };

/**
 * Build an .ico that stores PNG images: 6-byte header, one 16-byte entry per image, then the PNG bytes.
 * Layout per https://learn.microsoft.com/en-us/previous-versions/ms997538(v=msdn.10)
 */
export function buildIco(images: readonly PngImage[]): Uint8Array {
  const headerSize = 6 + 16 * images.length;
  const out = new Uint8Array(headerSize + images.reduce((s, i) => s + i.data.length, 0));
  const view = new DataView(out.buffer);
  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, images.length, true);
  let offset = headerSize;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    const dim = img.size >= 256 ? 0 : img.size;
    view.setUint8(e, dim);
    view.setUint8(e + 1, dim);
    view.setUint16(e + 4, 1, true);
    view.setUint16(e + 6, 32, true);
    view.setUint32(e + 8, img.data.length, true);
    view.setUint32(e + 12, offset, true);
    out.set(img.data, offset);
    offset += img.data.length;
  });
  return out;
}

export type IcoEntry = { width: number; height: number; bytes: number; offset: number };

export function readIcoDirectory(ico: Uint8Array): IcoEntry[] {
  const view = new DataView(ico.buffer, ico.byteOffset, ico.byteLength);
  if (view.getUint16(0, true) !== 0 || view.getUint16(2, true) !== 1) throw new Error('Not an ICO file');
  return Array.from({ length: view.getUint16(4, true) }, (_, i) => {
    const e = 6 + 16 * i;
    return {
      width: view.getUint8(e) || 256,
      height: view.getUint8(e + 1) || 256,
      bytes: view.getUint32(e + 8, true),
      offset: view.getUint32(e + 12, true),
    };
  });
}

export function webManifest(name: string, themeColor: string, backgroundColor: string): string {
  return JSON.stringify(
    {
      name,
      short_name: name.slice(0, 12),
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: themeColor,
      background_color: backgroundColor,
      display: 'standalone',
    },
    null,
    2,
  );
}

export const HTML_SNIPPET = [
  '<link rel="icon" href="/favicon.ico" sizes="48x48">',
  '<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
  '<link rel="manifest" href="/site.webmanifest">',
].join('\n');

export function pngFileName(size: number): string {
  if (size === 180) return 'apple-touch-icon.png';
  if (size === 192 || size === 512) return `icon-${size}.png`;
  return `favicon-${size}.png`;
}
