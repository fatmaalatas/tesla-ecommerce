<script setup lang="ts">
import type { DesignFeature } from '~~/types'

export type DesignSection = 'exterior' | 'interior' | 'assist'
/** Sağdaki bölüme göre dış, kabin ya da sürüş desteği görsellerini gösterir. */
const props = defineProps<{ name: string, car: string, alt: string, exterior: string[], interior: string[], lanes: string[], features: DesignFeature[], section: DesignSection, driveLink: string }>()

const slide = ref(0)
const panel = ref<DesignFeature['id'] | null>(null)
const feature = computed(() => props.features.find(f => f.id === panel.value))
const slides = computed(() => props.section === 'exterior' ? [props.car, ...props.exterior] : props.section === 'interior' ? props.interior : [''])
const onCar = computed(() => props.section === 'exterior' && slide.value === 0)
const move = (step: number): void => { slide.value = (slide.value + step + slides.value.length) % slides.value.length }
watch(() => [props.section, props.car], () => { slide.value = 0; panel.value = null })
</script>

<template>
  <div :class="['design-viewer', { photo: feature || !onCar && section !== 'assist' }]">
    <template v-if="feature">
      <BaseVideo v-if="feature.video" :key="feature.video" :src="feature.video" :poster="feature.image" :alt="feature.label" class="fill" eager />
      <BaseImage v-else :src="feature.image" :alt="feature.label" class="fill" eager />
      <div class="note" role="status"><h2>{{ feature.label }}</h2><ul><li v-for="item in feature.items" :key="item">{{ item }}</li></ul></div>
      <button type="button" class="close" aria-label="Kapat" @click="panel = null"><NavIcon name="close" :size="20" /></button>
      <div class="tabs"><button type="button" @click="panel = null">Genel Bakış</button><button v-for="f in features" :key="f.id" type="button" :aria-pressed="f.id === panel" @click="panel = f.id">{{ f.tab }}</button></div>
    </template>
    <template v-else>
      <div v-if="section === 'assist'" class="road" role="img" :aria-label="`Şeritte giden ${name}`"><BaseImage v-for="(lane, i) in lanes" :key="i" :src="lane" alt="" :class="`lane-${i}`" /></div>
      <div v-else-if="onCar" class="stage">
        <BaseImage :src="car" :alt="alt" eager />
        <button v-for="f in features" :key="f.id" type="button" :class="['spot', f.id]" @click="panel = f.id">{{ f.label }}<span><NavIcon name="plus" :size="14" /></span></button>
      </div>
      <BaseImage v-else :src="slides[slide] ?? car" :alt="`${name} ${section === 'interior' ? 'kabini' : 'dış görünümü'}`" class="fill" eager />
      <div class="controls">
        <NuxtLink :to="driveLink" class="drive">Test Sürüşü</NuxtLink>
        <div v-if="slides.length > 1" class="pager">
          <button type="button" aria-label="Önceki görsel" @click="move(-1)"><NavIcon name="chevron-left" :size="20" /></button>
          <div class="dots"><button v-for="(s, i) in slides" :key="s" type="button" :aria-label="`${i + 1}. görsel`" :aria-current="i === slide" @click="slide = i" /></div>
          <button type="button" aria-label="Sonraki görsel" @click="move(1)"><NavIcon name="chevron-right" :size="20" /></button>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.design-viewer { position: relative; height: 100%; overflow: hidden; display: flex; align-items: center; } .fill { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.stage { position: relative; width: 100%; padding: 0 5% 40px; } .stage .base-image { height: auto; aspect-ratio: 1400 / 691; object-fit: contain; }
.spot { position: absolute; display: flex; align-items: center; gap: 10px; padding: 4px 0 4px 10px; border: 0; border-left: 1px solid #b8b9bc; background: none; color: var(--color-muted); font-size: 14px; font-weight: 500; line-height: 20px; } .spot span { display: grid; place-items: center; width: 22px; height: 22px; border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-ink); } .spot:hover span { background: var(--color-divider); }
.tech, .interior { bottom: calc(100% - 44px); padding-bottom: 54px; align-items: flex-start; } .tech { left: 24%; } .interior { left: 52%; } .exterior, .comfort { top: calc(100% - 108px); padding-top: 52px; align-items: flex-end; } .exterior { left: 78%; white-space: nowrap; transform: translateX(-40%); } .comfort { left: 26%; }
.fill :deep(button) { bottom: 76px; left: 24px; }
.note { position: absolute; top: 24px; left: 40px; max-width: min(420px, 70%); padding: 16px 20px; border-radius: var(--radius); background: rgb(40 40 42 / 0.62); color: #fff; } .note h2 { font-size: 20px; font-weight: 500; } ul { display: grid; gap: 6px; margin-top: 8px; padding-left: 26px; list-style: disc; font-size: 13px; font-weight: 500; line-height: 18px; }
.close { position: absolute; top: 24px; right: 28px; width: 36px; height: 36px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: rgb(244 244 244 / 0.9); }
.tabs { position: absolute; bottom: 24px; left: 0; right: 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; } .tabs button { padding: 9px 20px; border: 0; border-radius: var(--radius-sm); background: rgb(57 60 65 / 0.72); color: #fff; font-size: 13px; font-weight: 500; } .tabs [aria-pressed='true'] { background: #fff; color: var(--color-ink); }
.controls { position: absolute; inset: auto 0 24px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding-left: 80px; } .drive { justify-self: start; padding: 10px 16px; border-radius: var(--radius-sm); background: var(--color-text-secondary); color: #fff; font-size: 14px; font-weight: 500; line-height: 20px; text-decoration: none; }
.pager { display: flex; gap: 12px; grid-column: 2; } .pager > * { height: 40px; border: 0; border-radius: var(--radius-sm); background: var(--color-surface); } .pager > button { width: 40px; display: grid; place-items: center; } .dots { display: flex; align-items: center; padding: 0 6px; } .dots button { width: 20px; height: 24px; padding: 0; border: 0; background: radial-gradient(circle, #b8b9bc 5px, transparent 6px); } .dots [aria-current='true'] { background: radial-gradient(circle, var(--color-ink) 5px, transparent 6px); }
.road { position: relative; width: 100%; height: 300px; border-block: 2px solid #b8b9bc; background: repeating-linear-gradient(90deg, #cfd0d2 0 48px, transparent 48px 88px) 0 33.3% / 100% 2px no-repeat, repeating-linear-gradient(90deg, #cfd0d2 0 48px, transparent 48px 88px) 0 66.6% / 100% 2px no-repeat; } .road .base-image { position: absolute; width: 24%; height: auto; aspect-ratio: 1400 / 691; object-fit: contain; }
.lane-0 { left: 6%; top: -12%; } .lane-1 { left: 38%; top: 22%; } .lane-2 { left: 62%; top: 55%; }
@media (max-width: 960px) { .controls { padding: 0 20px; bottom: 12px; } .drive { display: none; } .note { left: 16px; top: 16px; } .close { right: 16px; top: 16px; } .tabs { bottom: 12px; gap: 4px; } .tabs button { padding: 8px 10px; font-size: 12px; } .stage { padding: 0 3% 36px; } .spot { font-size: 12px; gap: 6px; } .tech, .interior { bottom: calc(100% - 20px); padding-bottom: 24px; } .exterior, .comfort { top: calc(100% - 66px); padding-top: 22px; } .road { height: 180px; } }
</style>
