import type { Address, Appointment, CartItem, Order, Review, User } from '~~/types'

export interface CartDocument {
  items: CartItem[]
  couponCode: string | null
}

/** Kullanıcıya ait listelerin koleksiyon adları ve kayıt tipleri */
export interface UserCollections {
  addresses: Address
  orders: Order
  reviews: Review
  appointments: Appointment
}

/**
 * Kullanıcıya özel veriye erişimin tek kapısı.
 * İki uygulaması vardır: firebaseBackend (asıl) ve demoBackend (.env boşken yerel deneme).
 */
export interface UserBackend {
  readonly isDemo: boolean
  onAuthChange(callback: (user: User | null) => void): void
  register(name: string, email: string, password: string): Promise<void>
  login(email: string, password: string): Promise<void>
  logout(): Promise<void>
  resetPassword(email: string): Promise<void>
  updateProfile(user: User): Promise<void>
  getCart(uid: string): Promise<CartDocument | null>
  saveCart(uid: string, cart: CartDocument): Promise<void>
  getFavorites(uid: string): Promise<string[] | null>
  saveFavorites(uid: string, productIds: string[]): Promise<void>
  list<K extends keyof UserCollections>(name: K, uid: string): Promise<UserCollections[K][]>
  save<K extends keyof UserCollections>(name: K, item: UserCollections[K]): Promise<void>
  remove(name: keyof UserCollections, id: string): Promise<void>
  productReviews(productId: string): Promise<Review[]>
}
