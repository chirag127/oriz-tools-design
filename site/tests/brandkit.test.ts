import { describe, expect, it } from 'vitest'
import { assignRoles, brandCss, brandPrompt, parseBrandPalette } from '../src/lib/brandkit'

describe('brandkit', () => {
  it('parses hex from a model reply, dedupes, expands short hex', () => {
    expect(parseBrandPalette('Here: ["#0A0A0A","#fff","#ff4d00","#FFFFFF"]')).toEqual(['#0a0a0a', '#ffffff', '#ff4d00'])
    expect(parseBrandPalette('no colors')).toEqual([])
  })
  it('limits the count', () => {
    expect(parseBrandPalette('#111111 #222222 #333333', 2)).toHaveLength(2)
  })
  it('assigns roles', () => {
    const r = assignRoles(['#0f172a', '#f8fafc', '#2563eb', '#f97316', '#14b8a6'])!
    expect(r.surface).toBe('#f8fafc')
    expect(r.text).toBe('#0f172a')
    expect(r.primary).toBe('#2563eb')
    expect(r.secondary).toBe('#f97316')
    expect(r.accent).toBe('#14b8a6')
  })
  it('needs 3 colors', () => {
    expect(assignRoles(['#000000', '#ffffff'])).toBeNull()
  })
  it('emits css', () => {
    const css = brandCss(assignRoles(['#000000', '#ffffff', '#ff0000'])!)
    expect(css).toContain('--brand-primary: #ff0000;')
  })
  it('builds a prompt', () => {
    expect(brandPrompt('  calm  ')).toContain('"calm"')
  })
})
