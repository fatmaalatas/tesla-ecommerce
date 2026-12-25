<script setup lang="ts">
import type { StoreLocation } from '~~/types'

/** `compact`: yalnızca ad ve adres (test sürüşü sayfası). */
defineProps<{ location: StoreLocation, selected?: boolean, compact?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :class="['location-option', { selected, compact }]" :aria-pressed="selected" @click="$emit('select')">
    <strong>{{ location.name }}</strong><span>{{ location.address }}</span><span v-if="!compact">{{ location.hours }}</span>
  </button>
</template>

<style scoped>
.location-option { display: grid; gap: 2px; width: 100%; padding: 16px; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-card); text-align: left; font-size: 13px; color: var(--color-muted); }
.location-option strong { font-size: 15px; font-weight: 500; color: var(--color-ink); }
.selected { border-color: var(--color-ink); box-shadow: inset 0 0 0 1px var(--color-ink); }
.compact { align-content: center; min-height: 86px; border-color: transparent; border-radius: var(--radius-sm); font-size: 12px; line-height: 18px; } .compact strong { font-size: 20px; line-height: 28px; } .compact:hover { background: var(--color-surface); }
.compact.selected { border-color: var(--color-ink); background: var(--color-surface); box-shadow: none; }
</style>
