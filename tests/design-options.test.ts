import { describe, expect, it } from 'vitest'
import { entryPrice, trimTotal, trimsOf } from '../data/designOptions'

describe('tasarım seçenekleri', () => {
  it('Model Y sürümlerinin toplamı bilinen fiyatlarla aynıdır', () => {
    const trims = trimsOf('model-y')
    const total = Object.fromEntries(trims.map(t => [t.id, trimTotal(3229332, trims, t)]))
    expect(Math.round(entryPrice(3229332, trims))).toBe(1695000)
    expect(total).toEqual({ 'base': 3229332, 'premium-rwd': 3906000, 'premium-awd': 4620000, 'performance': 4966500 })
  })
  it('giriş sürümü katalog fiyatından sapmaz', () => {
    for (const [slug, price] of [['model-3', 2190000], ['model-s', 5490000], ['cybertruck', 6490000]] as const) {
      const trims = trimsOf(slug)
      expect(trims[0] && trimTotal(price, trims, trims[0])).toBe(price)
    }
  })
})
