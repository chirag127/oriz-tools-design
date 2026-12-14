import { describe, expect, it } from 'vitest'
import { PAIRS, allMoods, filterByMood, googleFontsUrl, pairToCss, pickPair } from '../src/lib/fontpairs'

describe('fontpairs', () => {
  it('has unique ids and at least 12 pairs', () => {
    expect(PAIRS.length).toBeGreaterThanOrEqual(12)
    expect(new Set(PAIRS.map((p) => p.id)).size).toBe(PAIRS.length)
  })
  it('filters by mood', () => {
    expect(filterByMood('luxury').every((p) => p.moods.includes('luxury'))).toBe(true)
    expect(filterByMood('')).toHaveLength(PAIRS.length)
    expect(filterByMood('zzz')).toEqual([])
  })
  it('lists moods sorted', () => {
    const m = allMoods()
    expect(m).toEqual([...m].sort())
  })
  it('picks by text', () => {
    expect(pickPair('a developer tech blog').moods).toContain('developer')
    expect(pickPair('xyz')).toBe(PAIRS[0])
  })
  it('builds a google fonts url', () => {
    const u = googleFontsUrl(PAIRS.find((p) => p.id === 'poppins-inter')!)
    expect(u).toContain('family=Poppins:wght@400;600')
    expect(u).toContain('family=Inter:wght@400')
    expect(u.endsWith('display=swap')).toBe(true)
  })
  it('builds css', () => {
    const css = pairToCss(PAIRS[0])
    expect(css).toContain('@import url(')
    expect(css).toContain('--font-heading')
  })
})
