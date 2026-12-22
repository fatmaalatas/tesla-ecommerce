<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'

const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data: vehicle, error, refresh } = await useAsyncData(`vehicle:${slug}`, () => fetchData<Vehicle>(`/vehicles/${slug}`))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
useSeoMeta({ title: () => vehicle.value?.name ?? 'Model', description: () => vehicle.value?.description, ogTitle: () => vehicle.value?.name, ogDescription: () => vehicle.value?.description, ogImage: () => vehicle.value?.sceneImage })
</script>

<template>
  <ErrorState v-if="error" @retry="refresh()" />
  <BaseSpinner v-else-if="!vehicle" />
  <div v-else>
    <div class="scene"><BaseImage :src="vehicle.sceneImage" :alt="vehicle.name" eager /></div>
    <div class="container">
      <h1 class="page-title">{{ vehicle.name }}</h1><p class="page-lead">{{ vehicle.tagline }}</p>
      <dl class="specs"><div v-for="s in vehicle.specs" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
      <p class="page-lead">{{ vehicle.description }}</p>
      <p v-if="vehicle.basePrice" class="price">Başlangıç fiyatı {{ formatPrice(vehicle.basePrice) }}</p>
      <div class="actions">
        <template v-if="vehicle.kind === 'vehicle'"><BaseButton :to="`/design/${vehicle.slug}`">Kendin tasarla</BaseButton><BaseButton to="/drive" variant="secondary">Test sürüşü</BaseButton><BaseButton :to="`/collection/${vehicle.slug}`" variant="surface">Aksesuarlar</BaseButton></template>
        <template v-else><BaseButton to="/category/energy">Enerji ürünleri</BaseButton><BaseButton to="/contact" variant="secondary">Teklif iste</BaseButton></template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scene { height: clamp(260px, 52vh, 560px); } .specs { display: flex; flex-wrap: wrap; gap: 20px 48px; margin: 28px 0; } dd { font-size: 24px; font-weight: 700; } dt { color: var(--color-muted); font-size: 14px; } .price { font-weight: 600; margin: 16px 0; }
</style>
