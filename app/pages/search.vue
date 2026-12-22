<script setup lang="ts">
const catalog = useCatalogStore()
await callOnce('catalog', () => catalog.load().catch(() => undefined))
const route = useRoute()
const q = computed(() => typeof route.query.q === 'string' ? route.query.q.trim() : '')
useSeoMeta({ title: () => q.value ? `“${q.value}” araması` : 'Arama', description: 'VOLTA mağazasında ürün arayın.', ogTitle: 'Arama | VOLTA', robots: 'noindex' })
const { data, status, error, refresh, query, update, clear } = await useProducts('search', () => ({ search: q.value }))
const text = ref(q.value)
watch(q, (value) => { text.value = value })
</script>

<template>
  <div class="container">
    <h1 class="page-title">{{ q ? `“${q}” için sonuçlar` : 'Tüm ürünlerde ara' }}</h1>
    <SearchBar v-model="text" class="bar" @search="navigateTo({ path: '/search', query: { q: $event } })" />
    <ProductListing :data="data" :pending="status === 'pending'" :failed="Boolean(error)" :query="query" @change="update" @clear="clear" @retry="refresh()" />
  </div>
</template>

<style scoped>
.bar { max-width: 560px; margin-top: 20px; }
</style>
