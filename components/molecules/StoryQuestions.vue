<script setup lang="ts">
import type { StoryItem } from '~~/types'

/** Görselsiz, satır satır açılan başlıklar (Yöntem, SSS). */
defineProps<{ title: string, items: StoryItem[] }>()
</script>

<template>
  <section class="story-inner story-questions">
    <h2>{{ title }}</h2>
    <details v-for="item in items" :key="item.title">
      <summary><NavIcon name="chevron-right" :size="16" />{{ item.title }}</summary>
      <p>{{ item.text }} <NuxtLink v-if="item.link" :to="item.link.href">{{ item.link.label }}</NuxtLink></p>
    </details>
  </section>
</template>

<style scoped>
.story-questions h2 { margin-bottom: 12px; font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; }
summary { display: flex; align-items: flex-start; gap: 8px; padding: 12px 0; color: var(--color-text-secondary); font-size: 17px; font-weight: 500; line-height: 24px; list-style: none; cursor: pointer; } summary::-webkit-details-marker { display: none; } summary:hover { color: var(--story-ink); }
.nav-icon { margin-top: 4px; transition: transform 0.25s ease; } [open] .nav-icon { transform: rotate(90deg); }
p { max-width: 900px; padding: 0 0 16px 24px; color: var(--story-muted); font-size: 14px; line-height: 20px; } a { color: inherit; font-weight: 500; text-underline-offset: 4px; }
</style>
