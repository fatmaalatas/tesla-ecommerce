<script setup lang="ts">
import type { Campaign, Category, Product } from '~~/types'
import { energySlides, promoCards, vehicleSlides } from '~/data/homepage'

useSeoMeta({ title: 'Elektrikli araçlar, enerji ve aksesuar', description: 'Tesla elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.', ogTitle: 'Elektrikli araçlar, enerji ve aksesuar | Tesla', ogDescription: 'Tesla elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.' })

const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [featured, categories, campaigns] = await Promise.all([
    fetchData<Product[]>('/products/featured'), fetchData<Category[]>('/categories'), fetchData<Campaign[]>('/campaigns', { active: true })
  ])
  return { featured, categories: categories.filter(c => c.featured), campaigns: campaigns.slice(0, 2) }
})
</script>

<template>
  <div>
    <HeroBanner title="Model Y" image="/images/scenes/model-y.webp" mobile-image="/images/scenes/model-y-mobile.webp" :primary="{ label: 'Kendin Tasarla', href: '/design/model-y' }" :secondary="{ label: 'Test Sürüşü', href: '/drive' }" />
    <section class="band" aria-label="Modeller"><CardCarousel :slides="vehicleSlides" /></section>
    <section class="promos" aria-label="Keşfet">
      <article v-for="card in promoCards" :key="card.title">
        <div><h2>{{ card.title }}</h2><p>{{ card.text }}</p><BaseButton variant="secondary" :to="card.link.href">{{ card.link.label }}</BaseButton></div>
        <BaseImage :src="card.image" alt="" />
      </article>
    </section>
    <section class="band" aria-label="Enerji"><CardCarousel :slides="energySlides" /></section>
    <div class="container">
      <ErrorState v-if="error" message="Mağaza ürünleri yüklenemedi." @retry="refresh()" />
      <ProductGrid v-else-if="status === 'pending' && !data" :products="[]" loading />
      <template v-else-if="data">
        <ProductRail title="Tesla Shop'tan öne çıkanlar" :products="data.featured" to="/shop" />
        <section class="section">
          <h2 class="section-title">Kategoriler</h2>
          <SnapRail label="Kategoriler" class="tiles"><OverlayCard v-for="c in data.categories" :key="c.id" :title="c.name" :image="c.image" :href="`/category/${c.slug}`" /></SnapRail>
        </section>
        <section class="section offers">
          <NuxtLink v-for="c in data.campaigns" :key="c.id" :to="`/campaigns/${c.slug}`"><h2>{{ c.title }}</h2><p>{{ c.description }}</p><span>Kod: {{ c.code }}</span></NuxtLink>
        </section>
      </template>
    </div>
  </div>
</template>

<style scoped>
.band { padding-top: 48px; }
.promos { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 48px 48px 0; }
.promos article { display: grid; grid-template-columns: 2fr 1fr; min-height: 220px; border-radius: var(--radius); overflow: hidden; background: var(--color-surface); }
.promos article > div { padding: 32px 24px 32px 48px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; } .promos article .base-button { margin-top: auto; min-width: 180px; border-color: transparent; }
.promos article > img { height: 100%; min-height: 0; }
.promos h2 { font-size: 34px; line-height: 44px; font-weight: 500; letter-spacing: -0.02em; } .promos p { color: var(--color-muted); font-size: 20px; line-height: 28px; }
.tiles { --item: clamp(200px, 22vw, 300px); margin-top: 20px; }
.offers { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.offers a { background: var(--color-surface); border-radius: var(--radius); padding: 28px; color: inherit; text-decoration: none; display: grid; gap: 6px; } .offers h2 { font-size: 20px; } .offers span { font-weight: 500; }
@media (max-width: 860px) { .promos, .offers { grid-template-columns: minmax(0, 1fr); } .promos { padding: 32px 20px 0; } .promos article > div { padding: 28px 16px 28px 24px; } .promos h2 { font-size: 28px; line-height: 36px; } .promos p { font-size: 16px; line-height: 24px; } }
</style>
