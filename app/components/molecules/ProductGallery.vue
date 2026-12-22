<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ images: string[], title: string, selected?: string }>()
const active = ref(props.selected ?? props.images[0] ?? '')
watch(() => props.selected, (value) => { if (value) active.value = value })
</script>

<template>
  <div class="gallery">
    <div class="main"><BaseImage :src="active" :alt="title" eager /></div>
    <div class="thumbs">
      <button v-for="(image, i) in images" :key="image" type="button" :aria-label="`${i + 1}. görsel`" :aria-pressed="image === active" @click="active = image"><BaseImage :src="image" alt="" /></button>
    </div>
  </div>
</template>

<style scoped>
.main { aspect-ratio: 4 / 3; border-radius: var(--radius); overflow: hidden; background: var(--color-surface); }
.thumbs { display: flex; gap: 10px; margin-top: 12px; overflow-x: auto; padding: 4px; }
.thumbs button { width: 84px; aspect-ratio: 4 / 3; flex-shrink: 0; border: 0; border-radius: var(--radius-sm); overflow: hidden; }
[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--color-accent); }
</style>
