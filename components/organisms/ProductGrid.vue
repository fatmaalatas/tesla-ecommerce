<script setup lang="ts">
import type { Product } from '~~/types'

defineProps<{ products: Product[], loading?: boolean, columns?: 3 | 4 }>()
const ui = useUiStore()
const { isFavorite, toggleFavorite } = useFavorites()
</script>

<template>
  <div v-if="loading" class="grid" :data-columns="columns ?? 4" role="status" aria-label="Ürünler yükleniyor">
    <div v-for="n in 8" :key="n" class="stack"><BaseSkeleton height="190px" /><BaseSkeleton width="70%" /><BaseSkeleton width="40%" /></div>
  </div>
  <div v-else class="grid" :data-columns="columns ?? 4">
    <ProductCard v-for="product in products" :key="product.id" :product="product" :favorite="isFavorite(product.id)" @toggle-favorite="toggleFavorite(product)" @preview="ui.preview(product)" />
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 48px 24px; }
.grid[data-columns='3'] { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 56px clamp(24px, 4.7vw, 68px); }
@media (max-width: 1000px) { .grid, .grid[data-columns='3'] { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 20px; } }
@media (max-width: 420px) { .grid, .grid[data-columns='3'] { grid-template-columns: 1fr; } }
</style>
