import { Button } from '@chirag127/oriz-shell/ui/button';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { useState } from 'react';
import { type Corners, type RadiusUnit, blobRadiusCss, radiusCss } from '../lib/csstools';
import { useCopy } from './useCopy';

const KEYS: { key: keyof Corners; label: string }[] = [
  { key: 'topLeft', label: 'Top left' },
  { key: 'topRight', label: 'Top right' },
  { key: 'bottomRight', label: 'Bottom right' },
  { key: 'bottomLeft', label: 'Bottom left' },
];

/** Border radius generator with corner and blob modes. */
export function RadiusGen() {
  const [mode, setMode] = useState<'corners' | 'blob'>('corners');
  const [unit, setUnit] = useState<RadiusUnit>('px');
  const [linked, setLinked] = useState(true);
  const [c, setC] = useState<Corners>({ topLeft: 16, topRight: 16, bottomRight: 16, bottomLeft: 16 });
  const [h, setH] = useState<Corners>({ topLeft: 62, topRight: 38, bottomRight: 54, bottomLeft: 46 });
  const [v, setV] = useState<Corners>({ topLeft: 44, topRight: 58, bottomRight: 42, bottomLeft: 56 });
  const [copied, copy] = useCopy();
  const max = unit === 'rem' ? 8 : unit === '%' ? 50 : 120;
  const step = unit === 'rem' ? 0.25 : 1;
  const value = mode === 'blob' ? blobRadiusCss(h, v) : radiusCss(c, unit);
  const css = `border-radius: ${value};`;

  const slider = (id: string, label: string, val: number, min: number, mx: number, st: number, on: (n: number) => void) => (
    <div className="field grow" key={id}>
      <Label htmlFor={id}>
        {label}: {val}
      </Label>
      <input id={id} type="range" min={min} max={mx} step={st} value={val} onChange={e => on(Number(e.target.value))} />
    </div>
  );

  return (
    <div className="panel">
      <div className="flex min-h-56 items-center justify-center rounded-md border bg-muted p-8">
        <div
          style={{ borderRadius: value }}
          className="flex size-40 items-center justify-center bg-primary text-sm font-medium text-primary-foreground"
        >
          Preview
        </div>
      </div>
      <div className="row">
        <Button type="button" variant={mode === 'corners' ? 'default' : 'outline'} aria-pressed={mode === 'corners'} onClick={() => setMode('corners')}>
          Corners
        </Button>
        <Button type="button" variant={mode === 'blob' ? 'default' : 'outline'} aria-pressed={mode === 'blob'} onClick={() => setMode('blob')}>
          Blob (8 values)
        </Button>
      </div>
      {mode === 'corners' ? (
        <>
          <div className="row">
            <div className="field">
              <Label htmlFor="rad-unit">Unit</Label>
              <NativeSelect id="rad-unit" value={unit} onChange={e => setUnit(e.target.value as RadiusUnit)}>
                <NativeSelectOption value="px">px</NativeSelectOption>
                <NativeSelectOption value="rem">rem</NativeSelectOption>
                <NativeSelectOption value="%">%</NativeSelectOption>
              </NativeSelect>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={linked} onChange={e => setLinked(e.target.checked)} />
              Link all four corners
            </label>
          </div>
          <div className="row">
            {KEYS.map(k =>
              slider(`rad-${k.key}`, `${k.label} (${unit})`, c[k.key], 0, max, step, n =>
                setC(p => (linked ? { topLeft: n, topRight: n, bottomRight: n, bottomLeft: n } : { ...p, [k.key]: n })),
              ),
            )}
          </div>
        </>
      ) : (
        <>
          <div className="row">
            {KEYS.map(k => slider(`rad-h-${k.key}`, `Horizontal ${k.label} (%)`, h[k.key], 10, 90, 1, n => setH(p => ({ ...p, [k.key]: n }))))}
          </div>
          <div className="row">
            {KEYS.map(k => slider(`rad-v-${k.key}`, `Vertical ${k.label} (%)`, v[k.key], 10, 90, 1, n => setV(p => ({ ...p, [k.key]: n }))))}
          </div>
        </>
      )}
      <pre tabIndex={0} aria-label="CSS output" className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{css}</pre>
      <div className="row">
        <Button type="button" variant="outline" onClick={() => copy('css', css)}>
          {copied === 'css' ? 'Copied' : 'Copy CSS'}
        </Button>
      </div>
    </div>
  );
}
