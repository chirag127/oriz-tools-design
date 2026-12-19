import { describe, expect, it } from 'vitest'
import { TOOLS, hrefOf, relatedOf, toolById } from '../src/lib/tools'

const PLAN = ['color', 'palette', 'image-palette', 'gradient', 'contrast', 'color-blind', 'type-scale', 'font-pairs', 'brand-kit', 'color-scale', 'shadow', 'radius', 'favicon']

describe('tool registry', () => {
  it('matches the plan', () => {
    expect(TOOLS.map((t) => t.id)).toEqual(PLAN)
  })
  it('has page copy for every tool', () => {
    for (const t of TOOLS) {
      expect(t.steps.length).toBeGreaterThanOrEqual(3)
      expect(t.faqs.length).toBeGreaterThanOrEqual(4)
      expect(t.description.length).toBeGreaterThan(40)
      expect(t.related.every((id) => toolById(id))).toBe(true)
      expect(relatedOf(t).length).toBeGreaterThanOrEqual(4)
    }
  })
  it('builds hrefs', () => {
    expect(hrefOf('color')).toBe('/tools/design/color/')
  })
})
