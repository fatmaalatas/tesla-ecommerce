<script setup lang="ts">
const HEX: Record<string, string> = {
  black: '#26282c', white: '#f7f8f9', graphite: '#6b7078', silver: '#c3c8ce', red: '#b3202a', blue: '#2b4f8f'
}
defineProps<{ color: string, label: string, selected?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button
    type="button"
    :class="['color-swatch', { selected }]"
    :style="{ background: HEX[color] ?? '#ccc' }"
    :aria-label="label"
    :aria-pressed="selected"
    @click="$emit('select')"
  />
</template>

<style scoped>
.color-swatch { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--color-border); }
.selected { box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--color-accent); }
</style>
