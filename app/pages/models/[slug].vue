<script setup lang="ts">
import type { ProductListResponse, Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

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
  { title: 'Evde şarj', text: 'Gece takın, sabah dolu çıkın', image: '/images/categories/charging.svg', href: '/category/charging' },
  isCar.value
    ? { title: 'Aksesuarlar', text: `${vehicle.value?.name} için tasarlandı`, image: `/images/collections/${slug}.svg`, href: `/collection/${slug}` }
    : { title: 'Enerji ürünleri', text: 'Depolama ve üretim', image: '/images/categories/energy.svg', href: '/category/energy' },
  { title: 'Şarj noktaları', text: 'Yolda size en yakın istasyon', image: '/images/scenes/model-3.svg', href: '/locations?type=charger' },
  { title: 'Kış hazırlığı', text: 'Soğuk havaya uygun ekipman', image: '/images/campaigns/kis-hazirligi.svg', href: '/campaigns/kis-hazirligi' },
  { title: 'Karşılaştırma', text: 'Modelleri yan yana görün', image: '/images/scenes/model-x.svg', href: '/compare' }
])
useSeoMeta({ title: () => vehicle.value?.name ?? 'Model', description: () => vehicle.value?.description, ogTitle: () => vehicle.value?.name, ogDescription: () => vehicle.value?.description, ogImage: () => vehicle.value?.sceneImage })
</script>

<template>
  <ErrorState v-if="error" @retry="refresh()" />
  <BaseSpinner v-else-if="!data || !vehicle" />
  <div v-else>
    <HeroBanner :title="vehicle.name" :text="vehicle.tagline" :image="vehicle.sceneImage" :mobile-image="isCar ? `/images/scenes/${vehicle.slug}-mobile.svg` : undefined" :focus="vehicle.slug === 'powerwall' ? '78% center' : 'center'" :primary="primary" :secondary="secondary" />
    <nav class="subnav" :aria-label="`${vehicle.name} sayfası`">
      <strong>{{ vehicle.name }}</strong>
      <BaseButton :to="primary.href">{{ primary.label }}</BaseButton>
      <NuxtLink :to="secondary.href">{{ secondary.label }}</NuxtLink>
      <NuxtLink to="/compare" class="wide">Karşılaştır</NuxtLink>
    </nav>

    <section class="intro">
      <h2>{{ vehicle.name }} ile tanışın</h2>
      <p>{{ vehicle.description }}</p>
      <dl><div v-for="s in vehicle.specs.slice(0, 3)" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
    </section>
    <div class="rail"><SnapRail :label="`${vehicle.name} hakkında`"><OverlayCard v-for="card in cards" :key="card.title" v-bind="card" /></SnapRail></div>

    <section v-if="isCar" class="explore">
      <h2>{{ vehicle.name }} renkleri</h2>
      <div class="tabs" role="group" aria-label="Renk seçimi"><button v-for="c in vehicle.colors" :key="c" type="button" :aria-pressed="c === color" @click="color = c">{{ COLOR_NAMES[c] ?? c }}</button></div>
      <div class="car"><BaseImage :src="vehicleImage(vehicle.slug, color)" :alt="`${COLOR_NAMES[color]} ${vehicle.name}`" fit="contain" /></div>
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
.subnav { position: sticky; top: 0; z-index: 51; height: var(--nav-height); display: flex; align-items: center; gap: 22px; padding: 0 clamp(16px, 3.6vw, 48px); background: var(--color-surface); font-size: 14px; }
.subnav strong { margin-right: auto; font-size: 16px; font-weight: 600; } .subnav a:not(.base-button) { color: inherit; text-decoration: none; font-weight: 500; } .subnav .base-button { min-height: 36px; padding: 0 16px; }
h2 { font-size: clamp(28px, 3.4vw, 42px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.15; }
.intro { text-align: center; padding: 72px 24px 56px; } .intro p { max-width: 620px; margin: 14px auto 0; color: var(--color-text-secondary); }
.intro dl { display: flex; justify-content: center; gap: clamp(24px, 7vw, 96px); margin-top: 40px; } .intro dd { font-size: clamp(20px, 2.6vw, 32px); font-weight: 600; } dt { color: var(--color-muted); font-size: 14px; }
.intro dl div { display: grid; }
.rail { padding: 0 0 0 clamp(16px, 11vw, 168px); }
.explore { text-align: center; padding: 96px 24px 72px; }
.tabs { display: inline-flex; flex-wrap: wrap; margin: 28px 0; padding: 4px; border-radius: var(--radius); background: var(--color-divider); }
.tabs button { min-width: 110px; padding: 10px 16px; border: 0; border-radius: var(--radius-sm); background: none; font-weight: 500; font-size: 14px; } .tabs [aria-pressed='true'] { background: #fff; box-shadow: 0 1px 4px rgb(0 0 0 / 0.14); }
.car { max-width: 960px; margin: 0 auto; }
.specs { display: grid; grid-template-columns: 1fr 1.4fr; gap: 56px; padding: 72px clamp(20px, 8vw, 120px); background: var(--color-surface); } .specs p { margin: 10px 0 24px; color: var(--color-text-secondary); }
.specs dl div { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid var(--color-border); } .specs dd { font-weight: 600; }
@media (max-width: 760px) { .specs { grid-template-columns: minmax(0, 1fr); gap: 32px; } .subnav .wide { display: none; } .tabs button { min-width: 84px; } }
</style>
