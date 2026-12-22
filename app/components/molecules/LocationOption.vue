<script setup lang="ts">
import type { StoreLocation } from '~~/types'

defineProps<{ location: StoreLocation, selected?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :class="['location-option', { selected }]" :aria-pressed="selected" @click="$emit('select')">
    <strong>{{ location.name }}</strong><span>{{ location.address }}</span><span>{{ location.hours }}</span>
  </button>
</template>

<style scoped>
.location-option { display: grid; gap: 2px; width: 100%; padding: 16px; border: 1px solid var(--color-border); border-radius: var(--radius); background: #fff; text-align: left; font-size: 13px; color: var(--color-muted); }
.location-option strong { font-size: 15px; font-weight: 600; color: var(--color-ink); }
.selected { border-color: var(--color-ink); box-shadow: inset 0 0 0 1px var(--color-ink); }
</style>
