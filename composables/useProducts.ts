import type { CatalogFilterParams, ProductListResponse } from '~~/types'

/**
 * Filtre, sıralama ve sayfa bilgisini adres çubuğundan okuyan ürün listesi.
 * Böylece bağlantı paylaşılabilir, geri tuşu çalışır ve ilk sayfa SSR ile gelir.
 */
export async function useProducts(key: string, base: () => CatalogFilterParams, endpoint = '/products') {
  const route = useRoute()
  const router = useRouter()
  const { fetchData } = useApi()

  const text = (name: string): string => {
    const value = route.query[name]
    return typeof value === 'string' ? value : ''
  }
  const query = computed(() => ({
    category: text('category'),
    collection: text('collection'),
    minPrice: text('minPrice'),
    maxPrice: text('maxPrice'),
    inStock: text('inStock'),
    discounted: text('discounted'),
    sort: text('sort') || 'popular',
    page: text('page') || '1'
  }))

  const cacheKey = computed(() => `${key}:${JSON.stringify([base(), query.value])}`)
  const { data, status, error, refresh } = await useAsyncData(cacheKey, () => {
    const filled = Object.fromEntries(Object.entries({ ...query.value, limit: 12, ...base() }).filter(([, v]) => v !== '' && v !== undefined))
    return fetchData<ProductListResponse>(endpoint, filled)
  })

  function update(changes: Record<string, string>): void {
    const next: Record<string, string> = { ...route.query as Record<string, string>, page: '1', ...changes }
    // Yeni filtre ilk sayfadan başlar; sayfa açıkça seçildiyse adreste kalır.
    if (!('page' in changes)) delete next.page
    void router.push({ query: Object.fromEntries(Object.entries(next).filter(([, v]) => v)) })
  }
  function clear(): void {
    void router.push({ query: route.query.q ? { q: route.query.q } : {} })
  }

  return { data, status, error, refresh, query, update, clear }
}
