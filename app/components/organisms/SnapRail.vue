<script setup lang="ts">
defineProps<{ label: string }>()
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function measure(): void {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft < 8
  atEnd.value = el.scrollLeft + el.clientWidth > el.scrollWidth - 8
}
const move = (direction: number): void => track.value?.scrollBy({ left: direction * track.value.clientWidth * 0.8, behavior: 'smooth' })
onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
})
onBeforeUnmount(() => window.removeEventListener('resize', measure))
</script>

<template>
  <div class="snap-rail">
    <div ref="track" class="track" role="group" :aria-label="label" tabindex="0" @scroll.passive="measure"><slot /></div>
    <button v-if="!atStart" type="button" class="prev" aria-label="Geri kaydır" @click="move(-1)"><NavIcon name="chevron-left" :size="20" /></button>
    <button v-if="!atEnd" type="button" class="next" aria-label="İleri kaydır" @click="move(1)"><NavIcon name="chevron-right" :size="20" /></button>
  </div>
</template>

<style scoped>
.snap-rail { position: relative; }
.track { position: relative; display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.track > :slotted(*) { flex: 0 0 var(--item, clamp(250px, 29vw, 420px)); scroll-snap-align: start; }
button { position: absolute; top: 38%; width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: rgb(255 255 255 / 0.92); box-shadow: 0 2px 8px rgb(0 0 0 / 0.18); }
.prev { left: 8px; } .next { right: 8px; }
</style>
