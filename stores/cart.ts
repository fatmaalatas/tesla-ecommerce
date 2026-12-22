import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Campaign, CartItem, CartItemOption, Product, ShippingMethodId } from '~~/types'
import { calculateTotals, cartItemId, mergeCarts } from '~/utils/cart'

const STORAGE_KEY = 'tesla-cart'
interface StoredCart { owner: string | null, items: CartItem[], campaign: Campaign | null }

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const campaign = ref<Campaign | null>(null)
  const shippingMethod = ref<ShippingMethodId>('standard')
  const isHydrated = ref(false)
  let owner: string | null = null

  const totalItems = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const totals = computed(() => calculateTotals(items.value, campaign.value, shippingMethod.value))

  function hydrate(): void {
    if (isHydrated.value || import.meta.server) return
    isHydrated.value = true
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as StoredCart | null
      if (saved && Array.isArray(saved.items)) {
        items.value = saved.items
        campaign.value = saved.campaign
        owner = saved.owner
      }
    } catch { /* Bozuk kayıt boş sepet sayılır. */ }
  }

  function persist(): void {
    if (import.meta.server) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ owner, items: items.value, campaign: campaign.value } satisfies StoredCart))
    if (owner) {
      useNuxtApp().$backend
        .saveCart(owner, { items: items.value, couponCode: campaign.value?.code ?? null })
        .catch(() => useUiStore().notify('Sepet hesabınıza kaydedilemedi.', 'error'))
    }
  }

  /** Girişte misafir sepetini hesaptakiyle birleştirir; çıkışta yerel sepeti temizler. */
  async function syncUser(uid: string | null): Promise<void> {
    hydrate()
    if (uid === null) {
      if (owner !== null) {
        owner = null
        items.value = []
        campaign.value = null
        persist()
      }
      return
    }
    try {
      const remote = await useNuxtApp().$backend.getCart(uid)
      const guestItems = owner === null ? items.value : []
      items.value = remote ? mergeCarts(remote.items, guestItems) : items.value
      owner = uid
      persist()
    } catch {
      useUiStore().notify('Hesabınızdaki sepet yüklenemedi.', 'error')
    }
  }

  function add(product: Product, quantity = 1, selectedOptions: CartItemOption[] = []): boolean {
    hydrate()
    const id = cartItemId(product.id, selectedOptions)
    const existing = items.value.find(i => i.id === id)
    const next = (existing?.quantity ?? 0) + quantity
    if (next > product.stockCount) return false
    if (existing) {
      existing.quantity = next
      existing.total = existing.price * next
    } else {
      const color = selectedOptions.find(o => o.name === 'Renk')?.value
      const colorIndex = product.options?.find(o => o.name === 'Renk')?.values.indexOf(color ?? '') ?? 0
      items.value.push({
        id, productId: product.id, product, quantity, selectedOptions,
        image: product.images[Math.max(0, colorIndex)] ?? '',
        price: product.price,
        total: product.price * quantity
      })
    }
    persist()
    return true
  }

  function updateQuantity(id: string, quantity: number): void {
    const item = items.value.find(i => i.id === id)
    if (!item) return
    if (quantity <= 0) return remove(id)
    item.quantity = Math.min(quantity, item.product.stockCount)
    item.total = item.price * item.quantity
    persist()
  }

  function remove(id: string): void {
    items.value = items.value.filter(i => i.id !== id)
    persist()
  }

  function setCampaign(value: Campaign | null): void {
    campaign.value = value
    persist()
  }

  function clear(): void {
    items.value = []
    campaign.value = null
    shippingMethod.value = 'standard'
    persist()
  }

  return { items, campaign, shippingMethod, isHydrated, totalItems, totals, hydrate, syncUser, add, updateQuantity, remove, setCampaign, clear }
})
