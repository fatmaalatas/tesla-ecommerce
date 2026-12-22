import { describe, expect, it } from 'vitest'
import { calculateTotals, cartItemId, couponProblem, mergeCarts } from '../app/utils/cart'
import type { Campaign, CartItem, Product } from '../types'

const item = (id: string, price: number, quantity = 1, categoryId = 'apparel', stockCount = 10): CartItem => ({
  id, productId: id, quantity, price, total: price * quantity, image: '',
  product: { id, categoryId, stockCount, price } as Product
})
const campaign: Campaign = {
  id: 'c', title: 'C', slug: 'c', description: '', code: 'X', discountType: 'percentage', discountValue: 20,
  categoryId: 'apparel', startDate: '', endDate: '', isActive: true
}

describe('calculateTotals', () => {
  it('boş sepette her şey sıfırdır', () => {
    expect(calculateTotals([], null, 'standard')).toEqual({ subtotal: 0, discount: 0, shippingCost: 0, tax: 0, total: 0 })
  })
  it('10.000 TL altında kargo ekler, üstünde eklemez', () => {
    expect(calculateTotals([item('a', 9999)], null, 'standard').shippingCost).toBe(250)
    expect(calculateTotals([item('a', 10000)], null, 'standard').shippingCost).toBe(0)
    expect(calculateTotals([item('a', 10000)], null, 'express').shippingCost).toBe(490)
  })
  it('indirimi yalnızca uygun kategoriye uygular', () => {
    expect(calculateTotals([item('a', 1000), item('b', 5000, 1, 'parts')], campaign, 'pickup').discount).toBe(200)
  })
  it('sabit indirim uygun tutarı aşmaz', () => {
    expect(calculateTotals([item('a', 100)], { ...campaign, discountType: 'fixed', discountValue: 500 }, 'pickup').total).toBe(0)
  })
})

describe('kupon ve sepet birleştirme', () => {
  it('süresi dolmuş, uygunsuz ve alt sınırın altındaki kuponu reddeder', () => {
    expect(couponProblem([item('a', 100)], { ...campaign, isActive: false })).toMatch('süresi')
    expect(couponProblem([item('a', 100, 1, 'parts')], campaign)).toMatch('uygun ürün yok')
    expect(couponProblem([item('a', 100)], { ...campaign, minSpend: 500 })).toMatch('en az')
    expect(couponProblem([item('a', 100)], campaign)).toBeNull()
  })
  it('aynı satırları toplar ve stokla sınırlar', () => {
    const [merged] = mergeCarts([item('a', 10, 7)], [item('a', 10, 6)])
    expect(merged).toMatchObject({ quantity: 10, total: 100 })
  })
  it('seçenek sırası satır kimliğini değiştirmez', () => {
    const a = { name: 'Renk', value: 'Siyah' }
    const b = { name: 'Beden', value: 'M' }
    expect(cartItemId('p', [a, b])).toBe(cartItemId('p', [b, a]))
  })
})
