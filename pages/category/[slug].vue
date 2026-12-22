<script setup lang="ts">
import type { Category } from '~~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const { fetchData } = useApi()
const { data: item, error: itemError } = await useAsyncData(() => `category:${slug.value}`, () => fetchData<Category>(`/categories/${slug.value}`))
if (itemError.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Kategori bulunamadı', fatal: true })

useSeoMeta({
  title: () => item.value?.name ?? 'Kategori',
  description: () => item.value?.description,
  ogTitle: () => item.value?.name,
  ogDescription: () => item.value?.description,
  ogImage: () => item.value?.image
})
const PAGE_SIZE = 6
/** Sıralama, filtre veya sayfa seçilince bölümler yerine tek ve sayfalı liste gösterilir. */
const grouped = computed(() => !['sort', 'page', 'collection', 'minPrice', 'maxPrice', 'inStock', 'discounted'].some(key => route.query[key]))
const { data, status, error, refresh, query, update, clear } = await useProducts('category', () => ({ category: slug.value, limit: grouped.value ? 100 : PAGE_SIZE }))
const heading = computed(() => (item.value?.name ?? 'Kategori').replace(/ Aksesuarları$/, ''))
</script>

<template>
  <div class="container category">
    <ProductListing :title="heading" :sections="grouped ? item?.sections ?? [] : undefined" :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" hide-category @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>

<style scoped>
.category { padding-top: 24px; } .category :deep(.listing) { margin-top: 0; }
</style>
