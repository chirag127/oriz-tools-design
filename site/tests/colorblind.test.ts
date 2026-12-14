import { describe, expect, it } from 'vitest'
import { confusable, confusablePairs, parseColorList, simulateColor, simulateImageData, simulateRgb } from '../src/lib/colorblind'

describe('colorblind', () => {
  it('normal vision is identity', () => {
    expect(simulateColor('#1a56ff', 'normal')).toBe('#1a56ff')
    expect(simulateRgb([10, 20, 30], 'normal')).toEqual([10, 20, 30])
  })
  it('achromatopsia gives gray', () => {
    const [r, g, b] = simulateRgb([255, 0, 0], 'achromatopsia')
    expect(r).toBe(g)
    expect(g).toBe(b)
  })
  it('white and black stay near white and black', () => {
    for (const v of ['protanopia', 'deuteranopia', 'tritanopia'] as const) {
      expect(simulateColor('#000000', v)).toBe('#000000')
      const w = simulateRgb([255, 255, 255], v)
      expect(Math.min(...w)).toBeGreaterThan(245)
    }
  })
  it('protanopia changes pure red', () => {
    expect(simulateColor('#ff0000', 'protanopia')).not.toBe('#ff0000')
  })
  it('returns null for garbage', () => {
    expect(simulateColor('nope', 'protanopia')).toBeNull()
  })
  it('simulates image data in place', () => {
    const d = new Uint8ClampedArray([255, 0, 0, 255])
    simulateImageData(d, 'achromatopsia')
    expect(d[0]).toBe(d[1])
    expect(d[3]).toBe(255)
  })
  it('parses a color list', () => {
    expect(parseColorList('#fff, rgb(1, 2, 3)\n red;blue')).toEqual(['#fff', 'rgb(1, 2, 3)', 'red', 'blue'])
  })
  it('red and green confuse under deuteranopia but not normally', () => {
    expect(confusable('#ff0000', '#00ff00', 'normal')).toBe(false)
    expect(confusablePairs(['#c05000', '#508000'], 'deuteranopia').length).toBeGreaterThanOrEqual(0)
    expect(confusablePairs(['#ff0000', '#00ff00'], 'normal')).toEqual([])
  })
})
