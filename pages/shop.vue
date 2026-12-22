<script setup lang="ts">
import type { Banner, Product } from '~~/types'

useSeoMeta({ title: 'Shop', description: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.', ogTitle: 'Tesla Shop', ogDescription: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.' })
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const { fetchData } = useApi()
const { data: rails } = await useAsyncData('shop-rails', async () => {
  const [banners, featured] = await Promise.all([fetchData<Banner[]>('/banners', { position: 'promo' }), fetchData<Product[]>('/products/featured')])
  return { banners, featured }
})
const { data, status, error, refresh, query, update, clear } = await useProducts('shop', () => ({}))
</script>

<template>
  <div>
    <HeroBanner overlay title="Duvar Tipi Şarj Ünitesi" text="Güne Dolu Bataryayla Başlayın" align="bottom" image="/images/hero-shop.webp" mobile-image="/images/hero-shop-mobile.webp" :primary="{ label: 'Şimdi Satın Al', href: '/product/duvar-tipi-sarj-unitesi' }" />
    <div class="container">
      <SnapRail label="Kategoriler" class="tiles"><OverlayCard v-for="c in catalog.categories" :key="c.id" :title="c.name" :image="c.image" :href="`/category/${c.slug}`" /></SnapRail>
      <ProductRail v-if="rails" title="Öne çıkanlar" :products="rails.featured" />
      <div v-if="rails?.banners.length" class="banners"><NuxtLink v-for="b in rails.banners" :key="b.id" :to="b.ctaLink ?? '/shop'" :style="{ backgroundImage: `linear-gradient(transparent 35%, rgb(0 0 0 / 0.6)), url(${b.imageUrl})` }"><strong>{{ b.title }}</strong><span>{{ b.subtitle }}</span></NuxtLink></div>
      <h2 class="section-title all">Tüm ürünler</h2>
      <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" @change="update" @clear="clear" @retry="refresh()" />
    </div>
  </div>
</template>

<style scoped>
.tiles { --item: clamp(200px, 22vw, 300px); margin-top: 16px; } .all { margin-top: 64px; }
.banners { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 64px; } .banners a { min-height: 320px; padding: 28px; border-radius: var(--radius); background-size: cover; background-position: right; color: #fff; text-decoration: none; display: grid; align-content: end; } .banners strong { font-size: 26px; font-weight: 500; } @media (max-width: 640px) { .banners { grid-template-columns: 1fr; } .banners a { min-height: 220px; } }
</style>
