<script setup lang="ts">
defineProps<{ name: string, value: string }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <label :class="['base-radio', { checked: model === value }]">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span class="content"><slot /></span>
  </label>
</template>

<style scoped>
.base-radio { display: flex; gap: 14px; align-items: flex-start; padding: 16px; border: 1px solid var(--color-border); border-radius: var(--radius); cursor: pointer; }
.base-radio.checked { border-color: var(--color-accent); background: var(--color-accent-soft); }
input { width: 18px; height: 18px; margin-top: 3px; accent-color: var(--color-accent); flex-shrink: 0; }
.content { flex: 1; }
</style>
