<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'

useSeoMeta({ title: 'Modelleri karşılaştır', description: 'VOLTA modellerinin menzil, hız ve fiyatlarını yan yana görün.', ogTitle: 'Modelleri karşılaştır | VOLTA', ogDescription: 'VOLTA modellerinin menzil, hız ve fiyatlarını yan yana görün.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('vehicles', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))
const left = ref('nova')
const right = ref('lyra')
const options = computed(() => (data.value ?? []).map(v => ({ value: v.id, label: v.name })))
const pair = computed(() => [left.value, right.value].flatMap(id => data.value?.find(v => v.id === id) ?? []))
</script>

<template>
  <div class="container">
    <h1 class="page-title">Modelleri karşılaştır</h1>
    <ErrorState v-if="error" @retry="refresh()" /><BaseSpinner v-else-if="status === 'pending'" />
    <template v-else>
      <div class="pair selects"><BaseSelect v-model="left" :options="options" label="Birinci model" /><BaseSelect v-model="right" :options="options" label="İkinci model" /></div>
      <div class="pair"><article v-for="(v, i) in pair" :key="i" class="panel stack"><BaseImage :src="v.image" :alt="v.name" fit="contain" /><h2>{{ v.name }}</h2><p>{{ v.tagline }}</p><dl><div v-for="s in v.specs" :key="s.name"><dt>{{ s.name }}</dt><dd>{{ s.value }}</dd></div><div><dt>Başlangıç</dt><dd>{{ formatPrice(v.basePrice) }}</dd></div></dl><BaseButton :to="`/models/${v.slug}`" variant="secondary">İncele</BaseButton></article></div>
    </template>
  </div>
</template>

<style scoped>
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; } .pair > * { min-width: 0; } .selects { margin: 24px 0 16px; } dl div { display: flex; flex-wrap: wrap; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-divider); font-size: 14px; } dd { font-weight: 600; }
</style>
