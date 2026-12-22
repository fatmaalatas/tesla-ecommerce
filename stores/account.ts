import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Address, Order, Review } from '~~/types'

/** Giriş yapan kullanıcının adres, sipariş ve yorumları */
export const useAccountStore = defineStore('account', () => {
  const addresses = ref<Address[]>([])
  const orders = ref<Order[]>([])
  const reviews = ref<Review[]>([])
  const isLoading = ref(false)
  const error = ref('')
  let loadedFor: string | null = null

  function uid(): string {
    const id = useAuthStore().user?.uid
    if (!id) throw new Error('Oturum gerekli')
    return id
  }

  async function load(force = false): Promise<void> {
    const id = uid()
    if (loadedFor === id && !force) return
    const { $backend } = useNuxtApp()
    isLoading.value = true
    error.value = ''
    try {
      const [a, o, r] = await Promise.all([$backend.list('addresses', id), $backend.list('orders', id), $backend.list('reviews', id)])
      addresses.value = a.sort((x, y) => Number(y.isDefault) - Number(x.isDefault))
      orders.value = o.sort((x, y) => y.createdAt.localeCompare(x.createdAt))
      reviews.value = r.sort((x, y) => y.createdAt.localeCompare(x.createdAt))
      loadedFor = id
    } catch {
      error.value = 'Hesap bilgileriniz yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.'
    } finally {
      isLoading.value = false
    }
  }

  async function saveAddress(address: Address): Promise<void> {
    const { $backend } = useNuxtApp()
    const isOnly = !addresses.value.some(a => a.id !== address.id)
    const next: Address = { ...address, userId: uid(), isDefault: address.isDefault || isOnly }
    if (next.isDefault) {
      const previous = addresses.value.filter(a => a.isDefault && a.id !== next.id)
      await Promise.all(previous.map(a => $backend.save('addresses', { ...a, isDefault: false })))
    }
    await $backend.save('addresses', next)
    await load(true)
  }

  async function removeAddress(id: string): Promise<void> {
    await useNuxtApp().$backend.remove('addresses', id)
    addresses.value = addresses.value.filter(a => a.id !== id)
  }

  async function addOrder(order: Order): Promise<void> {
    await useNuxtApp().$backend.save('orders', order)
    orders.value.unshift(order)
  }

  async function addReview(review: Review): Promise<void> {
    await useNuxtApp().$backend.save('reviews', review)
    reviews.value = [review, ...reviews.value.filter(r => r.id !== review.id)]
  }

  async function removeReview(id: string): Promise<void> {
    await useNuxtApp().$backend.remove('reviews', id)
    reviews.value = reviews.value.filter(r => r.id !== id)
  }

  function reset(): void {
    addresses.value = []
    orders.value = []
    reviews.value = []
    loadedFor = null
  }

  return { addresses, orders, reviews, isLoading, error, load, saveAddress, removeAddress, addOrder, addReview, removeReview, reset }
})
