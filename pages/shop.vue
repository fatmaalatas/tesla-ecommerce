<script setup lang="ts">
import type { Banner, Product } from '~~/types'

useSeoMeta({ title: 'Mağaza', description: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.', ogTitle: 'Tesla Shop', ogDescription: 'Araç aksesuarları, şarj ekipmanları, giyim ve enerji ürünleri.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('shop', async () => {
  const [banners, bestsellers] = await Promise.all([fetchData<Banner[]>('/banners'), fetchData<Product[]>('/products/featured')])
  return { hero: banners.filter(b => b.position === 'hero'), bands: banners.filter(b => b.position === 'promo'), bestsellers: bestsellers.slice(0, 4) }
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
.section :deep(.track) { gap: 24px; } .section :deep(.badges) { display: none; } .section :deep(.title) { margin-top: 16px; font-size: 17px; font-weight: 500; line-height: 24px; }
/* Ölçüler Tesla mağazasının kapağından okundu; oklar yerine yalnızca noktalar vardır. */
.shop-hero :deep(.arrow) { display: none; } .shop-hero :deep(.copy) { padding-bottom: 94px; } .shop-hero :deep(h1) { font-size: 40px; font-weight: 600; line-height: 48px; letter-spacing: -0.01em; } .shop-hero :deep(p) { margin-top: 12px; font-size: 24px; line-height: 28px; letter-spacing: -0.02em; }
.shop-hero :deep(.cta) { margin-top: 32px; } .shop-hero :deep(.cta .base-button) { flex: 0 1 283px; border-color: transparent; background: #f4f4f4; color: var(--color-text-secondary); } .shop-hero :deep(.cta .base-button:hover) { background: #fff; }
.shop-hero :deep(.dots) { bottom: 46px; } .shop-hero :deep(.dots button) { width: 16px; background: radial-gradient(circle, rgb(255 255 255 / 0.45) 4px, transparent 5px); } .shop-hero :deep(.dots [aria-current='true']) { background: radial-gradient(circle, #fff 4px, transparent 5px); }
.shop-band:last-child { height: 100svh; }
@media (max-width: 640px) { .shop-band:last-child { height: 600px; } .shop-hero :deep(.cta .base-button) { flex-basis: 100%; } }
</style>
