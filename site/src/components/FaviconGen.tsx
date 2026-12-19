import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { useEffect, useRef, useState } from 'react';
import { normalizeHex } from '../lib/color';
import { HTML_SNIPPET, ICO_SIZES, PNG_SIZES, type PngImage, buildIco, pngFileName, webManifest } from '../lib/favicon';
import { useCopy } from './useCopy';

type Shape = 'rounded' | 'circle' | 'square';
type Opts = { text: string; bg: string; fg: string; shape: Shape; image: HTMLImageElement | null };

function draw(canvas: HTMLCanvasElement, size: number, o: Opts) {
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  if (o.shape === 'circle') ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  else if (o.shape === 'rounded') ctx.roundRect(0, 0, size, size, size * 0.22);
  else ctx.rect(0, 0, size, size);
  ctx.clip();
  ctx.fillStyle = o.bg;
  ctx.fillRect(0, 0, size, size);
  if (o.image) {
    const r = Math.max(size / (o.image.naturalWidth || 1), size / (o.image.naturalHeight || 1));
    const w = o.image.naturalWidth * r;
    const h = o.image.naturalHeight * r;
    ctx.drawImage(o.image, (size - w) / 2, (size - h) / 2, w, h);
  } else {
    const label = o.text.trim() || 'A';
    ctx.fillStyle = o.fg;
    ctx.font = `700 ${Math.round(size * (label.length >= 2 ? 0.48 : 0.62))}px ui-sans-serif, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, size / 2, size * 0.53);
  }
  ctx.restore();
}

const toPng = (c: HTMLCanvasElement) =>
  new Promise<Blob>((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('Could not render PNG.'))), 'image/png'));

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Favicon maker: text or image, rendered on a canvas; downloads ICO, PNGs and manifest. */
export function FaviconGen() {
  const [text, setText] = useState('OZ');
  const [site, setSite] = useState('My site');
  const [bg, setBg] = useState('#18181b');
  const [fg, setFg] = useState('#ffffff');
  const [shape, setShape] = useState<Shape>('rounded');
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, copy] = useCopy();
  const ref = useRef<HTMLCanvasElement | null>(null);
  const opts: Opts = { text, bg: normalizeHex(bg) ?? '#18181b', fg: normalizeHex(fg) ?? '#ffffff', shape, image };

  useEffect(() => {
    if (ref.current) draw(ref.current, 192, opts);
  });

  function onFile(f: File | undefined) {
    if (!f) return;
    setError(null);
    const url = URL.createObjectURL(f);
    const el = new Image();
    el.onload = () => {
      setImage(el);
      URL.revokeObjectURL(url);
    };
    el.onerror = () => {
      URL.revokeObjectURL(url);
      setError('Could not read that image.');
    };
    el.src = url;
  }

  async function downloadAll() {
    setBusy(true);
    setError(null);
    try {
      const c = document.createElement('canvas');
      const ico: PngImage[] = [];
      for (const size of PNG_SIZES) {
        draw(c, size, opts);
        const blob = await toPng(c);
        save(blob, pngFileName(size));
        if ((ICO_SIZES as readonly number[]).includes(size)) ico.push({ size, data: new Uint8Array(await blob.arrayBuffer()) });
      }
      const bytes = buildIco(ico);
      save(new Blob([bytes.slice().buffer], { type: 'image/x-icon' }), 'favicon.ico');
      save(new Blob([webManifest(site.trim() || 'Site', opts.bg, opts.bg)], { type: 'application/manifest+json' }), 'site.webmanifest');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not build the files.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div className="row">
        <div className="field grow">
          <Label htmlFor="fav-text">Letters or emoji</Label>
          <Input id="fav-text" value={text} maxLength={4} onChange={e => setText(e.target.value)} />
        </div>
        <div className="field grow">
          <Label htmlFor="fav-name">Site name (for manifest)</Label>
          <Input id="fav-name" value={site} onChange={e => setSite(e.target.value)} />
        </div>
      </div>
      <div className="row">
        <div className="field grow">
          <Label htmlFor="fav-bg">Background</Label>
          <Input id="fav-bg" className="font-mono" value={bg} spellCheck={false} onChange={e => setBg(e.target.value)} />
        </div>
        <div className="field grow">
          <Label htmlFor="fav-fg">Text color</Label>
          <Input id="fav-fg" className="font-mono" value={fg} spellCheck={false} onChange={e => setFg(e.target.value)} />
        </div>
        <div className="field grow">
          <Label htmlFor="fav-shape">Shape</Label>
          <NativeSelect id="fav-shape" className="w-full" value={shape} onChange={e => setShape(e.target.value as Shape)}>
            <NativeSelectOption value="rounded">Rounded square</NativeSelectOption>
            <NativeSelectOption value="circle">Circle</NativeSelectOption>
            <NativeSelectOption value="square">Square</NativeSelectOption>
          </NativeSelect>
        </div>
      </div>
      <div className="row">
        <div className="field grow">
          <Label htmlFor="fav-img">Or use an image (optional)</Label>
          <Input id="fav-img" type="file" accept="image/*" onChange={e => onFile(e.target.files?.[0])} />
        </div>
        {image && (
          <Button type="button" variant="outline" onClick={() => setImage(null)}>
            Use text instead
          </Button>
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="flex justify-center rounded-md border bg-muted p-4">
        <canvas ref={ref} width={192} height={192} className="size-32" role="img" aria-label="Favicon preview" />
      </div>
      <div className="row">
        <Button type="button" onClick={() => void downloadAll()} disabled={busy}>
          {busy ? 'Building files' : 'Download favicon files'}
        </Button>
        <Button type="button" variant="outline" onClick={() => copy('html', HTML_SNIPPET)}>
          {copied === 'html' ? 'Copied' : 'Copy head tags'}
        </Button>
      </div>
      <pre tabIndex={0} aria-label="HTML head tags" className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{HTML_SNIPPET}</pre>
    </div>
  );
}
