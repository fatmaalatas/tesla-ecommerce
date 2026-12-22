<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

useSeoMeta({ title: 'Envanter', description: 'Model ve renge göre hazır araçları inceleyin.', ogTitle: 'Envanter | Tesla', ogDescription: 'Model ve renge göre hazır araçları inceleyin.' })
const route = useRoute()
const router = useRouter()
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('inventory', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))
const forSale = computed(() => (data.value ?? []).filter(v => v.slug !== 'roadster'))
const model = computed(() => forSale.value.find(v => v.slug === route.query.model) ?? forSale.value[0])
</script>

<template>
  <div class="container inventory">
    <h1>Envanter</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <EmptyState v-else-if="!model" title="Hazır araç yok" action-label="Kendin Tasarla" action-to="/design/model-y" />
    <template v-else>
      <div class="models" role="group" aria-label="Model"><button v-for="v in forSale" :key="v.id" type="button" :aria-pressed="v.id === model.id" @click="router.push({ query: { model: v.slug } })">{{ v.name }}</button></div>
      <ul>
        <li v-for="color in model.colors" :key="color">
          <div class="head"><div><h2>{{ model.name }}</h2><p>{{ model.specs.find(s => s.name === 'Sürüş')?.value }}</p></div><strong>{{ formatPrice(model.basePrice) }}</strong></div>
          <div class="car"><BaseImage :src="vehicleImage(model.slug, color)" :alt="`${COLOR_NAMES[color]} ${model.name}`" /></div>
          <dl><div v-for="s in model.specs.filter(x => ['Menzil (WLTP)', '0-100 km/s', 'Azami Hız'].includes(x.name))" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
          <p>{{ COLOR_NAMES[color] }} boya</p>
          <div class="buttons"><BaseButton :to="`/design/${model.slug}?color=${color}`">Şimdi sipariş et</BaseButton><BaseButton variant="surface" :to="`/drive?model=${model.slug}`">Test Sürüşü</BaseButton></div>
        </li>
      </ul>
      <p class="form-note">Araçlar ve fiyatlar örnektir, gerçek stok değildir.</p>
    </template>
  </div>
</template>

<style scoped>
h1 { font-size: clamp(28px, 2.8vw, 40px); line-height: 48px; text-align: center; }
.models { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin: 16px 0 32px; } .models button { padding: 8px 16px; border: 0; border-radius: var(--radius-sm); background: none; font-size: 14px; font-weight: 500; color: var(--color-muted); } .models [aria-pressed='true'] { background: var(--color-surface); color: var(--color-ink); }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 24px; } li { padding: 24px; border: 1px solid var(--color-divider); border-radius: var(--radius); font-size: 14px; line-height: 20px; color: var(--color-muted); }
.head { display: flex; justify-content: space-between; gap: 16px; color: var(--color-ink); } h2 { font-size: 24px; line-height: 28px; } .head p { color: var(--color-muted); } .head strong { font-size: 17px; font-weight: 500; line-height: 28px; }
.car { aspect-ratio: 15 / 8; margin: 12px 0; } dl { display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; margin-bottom: 16px; } dd { font-size: 17px; font-weight: 500; line-height: 24px; color: var(--color-ink); } dt { font-size: 12px; }
.buttons { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px; } .form-note { margin-top: 24px; text-align: center; }
</style>
