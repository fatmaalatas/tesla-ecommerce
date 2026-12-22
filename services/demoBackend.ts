import type { Review, User } from '~~/types'
import type { CartDocument, UserBackend, UserCollections } from './userBackend'

/**
 * Firebase yapılandırılmadığında kullanılan tarayıcı içi deneme modu.
 * Güvenli bir kimlik sistemi DEĞİLDİR; yalnızca proje anahtarsız da incelenebilsin diye vardır.
 */
interface DemoAccount { user: User, passwordHash: string }
interface DemoDatabase {
  session: string | null
  accounts: DemoAccount[]
  carts: Record<string, CartDocument>
  favorites: Record<string, string[]>
  addresses: UserCollections['addresses'][]
  orders: UserCollections['orders'][]
  reviews: Review[]
  appointments: UserCollections['appointments'][]
}

const KEY = 'tesla-demo-db'

export class BackendError extends Error {
  constructor(public readonly code: string) { super(code) }
}

function read(): DemoDatabase {
  const empty: DemoDatabase = { session: null, accounts: [], carts: {}, favorites: {}, addresses: [], orders: [], reviews: [], appointments: [] }
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<DemoDatabase> }
  } catch {
    return empty
  }
}

function mutate(change: (db: DemoDatabase) => void): void {
  const db = read()
  change(db)
  localStorage.setItem(KEY, JSON.stringify(db))
}

async function hash(password: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password))
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('')
}

export function createDemoBackend(): UserBackend {
  let notify: (user: User | null) => void = () => {}
  const current = (): User | null => {
    const db = read()
    return db.accounts.find(a => a.user.uid === db.session)?.user ?? null
  }

  return {
    isDemo: true,
    onAuthChange(callback) {
      notify = callback
      callback(current())
    },
    async register(name, email, password) {
      if (read().accounts.some(a => a.user.email === email)) throw new BackendError('auth/email-already-in-use')
      const user: User = { uid: crypto.randomUUID(), email, displayName: name, role: 'user', createdAt: new Date().toISOString() }
      const passwordHash = await hash(password)
      mutate((db) => { db.accounts.push({ user, passwordHash }); db.session = user.uid })
      notify(user)
    },
    async login(email, password) {
      const passwordHash = await hash(password)
      const account = read().accounts.find(a => a.user.email === email && a.passwordHash === passwordHash)
      if (!account) throw new BackendError('auth/invalid-credential')
      mutate((db) => { db.session = account.user.uid })
      notify(account.user)
    },
    async logout() {
      mutate((db) => { db.session = null })
      notify(null)
    },
    async resetPassword() { /* Demo modunda e-posta gönderilmez. */ },
    async updateProfile(user) {
      mutate((db) => { db.accounts = db.accounts.map(a => a.user.uid === user.uid ? { ...a, user } : a) })
    },
    async getCart(uid) { return read().carts[uid] ?? null },
    async saveCart(uid, cart) { mutate((db) => { db.carts[uid] = cart }) },
    async getFavorites(uid) { return read().favorites[uid] ?? null },
    async saveFavorites(uid, ids) { mutate((db) => { db.favorites[uid] = ids }) },
    async list<K extends keyof UserCollections>(name: K, uid: string) {
      return (read()[name] as UserCollections[K][]).filter(item => item.userId === uid)
    },
    async save(name, item) {
      mutate((db) => {
        const items = db[name] as typeof item[]
        const index = items.findIndex(i => i.id === item.id)
        if (index < 0) items.push(item)
        else items[index] = item
      })
    },
    async remove(name, id) {
      mutate((db) => {
        const items = db[name]
        const index = items.findIndex(i => i.id === id)
        if (index >= 0) items.splice(index, 1)
      })
    },
    async productReviews(productId) { return read().reviews.filter(r => r.productId === productId) }
  }
}
