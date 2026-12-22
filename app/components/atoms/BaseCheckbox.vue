<script setup lang="ts">
defineProps<{ label: string, count?: number }>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="base-checkbox">
    <input v-model="model" type="checkbox">
    <span>{{ label }}</span>
    <small v-if="count !== undefined">{{ count }}</small>
  </label>
</template>

<style scoped>
.base-checkbox { display: flex; align-items: center; gap: 10px; font-size: 14px; cursor: pointer; min-height: 32px; }
input { width: 18px; height: 18px; accent-color: var(--color-accent); flex-shrink: 0; }
small { margin-left: auto; color: var(--color-muted); }
</style>
