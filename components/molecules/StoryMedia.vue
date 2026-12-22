<script setup lang="ts">
import type { StoryItem } from '~~/types'

defineProps<{ title: string, text: string, image: string, items?: StoryItem[] }>()
</script>

<template>
  <section class="story-media">
    <BaseImage :src="image" alt="" class="wide reveal" />
    <div class="story-inner reveal">
      <h2>{{ title }}</h2>
      <p class="lead">{{ text }}</p>
      <div v-if="items?.length" class="columns" :style="{ '--columns': items.length }">
        <div v-for="item in items" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.base-image.wide { display: block; width: calc(100% - 2 * clamp(0px, 3.3vw, 48px)); height: auto; aspect-ratio: 1329 / 600; margin: 0 auto 48px; border-radius: var(--radius); object-fit: cover; }
.columns { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); gap: 40px 24px; margin-top: 64px; }
h3 { margin-bottom: 8px; }
@media (max-width: 1000px) { .columns { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .columns { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } .base-image.wide { width: 100%; border-radius: 0; aspect-ratio: 4 / 3; margin-bottom: 32px; } }
</style>
