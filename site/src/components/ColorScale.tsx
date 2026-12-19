import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { useMemo, useState } from 'react';
import { contrastRatio, normalizeHex, readableText } from '../lib/color';
import { type ExportKind, cleanToken, colorScale, scaleTokens } from '../lib/scale';
import { useCopy } from './useCopy';

/** 11-step color scale with contrast table and token export. */
export function ColorScale() {
  const [base, setBase] = useState('#2563eb');
  const [token, setToken] = useState('brand');
  const [kind, setKind] = useState<ExportKind>('tailwind');
  const [copied, copy] = useCopy();
  const hex = normalizeHex(base) ?? '#2563eb';
  const steps = useMemo(() => colorScale(hex), [hex]);
  const name = cleanToken(token);
  const code = scaleTokens(steps, name, kind);

  return (
    <div className="panel">
      <div className="row">
        <div className="field" style={{ flex: '0 0 3.5rem' }}>
          <Label htmlFor="sc-pick">Pick</Label>
          <Input id="sc-pick" type="color" className="h-10 p-1" value={hex} onChange={e => setBase(e.target.value)} />
        </div>
        <div className="field grow">
          <Label htmlFor="sc-base">Base color</Label>
          <Input id="sc-base" className="font-mono" value={base} spellCheck={false} onChange={e => setBase(e.target.value)} />
        </div>
        <div className="field grow">
          <Label htmlFor="sc-name">Token name</Label>
          <Input id="sc-name" value={token} onChange={e => setToken(e.target.value)} />
        </div>
      </div>
      {!normalizeHex(base) && <p className="error">Enter a valid CSS color.</p>}
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Color scale with contrast">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-xs">
              <th className="py-2 pr-3">Step</th>
              <th className="py-2 pr-3">Hex</th>
              <th className="py-2 pr-3">On white</th>
              <th className="py-2 pr-3">On black</th>
            </tr>
          </thead>
          <tbody>
            {steps.map(s => {
              const w = contrastRatio(s.hex, '#ffffff');
              const b = contrastRatio(s.hex, '#000000');
              const grade = (r: number) => (r >= 7 ? ' AAA' : r >= 4.5 ? ' AA' : '');
              return (
                <tr key={s.step} className="border-b">
                  <td className="py-1 pr-3">
                    <span className="inline-block rounded px-2 py-1 font-mono text-xs" style={{ background: s.hex, color: readableText(s.hex) }}>
                      {name}-{s.step}
                    </span>
                  </td>
                  <td className="py-1 pr-3 font-mono">
                    <button type="button" className="underline" onClick={() => copy(s.hex, s.hex)}>
                      {copied === s.hex ? 'Copied' : s.hex}
                    </button>
                  </td>
                  <td className="py-1 pr-3 font-mono">{w.toFixed(2)}:1{grade(w)}</td>
                  <td className="py-1 pr-3 font-mono">{b.toFixed(2)}:1{grade(b)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="row">
        {(['tailwind', 'css', 'json'] as const).map(k => (
          <Button key={k} type="button" variant={kind === k ? 'default' : 'outline'} aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k === 'tailwind' ? 'Tailwind v4' : k.toUpperCase()}
          </Button>
        ))}
        <Button type="button" variant="outline" onClick={() => copy('code', code)}>
          {copied === 'code' ? 'Copied' : 'Copy tokens'}
        </Button>
      </div>
      <pre tabIndex={0} aria-label="Generated tokens" className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{code}</pre>
    </div>
  );
}
