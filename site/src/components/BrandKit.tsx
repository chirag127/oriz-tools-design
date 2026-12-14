import { Alert, AlertDescription } from '@chirag127/oriz-shell/ui/alert';
import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { Textarea } from '@chirag127/oriz-shell/ui/textarea';
import { useMemo, useState } from 'react';
import { BRAND_SYSTEM, assignRoles, brandCss, brandPrompt, parseBrandPalette } from '../lib/brandkit';
import { contrastRatio, readableText } from '../lib/color';
import { SwatchChip } from './SwatchChip';
import { useCopy } from './useCopy';

/** AI brand kit: describe a brand, get a palette, roles, contrast and CSS variables. */
export function BrandKit() {
  const [brand, setBrand] = useState('');
  const [pasted, setPasted] = useState('#0f172a\n#f8fafc\n#2563eb\n#f97316\n#14b8a6');
  const [colors, setColors] = useState<string[]>([]);
  const [state, setState] = useState<'idle' | 'thinking' | 'error'>('idle');
  const [msg, setMsg] = useState('');
  const [copied, copy] = useCopy();

  const source = colors.length > 0 ? colors : parseBrandPalette(pasted);
  const roles = useMemo(() => assignRoles(source), [source]);
  const css = roles ? brandCss(roles) : '';

  async function generate() {
    if (!brand.trim()) return;
    setState('thinking');
    setMsg('');
    try {
      const { createAiClient } = await import('@chirag127/oz-ai');
      const client = createAiClient();
      const reply = await client.chat({
        messages: [
          { role: 'system', content: BRAND_SYSTEM },
          { role: 'user', content: brandPrompt(brand) },
        ],
        stream: false,
      }).text;
      const found = parseBrandPalette(reply);
      if (found.length < 3) throw new Error('no colors parsed');
      setColors(found);
      setState('idle');
    } catch {
      setState('error');
      setMsg('The AI is not available right now. Paste hex codes below to use the rest of the kit.');
    }
  }

  function tryOnPage() {
    if (!roles) return;
    const root = document.documentElement.style;
    root.setProperty('--primary', roles.primary);
    root.setProperty('--primary-foreground', readableText(roles.primary));
  }
  function resetPage() {
    const root = document.documentElement.style;
    root.removeProperty('--primary');
    root.removeProperty('--primary-foreground');
  }

  return (
    <div className="panel">
      <div className="ai-row">
        <div className="field grow">
          <Label htmlFor="bk-brand">Describe a brand or mood</Label>
          <Input
            id="bk-brand"
            placeholder="for example calm coastal wellness studio"
            value={brand}
            onChange={e => setBrand(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && generate()}
          />
        </div>
        <Button type="button" onClick={generate} disabled={state === 'thinking' || !brand.trim()}>
          {state === 'thinking' ? 'Thinking...' : 'Generate with AI'}
        </Button>
      </div>
      {state === 'error' && (
        <Alert variant="destructive">
          <AlertDescription>{msg}</AlertDescription>
        </Alert>
      )}
      <div className="field">
        <Label htmlFor="bk-paste">Or paste your own hex codes</Label>
        <Textarea
          id="bk-paste"
          className="font-mono"
          rows={4}
          value={pasted}
          spellCheck={false}
          onChange={e => {
            setPasted(e.target.value);
            setColors([]);
          }}
        />
      </div>
      {source.length > 0 && (
        <div className="grid-swatches">
          {source.map((c, i) => (
            <SwatchChip key={`${c}-${i}`} hex={c} />
          ))}
        </div>
      )}
      {roles ? (
        <>
          <dl className="grid gap-1 text-sm sm:grid-cols-2">
            {(['surface', 'text', 'primary', 'secondary', 'accent'] as const).map(k => (
              <div key={k} className="flex items-center gap-2">
                <span className="size-4 rounded border" style={{ background: roles[k] }} aria-hidden="true" />
                <dt className="font-medium">{k}</dt>
                <dd className="font-mono text-muted-foreground">{roles[k]}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm">
            Text on surface contrast: <strong>{contrastRatio(roles.text, roles.surface)}:1</strong> · Primary on
            surface: <strong>{contrastRatio(roles.primary, roles.surface)}:1</strong>
          </p>
          <div className="rounded-md border p-4" style={{ background: roles.surface, color: roles.text }}>
            <h3 className="text-xl font-bold">Your brand preview</h3>
            <p className="mt-1">Sample text on your surface color.</p>
            <span
              className="mt-3 inline-block rounded-md px-3 py-1.5 text-sm font-medium"
              style={{ background: roles.primary, color: readableText(roles.primary) }}
            >
              Primary button
            </span>{' '}
            <span
              className="inline-block rounded-md px-3 py-1.5 text-sm font-medium"
              style={{ background: roles.accent, color: readableText(roles.accent) }}
            >
              Accent
            </span>
          </div>
          <div className="row">
            <Button type="button" variant="outline" onClick={() => copy('css', css)}>
              {copied === 'css' ? 'Copied' : 'Copy CSS variables'}
            </Button>
            <Button type="button" variant="outline" onClick={tryOnPage}>
              Try on this page
            </Button>
            <Button type="button" variant="ghost" onClick={resetPage}>
              Reset page
            </Button>
          </div>
          <pre className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{css}</pre>
        </>
      ) : (
        <p className="hint">Add at least 3 valid colors to build a kit.</p>
      )}
    </div>
  );
}
