<script setup lang="ts">
import type { StoryBlock } from '~~/types'

defineProps<{ blocks: StoryBlock[], theme: 'light' | 'dark' }>()
</script>

<template>
  <div :class="['model-story', theme]">
    <template v-for="(block, i) in blocks" :key="i">
      <StatRow v-if="block.type === 'stats'" :items="block.items" />
      <StoryMedia v-else-if="block.type === 'media'" :title="block.title" :text="block.text" :image="block.image" :items="block.items" />
      <StorySplit v-else-if="block.type === 'split'" :title="block.title" :text="block.text" :image="block.image" :reverse="block.reverse" />
      <StoryBanner v-else-if="block.type === 'banner'" :title="block.title" :text="block.text" :image="block.image" :align="block.align" />
      <StoryTabs v-else-if="block.type === 'tabs'" :title="block.title" :items="block.items" />
      <StoryAccordion v-else-if="block.type === 'accordion'" :title="block.title" :items="block.items" />
      <section v-else-if="block.type === 'app'" class="story-inner app">
        <div class="reveal"><h2>{{ block.title }}</h2><p class="lead">{{ block.text }}</p><ul><li v-for="item in block.items" :key="item.title"><strong>{{ item.title }}</strong>{{ item.text }}</li></ul></div>
        <EnergyAppPreview :title="block.title" />
      </section>
      <section v-else class="story-inner two reveal"><h2>{{ block.title }}</h2><p>{{ block.text }}</p></section>
    </template>
  </div>
</template>

<style scoped>
.model-story { --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); display: flex; flex-direction: column; gap: 128px; padding: 96px 0 128px; background: #fff; color: var(--story-ink); }
.dark { --story-ink: #fff; --story-muted: #d0d1d2; --story-line: #2c2d2f; background: #000; padding-top: 0; }
.model-story > .stat-row:first-child { margin-bottom: -88px; }
.dark > .stat-row { border-bottom: 1px solid var(--story-line); }
.model-story :deep(.story-inner) { width: 100%; padding-inline: clamp(20px, 11.2vw, 168px); }
.model-story :deep(h2) { font-size: clamp(30px, 3.34vw, 48px); font-weight: 500; line-height: 1.17; letter-spacing: -0.02em; }
.model-story :deep(h3) { font-size: clamp(24px, 2.36vw, 34px); font-weight: 500; line-height: 1.3; letter-spacing: -0.02em; }
.model-story :deep(.lead), .model-story :deep(.columns p) { margin-top: 4px; color: var(--story-muted); font-size: clamp(17px, 1.4vw, 20px); line-height: 1.4; }
.model-story :deep(.story-banner h2), .two h2 { font-size: clamp(26px, 1.95vw, 32px); line-height: 1.28; }
.two { display: grid; grid-template-columns: minmax(0, 427fr) minmax(0, 652fr); gap: 24px; } .two p { color: var(--story-muted); line-height: 20px; }
.app { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 64px; align-items: center; } .app > .phone { margin-right: clamp(0px, 6vw, 96px); }
.app ul { display: grid; gap: 20px; margin-top: 32px; list-style: none; padding: 0; max-width: 480px; } .app li { padding-top: 16px; border-top: 1px solid var(--story-line); color: var(--story-muted); line-height: 20px; } .app strong { display: block; margin-bottom: 4px; color: var(--story-ink); font-weight: 500; }
/* Bölümler ekrana girerken yumuşakça belirir; desteklemeyen tarayıcıda doğrudan görünür. */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .model-story :deep(.reveal) { animation: rise linear both; animation-timeline: view(); animation-range: entry 0% entry 45%; }
    @keyframes rise { from { opacity: 0; transform: translateY(36px); } }
  }
}
@media (max-width: 860px) { .model-story { gap: 80px; padding: 64px 0 80px; } .two, .app { grid-template-columns: minmax(0, 1fr); gap: 32px; } .app > .phone { margin: 0 auto; } }
</style>
