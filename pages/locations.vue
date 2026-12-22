<script setup lang="ts">
import type { StoreLocation } from '~~/types'

useSeoMeta({ title: 'Bizi bulun', description: 'Tesla mağaza, servis ve hızlı şarj noktaları.', ogTitle: 'Bizi bulun | Tesla', ogDescription: 'Tesla mağaza, servis ve hızlı şarj noktaları.' })
const TYPES = [{ value: '', label: 'Tümü' }, { value: 'store', label: 'Mağaza' }, { value: 'service', label: 'Servis' }, { value: 'charger', label: 'Hızlı şarj' }]
const route = useRoute()
const router = useRouter()
const { fetchData } = useApi()
const type = computed(() => typeof route.query.type === 'string' ? route.query.type : '')
const selected = ref('')
const { data, status, error, refresh } = await useAsyncData(() => `locations:${type.value}`, () => fetchData<StoreLocation[]>('/locations', type.value ? { type: type.value } : {}))
</script>

<template>
  <div class="finder">
    <div class="list">
      <h1 class="page-title">Bizi bulun</h1>
      <div class="types" role="group" aria-label="Konum türü"><button v-for="t in TYPES" :key="t.value" type="button" :aria-pressed="t.value === type" @click="router.push({ query: t.value ? { type: t.value } : {} })">{{ t.label }}</button></div>
      <ErrorState v-if="error" @retry="refresh()" />
      <BaseSpinner v-else-if="status === 'pending' && !data" />
      <EmptyState v-else-if="!data?.length" icon="pin" title="Bu türde konum yok" />
      <template v-else><LocationOption v-for="l in data" :key="l.id" :location="l" :selected="l.id === selected" @select="selected = l.id" /></template>
    </div>
    <div class="map"><StoreMap :locations="data ?? []" :selected="selected" @select="selected = $event" /></div>
  </div>
</template>

<style scoped>
.finder { display: grid; grid-template-columns: 400px minmax(0, 1fr); height: calc(100svh - var(--nav-height)); min-height: 560px; }
.list { display: grid; gap: 12px; align-content: start; padding: 24px; overflow-y: auto; }
.types { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 8px; } .types button { padding: 8px 14px; border: 0; border-radius: var(--radius-sm); background: var(--color-surface); font-size: 14px; font-weight: 500; } .types [aria-pressed='true'] { background: var(--color-ink); color: #fff; }
.map { min-height: 380px; } .map > * { border-radius: 0; }
@media (max-width: 860px) { .finder { grid-template-columns: minmax(0, 1fr); height: auto; } .map { order: -1; height: 380px; } }
</style>
