<script setup lang="ts">
import type { Collection } from '~~/types'

useSeoMeta({ title: 'Seriler', description: 'Tesla model, enerji ve giyim serileri.', ogTitle: 'Seriler | Tesla', ogDescription: 'Tesla model, enerji ve giyim serileri.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('collections', () => fetchData<Collection[]>('/collections'))
</script>

<template>
  <div class="container">
    <h1 class="page-title">Seriler</h1>
    <ErrorState v-if="error" @retry="refresh()" /><BaseSpinner v-else-if="status === 'pending'" />
    <div v-else class="cards"><NuxtLink v-for="c in data" :key="c.id" :to="`/collection/${c.slug}`"><BaseImage :src="c.bannerImage" alt="" /><h2>{{ c.name }}</h2><p>{{ c.description }} · {{ c.productCount }} ürün</p></NuxtLink></div>
  </div>
</template>

<style scoped>
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; margin-top: 28px; } a { color: inherit; text-decoration: none; } .cards img { height: auto; aspect-ratio: 14 / 9; border-radius: var(--radius); } h2 { font-size: 20px; margin-top: 10px; } p { color: var(--color-muted); font-size: 14px; }
</style>
