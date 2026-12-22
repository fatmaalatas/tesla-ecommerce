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
    <HeroBanner title="Model Y" text="Beş kişilik kabin, 565 km menzil" image="/images/hero-model-y.webp" mobile-image="/images/hero-model-y-mobile.webp" :primary="{ label: 'Kendin tasarla', href: '/design/model-y' }" :secondary="{ label: 'Test sürüşü', href: '/drive' }" />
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
        <ProductRail title="Mağazadan öne çıkanlar" :products="data.featured" to="/shop" />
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
.band { padding-top: 24px; }
.promos { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 32px 48px; }
.promos article { display: grid; grid-template-columns: 3fr 2fr; min-height: 240px; border-radius: var(--radius); overflow: hidden; background: var(--color-surface); }
.promos article > div { padding: 32px; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; } .promos article .base-button { margin-top: auto; }
.promos article > img { height: 100%; min-height: 0; }
.promos h2 { font-size: 26px; font-weight: 600; } .promos p { color: var(--color-text-secondary); font-size: 14px; }
.tiles { --item: clamp(200px, 22vw, 300px); margin-top: 20px; }
.offers { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.offers a { background: var(--color-surface); border-radius: var(--radius); padding: 28px; color: inherit; text-decoration: none; display: grid; gap: 6px; } .offers h2 { font-size: 20px; } .offers span { font-weight: 600; }
@media (max-width: 860px) { .promos, .offers { grid-template-columns: minmax(0, 1fr); } .promos { padding: 24px 20px; } }
</style>
