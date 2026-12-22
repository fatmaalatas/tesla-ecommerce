<script setup lang="ts">
import type { Product } from '~~/types'

defineProps<{ title: string, products: Product[], to?: string, plain?: boolean }>()
const ui = useUiStore()
const { isFavorite, toggleFavorite } = useFavorites()
</script>

<template>
  <section class="section">
    <div class="section-head"><h2 class="section-title">{{ title }}</h2><NuxtLink v-if="to" :to="to" class="text-link">Tümünü gör</NuxtLink></div>
    <SnapRail :label="title">
      <ProductCard v-for="product in products" :key="product.id" :product="product" :plain="plain" :favorite="isFavorite(product.id)" @toggle-favorite="toggleFavorite(product)" @preview="ui.preview(product)" />
    </SnapRail>
  </section>
</template>
