<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'

useSeoMeta({ title: 'Modelleri karşılaştır', description: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.', ogTitle: 'Modelleri karşılaştır | Tesla', ogDescription: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('vehicles', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))
const picks = ref(['model-y', 'model-3', 'model-s'])
const options = computed(() => (data.value ?? []).map(v => ({ value: v.id, label: v.name })))
const columns = computed(() => picks.value.map(id => data.value?.find(v => v.id === id)))
const valueOf = (vehicle: Vehicle | undefined, name: string): string => vehicle?.specs.find(s => s.name === name)?.value ?? '-'
const rows = computed(() => [
  { id: 'fiyat', title: 'Başlangıç fiyatı', values: columns.value.map(v => v ? formatPrice(v.basePrice) : '-') },
  ...[...new Set(columns.value.flatMap(v => v?.specs.map(s => s.name) ?? []))].map((name, i) => ({ id: `ozellik-${i}`, title: name, values: columns.value.map(v => valueOf(v, name)) }))
])
</script>

<template>
  <div class="compare">
    <h1 class="page-title">Modelleri karşılaştırın</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <div v-else class="body">
      <nav aria-label="Karşılaştırma başlıkları"><a v-for="row in rows" :key="row.id" :href="`#${row.id}`">{{ row.title }}</a></nav>
      <div>
        <div class="columns">
          <article v-for="(v, i) in columns" :key="i">
            <div class="car"><BaseImage v-if="v" :src="v.image" :alt="v.name" /></div>
            <BaseSelect v-model="picks[i]" :options="options" :label="`${i + 1}. model`" />
            <template v-if="v"><p>{{ v.tagline }}</p><BaseButton :to="`/design/${v.slug}`" block>Kendin tasarla</BaseButton><BaseButton :to="`/models/${v.slug}`" variant="surface" block>İncele</BaseButton></template>
          </article>
        </div>
        <section v-for="row in rows" :id="row.id" :key="row.id"><h2>{{ row.title }}</h2><div class="columns"><p v-for="(value, i) in row.values" :key="i">{{ value }}</p></div></section>
        <p class="form-note">Özellikler ve fiyatlar örnek veridir.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.compare { max-width: 1280px; margin: 0 auto; padding: 56px 48px 72px; } h1 { text-align: center; }
.body { display: grid; grid-template-columns: 180px minmax(0, 1fr); gap: 48px; margin-top: 40px; }
nav { position: sticky; top: calc(var(--nav-height) + 24px); align-self: start; display: grid; gap: 12px; font-size: 14px; } nav a { color: var(--color-muted); text-decoration: none; } nav a:hover { color: var(--color-ink); text-decoration: underline; }
.columns { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
article { display: grid; gap: 10px; align-content: start; font-size: 14px; } .car { aspect-ratio: 16 / 10; border-radius: var(--radius); overflow: hidden; } article p { min-height: 42px; color: var(--color-muted); }
section { padding: 28px 0; border-top: 1px solid var(--color-divider); scroll-margin-top: var(--nav-height); } .columns + section { margin-top: 40px; }
h2 { font-size: 17px; font-weight: 600; margin-bottom: 14px; } section p { font-size: 22px; font-weight: 600; }
@media (max-width: 860px) { .compare { padding: 32px 20px 56px; } .body { grid-template-columns: minmax(0, 1fr); } nav { display: none; } .columns { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } .columns > :nth-child(3) { display: none; } section p { font-size: 17px; } article :deep(.base-button) { padding: 0 8px; } }
</style>
