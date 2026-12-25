<script setup lang="ts">
const HEX: Record<string, string> = {
  black: '#26282c', white: '#f7f8f9', graphite: '#6b7078', silver: '#c3c8ce', red: '#b3202a', blue: '#2b4f8f', marine: '#14264f'
}
/** `glossy` boya numunesi gibi küre görünümü verir (Kendin Tasarla). */
defineProps<{ color: string, label: string, selected?: boolean, glossy?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button
    type="button"
    :class="['color-swatch', { selected, glossy }]"
    :style="{ backgroundColor: HEX[color] ?? '#ccc' }"
    :aria-label="label"
    :title="label"
    :aria-pressed="selected"
    @click="$emit('select')"
  />
</template>

<style scoped>
.color-swatch { width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--color-border); }
.selected { box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--color-accent); }
.glossy { border-color: transparent; background-image: linear-gradient(rgb(255 255 255 / 0.05) 30%, rgb(255 255 255 / 0.55) 40%, rgb(255 255 255 / 0.12) 47%, rgb(0 0 0 / 0.28) 52%, rgb(0 0 0 / 0.4)); }
.glossy.selected { box-shadow: 0 0 0 3px var(--color-surface), 0 0 0 5px var(--color-ink); }
</style>
