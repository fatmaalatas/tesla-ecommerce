import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product, CartItem, CartItemOption } from '~~/types'

const CART_STORAGE_KEY = 'tesla_ecommerce_cart'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>([])

  // Initialize from localStorage if on client
  if (import.meta.client) {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY)
      if (savedCart) {
        const parsed = JSON.parse(savedCart)
        if (Array.isArray(parsed)) {
          items.value = parsed
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }

  // Persistence helper
  function saveCart() {
    if (import.meta.client) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items.value))
      } catch {
        // Ignore storage write errors
      }
    }
  }

  // Getters / Computed
  const totalItems = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const shippingCost = computed(() => {
    // 10.000 TL ve üzeri alışverişlerde kargo ücretsiz, sepet boşsa 0
    if (subtotal.value === 0 || subtotal.value >= 10000) {
      return 0
    }
    return 250
  })

  const totalPrice = computed(() => {
    return subtotal.value + shippingCost.value
  })

  // Helper to generate unique cart item ID considering options
  function getCartItemId(productId: string, selectedOptions?: CartItemOption[]): string {
    if (!selectedOptions || selectedOptions.length === 0) {
      return productId
    }
    const sorted = [...selectedOptions].sort((a, b) => a.name.localeCompare(b.name))
    const optsKey = sorted.map(o => `${o.name}=${o.value}`).join('&')
    return `${productId}__${optsKey}`
  }

  // Actions
  function addToCart(product: Product, quantity = 1, selectedOptions?: CartItemOption[]) {
    const cartItemId = getCartItemId(product.id, selectedOptions)
    const existingIndex = items.value.findIndex(item => item.id === cartItemId)

    const effectivePrice = product.price

    if (existingIndex > -1) {
      const existing = items.value[existingIndex]
      if (existing) {
        existing.quantity += quantity
        existing.total = existing.price * existing.quantity
      }
    } else {
      const newItem: CartItem = {
        id: cartItemId,
        productId: product.id,
        product,
        quantity,
        selectedOptions,
        price: effectivePrice,
        total: effectivePrice * quantity,
      }
      items.value.push(newItem)
    }

    saveCart()
  }

  function removeFromCart(cartItemId: string) {
    items.value = items.value.filter(item => item.id !== cartItemId)
    saveCart()
  }

  function updateQuantity(cartItemId: string, quantity: number) {
    const item = items.value.find(i => i.id === cartItemId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(cartItemId)
      } else {
        item.quantity = quantity
        item.total = item.price * item.quantity
        saveCart()
      }
    }
  }

  function clearCart() {
    items.value = []
    saveCart()
  }

  return {
    items,
    totalItems,
    subtotal,
    shippingCost,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
})
