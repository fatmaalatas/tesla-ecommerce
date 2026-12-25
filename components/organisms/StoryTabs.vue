<script setup lang="ts">
import type { StoryItem } from '~~/types'

const props = defineProps<{ title: string, items: StoryItem[] }>()
const active = ref(0)
/** Yalnızca sayfa açıkken ve kullanıcı seçim yapmadıysa kendi kendine ilerler. */
const auto = ref(false)
onMounted(() => { auto.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches })
function select(index: number): void {
  active.value = index
  auto.value = false
}
const next = (): void => { if (auto.value) active.value = (active.value + 1) % props.items.length }
</script>

<template>
  <section class="story-inner">
    <h2 class="sr-only">{{ title }}</h2>
    <div class="stage reveal">
      <template v-for="(item, i) in items" :key="item.title">
        <BaseVideo v-if="item.video" :src="item.video" :poster="item.image ?? ''" :paused="i !== active" :class="['layer', { on: i === active }]" />
        <BaseImage v-else :src="item.image ?? ''" alt="" :class="['layer', { on: i === active }]" />
      </template>
    </div>
    <div class="tabs" :style="{ '--columns': items.length }" role="group" :aria-label="title">
      <button v-for="(item, i) in items" :key="item.title" type="button" :aria-pressed="i === active" @click="select(i)">
        <span class="bar"><i :class="{ run: auto && i === active, full: !auto && i === active }" @animationend="next" /></span>
        <strong>{{ item.title }}</strong><span class="text">{{ item.text }}</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.stage { position: relative; aspect-ratio: 1103 / 473; border-radius: var(--radius); overflow: hidden; background: #17181a; }
.stage > .layer { position: absolute; inset: 0; opacity: 0; visibility: hidden; transition: opacity 0.8s ease, visibility 0.8s; } .stage > .on { opacity: 1; visibility: visible; }
.tabs { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); gap: 24px; margin-top: 32px; }
button { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0; background: none; color: var(--story-muted); text-align: left; opacity: 0.86; transition: opacity 0.4s ease; }
button:hover, [aria-pressed='true'] { opacity: 1; } [aria-pressed='true'] { color: var(--story-ink); }
strong { font-size: 14px; font-weight: 500; line-height: 20px; } .text { font-size: 14px; line-height: 20px; }
.bar { height: 2px; width: 100%; margin-bottom: 8px; background: var(--story-line); overflow: hidden; } .bar i { display: block; height: 100%; background: currentColor; transform: scaleX(0); transform-origin: left; } .bar .full { transform: none; }
.bar .run { animation: fill 6s linear forwards; } @keyframes fill { to { transform: none; } }
@media (max-width: 760px) { .stage { aspect-ratio: 4 / 3; } .tabs { grid-template-columns: minmax(0, 1fr); gap: 18px; } button:not([aria-pressed='true']) .text { display: none; } }
</style>
