<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { COMPARE_SECTIONS, INCLUDED, compareDetails } from '~/data/compareDetails'
import { PAINT_NAMES } from '~/data/designOptions'
import { formatPrice } from '~/utils/format'

useSeoMeta({ title: 'Modelleri Karşılaştırın', description: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.', ogTitle: 'Modelleri Karşılaştırın | Tesla', ogDescription: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('vehicles', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))
const picks = ref(['model-y', 'model-3', 'model-s'])
const options = computed(() => (data.value ?? []).map(v => ({ value: v.id, label: v.name })))
const columns = computed(() => picks.value.map(id => data.value?.find(v => v.id === id)))
const valueOf = (vehicle: Vehicle | undefined, name: string): string => vehicle?.specs.find(s => s.name === name)?.value ?? '-'
const GROUPS = [
  { title: 'Menzil ve Performans', names: ['Menzil (WLTP)', '0-100 km/s', 'Azami Hız', 'Sürüş'] },
  { title: 'Toplam Bagaj Alanı', names: ['Bagaj Alanı', 'Koltuklar', 'Çekme'] }
]
const sections = computed(() => [
  { id: 'fiyat', title: 'Başlangıç Fiyatı', rows: [{ name: 'Başlangıç Fiyatı', values: columns.value.map(v => v ? formatPrice(v.basePrice) : '-') }] },
  ...GROUPS.map((group, i) => ({ id: `ozellik-${i}`, title: group.title, rows: group.names.map(name => ({ name, values: columns.value.map(v => valueOf(v, name)) })).filter(row => row.values.some(v => v !== '-')) }))
])
/** Donanım listeleri; verisi olmayan modelde çizgi gösterilir. */
const equipment = computed(() => [
  { title: 'Dış Renkler', values: columns.value.map(v => v?.colors.map(c => PAINT_NAMES[c] ?? c) ?? []) },
  ...COMPARE_SECTIONS.map(title => ({ title, values: columns.value.map(v => (v && compareDetails[v.slug]?.[title]) ?? []) }))
])
</script>

<template>
  <div class="compare">
    <h1 class="page-title">Modelleri Karşılaştırın</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <div v-else class="body">
      <nav aria-label="Karşılaştırma başlıkları"><a v-for="s in sections" :key="s.id" :href="`#${s.id}`">{{ s.title }}</a><a v-for="(s, i) in equipment" :key="s.title" :href="`#donanim-${i}`">{{ s.title }}</a><a href="#dahil">Tüm Modellere Dahildir</a></nav>
      <div>
        <div class="columns">
          <article v-for="(v, i) in columns" :key="i">
            <div class="car"><BaseImage v-if="v" :src="v.image" :alt="v.name" /></div>
            <BaseSelect v-model="picks[i]" :options="options" :label="`${i + 1}. model`" />
            <template v-if="v"><p>{{ v.tagline }}</p><BaseButton :to="`/design/${v.slug}`" block>Şimdi sipariş et</BaseButton><NuxtLink :to="`/drive?model=${v.slug}`">Test Sürüşü</NuxtLink></template>
          </article>
        </div>
        <section v-for="s in sections" :id="s.id" :key="s.id"><h2>{{ s.title }}</h2><div v-for="row in s.rows" :key="row.name" class="columns row"><p v-for="(value, i) in row.values" :key="i"><strong>{{ value }}</strong>{{ row.name }}</p></div></section>
        <section v-for="(s, i) in equipment" :id="`donanim-${i}`" :key="s.title"><h2>{{ s.title }}</h2><div class="columns row"><ul v-for="(list, n) in s.values" :key="n"><li v-for="item in list" :key="item">{{ item }}</li><li v-if="!list.length">-</li></ul></div></section>
        <section id="dahil"><h2>Tüm Modellere Dahildir</h2><dl class="included"><div v-for="item in INCLUDED" :key="item.title"><dt>{{ item.title }}</dt><dd>{{ item.text }}</dd></div></dl></section>
        <p class="form-note note">Özellikler ve fiyatlar örnek veridir.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.compare { max-width: 1280px; margin: 0 auto; padding: 56px 48px 72px; } h1 { text-align: center; }
.body { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 48px; margin-top: 40px; }
nav { position: sticky; top: calc(var(--nav-height) + 24px); align-self: start; display: grid; gap: 12px; font-size: 14px; } nav a { color: var(--color-muted); text-decoration: none; } nav a:hover { color: var(--color-ink); text-decoration: underline; }
.columns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
article { display: grid; gap: 10px; align-content: start; font-size: 14px; } .car { aspect-ratio: 15 / 8; border-radius: var(--radius); overflow: hidden; } article p { min-height: 42px; color: var(--color-muted); }
article > a:not(.base-button) { justify-self: center; font-weight: 500; color: var(--color-text-secondary); text-underline-offset: 5px; }
.note { margin-top: 32px; }
section { padding-top: 56px; scroll-margin-top: var(--nav-height); } .columns + section { margin-top: 40px; }
h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; padding-bottom: 14px; border-bottom: 1px solid var(--color-border); } .row { margin-top: 28px; } .row p { font-size: 14px; line-height: 20px; color: var(--color-muted); } .row strong { display: block; font-size: 24px; font-weight: 500; line-height: 28px; letter-spacing: -0.02em; color: var(--color-ink); }
.row ul { display: grid; gap: 14px; align-content: start; font-size: 14px; line-height: 20px; } .included { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; margin-top: 28px; font-size: 14px; line-height: 20px; } .included dt { font-weight: 500; } .included dd { margin-top: 4px; color: var(--color-muted); }
@media (max-width: 860px) { .compare { padding: 32px 20px 56px; } .body { grid-template-columns: minmax(0, 1fr); } nav { display: none; } .columns { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } .columns > :nth-child(3) { display: none; } .row strong { font-size: 20px; } article :deep(.base-button) { padding: 0 8px; } }
</style>
