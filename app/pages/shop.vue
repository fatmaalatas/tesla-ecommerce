<script setup lang="ts">
import type { Banner } from '~~/types'

useSeoMeta({ title: 'Mağaza', description: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.', ogTitle: 'Mağaza | VOLTA', ogDescription: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.' })
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const { fetchData } = useApi()
const { data: banners } = await useAsyncData('banners', () => fetchData<Banner[]>('/banners', { position: 'promo' }))
const { data, status, error, refresh, query, update, clear } = await useProducts('shop', () => ({}))
</script>

<template>
  <div class="container">
    <h1 class="page-title">Mağaza</h1>
    <p class="page-lead">Aracınız, eviniz ve günlük hayatınız için {{ data?.total ?? '' }} ürün.</p>
    <div v-if="banners?.length" class="banners"><NuxtLink v-for="b in banners" :key="b.id" :to="b.ctaLink ?? '/shop'" :style="{ backgroundImage: `url(${b.imageUrl})` }"><strong>{{ b.title }}</strong><span>{{ b.subtitle }}</span></NuxtLink></div>
    <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>

<style scoped>
.banners { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 24px; } .banners a { min-height: 170px; padding: 24px; border-radius: var(--radius); background-size: cover; background-position: right; color: #fff; text-decoration: none; display: grid; align-content: end; text-shadow: 0 1px 6px rgb(0 0 0 / 0.6); } .banners strong { font-size: 22px; } @media (max-width: 640px) { .banners { grid-template-columns: 1fr; } }
</style>
