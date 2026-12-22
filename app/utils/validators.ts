/** Kural: geçerliyse boş metin, değilse hata mesajı döner. */
export type Rule = (value: string) => string

export const required = (label: string): Rule => value => value.trim() ? '' : `${label} zorunludur.`
export const minLength = (length: number, label: string): Rule => value =>
  value.trim().length >= length ? '' : `${label} en az ${length} karakter olmalıdır.`
export const email: Rule = value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Geçerli bir e-posta adresi girin.'
export const password: Rule = value =>
  value.length >= 8 && /\p{L}/u.test(value) && /\d/.test(value) ? '' : 'Parola en az 8 karakter olmalı, harf ve rakam içermelidir.'
export const phone: Rule = value => /^(\+?90|0)?5\d{9}$/.test(value.replace(/[\s()-]/g, '')) ? '' : '05XX XXX XX XX biçiminde bir cep telefonu girin.'
export const postalCode: Rule = value => /^\d{5}$/.test(value.trim()) ? '' : 'Posta kodu 5 haneli olmalıdır.'
export const cvc: Rule = value => /^\d{3,4}$/.test(value) ? '' : 'CVC 3 veya 4 haneli olmalıdır.'

/** Luhn denetimi */
export const cardNumber: Rule = (value) => {
  const digits = value.replace(/\s/g, '')
  if (!/^\d{16}$/.test(digits)) return 'Kart numarası 16 haneli olmalıdır.'
  const sum = [...digits].reverse().reduce((acc, ch, i) => {
    const n = Number(ch) * (i % 2 ? 2 : 1)
    return acc + (n > 9 ? n - 9 : n)
  }, 0)
  return sum % 10 === 0 ? '' : 'Kart numarası geçersiz.'
}

export const cardExpiry = (now: Date = new Date()): Rule => (value) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
  if (!match) return 'AA/YY biçiminde girin.'
  const firstInvalidDay = new Date(2000 + Number(match[2]), Number(match[1]), 1)
  return firstInvalidDay > now ? '' : 'Kartın süresi dolmuş.'
}
