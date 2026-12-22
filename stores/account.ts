import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Address, Appointment, Order, Review } from '~~/types'

/** Giriş yapan kullanıcının adres, sipariş, yorum ve randevuları */
export const useAccountStore = defineStore('account', () => {
  const addresses = ref<Address[]>([])
  const orders = ref<Order[]>([])
  const reviews = ref<Review[]>([])
  const appointments = ref<Appointment[]>([])
  const isLoading = ref(false)
  const error = ref('')
  let loadedFor: string | null = null

  const byTime = (x: Appointment, y: Appointment): number => `${y.date} ${y.time}`.localeCompare(`${x.date} ${x.time}`)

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
      const [a, o, r, p] = await Promise.all([$backend.list('addresses', id), $backend.list('orders', id), $backend.list('reviews', id), $backend.list('appointments', id)])
      addresses.value = a.sort((x, y) => Number(y.isDefault) - Number(x.isDefault))
      orders.value = o.sort((x, y) => y.createdAt.localeCompare(x.createdAt))
      reviews.value = r.sort((x, y) => y.createdAt.localeCompare(x.createdAt))
      appointments.value = p.sort(byTime)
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

  async function addAppointment(details: Omit<Appointment, 'id' | 'userId' | 'code' | 'createdAt'>): Promise<Appointment> {
    const appointment: Appointment = {
      ...details, id: crypto.randomUUID(), userId: uid(),
      code: `TS-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString()
    }
    await useNuxtApp().$backend.save('appointments', appointment)
    appointments.value = [appointment, ...appointments.value].sort(byTime)
    return appointment
  }

  async function removeAppointment(id: string): Promise<void> {
    await useNuxtApp().$backend.remove('appointments', id)
    appointments.value = appointments.value.filter(a => a.id !== id)
  }

  function reset(): void {
    appointments.value = []
    addresses.value = []
    orders.value = []
    reviews.value = []
    loadedFor = null
  }

  return { addresses, orders, reviews, appointments, isLoading, error, load, saveAddress, removeAddress, addOrder, addReview, removeReview, addAppointment, removeAppointment, reset }
})
