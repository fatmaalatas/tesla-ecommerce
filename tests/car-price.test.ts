import { describe, expect, it } from 'vitest'
import { FUEL_DEFAULTS, fuelSaving, netPrice, quoteCar } from '../utils/carPrice'

describe('araç fiyatı', () => {
  it('Model Y giriş sürümünde vergileri ve toplamı hesaplar', () => {
    const quote = quoteCar(1695000 + 36200, 0.55)
    expect(Math.round(quote.exciseTax)).toBe(954910)
    expect(Math.round(quote.vat)).toBe(538222)
    expect(Math.round(quote.total)).toBe(3229332)
  })
  it('dört çeker sürümde yüksek vergi oranını kullanır', () => {
    expect(Math.round(quoteCar(2360000, 0.75).total)).toBe(4966500)
  })
  it('vergili fiyattan vergisiz fiyata döner', () => {
    expect(Math.round(netPrice(3229332, 0.55))).toBe(1731200)
  })
  it('beş yıllık yakıt tasarrufunu yuvarlar ve eksiye düşürmez', () => {
    expect(fuelSaving(FUEL_DEFAULTS)).toBe(326500)
    expect(fuelSaving({ ...FUEL_DEFAULTS, fuelPrice: 0 })).toBe(0)
  })
})
