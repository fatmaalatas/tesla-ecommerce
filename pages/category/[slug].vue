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
const { data, status, error, refresh, query, update, clear } = await useProducts('category', () => ({ category: slug.value }))
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Shop', to: '/shop' }, { label: item?.name ?? 'Kategori' }]" />
    <h1 class="page-title shop-title">{{ item?.name ?? 'Kategori' }}</h1>
    <p class="page-lead">{{ item?.description }}</p>
    <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" hide-category @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>
