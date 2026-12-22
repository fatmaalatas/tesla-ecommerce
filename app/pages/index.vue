<script setup lang="ts">
import type { Campaign, Category, Product } from '~~/types'
import { energySlides, vehicleSlides } from '~/data/homepage'

useSeoMeta({ title: 'Elektrikli araçlar, enerji ve aksesuar', description: 'VOLTA elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.', ogTitle: 'Elektrikli araçlar, enerji ve aksesuar | VOLTA', ogDescription: 'VOLTA elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.' })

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
    <HeroBanner title="Yol sessiz, manzara sizin." text="Nova; beş kişilik ferah kabini ve 565 km menziliyle her güne hazır." image="/images/vehicles/nova-blue.svg" :primary="{ label: 'Nova’yı tasarla', href: '/design/nova' }" :secondary="{ label: 'Modeli incele', href: '/models/nova' }" />
    <div class="container">
      <ErrorState v-if="error" message="Mağaza ürünleri yüklenemedi." @retry="refresh()" />
      <template v-else>
        <section v-if="data" class="tiles" aria-label="Kategoriler">
          <NuxtLink v-for="c in data.categories" :key="c.id" :to="`/category/${c.slug}`"><BaseImage :src="c.image" alt="" /><strong>{{ c.name }}</strong></NuxtLink>
        </section>
        <section class="section">
          <div class="section-head"><h2 class="section-title">Öne çıkan ürünler</h2><NuxtLink to="/shop" class="text-link">Mağazaya git</NuxtLink></div>
          <ProductGrid :products="data?.featured ?? []" :loading="status === 'pending' && !data" />
        </section>
      </template>
    </div>
    <section aria-label="Modeller"><CardCarousel :slides="vehicleSlides" /></section>
    <div v-if="data" class="container promos">
      <NuxtLink v-for="c in data.campaigns" :key="c.id" :to="`/campaigns/${c.slug}`"><h2>{{ c.title }}</h2><p>{{ c.description }}</p><span>Kod: {{ c.code }}</span></NuxtLink>
    </div>
    <section aria-label="Enerji"><CardCarousel :slides="energySlides" /></section>
  </div>
</template>

<style scoped>
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
.tiles a { color: inherit; text-decoration: none; display: grid; gap: 8px; text-align: center; } .tiles img { border-radius: var(--radius); }
.promos { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding-bottom: 40px; }
.promos a { background: var(--color-surface); border-radius: var(--radius); padding: 32px; color: inherit; text-decoration: none; display: grid; gap: 8px; } .promos span { font-weight: 600; color: var(--color-accent-hover); }
@media (max-width: 700px) { .promos { grid-template-columns: 1fr; } }
</style>
