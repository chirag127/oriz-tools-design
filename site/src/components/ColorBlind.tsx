import { Alert, AlertDescription } from '@chirag127/oriz-shell/ui/alert';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  VISIONS,
  type Vision,
  confusablePairs,
  parseColorList,
  simulateColor,
  simulateImageData,
} from '../lib/colorblind';

const SEED = '#1a56ff\n#e53935\n#43a047\n#fdd835\n#8e24aa';

function ImageView({ img, vision }: { img: HTMLImageElement; vision: Vision }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const scale = Math.min(1, 480 / Math.max(img.width, img.height));
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    simulateImageData(data.data, vision);
    ctx.putImageData(data, 0, 0);
  }, [img, vision]);
  return (
    <canvas ref={ref} className="h-auto max-w-full rounded-md border" aria-label={`Image as seen with ${vision}`} />
  );
}

/** Preview colors and images under color vision deficiencies. */
export function ColorBlind() {
  const [text, setText] = useState(SEED);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [err, setErr] = useState('');
  const colors = useMemo(() => parseColorList(text), [text]);

  function onFile(file: File) {
    if (!file.type.startsWith('image/')) {
      setErr('That is not an image file.');
      return;
    }
    setErr('');
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      setImg(el);
      URL.revokeObjectURL(url);
    };
    el.onerror = () => {
      setErr('Could not read that image.');
      URL.revokeObjectURL(url);
    };
    el.src = url;
  }

  return (
    <div className="panel">
      <div className="field">
        <Label htmlFor="cb-colors">Colors, one per line</Label>
        <Textarea
          id="cb-colors"
          className="font-mono"
          rows={5}
          value={text}
          spellCheck={false}
          onChange={e => setText(e.target.value)}
        />
      </div>
      <div className="grid gap-4">
        {VISIONS.map(v => {
          const sims = colors.map(c => simulateColor(c, v.id));
          const bad = confusablePairs(colors, v.id);
          return (
            <section key={v.id} aria-label={v.label}>
              <h3 className="font-semibold">{v.label}</h3>
              <p className="hint">{v.note}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sims.map((hex, i) => (
                  <span
                    key={`${colors[i]}-${i}`}
                    className="grid h-14 w-20 place-items-center rounded-md border font-mono text-xs"
                    style={{ background: hex ?? 'transparent', color: hex ? undefined : 'inherit' }}
                    title={hex ?? 'not a color'}
                  >
                    <span className="rounded bg-background/80 px-1 text-foreground">{hex ?? 'invalid'}</span>
                  </span>
                ))}
              </div>
              {bad.length > 0 && (
                <p className="error mt-2" role="status">
                  Hard to tell apart: {bad.map(([a, b]) => `${colors[a]} and ${colors[b]}`).join('; ')}
                </p>
              )}
            </section>
          );
        })}
      </div>
      <div className="field">
        <Label htmlFor="cb-img">Preview an image (stays on your device)</Label>
        <input
          id="cb-img"
          type="file"
          accept="image/*"
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }}
        />
      </div>
      {err && (
        <Alert variant="destructive">
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}
      {img && (
        <div className="grid gap-4 sm:grid-cols-2">
          {VISIONS.map(v => (
            <figure key={v.id}>
              <ImageView img={img} vision={v.id} />
              <figcaption className="hint">{v.label}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
