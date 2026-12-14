import { Button } from '@chirag127/oriz-shell/ui/button';
import { Input } from '@chirag127/oriz-shell/ui/input';
import { Label } from '@chirag127/oriz-shell/ui/label';
import { NativeSelect, NativeSelectOption } from '@chirag127/oriz-shell/ui/native-select';
import { useEffect, useMemo, useState } from 'react';
import { PAIRS, allMoods, filterByMood, googleFontsUrl, pairToCss, pickPair } from '../lib/fontpairs';
import { useCopy } from './useCopy';

/** Browse font pairs by mood, preview them live and copy the CSS. */
export function FontPairs() {
  const [mood, setMood] = useState('');
  const [text, setText] = useState('');
  const [selected, setSelected] = useState(PAIRS[0].id);
  const [copied, copy] = useCopy();
  const list = useMemo(() => filterByMood(mood), [mood]);
  const pair = PAIRS.find(p => p.id === selected) ?? PAIRS[0];

  useEffect(() => {
    const id = 'font-pair-preview';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = googleFontsUrl(pair);
  }, [pair]);

  const css = pairToCss(pair);

  return (
    <div className="panel">
      <div className="row">
        <div className="field grow">
          <Label htmlFor="fp-mood">Mood</Label>
          <NativeSelect id="fp-mood" className="w-full" value={mood} onChange={e => setMood(e.target.value)}>
            <NativeSelectOption value="">All moods</NativeSelectOption>
            {allMoods().map(m => (
              <NativeSelectOption key={m} value={m}>
                {m}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="field grow">
          <Label htmlFor="fp-text">Or describe your project</Label>
          <Input
            id="fp-text"
            placeholder="for example a modern startup blog"
            value={text}
            onChange={e => {
              setText(e.target.value);
              if (e.target.value.trim()) setSelected(pickPair(e.target.value).id);
            }}
          />
        </div>
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {list.map(p => (
          <li key={p.id}>
            <Button
              type="button"
              variant={p.id === pair.id ? 'default' : 'outline'}
              className="h-auto w-full justify-start py-2 text-left"
              aria-pressed={p.id === pair.id}
              onClick={() => setSelected(p.id)}
            >
              {p.heading} + {p.body}
            </Button>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="hint">No pairs for this mood.</p>}
      <div className="rounded-md border p-4">
        <h3 style={{ fontFamily: `'${pair.heading}', serif`, fontWeight: pair.headingWeight, fontSize: '2rem' }}>
          The quick brown fox jumps
        </h3>
        <p style={{ fontFamily: `'${pair.body}', sans-serif`, fontWeight: pair.bodyWeight }} className="mt-2">
          Good type pairing gives a page a clear voice. Headings set the mood and body text carries the reading.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">Moods: {pair.moods.join(', ')}</p>
      </div>
      <div className="row">
        <Button type="button" variant="outline" onClick={() => copy('css', css)}>
          {copied === 'css' ? 'Copied' : 'Copy CSS'}
        </Button>
      </div>
      <pre role="region" aria-label="CSS for this font pair" tabIndex={0} className="overflow-x-auto rounded-md border bg-muted p-3 font-mono text-xs">{css}</pre>
    </div>
  );
}
