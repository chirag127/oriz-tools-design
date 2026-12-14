import { Card, CardContent } from '@chirag127/oriz-shell/ui/card'
import { Input } from '@chirag127/oriz-shell/ui/input'
import { Label } from '@chirag127/oriz-shell/ui/label'
import {
  NativeSelect,
  NativeSelectOption,
} from '@chirag127/oriz-shell/ui/native-select'
import { useMemo, useState } from 'react'
import {
  type HarmonyKind,
  harmony,
  normalizeHex,
  ramp,
} from '../lib/color'
import { SwatchChip } from './SwatchChip'

const KINDS: HarmonyKind[] = [
  'complementary',
  'analogous',
  'triadic',
  'tetradic',
  'split-complementary',
  'monochromatic',
  'shades',
]

/** Harmony + tint/shade ramp generator. */
export function PaletteGen() {
  const [base, setBase] = useState('#1a56ff')
  const [kind, setKind] = useState<HarmonyKind>('analogous')

  const hex = useMemo(() => normalizeHex(base), [base])
  const palette = useMemo(() => (hex ? harmony(hex, kind) : []), [hex, kind])
  const scale = useMemo(() => (hex ? ramp(hex, 5) : []), [hex])

  return (
    <div className="panel">
      <Card>
        <CardContent>
          <div className="row">
            <div className="field" style={{ flex: '0 0 3.5rem' }}>
              <Label htmlFor="palbase">Base</Label>
              <Input
                id="palbase"
                type="color"
                className="h-10 p-1"
                value={hex ?? '#000000'}
                onChange={(e) => setBase(e.target.value)}
              />
            </div>
            <div className="field grow">
              <Label htmlFor="palbasetext">Base color</Label>
              <Input
                id="palbasetext"
                className="font-mono"
                value={base}
                spellCheck={false}
                onChange={(e) => setBase(e.target.value)}
              />
            </div>
            <div className="field grow">
              <Label htmlFor="palkind">Harmony</Label>
              <NativeSelect
                id="palkind"
                className="w-full"
                value={kind}
                onChange={(e) => setKind(e.target.value as HarmonyKind)}
              >
                {KINDS.map((k) => (
                  <NativeSelectOption key={k} value={k}>
                    {k}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
          </div>
        </CardContent>
      </Card>

      <section>
        <div className="section-title">
          <h2 style={{ fontSize: '1.1rem' }}>{kind}</h2>
          <span className="hint">click a swatch to copy</span>
        </div>
        {palette.length > 0 ? (
          <div className="grid-swatches" style={{ marginTop: '0.75rem' }}>
            {palette.map((c, i) => (
              <SwatchChip key={`${c}-${i}`} hex={c} />
            ))}
          </div>
        ) : (
          <p className="hint">Enter a valid base color.</p>
        )}
      </section>

      <section>
        <h2 style={{ fontSize: '1.1rem' }}>Tint / shade ramp</h2>
        <div className="grid-swatches" style={{ marginTop: '0.75rem' }}>
          {scale.map((c, i) => (
            <SwatchChip key={`${c}-${i}`} hex={c} />
          ))}
        </div>
      </section>
    </div>
  )
}
