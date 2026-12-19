import { describe, expect, it } from 'vitest'
import { blobRadiusCss, radiusCss, shadowCss, smoothShadow } from '../src/lib/csstools'
import { buildIco, pngFileName, readIcoDirectory, webManifest } from '../src/lib/favicon'
import { cleanToken, colorScale, scaleTokens } from '../src/lib/scale'

describe('radius', () => {
  const c = (a: number, b: number, d: number, e: number) => ({ topLeft: a, topRight: b, bottomRight: d, bottomLeft: e })
  it('shortens shorthand', () => {
    expect(radiusCss(c(8, 8, 8, 8), 'px')).toBe('8px')
    expect(radiusCss(c(8, 4, 8, 4), 'px')).toBe('8px 4px')
    expect(radiusCss(c(8, 4, 2, 4), 'rem')).toBe('8rem 4rem 2rem')
    expect(radiusCss(c(0, 1, 2, 3), '%')).toBe('0 1% 2% 3%')
  })
  it('blob uses slash form', () => {
    expect(blobRadiusCss(c(50, 50, 50, 50), c(50, 50, 50, 50))).toBe('50%')
    expect(blobRadiusCss(c(60, 40, 60, 40), c(50, 50, 50, 50))).toBe('60% 40% / 50%')
  })
})

describe('shadow', () => {
  it('builds smooth layers', () => {
    const l = smoothShadow(3, 24, 0.3, '#000000')
    expect(l).toHaveLength(3)
    expect(l[2]?.y).toBe(24)
    expect(l[2]?.blur).toBe(48)
    expect(l[0]?.y).toBe(6)
  })
  it('formats css', () => {
    expect(shadowCss([])).toBe('none')
    expect(shadowCss([{ x: 0, y: 2, blur: 4, spread: 0, color: '#ff0000', alpha: 0.5, inset: true }])).toBe(
      'inset 0px 2px 4px 0px rgb(255 0 0 / 0.5)',
    )
  })
})

describe('color scale', () => {
  it('has 11 steps light to dark', () => {
    const s = colorScale('#2563eb')
    expect(s.map((x) => x.step)).toEqual([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950])
    expect(s.every((x) => /^#[0-9a-f]{6}$/.test(x.hex))).toBe(true)
  })
  it('rejects bad input', () => expect(colorScale('nope')).toEqual([]))
  it('exports tokens', () => {
    const s = colorScale('#2563eb')
    expect(cleanToken(' My Brand! ')).toBe('my-brand')
    expect(scaleTokens(s, 'brand', 'tailwind')).toContain('--color-brand-500:')
    expect(scaleTokens(s, 'brand', 'css')).toContain('--brand-50:')
    expect(Object.keys(JSON.parse(scaleTokens(s, 'brand', 'json')).brand)).toHaveLength(11)
  })
})

describe('favicon', () => {
  it('round-trips an ICO directory', () => {
    const ico = buildIco([
      { size: 16, data: new Uint8Array(10) },
      { size: 256, data: new Uint8Array(5) },
    ])
    const d = readIcoDirectory(ico)
    expect(d).toEqual([
      { width: 16, height: 16, bytes: 10, offset: 38 },
      { width: 256, height: 256, bytes: 5, offset: 48 },
    ])
    expect(ico.length).toBe(53)
  })
  it('names files and writes a manifest', () => {
    expect(pngFileName(180)).toBe('apple-touch-icon.png')
    expect(pngFileName(512)).toBe('icon-512.png')
    expect(pngFileName(32)).toBe('favicon-32.png')
    expect(JSON.parse(webManifest('Example site', '#000000', '#ffffff')).short_name).toBe('Example site')
  })
})
