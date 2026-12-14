import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { useMemo, useState } from 'react';
import { RATIOS, scaleToCss, scaleToTailwind, typeScale } from '../lib/typescale';
import { useCopy } from './useCopy';

/** Modular type scale with live specimen and CSS or Tailwind export. */
export function TypeScale() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [copied, copy] = useCopy();
  const steps = useMemo(() => typeScale(base, ratio), [base, ratio]);
  const css = scaleToCss(steps);
  const tw = scaleToTailwind(steps);

  return (
    <div className="panel">
      <div className="row">
        <div className="field grow">
          <Label htmlFor="ts-base">Base size (px)</Label>
          <Input
            id="ts-base"
            type="number"
            min={8}
            max={48}
            value={base}
            onChange={e => setBase(Number(e.target.value))}
          />
        </div>
        <div className="field grow">
          <Label htmlFor="ts-ratio">Ratio</Label>
          <NativeSelect
            id="ts-ratio"
            className="w-full"
            value={String(ratio)}
            onChange={e => setRatio(Number(e.target.value))}
          >
            {RATIOS.map(r => (
              <NativeSelectOption key={r.id} value={String(r.value)}>
                {r.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
      </div>
      {steps.length === 0 && <p className="error">Enter a base size above 0.</p>}
      <ul className="grid gap-2">
        {steps.map(s => (
          <li key={s.index} className="flex flex-wrap items-baseline gap-4 border-b pb-2">
            <span className="w-28 shrink-0 font-mono text-xs text-muted-foreground">
              {s.name} · {s.px}px · {s.rem}rem
            </span>
            <span style={{ fontSize: `${Math.min(s.px, 96)}px`, lineHeight: 1.15 }}>Sphinx of black quartz</span>
          </li>
        ))}
      </ul>
      <div className="row">
        <Button type="button" variant="outline" onClick={() => copy('css', css)}>
          {copied === 'css' ? 'Copied' : 'Copy CSS variables'}
        </Button>
        <Button type="button" variant="outline" onClick={() => copy('tw', tw)}>
          {copied === 'tw' ? 'Copied' : 'Copy Tailwind theme'}
        </Button>
      </div>
      <pre className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{css}</pre>
    </div>
  );
}
