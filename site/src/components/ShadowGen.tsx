import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { useState } from 'react';
import { normalizeHex } from '../lib/color';
import { type ShadowLayer, shadowCss, smoothShadow } from '../lib/csstools';
import { useCopy } from './useCopy';

/** Layered box-shadow generator with a smooth preset. */
export function ShadowGen() {
  const [count, setCount] = useState(4);
  const [dist, setDist] = useState(24);
  const [strength, setStrength] = useState(16);
  const [color, setColor] = useState('#0f172a');
  const [dark, setDark] = useState(false);
  const [layers, setLayers] = useState<ShadowLayer[]>(() => smoothShadow(4, 24, 0.16, '#0f172a'));
  const [copied, copy] = useCopy();
  const hex = normalizeHex(color) ?? '#000000';
  const value = shadowCss(layers);
  const css = `box-shadow: ${value};`;

  const rebuild = (n = count, d = dist, s = strength, c = hex) => setLayers(smoothShadow(n, d, s / 100, c));
  const patch = (i: number, p: Partial<ShadowLayer>) => setLayers(ls => ls.map((l, j) => (j === i ? { ...l, ...p } : l)));

  const range = (id: string, label: string, val: number, min: number, max: number, on: (n: number) => void) => (
    <div className="field grow" key={id}>
      <Label htmlFor={id}>
        {label}: {val}
      </Label>
      <input id={id} type="range" min={min} max={max} value={val} onChange={e => on(Number(e.target.value))} />
    </div>
  );

  return (
    <div className="panel">
      <div className={`flex min-h-56 items-center justify-center rounded-md border p-8 ${dark ? 'bg-zinc-950' : 'bg-zinc-100'}`}>
        <div
          style={{ boxShadow: value }}
          className={`flex h-32 w-52 items-center justify-center rounded-xl border text-sm font-medium ${dark ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
        >
          Shadow preview
        </div>
      </div>
      <div className="row">
        <Button type="button" variant="outline" onClick={() => setDark(d => !d)}>
          Switch to {dark ? 'light' : 'dark'} surface
        </Button>
      </div>
      <div className="row">
        {range('sh-count', 'Layers', count, 1, 6, n => { setCount(n); rebuild(n); })}
        {range('sh-dist', 'Distance (px)', dist, 4, 64, n => { setDist(n); rebuild(count, n); })}
        {range('sh-alpha', 'Strength (%)', strength, 4, 60, n => { setStrength(n); rebuild(count, dist, n); })}
        <div className="field grow">
          <Label htmlFor="sh-color">Shadow tint</Label>
          <Input
            id="sh-color"
            className="font-mono"
            value={color}
            spellCheck={false}
            onChange={e => {
              setColor(e.target.value);
              const h = normalizeHex(e.target.value);
              if (h) rebuild(count, dist, strength, h);
            }}
          />
        </div>
      </div>
      {layers.map((l, i) => (
        <fieldset key={i} className="rounded-md border p-3">
          <legend className="px-1 text-sm font-semibold">Layer {i + 1}</legend>
          <div className="row">
            {range(`sh-${i}-x`, 'X (px)', l.x, -40, 40, x => patch(i, { x }))}
            {range(`sh-${i}-y`, 'Y (px)', l.y, -40, 64, y => patch(i, { y }))}
            {range(`sh-${i}-b`, 'Blur (px)', l.blur, 0, 120, blur => patch(i, { blur }))}
            {range(`sh-${i}-s`, 'Spread (px)', l.spread, -20, 30, spread => patch(i, { spread }))}
            {range(`sh-${i}-a`, 'Opacity (%)', Math.round(l.alpha * 100), 1, 80, a => patch(i, { alpha: a / 100 }))}
          </div>
          <div className="row">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={l.inset} onChange={e => patch(i, { inset: e.target.checked })} />
              Inset
            </label>
            <Button type="button" variant="ghost" disabled={layers.length <= 1} onClick={() => setLayers(ls => ls.filter((_, j) => j !== i))}>
              Delete layer {i + 1}
            </Button>
          </div>
        </fieldset>
      ))}
      <div className="row">
        <Button
          type="button"
          variant="outline"
          disabled={layers.length >= 8}
          onClick={() => setLayers(ls => [...ls, { x: 0, y: 10, blur: 20, spread: 0, color: hex, alpha: 0.12, inset: false }])}
        >
          Add layer
        </Button>
        <Button type="button" variant="outline" onClick={() => copy('css', css)}>
          {copied === 'css' ? 'Copied' : 'Copy CSS'}
        </Button>
      </div>
      <pre tabIndex={0} aria-label="CSS output" className="overflow-x-auto whitespace-pre-wrap rounded-md border bg-muted p-3 font-mono text-xs">{css}</pre>
    </div>
  );
}
