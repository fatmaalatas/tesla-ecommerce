<script setup lang="ts">
/** Yuvarlak seçenek düğmesi: jant fotoğrafı ya da kabin rengi gösterir. */
defineProps<{ label: string, selected?: boolean, image?: string, tone?: string }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :class="['round-option', tone, { selected }]" :aria-label="label" :title="label" :aria-pressed="selected" @click="$emit('select')">
    <BaseImage v-if="image" :src="image" alt="" />
  </button>
</template>

<style scoped>
.round-option { width: 40px; height: 40px; padding: 0; overflow: hidden; border: 0; border-radius: 50%; background: #222; }
.selected { box-shadow: 0 0 0 3px var(--color-surface), 0 0 0 5px var(--color-ink); }
.black { background: radial-gradient(circle at 50% 35%, #4a4c50, #17181a 70%); } .white { background: linear-gradient(90deg, #f3f3f1 50%, #1d1e20 50%); border: 1px solid var(--color-border); }
</style>
