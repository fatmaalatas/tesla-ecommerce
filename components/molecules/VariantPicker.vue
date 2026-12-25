<script setup lang="ts">
import type { CartItemOption, ProductOption } from '~~/types'

defineProps<{ options: ProductOption[] }>()
const model = defineModel<CartItemOption[]>({ required: true })

const isSelected = (name: string, value: string): boolean => model.value.some(o => o.name === name && o.value === value)
function select(name: string, value: string): void {
  model.value = [...model.value.filter(o => o.name !== name), { name, value }]
}
</script>

<template>
  <div class="variants">
    <fieldset v-for="option in options" :key="option.name">
      <legend>{{ option.name }}</legend>
      <button v-for="value in option.values" :key="value" type="button" :aria-pressed="isSelected(option.name, value)" @click="select(option.name, value)">{{ value }}</button>
    </fieldset>
  </div>
</template>

<style scoped>
.variants { display: grid; gap: 16px; }
fieldset { border: 0; display: flex; flex-wrap: wrap; gap: 8px; }
legend { font-size: 14px; font-weight: 500; margin-bottom: 8px; }
button { min-width: 44px; min-height: 42px; padding: 0 16px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-card); font-size: 14px; }
[aria-pressed='true'] { border-color: var(--color-accent); background: var(--color-accent-soft); font-weight: 500; }
</style>
