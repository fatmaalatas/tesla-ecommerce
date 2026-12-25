<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ page: number, totalPages: number }>()
defineEmits<{ change: [page: number] }>()
const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1)
  .filter(n => n === 1 || n === props.totalPages || Math.abs(n - props.page) <= 1))
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <button type="button" :disabled="page <= 1" aria-label="Önceki sayfa" @click="$emit('change', page - 1)"><NavIcon name="chevron-left" :size="18" /></button>
    <button v-for="n in pages" :key="n" type="button" :aria-current="n === page ? 'page' : undefined" :aria-label="`Sayfa ${n}`" @click="$emit('change', n)">{{ n }}</button>
    <button type="button" :disabled="page >= totalPages" aria-label="Sonraki sayfa" @click="$emit('change', page + 1)"><NavIcon name="chevron-right" :size="18" /></button>
  </nav>
</template>

<style scoped>
.pagination { display: flex; justify-content: center; gap: 6px; margin-top: 56px; }
button { min-width: 42px; height: 42px; border-radius: var(--radius-sm); border: 0; background: none; font-weight: 500; }
button:hover:not(:disabled) { background: var(--color-surface); }
button:disabled { opacity: 0.3; }
[aria-current] { background: var(--color-solid) !important; color: #fff; }
</style>
