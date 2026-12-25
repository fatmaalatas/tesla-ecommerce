<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

/** Pazartesiyle başlayan aylık takvim. Tarihler YYYY-AA-GG biçimindedir. */
const props = defineProps<{ id?: string, min: string, max: string }>()
const model = defineModel<string>({ default: '' })
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']
const DAYS = [['P', 'Pazartesi'], ['S', 'Salı'], ['Ç', 'Çarşamba'], ['P', 'Perşembe'], ['C', 'Cuma'], ['C', 'Cumartesi'], ['P', 'Pazar']]
const root = ref<HTMLElement | null>(null)
const open = ref(false)
/** Gösterilen ay: YYYY-AA */
const month = ref((model.value || props.min).slice(0, 7))
const parts = computed(() => month.value.split('-').map(Number) as [number, number])
const title = computed(() => `${MONTHS[parts.value[1] - 1]} ${parts.value[0]}`)
const label = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return `${d} ${MONTHS[m - 1]} ${y}`
}
const days = computed(() => {
  const [y, m] = parts.value
  const blanks = (new Date(y, m - 1, 1).getDay() + 6) % 7
  const count = new Date(y, m, 0).getDate()
  return { blanks, list: Array.from({ length: count }, (_, i) => `${month.value}-${String(i + 1).padStart(2, '0')}`) }
})
function move(step: number): void {
  const next = new Date(parts.value[0], parts.value[1] - 1 + step, 1)
  month.value = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`
}
function choose(iso: string): void {
  model.value = iso
  open.value = false
}
function toggle(): void {
  open.value = !open.value
  if (model.value) month.value = model.value.slice(0, 7)
}
const outside = (event: MouseEvent): void => { if (!root.value?.contains(event.target as Node)) open.value = false }
onMounted(() => document.addEventListener('click', outside))
onBeforeUnmount(() => document.removeEventListener('click', outside))
</script>

<template>
  <div ref="root" class="date-picker" @keydown.esc="open = false">
    <button :id="id" type="button" class="field" aria-haspopup="dialog" :aria-expanded="open" @click="toggle">{{ model ? label(model) : 'Tarih seçin' }}<NavIcon name="calendar" :size="20" /></button>
    <div v-if="open" class="calendar" role="dialog" aria-label="Tarih seçin">
      <div class="top">
        <button type="button" aria-label="Önceki ay" :disabled="month <= min.slice(0, 7)" @click="move(-1)"><NavIcon name="chevron-left" :size="18" /></button>
        <strong aria-live="polite">{{ title }}</strong>
        <button type="button" aria-label="Sonraki ay" :disabled="month >= max.slice(0, 7)" @click="move(1)"><NavIcon name="chevron-right" :size="18" /></button>
      </div>
      <div class="grid head"><abbr v-for="d in DAYS" :key="d[1]" :title="d[1]">{{ d[0] }}</abbr></div>
      <div class="grid"><span v-for="n in days.blanks" :key="`b${n}`" /><button v-for="iso in days.list" :key="iso" type="button" :disabled="iso < min || iso > max" :aria-pressed="iso === model" :aria-label="label(iso)" @click="choose(iso)">{{ Number(iso.slice(8)) }}</button></div>
    </div>
  </div>
</template>

<style scoped>
.date-picker { position: relative; }
.field { display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 40px; padding: 8px 16px; border: 0; border-radius: var(--radius-sm); background: var(--color-surface); font-size: 14px; font-weight: 500; }
.calendar { position: absolute; z-index: 30; top: calc(100% + 8px); left: 0; width: 300px; padding: 16px; border-radius: var(--radius); background: var(--color-card); box-shadow: 0 4px 24px rgb(0 0 0 / 0.18); }
.top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; } strong { font-size: 14px; font-weight: 500; }
.calendar button { display: grid; place-items: center; height: 36px; padding: 0; border: 0; border-radius: var(--radius-sm); background: none; font-size: 14px; } .top button { width: 36px; }
.calendar button:hover:not(:disabled) { background: var(--color-surface); } .calendar button:disabled { color: #a3a5a8; } .calendar .grid [aria-pressed='true'] { background: var(--color-accent); color: #fff; }
.grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; } .head { margin-bottom: 4px; text-align: center; color: var(--color-muted); font-size: 12px; } abbr { text-decoration: none; }
</style>
