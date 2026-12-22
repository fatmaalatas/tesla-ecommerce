<script setup lang="ts">
import type { StoreLocation } from '~~/types'

useSeoMeta({ title: 'Konumlar', description: 'VOLTA mağaza, servis ve hızlı şarj noktaları.', ogTitle: 'Konumlar | VOLTA', ogDescription: 'VOLTA mağaza, servis ve hızlı şarj noktaları.' })
const route = useRoute()
const router = useRouter()
const { fetchData } = useApi()
const type = computed({ get: () => typeof route.query.type === 'string' ? route.query.type : '', set: value => void router.push({ query: value ? { type: value } : {} }) })
const TYPES = [{ value: '', label: 'Tümü' }, { value: 'store', label: 'Mağaza' }, { value: 'service', label: 'Servis' }, { value: 'charger', label: 'Hızlı şarj' }]
const { data, status, error, refresh } = await useAsyncData(() => `locations:${type.value}`, () => fetchData<StoreLocation[]>('/locations', type.value ? { type: type.value } : {}))
</script>

<template>
  <div class="container">
    <h1 class="page-title">Konumlar</h1><div class="type"><BaseSelect v-model="type" :options="TYPES" label="Konum türü" /></div>
    <ErrorState v-if="error" @retry="refresh()" /><BaseSpinner v-else-if="status === 'pending' && !data" />
    <EmptyState v-else-if="!data?.length" icon="pin" title="Bu türde konum yok" />
    <div v-else class="cards"><article v-for="l in data" :key="l.id" class="panel stack"><div><BaseBadge>{{ TYPES.find(t => t.value === l.type)?.label }}</BaseBadge></div><h2>{{ l.name }}</h2><p>{{ l.address }}</p><p class="form-note">{{ l.hours }}</p></article></div>
  </div>
</template>

<style scoped>
.type { max-width: 220px; margin: 20px 0; } .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 16px; } h2 { font-size: 18px; }
</style>
