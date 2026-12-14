import { describe, expect, it } from 'vitest'
import { scaleToCss, scaleToTailwind, typeScale } from '../src/lib/typescale'

describe('typescale', () => {
  it('base step equals base size', () => {
    const s = typeScale(16, 1.25)
    expect(s.find((x) => x.index === 0)?.px).toBe(16)
    expect(s.find((x) => x.index === 0)?.rem).toBe(1)
  })
  it('steps multiply by the ratio', () => {
    const s = typeScale(16, 1.25, 1, 2)
    expect(s.map((x) => x.px)).toEqual([25, 20, 16, 12.8])
  })
  it('rejects bad input', () => {
    expect(typeScale(0, 1.25)).toEqual([])
    expect(typeScale(16, 1)).toEqual([])
  })
  it('emits css and tailwind', () => {
    const s = typeScale(16, 2, 0, 1)
    expect(scaleToCss(s)).toBe(':root {\n  --step-0: 1rem;\n  --step-1: 2rem;\n}')
    expect(scaleToTailwind(s)).toContain('--text-step-1: 2rem;')
  })
})
