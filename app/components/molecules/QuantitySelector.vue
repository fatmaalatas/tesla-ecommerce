<script setup lang="ts">
withDefaults(defineProps<{ modelValue: number, max?: number }>(), { max: 99 })
defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="quantity" role="group" aria-label="Adet">
    <button type="button" aria-label="Azalt" :disabled="modelValue <= 1" @click="$emit('update:modelValue', modelValue - 1)"><NavIcon name="minus" :size="16" /></button>
    <output aria-live="polite">{{ modelValue }}</output>
    <button type="button" aria-label="Artır" :disabled="modelValue >= max" @click="$emit('update:modelValue', modelValue + 1)"><NavIcon name="plus" :size="16" /></button>
  </div>
</template>

<style scoped>
.quantity { display: inline-flex; align-items: center; border: 1px solid var(--color-border); border-radius: var(--radius-sm); }
button { width: 38px; height: 38px; background: none; border: 0; }
button:disabled { opacity: 0.35; }
output { min-width: 24px; text-align: center; font-weight: 600; font-size: 14px; }
</style>
