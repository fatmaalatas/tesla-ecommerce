<script setup lang="ts">
import type { ProductListResponse, Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

/** Geniş ekranda fotoğrafın hangi bölümü görünsün; yazılmayanlar ortalanır. */
const HERO_FOCUS: Record<string, string> = { 'cybertruck': 'center top', 'model-s': 'center top', 'roadster': 'center top', 'model-3': 'center bottom', 'megapack': 'center bottom' }
const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data, error, refresh } = await useAsyncData(`model:${slug}`, async () => {
  const vehicle = await fetchData<Vehicle>(`/vehicles/${slug}`)
  const filter = vehicle.kind === 'vehicle' ? { collection: slug } : { category: 'energy' }
  const products = await fetchData<ProductListResponse>('/products', { ...filter, limit: 8 })
  return { vehicle, products: products.items }
})
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
const vehicle = computed(() => data.value?.vehicle)
const isCar = computed(() => vehicle.value?.kind === 'vehicle')
const color = ref(vehicle.value?.colors[0] ?? 'white')
const primary = computed(() => isCar.value ? { label: 'Kendin tasarla', href: `/design/${slug}` } : { label: 'Enerji ürünleri', href: '/category/energy' })
const secondary = computed(() => isCar.value ? { label: 'Test sürüşü', href: '/drive' } : { label: 'Teklif iste', href: '/contact' })
const cards = computed(() => [
  { title: 'Evde şarj', text: 'Gece takın, sabah dolu çıkın', image: '/images/categories/charging.webp', href: '/category/charging' },
  isCar.value
    ? { title: 'Aksesuarlar', text: `${vehicle.value?.name} için tasarlandı`, image: `/images/collections/${slug}.webp`, href: `/collection/${slug}` }
    : { title: 'Enerji ürünleri', text: 'Depolama ve üretim', image: '/images/categories/energy.webp', href: '/category/energy' },
  { title: 'Şarj noktaları', text: 'Yolda size en yakın istasyon', image: '/images/scenes/model-3.webp', href: '/locations?type=charger' },
  { title: 'Kış hazırlığı', text: 'Soğuk havaya uygun ekipman', image: '/images/campaigns/kis-hazirligi.webp', href: '/campaigns/kis-hazirligi' },
  { title: 'Karşılaştırma', text: 'Modelleri yan yana görün', image: '/images/scenes/model-x.webp', href: '/compare' }
])
useSeoMeta({ title: () => vehicle.value?.name ?? 'Model', description: () => vehicle.value?.description, ogTitle: () => vehicle.value?.name, ogDescription: () => vehicle.value?.description, ogImage: () => vehicle.value?.sceneImage })
</script>

<template>
  <ErrorState v-if="error" @retry="refresh()" />
  <BaseSpinner v-else-if="!data || !vehicle" />
  <div v-else>
    <HeroBanner overlay :focus="HERO_FOCUS[slug]" :title="vehicle.name" :image="vehicle.sceneImage" :mobile-image="isCar ? `/images/scenes/${vehicle.slug}-mobile.webp` : undefined" :primary="primary" :secondary="secondary" />
    <nav class="subnav" :aria-label="`${vehicle.name} sayfası`">
      <strong>{{ vehicle.name }}</strong>
      <BaseButton :to="primary.href">{{ primary.label }}</BaseButton>
      <NuxtLink :to="secondary.href">{{ secondary.label }}</NuxtLink>
      <NuxtLink to="/compare" class="wide">Karşılaştır</NuxtLink>
    </nav>

    <section class="intro">
      <h2>{{ vehicle.name }} ile tanışın</h2>
      <p class="tagline">{{ vehicle.tagline }}</p>
      <p>{{ vehicle.description }}</p>
    </section>
    <div class="rail"><SnapRail :label="`${vehicle.name} hakkında`"><OverlayCard v-for="card in cards" :key="card.title" v-bind="card" /></SnapRail></div>

    <section v-if="isCar" class="explore">
      <h2>{{ vehicle.name }} modelini keşfedin</h2>
      <div class="tabs" role="group" aria-label="Renk seçimi"><button v-for="c in vehicle.colors" :key="c" type="button" :aria-pressed="c === color" @click="color = c">{{ COLOR_NAMES[c] ?? c }}</button></div>
      <NuxtLink to="/compare" class="compare">Modelleri karşılaştırın</NuxtLink>
      <div class="car"><BaseImage :src="vehicleImage(vehicle.slug, color)" :alt="`${COLOR_NAMES[color]} ${vehicle.name}`" /></div>
      <div class="facts">
        <strong>{{ vehicle.name }}</strong>
        <dl><div v-for="s in vehicle.specs.slice(0, 3)" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
      </div>
    </section>

    <section class="specs">
      <div><h2>Teknik özellikler</h2><p v-if="vehicle.basePrice">Başlangıç fiyatı {{ formatPrice(vehicle.basePrice) }}</p><div class="actions"><BaseButton :to="primary.href">{{ primary.label }}</BaseButton><BaseButton variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton></div></div>
      <dl><div v-for="s in vehicle.specs" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.value }}</dd></div></dl>
      <p class="form-note">Özellikler ve fiyatlar örnek veridir.</p>
    </section>
    <div v-if="data.products.length" class="container"><ProductRail :title="isCar ? `${vehicle.name} aksesuarları` : 'Enerji ürünleri'" :products="data.products" :to="isCar ? `/collection/${vehicle.slug}` : '/category/energy'" /></div>
  </div>
</template>

<style scoped>
/* Görsel geçilince üst menünün yerini modelin kendi çubuğu alır. */
.subnav { position: sticky; top: 0; z-index: 51; height: var(--nav-height); display: flex; align-items: center; gap: 22px; padding: 0 20px; background: var(--color-surface); font-size: 12px; }
.subnav strong { margin-right: auto; font-size: 14px; font-weight: 500; } .subnav a:not(.base-button) { color: var(--color-text-secondary); text-decoration: none; font-weight: 500; } .subnav .base-button { min-height: 32px; padding: 0 12px; font-size: 12px; }
h2 { font-size: clamp(30px, 3.4vw, 48px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.17; }
.intro { text-align: center; padding: 80px 24px 40px; } .intro p { max-width: 720px; margin: 4px auto 0; font-size: 20px; line-height: 28px; color: var(--color-muted); }
.intro .tagline { font-size: clamp(20px, 2vw, 28px); line-height: 1.3; font-weight: 500; color: var(--color-ink); }
dt { color: var(--color-muted); font-size: 14px; line-height: 20px; }
.rail { padding: 0 0 0 clamp(16px, 11vw, 168px); }
/* Araç, Tesla'daki gibi beyazdan griye yumuşak geçen bir zeminde durur. */
.explore { text-align: center; margin-top: 96px; padding: 0 24px 48px; background: linear-gradient(#fff 60px, #f1f1f1 210px, #e6e6e6 46%, #f2f2f2 72%, #fff 94%); }
.tabs { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin: 28px 0 12px; padding: 4px; border-radius: var(--radius); background: rgb(0 0 0 / 0.06); }
.tabs button { min-width: clamp(96px, 11vw, 150px); height: 44px; padding: 0 16px; border: 0; border-radius: var(--radius-sm); background: none; font-weight: 500; font-size: 17px; color: var(--color-muted); } .tabs [aria-pressed='true'] { background: #fff; color: var(--color-ink); box-shadow: 0 1px 4px rgb(0 0 0 / 0.14); }
.compare { display: table; margin: 0 auto; font-size: 14px; font-weight: 500; color: var(--color-muted); text-underline-offset: 4px; }
.car { max-width: 860px; aspect-ratio: 15 / 8; margin: 12px auto 0; }
.facts { max-width: 1020px; margin: 8px auto 0; display: flex; align-items: center; justify-content: space-between; gap: 32px; text-align: left; } .facts strong { font-size: clamp(30px, 3.4vw, 48px); line-height: 1.17; font-weight: 500; letter-spacing: -0.02em; }
.facts dl { display: flex; } .facts dl div { display: grid; padding: 0 32px; border-left: 1px solid var(--color-border); } .facts dl div:first-child { border: 0; } .facts dl div:last-child { padding-right: 0; }
.facts dd { font-size: clamp(22px, 2.4vw, 34px); line-height: 1.3; font-weight: 500; letter-spacing: -0.02em; white-space: nowrap; }
.specs { display: grid; grid-template-columns: 1fr 1.4fr; gap: 56px; padding: 72px clamp(20px, 11vw, 168px); background: var(--color-surface); } .specs p { margin: 8px 0 24px; color: var(--color-muted); } .specs p:not(.form-note) { font-size: 20px; line-height: 28px; }
.specs dl div { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--color-border); } .specs dt { font-size: 17px; } .specs dd { font-size: 17px; font-weight: 500; }
@media (max-width: 760px) {
  .specs { grid-template-columns: minmax(0, 1fr); gap: 32px; } .subnav .wide { display: none; } .tabs button { min-width: 72px; padding: 0 12px; font-size: 14px; } .intro p { font-size: 17px; line-height: 26px; }
  .facts { flex-direction: column; gap: 16px; text-align: center; } .facts dl div { padding: 0 16px; } .facts dl div:last-child { padding-right: 16px; }
}
</style>
