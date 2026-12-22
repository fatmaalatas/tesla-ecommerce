import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product, Toast, ToastType } from '~~/types'

type Overlay = 'cart' | 'menu' | 'search' | 'login' | 'region' | null

export const useUiStore = defineStore('ui', () => {
  const overlay = ref<Overlay>(null)
  const quickViewProduct = ref<Product | null>(null)
  const toasts = ref<Toast[]>([])
  let nextId = 1

  function open(name: Exclude<Overlay, null>): void { overlay.value = name }
  function close(): void {
    overlay.value = null
    quickViewProduct.value = null
  }
  function preview(product: Product): void { quickViewProduct.value = product }

  function removeToast(id: number): void { toasts.value = toasts.value.filter(t => t.id !== id) }
  function notify(message: string, type: ToastType = 'success'): void {
    const id = nextId++
    toasts.value.push({ id, message, type })
    if (import.meta.client) setTimeout(() => removeToast(id), 4500)
  }

  return { overlay, quickViewProduct, toasts, open, close, preview, notify, removeToast }
})
