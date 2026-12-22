<script setup lang="ts">
import type { Banner, Product } from '~~/types'

useSeoMeta({ title: 'Mağaza', description: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.', ogTitle: 'Tesla Shop', ogDescription: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('shop', async () => {
  const [banners, bestsellers] = await Promise.all([fetchData<Banner[]>('/banners'), fetchData<Product[]>('/products/featured')])
  return { hero: banners.filter(b => b.position === 'hero'), bands: banners.filter(b => b.position === 'promo'), bestsellers }
})
const slides = computed(() => (data.value?.hero ?? []).map(b => ({
  src: b.imageUrl, mobile: b.mobileImageUrl, title: b.title, text: b.subtitle, primary: { label: b.ctaText ?? 'Şimdi Satın Al', href: b.ctaLink ?? '/shop' }
})))
</script>

<template>
  <div>
    <div v-if="error" class="container"><ErrorState @retry="refresh()" /></div>
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <template v-else-if="data && slides[0]">
      <HeroBanner overlay class="shop-hero" align="bottom" :title="slides[0].title" :text="slides[0].text" :image="slides[0].src" :mobile-image="slides[0].mobile" :primary="slides[0].primary" :more="slides.slice(1)" />
      <ProductRail plain title="En Çok Satanlar" :products="data.bestsellers" />
      <ShopBand v-for="band in data.bands" :key="band.id" :banner="band" />
    </template>
  </div>
</template>

<style scoped>
.section { margin: 0; padding: 42px 20px 64px; --item: clamp(250px, 29.3vw, 422px); }
.section :deep(.section-title) { font-size: 28px; line-height: 36px; } .section :deep(.section-head) { margin-bottom: 32px; }
.shop-hero :deep(.cta .base-button) { width: min(283px, 100%); border-color: transparent; background: #fff; color: var(--color-ink); }
@media (max-width: 640px) { .shop-hero :deep(.cta .base-button) { width: 100%; } }
</style>
