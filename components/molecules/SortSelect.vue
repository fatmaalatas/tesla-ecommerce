<script setup lang="ts">
import type { ProductSortOption } from '~~/types'

const OPTIONS: Array<{ value: ProductSortOption, label: string }> = [
  { value: 'popular', label: 'En Çok Satanlar' }, { value: 'newest', label: 'En yeniler' },
  { value: 'price_asc', label: 'Fiyat: artan' }, { value: 'price_desc', label: 'Fiyat: azalan' },
  { value: 'rating', label: 'En yüksek puan' }
]
const model = defineModel<string>({ default: 'popular' })
</script>

<template>
  <div class="sort"><BaseSelect v-model="model" :options="OPTIONS" label="Sıralama" /></div>
</template>

<style scoped>
.sort { width: 180px; }
</style>
