<script setup lang="ts">
import type { StoryItem } from '~~/types'

const props = defineProps<{ label: string, items: StoryItem[] }>()
const track = ref<HTMLElement | null>(null)
const active = ref(0)
const atEnd = ref(false)

const step = (): number => {
  const [first, second] = [...(track.value?.children ?? [])] as HTMLElement[]
  return first && second ? second.offsetLeft - first.offsetLeft : 1
}
function measure(): void {
  const el = track.value
  if (!el) return
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 8
  active.value = atEnd.value ? props.items.length - 1 : Math.round(el.scrollLeft / step())
}
const show = (index: number): void => track.value?.scrollTo({ left: index * step(), behavior: 'smooth' })
</script>

<template>
  <div class="card-rail">
    <div ref="track" class="track" role="group" :aria-label="label" tabindex="0" @scroll.passive="measure">
      <article v-for="item in items" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p><p v-if="item.link" class="links"><NuxtLink :to="item.link.href">{{ item.link.label }}</NuxtLink><NuxtLink v-if="item.more" :to="item.more.href">{{ item.more.label }}</NuxtLink></p></article>
    </div>
    <button v-if="active > 0" type="button" class="arrow prev" aria-label="Önceki kart" @click="show(active - 1)"><NavIcon name="chevron-left" :size="20" /></button>
    <button v-if="!atEnd" type="button" class="arrow next" aria-label="Sonraki kart" @click="show(active + 1)"><NavIcon name="chevron-right" :size="20" /></button>
    <div class="dots"><button v-for="(item, i) in items" :key="item.title" type="button" :aria-label="item.title" :aria-current="i === active" @click="show(i)" /></div>
  </div>
</template>

<style scoped>
.card-rail { --edge: clamp(20px, 11.2vw, 168px); position: relative; margin-top: 64px; }
.track { position: relative; display: flex; gap: 24px; padding-inline: var(--edge); overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--edge); scrollbar-width: none; }
article { flex: 0 0 min(420px, 84vw); min-height: 270px; padding: 24px; border-radius: var(--radius-sm); background: var(--color-surface); scroll-snap-align: start; }
h3 { margin-bottom: 8px; } p { color: var(--story-muted); font-size: clamp(17px, 1.4vw, 20px); line-height: 1.4; }
.links { display: flex; gap: 20px; margin-top: 16px; font-size: 14px; line-height: 20px; } .links a { color: var(--color-text-secondary); font-weight: 500; text-underline-offset: 5px; }
.arrow { position: absolute; top: 115px; width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: var(--color-card); box-shadow: 0 2px 8px rgb(0 0 0 / 0.18); } .prev { left: 48px; } .next { right: 48px; }
.dots { display: flex; justify-content: center; margin-top: 20px; } .dots button { width: 20px; height: 24px; padding: 0; border: 0; background: radial-gradient(circle, #8e8e8e 5px, transparent 6px); } .dots [aria-current='true'] { background: radial-gradient(circle, var(--color-ink) 5px, transparent 6px); }
@media (max-width: 700px) { .arrow { display: none; } article { min-height: 230px; } }
</style>
