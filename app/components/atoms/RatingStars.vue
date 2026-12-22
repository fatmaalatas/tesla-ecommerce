<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ value: number, count?: number }>()
const label = computed(() => props.value.toLocaleString('tr-TR', { maximumFractionDigits: 1 }))
</script>

<template>
  <span class="rating" role="img" :aria-label="`5 üzerinden ${label} puan`">
    <span class="stars" aria-hidden="true">★★★★★<span class="fill" :style="{ width: `${(value / 5) * 100}%` }">★★★★★</span></span>
    <small v-if="count !== undefined">({{ count }})</small>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; align-items: center; gap: 6px; }
.stars { position: relative; color: var(--color-border); letter-spacing: 1px; font-size: 14px; line-height: 1; }
.fill { position: absolute; inset: 0 auto 0 0; overflow: hidden; color: #C98A0C; white-space: nowrap; }
small { color: var(--color-muted); font-size: 12px; }
</style>
