/**
 * Asıl Firebase kodunu ve firestore.rules dosyasını yerel emülatörde sınar.
 * Çalıştırma: npm run test:rules (Java gerekir, gerçek anahtar gerekmez)
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { createFirebaseBackend } from '../services/firebaseBackend'
import type { Address, Appointment, Order, Review, User } from '../types'

const backend = createFirebaseBackend({ apiKey: 'demo', projectId: 'demo-tesla' }, true)
let user: User | null = null
const until = async (check: () => boolean): Promise<void> => {
  for (let i = 0; i < 100 && !check(); i++) await new Promise(r => setTimeout(r, 50))
  expect(check()).toBe(true)
}
const stamp = Date.now()
const mail = (name: string): string => `${name}-${stamp}@example.test`
const PASSWORD = 'deneme1234'
let alice = ''

const order = (userId: string): Order => ({ id: `o-${stamp}`, userId, orderNumber: 'T-1', items: [], total: 10 } as unknown as Order)
const appointment = (userId: string, id = `r-${stamp}`): Appointment => ({
  id, userId, code: 'TS-1', vehicleName: 'Model 3', storeName: 'M', storeAddress: 'A', date: '2027-01-05', time: '10:00',
  fullName: 'A', email: 'a@example.test', phone: '05550000000', createdAt: ''
})
const review = (userId: string, rating = 5): Review => ({
  id: `${userId}_p001`, productId: 'p001', userId, userName: 'A', rating, title: 'T', comment: 'C', verifiedPurchase: false, createdAt: ''
})

beforeAll(async () => {
  backend.onAuthChange((next) => { user = next })
  await backend.register('Ayça', mail('a'), PASSWORD)
  await until(() => user !== null)
  alice = user!.uid
})

describe('oturum', () => {
  it('giriş bittiğinde kullanıcı hazırdır ve bir kez bildirilir', async () => {
    await backend.logout()
    await until(() => user === null)
    let count = 0
    backend.onAuthChange((next) => { user = next; if (next) count++ })
    await until(() => user === null)
    await new Promise(r => setTimeout(r, 200))
    await backend.login(mail('a'), PASSWORD)
    expect((user as User | null)?.displayName).toBe('Ayça')
    await new Promise(r => setTimeout(r, 300))
    expect(count).toBe(1)
  })
  it('yanlış parola reddedilir', async () => {
    await expect(backend.login(mail('a'), 'yanlis1234')).rejects.toThrow()
  })
})

describe('kendi verisi', () => {
  it('sepet, favori, adres, sipariş ve yorum yazıp okur', async () => {
    await backend.saveCart(alice, { items: [], couponCode: 'X' })
    await backend.saveFavorites(alice, ['p001'])
    await backend.save('addresses', { id: `ad-${stamp}`, userId: alice, title: 'Ev' } as Address)
    await backend.save('orders', order(alice))
    await backend.save('reviews', review(alice))
    expect((await backend.getCart(alice))?.couponCode).toBe('X')
    expect(await backend.getFavorites(alice)).toEqual(['p001'])
    expect(await backend.list('addresses', alice)).toHaveLength(1)
    expect(await backend.list('orders', alice)).toHaveLength(1)
  })
  it('randevu oluşturur ve iptal eder, ama değiştiremez', async () => {
    await backend.save('appointments', appointment(alice))
    await backend.save('appointments', appointment(alice, `r2-${stamp}`))
    await expect(backend.save('appointments', { ...appointment(alice), time: '11:15' })).rejects.toThrow()
    await backend.remove('appointments', `r2-${stamp}`)
    expect(await backend.list('appointments', alice)).toHaveLength(1)
  })
  it('kendi rolünü yükseltemez', async () => {
    await expect(backend.updateProfile({ ...user!, role: 'admin' })).rejects.toThrow()
  })
  it('verilmiş siparişi değiştiremez, geçersiz puan yazamaz', async () => {
    await expect(backend.save('orders', { ...order(alice), total: 1 })).rejects.toThrow()
    await expect(backend.save('reviews', review(alice, 9))).rejects.toThrow()
  })
})

describe('başkasının verisi', () => {
  it('okunamaz ve yazılamaz; yorumlar herkese açıktır', async () => {
    await backend.logout()
    await until(() => user === null)
    expect((await backend.productReviews('p001')).some(r => r.userId === alice)).toBe(true)
    await expect(backend.getCart(alice)).rejects.toThrow()

    await backend.register('Bora', mail('b'), PASSWORD)
    await until(() => user !== null && user.uid !== alice)
    await expect(backend.getCart(alice)).rejects.toThrow()
    await expect(backend.list('orders', alice)).rejects.toThrow()
    await expect(backend.list('addresses', alice)).rejects.toThrow()
    await expect(backend.save('orders', { ...order(alice), id: `x-${stamp}` })).rejects.toThrow()
    await expect(backend.remove('reviews', `${alice}_p001`)).rejects.toThrow()
    await expect(backend.list('appointments', alice)).rejects.toThrow()
    await expect(backend.remove('appointments', `r-${stamp}`)).rejects.toThrow()
    await expect(backend.save('appointments', appointment(alice, `r3-${stamp}`))).rejects.toThrow()
  })
})
