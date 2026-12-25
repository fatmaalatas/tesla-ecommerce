import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { SMALL_IMAGES } from '../utils/smallImages'

const css = readFileSync('assets/css/main.css', 'utf8')

/** main.css içindeki bir tema bloğunun `--ad: #RRGGBB` değişkenlerini okur. */
function tokens(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`)
  const block = css.slice(start, css.indexOf('}', start))
  return Object.fromEntries([...block.matchAll(/--color-([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(m => [m[1], m[2]]))
}
function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
/** WCAG kontrast oranı; normal yazı için en az 4,5 gerekir. */
function contrast(a = '', b = ''): number {
  const [low = 0, high = 0] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

const light = tokens(':root, .always-light')
const themes = { açık: light, karanlık: { ...light, ...tokens("html[data-theme='dark']") } }

describe.each(Object.entries(themes))('%s tema', (_, color) => {
  it('yazılar zemin ve kart üzerinde okunur', () => {
    for (const text of ['ink', 'text-secondary', 'muted', 'link']) {
      for (const back of ['white', 'surface', 'card']) expect(contrast(color[text], color[back]), `${text}/${back}`).toBeGreaterThanOrEqual(4.5)
    }
  })
  it('durum etiketleri okunur', () => {
    for (const name of ['danger', 'success']) expect(contrast(color[name], color[`${name}-soft`]), name).toBeGreaterThanOrEqual(4.5)
  })
})

describe('küçük görseller', () => {
  it('listedeki her görselin iki boyutu da klasörde vardır', () => {
    const missing = Object.keys(SMALL_IMAGES).flatMap(src => [src, src.replace('.webp', '-small.webp')]).filter(src => !existsSync(`public${src}`))
    expect(missing).toEqual([])
  })
})
