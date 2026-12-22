<script setup lang="ts">
import { formatPrice } from '~/utils/format'

defineProps<{ value: number, original?: number, large?: boolean }>()
</script>

<template>
  <span :class="['price-text', { large }]">
    <span class="now">{{ formatPrice(value) }}</span>
    <s v-if="original && original > value"><span class="sr-only">Eski fiyat </span>{{ formatPrice(original) }}</s>
  </span>
</template>

<style scoped>
.price-text { display: inline-flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.now { font-weight: 500; }
s { color: var(--color-muted); font-size: 0.85em; }
.large { font-size: 20px; line-height: 28px; }
</style>
