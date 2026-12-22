import { describe, expect, it } from 'vitest'
import { cardExpiry, cardNumber, email, password, phone, postalCode } from '../app/utils/validators'

describe('doğrulama kuralları', () => {
  it.each([[email, 'a@b.co', 'a@b'], [phone, '0532 111 22 33', '0212 111 22 33'], [postalCode, '34000', '3400'],
    [password, 'deneme123', 'deneme'], [cardNumber, '4242 4242 4242 4242', '4242 4242 4242 4241']])('%o', (rule, good, bad) => {
    expect(rule(good)).toBe('')
    expect(rule(bad)).not.toBe('')
  })
  it('kart, son kullanma ayının sonuna kadar geçerlidir', () => {
    const rule = cardExpiry(new Date(2026, 11, 22))
    expect(rule('12/26')).toBe('')
    expect(rule('11/26')).not.toBe('')
    expect(rule('13/30')).not.toBe('')
  })
})
