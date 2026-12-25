<script setup lang="ts">
import type { StoryItem, StoryLayout, StoryLink, StoryStat } from '~~/types'

withDefaults(defineProps<{ title: string, text: string, image: string, video?: string, alt?: string, shape?: 'strip' | 'half' | 'full', layout?: StoryLayout, items?: StoryItem[], stats?: StoryStat[], link?: StoryLink, actions?: StoryLink[] }>(), { link: undefined, video: undefined, alt: '', shape: undefined, layout: 'columns', items: () => [], stats: () => [], actions: () => [] })
</script>

<template>
  <section class="story-media">
    <BaseVideo v-if="video" :src="video" :poster="image" :alt="alt" :class="['wide', 'reveal', shape]" />
    <BaseImage v-else :src="image" :alt="alt" :class="['wide', 'reveal', shape]" />
    <div class="story-inner reveal">
      <h2>{{ title }}</h2>
      <p class="lead">{{ text }} <NuxtLink v-if="link" :to="link.href">{{ link.label }}</NuxtLink></p>
      <StatRow v-if="stats.length" :items="stats" />
      <div v-if="items.length && layout !== 'rail'" :class="['columns', layout]" :style="{ '--columns': items.length }">
        <div v-for="item in items" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }} <NuxtLink v-if="item.link" :to="item.link.href">{{ item.link.label }}</NuxtLink></p></div>
      </div>
      <div v-if="actions.length" class="actions"><BaseButton v-for="(action, i) in actions" :key="action.label" :to="action.href" :variant="i ? 'surface' : 'primary'">{{ action.label }}</BaseButton></div>
    </div>
    <StoryCardRail v-if="layout === 'rail'" :label="title" :items="items" />
  </section>
</template>

<style scoped>
.story-media > .wide { display: block; width: calc(100% - 2 * clamp(0px, 3.3vw, 48px)); height: auto; aspect-ratio: 1329 / 600; margin: 0 auto 48px; border-radius: var(--radius); object-fit: cover; }
.story-media > .wide.strip { aspect-ratio: 1329 / 472; } .story-media > .wide.half { aspect-ratio: 2; } .story-media > .wide.full { aspect-ratio: 16 / 9; }
.stat-row.stat-row { justify-content: flex-start; margin-top: 40px; padding: 0; } .stat-row :deep(div:first-child) { padding-left: 0; } .stat-row :deep(dt) { max-width: 260px; }
.columns { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); gap: 40px 24px; margin-top: 64px; }
.cards > div { padding: 24px 24px 40px; border-radius: var(--radius-sm); background: var(--color-surface); }
.lead a, .columns a { color: inherit; font-weight: 500; text-underline-offset: 5px; }
.actions { display: flex; gap: 8px; margin-top: 40px; } .actions > * { flex: 0 1 200px; }
h3 { margin-bottom: 8px; }
@media (max-width: 1000px) { .columns { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) { .columns { grid-template-columns: minmax(0, 1fr); margin-top: 40px; } .story-media > .wide.wide.wide { width: 100%; border-radius: 0; aspect-ratio: 4 / 3; margin-bottom: 32px; } }
</style>
