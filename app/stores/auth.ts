import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { User } from '~~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isReady = ref(false)
  const isLoggedIn = computed(() => user.value !== null)
  let pending: Promise<void> | null = null

  /** İlk oturum durumu belli olunca çözülür; middleware'ler bunu bekler. */
  function ready(): Promise<void> {
    if (import.meta.server) return Promise.resolve()
    const { $backend } = useNuxtApp()
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    const account = useAccountStore()
    pending ??= new Promise((resolve) => {
      $backend.onAuthChange((next) => {
        user.value = next
        isReady.value = true
        account.reset()
        void cart.syncUser(next?.uid ?? null)
        void favorites.syncUser(next?.uid ?? null)
        resolve()
      })
    })
    return pending
  }

  async function login(email: string, password: string): Promise<void> {
    await useNuxtApp().$backend.login(email.trim().toLowerCase(), password)
  }
  async function register(name: string, email: string, password: string): Promise<void> {
    await useNuxtApp().$backend.register(name.trim(), email.trim().toLowerCase(), password)
  }
  async function logout(): Promise<void> { await useNuxtApp().$backend.logout() }
  async function resetPassword(email: string): Promise<void> {
    await useNuxtApp().$backend.resetPassword(email.trim().toLowerCase())
  }
  async function updateProfile(changes: Pick<User, 'displayName' | 'phoneNumber'>): Promise<void> {
    if (!user.value) return
    const next: User = { ...user.value, ...changes, updatedAt: new Date().toISOString() }
    await useNuxtApp().$backend.updateProfile(next)
    user.value = next
  }

  return { user, isReady, isLoggedIn, ready, login, register, logout, resetPassword, updateProfile }
})
