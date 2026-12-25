<script setup lang="ts">
defineProps<{ id?: string, options: Array<{ value: string, label: string }>, label?: string }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <select :id="id" v-model="model" class="base-select" :aria-label="label">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.base-select { width: 100%; min-height: 46px; padding: 10px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-card); }
.base-select.invalid { border-color: var(--color-danger); }
</style>
