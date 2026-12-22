<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { PAINT_NAMES } from '~/data/designOptions'
import { CONDITIONS, STOCK_SORTS, stockOf, type StockCar } from '~/data/inventory'
import { modelTrims } from '~/data/modelTrims'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

useSeoMeta({ title: 'Envanter', description: 'Model ve renge göre hazır araçları inceleyin.', ogTitle: 'Envanter | Tesla', ogDescription: 'Model ve renge göre hazır araçları inceleyin.' })
const route = useRoute()
const router = useRouter()
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('inventory', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))
const forSale = computed(() => (data.value ?? []).filter(v => v.slug !== 'roadster'))
const model = computed(() => forSale.value.find(v => v.slug === route.query.model) ?? forSale.value[0])
const condition = computed(() => CONDITIONS.find(c => c.id === route.query.condition)?.id ?? 'new')
const paint = ref('')
const sort = ref('price-asc')
const paints = computed(() => [{ value: '', label: 'Tüm renkler' }, ...(model.value?.colors ?? []).map(c => ({ value: c, label: PAINT_NAMES[c] ?? c }))])
const stock = computed(() => {
  if (!model.value) return []
  const [field, direction] = sort.value.split('-')
  const list = stockOf(model.value).filter(c => c.condition === condition.value && (!paint.value || c.color === paint.value))
  return list.sort((a, b) => (field === 'km' ? a.km - b.km : a.price - b.price) * (direction === 'desc' ? -1 : 1))
})
/** Premium ve Performance araçlarda sürümün, diğerlerinde modelin değerleri yazılır. */
const factsOf = (car: StockCar) => modelTrims[model.value?.slug ?? '']?.find(t => t.id === car.trimId && t.id !== 'base')?.facts
  ?? model.value?.specs.filter(s => ['Menzil (WLTP)', '0-100 km/s', 'Azami Hız'].includes(s.name)) ?? []
function go(query: { model?: string, condition?: string }): void {
  if (query.model) paint.value = ''
  void router.push({ query: { ...route.query, ...query } })
}
</script>

<template>
  <div class="container inventory">
    <h1>Envanter</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <EmptyState v-else-if="!model" title="Hazır araç yok" action-label="Kendin Tasarla" action-to="/design/model-y" />
    <template v-else>
      <div class="models" role="group" aria-label="Model"><button v-for="v in forSale" :key="v.id" type="button" :aria-pressed="v.id === model.id" @click="go({ model: v.slug })">{{ v.name }}</button></div>
      <div class="filters">
        <div class="models" role="group" aria-label="Durum"><button v-for="c in CONDITIONS" :key="c.id" type="button" :aria-pressed="c.id === condition" @click="go({ condition: c.id })">{{ c.label }}</button></div>
        <BaseSelect v-model="paint" :options="paints" label="Renk" /><BaseSelect v-model="sort" :options="STOCK_SORTS" label="Sıralama" />
      </div>
      <p class="count" role="status">{{ stock.length }} sonuç</p>
      <EmptyState v-if="!stock.length" title="Bu seçimde araç yok" action-label="Kendin Tasarla" :action-to="`/design/${model.slug}`" />
      <ul v-else>
        <li v-for="car in stock" :key="car.id">
          <div class="head"><div><h2>{{ model.name }}</h2><p>{{ car.trim || model.specs.find(s => s.name === 'Sürüş')?.value }}</p></div><strong>{{ formatPrice(car.price) }}</strong></div>
          <div class="car"><BaseImage :src="vehicleImage(model.slug, car.color)" :alt="`${COLOR_NAMES[car.color]} ${model.name}`" /></div>
          <dl><div v-for="s in factsOf(car)" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
          <p>{{ PAINT_NAMES[car.color] }} · {{ car.km.toLocaleString('tr-TR') }} km</p>
          <div class="buttons"><BaseButton :to="`/design/${model.slug}?color=${car.color}`">Şimdi sipariş et</BaseButton><BaseButton variant="surface" :to="`/drive?model=${model.slug}`">Test Sürüşü</BaseButton></div>
        </li>
      </ul>
      <section class="other"><h2>Aradığınız Tesla'yı göremiyor musunuz?</h2><div class="buttons"><BaseButton v-if="condition !== 'used'" variant="surface" @click="go({ condition: 'used' })">İkinci El Envanterine Göz At</BaseButton><BaseButton :to="`/design/${model.slug}`">Özel {{ model.name }} Aracını Oluştur</BaseButton></div></section>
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
.filters { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 16px; margin: 24px 0 12px; } .filters .base-select { width: 230px; } .filters .models { margin: 0 auto 0 0; } .count { margin-bottom: 16px; font-size: 14px; color: var(--color-muted); }
.other { margin: 56px 0 24px; text-align: center; } .other h2 { margin-bottom: 20px; font-size: 24px; font-weight: 500; } .other .buttons { display: flex; flex-wrap: wrap; justify-content: center; } .other .base-button { min-width: 240px; }
</style>
