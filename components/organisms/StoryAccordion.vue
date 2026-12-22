<script setup lang="ts">
import type { StoryItem } from '~~/types'

defineProps<{ title: string, items: StoryItem[] }>()
const active = ref(0)
</script>

<template>
  <section class="story-inner story-accordion">
    <h2 class="sr-only">{{ title }}</h2>
    <div>
      <div v-for="(item, i) in items" :key="item.title" :class="['item', { on: i === active }]">
        <h3><button type="button" :aria-expanded="i === active" @click="active = i">{{ item.title }}</button></h3>
        <div class="fold"><p>{{ item.text }}</p></div>
      </div>
    </div>
    <div class="stage reveal"><BaseImage v-for="(item, i) in items" :key="item.title" :src="item.image ?? ''" alt="" :class="{ on: i === active }" /></div>
  </section>
</template>

<style scoped>
.story-accordion { display: grid; grid-template-columns: minmax(0, 432fr) minmax(0, 607fr); gap: 64px; align-items: center; }
h3 { margin: 0; } h3 button { width: 100%; padding: 0; border: 0; background: none; color: var(--story-muted); font-size: 24px; font-weight: 500; line-height: 28px; letter-spacing: -0.02em; text-align: left; transition: color 0.3s; }
.on h3 button, h3 button:hover { color: var(--story-ink); }
.item { padding: 16px 0; } .fold { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 0.45s ease, visibility 0.45s; } .on .fold { grid-template-rows: 1fr; visibility: visible; }
.fold p { overflow: hidden; color: var(--story-muted); font-size: 14px; line-height: 20px; } .fold p::before { content: ''; display: block; height: 8px; }
.stage { position: relative; aspect-ratio: 4 / 3; border-radius: var(--radius); overflow: hidden; background: #17181a; }
.stage .base-image { position: absolute; inset: 0; opacity: 0; transition: opacity 0.7s ease; } .stage .on { opacity: 1; }
@media (max-width: 860px) { .story-accordion { grid-template-columns: minmax(0, 1fr); gap: 32px; } .stage { order: -1; } }
</style>
