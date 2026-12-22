import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Category, Collection } from '~~/types'

/** Her sayfada gereken, az değişen katalog bilgisi. Ürün listeleri sayfalarda useAsyncData ile çekilir. */
export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const collections = ref<Collection[]>([])

  async function load(): Promise<void> {
    if (categories.value.length && collections.value.length) return
    const { fetchData } = useApi()
    const [cats, cols] = await Promise.all([
      fetchData<Category[]>('/categories'),
      fetchData<Collection[]>('/collections')
    ])
    categories.value = cats
    collections.value = cols
  }

  const categoryName = (id: string): string => categories.value.find(c => c.id === id)?.name ?? 'Kategori'
  const collectionName = (id: string): string => collections.value.find(c => c.id === id)?.name ?? 'Seri'

  return { categories, collections, load, categoryName, collectionName }
})
