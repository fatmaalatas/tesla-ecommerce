<script setup lang="ts">
import type { BarGroup } from '~~/types'

/** Öbekli sütun grafik: ilk seri vurgulanır, karşılaştırılan seriler gri tonlarındadır. Değerler her sütunun üstünde yazılıdır. */
const props = defineProps<{ title: string, text: string, series: string[], groups: BarGroup[], max: number }>()
const STEPS = 5
const ticks = computed(() => Array.from({ length: STEPS + 1 }, (_, i) => props.max - (props.max / STEPS) * i))
const nameOf = (tick: number): string => tick ? `${Math.round(tick / 1_000_000)}M` : '0'
</script>

<template>
  <section class="story-inner story-bars">
    <h2>{{ title }}</h2>
    <p class="lead">{{ text }}</p>
    <figure>
      <ul class="legend" aria-hidden="true"><li v-for="(name, i) in series" :key="name"><i :class="`s${i}`" />{{ name }}</li></ul>
      <div class="plot" aria-hidden="true">
        <div class="axis"><span v-for="tick in ticks" :key="tick">{{ nameOf(tick) }}</span></div>
        <div v-for="group in groups" :key="group.name" class="group">
          <div class="bars">
            <div v-for="(bar, i) in group.values" :key="i" class="bar" :title="`${series[i]}: ${bar.label}`"><span>{{ bar.label }}</span><i :class="`s${i}`" :style="{ height: `${bar.value / max * 100}%` }" /></div>
          </div>
          <strong>{{ group.name }}</strong>
        </div>
      </div>
      <div class="sr-only"><table>
        <caption>{{ title }}</caption>
        <thead><tr><th scope="col">Sürüş</th><th v-for="group in groups" :key="group.name" scope="col">{{ group.name }}</th></tr></thead>
        <tbody><tr v-for="(name, i) in series" :key="name"><th scope="row">{{ name }}</th><td v-for="group in groups" :key="group.name">{{ group.values[i]?.label }}</td></tr></tbody>
      </table></div>
    </figure>
  </section>
</template>

<style scoped>
figure { position: relative; margin: 24px 0 0; padding: 28px clamp(16px, 3vw, 44px) 32px; border-radius: var(--radius); background: var(--color-card); }
.legend { display: flex; flex-wrap: wrap; gap: 8px 28px; margin: 0 0 36px; padding: 0; list-style: none; color: var(--color-text-secondary); font-size: 13px; line-height: 20px; } .legend li { display: flex; align-items: center; gap: 8px; } .legend i { flex: none; width: 14px; height: 14px; border-radius: 50%; }
.s0 { background: var(--color-accent); } .s1 { background: #8e8e8e; } .s2 { background: #bdbebf; } .s3 { background: #dcdddf; }
.plot { --height: 320px; position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-left: 40px; }
.axis { position: absolute; inset: 0 0 auto; height: var(--height); display: flex; flex-direction: column; justify-content: space-between; } .axis span { position: relative; height: 0; border-top: 1px solid var(--color-divider); color: var(--color-muted); font-size: 12px; line-height: 0; text-indent: -36px; } .axis span:last-child { border-color: #a2a3a5; }
.bars { position: relative; height: var(--height); display: flex; justify-content: center; align-items: flex-end; gap: clamp(4px, 1vw, 14px); padding: 0 4%; }
.bar { flex: 0 1 72px; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; text-align: center; } .bar span { color: var(--color-text-secondary); font-size: 13px; line-height: 22px; } .bar:first-child span { font-weight: 500; } .bar i { display: block; border-radius: 4px 4px 0 0; transition: filter 0.2s; } .bar:hover i { filter: brightness(0.92); }
.group strong { display: block; margin-top: 12px; padding: 0 8px; color: var(--color-text-secondary); font-size: 13px; font-weight: 400; line-height: 18px; text-align: center; }
@media (max-width: 640px) { .plot { --height: 220px; margin-left: 32px; } .axis span { text-indent: -30px; } .bar span { font-size: 11px; } }
</style>
