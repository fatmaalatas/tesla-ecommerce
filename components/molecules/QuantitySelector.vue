<script setup lang="ts">
withDefaults(defineProps<{ modelValue: number, max?: number }>(), { max: 99 })
defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="quantity" role="group" aria-label="Miktar">
    <button type="button" aria-label="Azalt" :disabled="modelValue <= 1" @click="$emit('update:modelValue', modelValue - 1)"><NavIcon name="minus" :size="14" /></button>
    <output aria-live="polite">{{ modelValue }}</output>
    <button type="button" aria-label="Artır" :disabled="modelValue >= max" @click="$emit('update:modelValue', modelValue + 1)"><NavIcon name="plus" :size="14" /></button>
  </div>
</template>

<style scoped>
.quantity { display: inline-flex; align-items: center; margin-left: -8px; }
button { width: 32px; height: 36px; display: grid; place-items: center; background: none; border: 0; }
button:disabled { opacity: 0.35; }
output { min-width: 64px; padding: 8px; border-radius: var(--radius-sm); background: var(--color-surface); text-align: center; font-weight: 500; font-size: 14px; line-height: 20px; }
</style>
