<script setup lang="ts">
import type { Campaign } from '~~/types'
import { formatDate } from '~/utils/format'

useSeoMeta({ title: 'Kampanyalar', description: 'Güncel Tesla indirimleri ve kupon kodları.', ogTitle: 'Kampanyalar | Tesla', ogDescription: 'Güncel Tesla indirimleri ve kupon kodları.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('campaigns', () => fetchData<Campaign[]>('/campaigns', { active: true }))
</script>

<template>
  <div class="container">
    <h1 class="page-title">Kampanyalar</h1>
    <ErrorState v-if="error" @retry="refresh()" /><BaseSpinner v-else-if="status === 'pending'" />
    <EmptyState v-else-if="!data?.length" title="Şu anda etkin kampanya yok" action-label="Mağazaya git" action-to="/shop" />
    <div v-else class="stack list"><article v-for="c in data" :key="c.id" class="panel"><BaseImage :src="c.bannerImage ?? ''" alt="" /><div class="stack"><h2>{{ c.title }}</h2><p>{{ c.description }}</p><p class="form-note">Kod: <strong>{{ c.code }}</strong> · Son gün {{ formatDate(c.endDate) }}</p><div><BaseButton :to="`/campaigns/${c.slug}`">Ürünleri gör</BaseButton></div></div></article></div>
  </div>
</template>

<style scoped>
.list { margin-top: 28px; } article { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; align-items: center; } img { height: 220px; border-radius: var(--radius); } @media (max-width: 700px) { article { grid-template-columns: 1fr; } }
</style>
