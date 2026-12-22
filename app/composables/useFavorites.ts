import type { Product } from '~~/types'

export function useFavorites() {
  const store = useFavoritesStore()
  const toast = useToast()
  return {
    isFavorite: (id: string) => store.has(id),
    toggleFavorite: (product: Product) =>
      toast.success(store.toggle(product.id) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
  }
}
