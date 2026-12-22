<script setup lang="ts">
import type { Collection } from '~~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const { fetchData } = useApi()
const { data: item, error: itemError } = await useAsyncData(() => `collection:${slug.value}`, () => fetchData<Collection>(`/collections/${slug.value}`))
if (itemError.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Seri bulunamadı', fatal: true })

useSeoMeta({
  title: () => item.value?.name ?? 'Seri',
  description: () => item.value?.description,
  ogTitle: () => item.value?.name,
  ogDescription: () => item.value?.description,
  ogImage: () => item.value?.bannerImage
})
const { data, status, error, refresh, query, update, clear } = await useProducts('collection', () => ({ collection: slug.value }))
</script>

<template>
  <div class="container">
    <BreadcrumbNav :items="[{ label: 'Shop', to: '/shop' }, { label: 'Seriler', to: '/collection' }, { label: item?.name ?? 'Seri' }]" />
    <div v-if="item" class="cover" :style="{ backgroundImage: `url(${item.bannerImage})` }" />
    <h1 class="page-title shop-title">{{ item?.name ?? 'Seri' }}</h1>
    <p class="page-lead">{{ item?.description }}</p>
    <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" hide-collection @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>

<style scoped>
.cover { height: clamp(180px, 26vw, 320px); border-radius: var(--radius); background-size: cover; background-position: center bottom; margin-bottom: 28px; }
</style>
