<script setup lang="ts">
defineProps<{ id?: string, min?: number, max?: number, step?: number, label?: string }>()
const model = defineModel<number>({ default: 0 })
</script>

<template>
  <input :id="id" v-model.number="model" type="range" class="base-range" :min="min ?? 0" :max="max ?? 100" :step="step ?? 5" :aria-label="label">
</template>

<style scoped>
.base-range { width: 100%; height: 28px; accent-color: var(--color-accent); cursor: pointer; }
</style>
