<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const props = defineProps<{ images: string[], title: string, selected?: string }>()
const track = ref<HTMLElement | null>(null)
const active = ref(0)

function show(index: number, behavior: ScrollBehavior = 'smooth'): void {
  const slide = track.value?.children[index]
  if (!(slide instanceof HTMLElement) || !track.value) return
  active.value = index
  track.value.scrollTo({ left: slide.offsetLeft, behavior })
}
/** Kullanıcı görselleri elle kaydırdığında küçük görseldeki işaret de ilerler. */
function follow(): void {
  const el = track.value
  const width = el?.firstElementChild?.clientWidth
  if (!el || !width) return
  const atEnd = el.scrollLeft + el.clientWidth > el.scrollWidth - 4
  active.value = atEnd ? props.images.length - 1 : Math.round(el.scrollLeft / width)
}
watch(() => props.selected, (value) => { if (value) show(props.images.indexOf(value)) })
onMounted(() => { if (props.selected) show(props.images.indexOf(props.selected), 'instant') })
</script>

<template>
  <div class="gallery">
    <div ref="track" class="track" role="group" :aria-label="`${title} görselleri`" tabindex="0" @scrollend.passive="follow">
      <div v-for="(image, i) in images" :key="image" class="slide"><BaseImage :src="image" :alt="i ? '' : title" :eager="i === 0" :priority="i === 0" /></div>
    </div>
    <div v-if="images.length > 1" class="thumbs">
      <button v-for="(image, i) in images" :key="image" type="button" :aria-label="`${i + 1}. görsel`" :aria-pressed="i === active" @click="show(i)"><BaseImage :src="image" alt="" /></button>
    </div>
  </div>
</template>

<style scoped>
.track { position: relative; display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; background: var(--color-surface); }
/* Sonraki görselin kenarı görünür; kaydırılabildiği anlaşılır. */
.slide { flex: 0 0 72%; aspect-ratio: 1; scroll-snap-align: start; } .slide:only-child { flex-basis: 100%; }
.thumbs { display: flex; gap: 16px; margin-top: 20px; overflow-x: auto; }
.thumbs button { flex: 0 1 162px; min-width: 64px; aspect-ratio: 1; padding: 0; border: 0; border-bottom: 2px solid transparent; background: none; }
.thumbs [aria-pressed='true'] { border-color: var(--color-ink); }
@media (max-width: 640px) { .slide { flex-basis: 88%; } .thumbs { gap: 8px; } }
</style>
