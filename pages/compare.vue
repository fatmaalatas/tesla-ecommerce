<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { COMPARE_SECTIONS, COMPARE_TRIMS, INCLUDED, QUICK_CHARGE, TOWING, compareDetails } from '~/data/compareDetails'
import { PAINT_NAMES } from '~/data/designOptions'
import { formatPrice } from '~/utils/format'
import { vehicleImage } from '~/utils/vehicles'

useSeoMeta({ title: 'Modelleri Karşılaştırın', description: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.', ogTitle: 'Modelleri Karşılaştırın | Tesla', ogDescription: 'Tesla modellerinin menzil, hız ve fiyatlarını yan yana görün.' })
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData('vehicles', () => fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }))

interface CompareCar { id: string, slug: string, name: string, drive: string, price: number, image: string, colors: string[], specs: Record<string, string> }
/** Katalogdaki araçlar ve ayrı sütunda gösterilebilen sürümler. */
const cars = computed<CompareCar[]>(() => (data.value ?? []).flatMap((v) => {
  const specs: Record<string, string> = { ...Object.fromEntries(v.specs.map(s => [s.name, s.value])), ...(QUICK_CHARGE[v.slug] ? { '15 dk içinde supercharge': QUICK_CHARGE[v.slug] } : {}), 'Çekme Kapasitesi': TOWING[v.slug] ?? '-' }
  const base: CompareCar = { id: v.slug, slug: v.slug, name: v.name, drive: specs['Sürüş'] ?? v.tagline, price: v.basePrice, image: v.image, colors: v.colors, specs }
  return [base, ...COMPARE_TRIMS.filter(t => t.of === v.slug).map(t => ({ ...base, id: t.id, drive: t.drive, price: t.price, image: vehicleImage(v.slug, t.color), specs: { ...specs, ...t.specs } }))]
}))
const options = computed(() => cars.value.map(c => ({ value: c.id, label: c.id === c.slug ? c.name : `${c.name} ${c.drive}` })))
const LIMIT = 3
const picks = ref(['model-y', 'model-y-premium'])
const columns = computed(() => picks.value.map(id => cars.value.find(c => c.id === id)))
function add(): void {
  const next = cars.value.find(c => !picks.value.includes(c.id))
  if (next && picks.value.length < LIMIT) picks.value.push(next.id)
}
const remove = (index: number): void => { picks.value.splice(index, 1) }

const rowsOf = (names: string[]) => names.map(name => ({ name, values: columns.value.map(c => c?.specs[name] ?? '-') })).filter(row => row.values.some(v => v !== '-'))
const top = computed(() => [
  { id: 'fiyat', title: 'Başlangıç Fiyatı', rows: [{ name: 'Başlangıç Fiyatı', values: columns.value.map(c => c ? formatPrice(c.price) : '-') }] },
  { id: 'menzil', title: 'Menzil ve Performans', rows: rowsOf(['Menzil (WLTP)', '0-100 km/s', '15 dk içinde supercharge', 'Azami Hız']) }
])
const bottom = computed(() => [
  { id: 'cekme', title: 'Çekme Kapasitesi', rows: rowsOf(['Çekme Kapasitesi']) },
  { id: 'bagaj', title: 'Toplam Bagaj Alanı', rows: rowsOf(['Bagaj Alanı', 'Koltuklar']) }
].filter(s => s.rows.length))
/** Donanım listeleri; verisi olmayan modelde çizgi gösterilir. */
const equipment = computed(() => COMPARE_SECTIONS.map((title, i) => ({ id: `donanim-${i}`, title, values: columns.value.map(c => (c && compareDetails[c.id]?.[title]) ?? []) })))
const links = computed(() => [...top.value, { id: 'abonelik', title: 'Tesla Assisted Driving Basic' }, { id: 'renkler', title: 'Dış Renkler' }, ...equipment.value, ...bottom.value, { id: 'dahil', title: 'Tüm Modellere Dahildir' }])
const SWATCHES: Record<string, string> = { white: '#f2f2f2', black: '#111214', blue: '#1f3f77', silver: '#b9bcc2', red: '#9c1420', graphite: '#4b4d50' }
</script>

<template>
  <div class="compare" :style="{ '--count': columns.length }">
    <h1>Modelleri Karşılaştırın</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <div v-else class="body">
      <nav aria-label="Karşılaştırma başlıkları"><a v-for="link in links" :key="link.id" :href="`#${link.id}`">{{ link.title }}</a></nav>
      <div>
        <div class="picker">
          <div class="columns">
            <article v-for="(car, i) in columns" :key="i">
              <div class="car"><BaseImage v-if="car" :src="car.image" :alt="`${car.name} ${car.drive}`" /><button v-if="columns.length > 2" type="button" class="remove" :aria-label="`${car?.name ?? 'Aracı'} karşılaştırmadan çıkar`" @click="remove(i)"><NavIcon name="close" :size="16" /></button></div>
              <div class="name"><strong>{{ car?.name }}</strong><span class="toggle"><NavIcon name="chevron-down" :size="18" /><BaseSelect v-model="picks[i]" :options="options" :label="`${i + 1}. model`" /></span></div>
              <p>{{ car?.drive }}</p>
              <div v-if="car" class="cta"><BaseButton :to="`/design/${car.slug}`">Şimdi sipariş et</BaseButton><BaseButton variant="surface" :to="`/drive?model=${car.slug}`">Test Sürüşü</BaseButton></div>
            </article>
          </div>
          <button v-if="columns.length < LIMIT" type="button" class="add" @click="add"><span><NavIcon name="plus" :size="22" /></span>Ekle</button>
        </div>

        <section v-for="s in top" :id="s.id" :key="s.id"><h2>{{ s.title }}</h2><div v-for="row in s.rows" :key="row.name" class="columns row"><p v-for="(value, i) in row.values" :key="i"><strong>{{ value }}</strong>{{ row.name }}</p></div></section>
        <section id="abonelik">
          <h2>Tesla Assisted Driving Basic</h2>
          <p class="info">Direksiyon, hız ve şerit değiştirme desteklerini bir araya getiren abonelik. Kontrol her zaman sürücüdedir; özelliklerin ülkedeki durumu yasal onaya bağlıdır.</p>
          <div class="columns row"><p v-for="(car, i) in columns" :key="i"><strong>{{ formatPrice(4990) }} /ay</strong>Aylık faturalandırılan abonelik</p></div>
        </section>
        <section id="renkler"><h2>Dış Renkler</h2><div class="columns row"><ul v-for="(car, i) in columns" :key="i" class="colors"><li v-for="c in car?.colors ?? []" :key="c"><i :style="{ background: SWATCHES[c] ?? '#ccc' }" />{{ PAINT_NAMES[c] ?? c }}</li></ul></div></section>
        <section v-for="s in equipment" :id="s.id" :key="s.id"><h2>{{ s.title }}</h2><div class="columns row"><ul v-for="(list, n) in s.values" :key="n"><li v-for="item in list" :key="item">{{ item }}</li><li v-if="!list.length">-</li></ul></div></section>
        <section v-for="s in bottom" :id="s.id" :key="s.id"><h2>{{ s.title }}</h2><div v-for="row in s.rows" :key="row.name" class="columns row"><p v-for="(value, i) in row.values" :key="i"><strong>{{ value }}</strong>{{ row.name }}</p></div></section>
        <section id="dahil"><h2>Tüm Modellere Dahildir</h2><dl class="included"><div v-for="item in INCLUDED" :key="item.title"><dt>{{ item.title }}</dt><dd>{{ item.text }}</dd></div></dl></section>
        <p class="form-note note">Özellikler ve fiyatlar örnek veridir.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.compare { padding: 40px 36px 72px; } h1 { font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; text-align: center; }
.body { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 0 clamp(24px, 8.7vw, 126px); margin-top: 24px; }
nav { position: sticky; top: calc(var(--nav-height) + 24px); align-self: start; display: grid; gap: 24px; font-size: 14px; line-height: 20px; } nav a { color: var(--color-muted); font-weight: 500; text-decoration: none; } nav a:hover { color: var(--color-ink); text-decoration: underline; text-underline-offset: 4px; }
.columns { display: grid; grid-template-columns: repeat(var(--count), minmax(0, 320px)); gap: 28px; }
.picker { position: sticky; z-index: 5; top: var(--nav-height); display: flex; gap: 40px; padding: 8px 0 20px; background: var(--color-white); }
.picker .columns { flex: 0 1 calc(var(--count) * 320px + (var(--count) - 1) * 28px); } .car { position: relative; aspect-ratio: 21 / 10; } .car .base-image { object-fit: contain; } .remove { position: absolute; top: 0; right: 0; width: 28px; height: 28px; display: grid; place-items: center; padding: 0; border: 0; border-radius: var(--radius-sm); background: var(--color-surface); }
.name { display: flex; align-items: center; gap: 10px; margin-top: 8px; font-size: clamp(20px, 1.95vw, 28px); line-height: 36px; } .name strong { font-weight: 500; }
.toggle { position: relative; flex: none; width: 32px; height: 32px; display: grid; place-items: center; border-radius: var(--radius-sm); background: var(--color-surface); } .toggle:hover { background: var(--color-divider); } .toggle :deep(.base-select) { position: absolute; inset: 0; width: 100%; min-height: 0; height: 100%; padding: 0; opacity: 0; cursor: pointer; } .toggle:focus-within { outline: 2px solid var(--color-accent); outline-offset: 2px; }
article p { min-height: 28px; color: var(--color-muted); font-size: clamp(14px, 1.2vw, 17px); line-height: 24px; } .cta { display: flex; gap: 8px; margin-top: 16px; } .cta > * { flex: 1 1 0; padding: 0 8px; }
.add { flex: none; align-self: flex-start; display: grid; justify-items: center; gap: 8px; margin-top: 56px; padding: 0; border: 0; background: none; color: var(--color-ink); font-size: 14px; line-height: 20px; } .add span { width: 40px; height: 40px; display: grid; place-items: center; border-radius: var(--radius-sm); background: var(--color-surface); } .add:hover span { background: var(--color-divider); }
section { padding-top: 64px; scroll-margin-top: calc(var(--nav-height) + 270px); }
h2 { padding-bottom: 10px; border-bottom: 1px solid var(--color-divider); font-size: 17px; font-weight: 500; line-height: 24px; } .row { margin-top: 24px; } .row p, .info { color: var(--color-muted); font-size: 14px; line-height: 20px; } .info { margin-top: 16px; } .row strong { display: block; color: var(--color-ink); font-size: clamp(17px, 1.67vw, 24px); font-weight: 500; line-height: 32px; }
.row ul { display: grid; gap: 14px; align-content: start; margin: 0; padding: 0; list-style: none; color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } .colors li { display: flex; align-items: center; gap: 10px; } .colors i { width: 24px; height: 24px; flex: none; border: 1px solid var(--color-border); border-radius: 50%; }
.included { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; margin-top: 24px; font-size: 14px; line-height: 20px; } .included dt { font-weight: 500; } .included dd { margin-top: 4px; color: var(--color-muted); } .note { margin-top: 32px; }
@media (max-width: 1100px) { .cta { flex-direction: column; } .cta > * { flex: none; } section { scroll-margin-top: calc(var(--nav-height) + 300px); } }
@media (max-width: 860px) { .compare { padding: 32px 20px 56px; } .body { grid-template-columns: minmax(0, 1fr); } nav { display: none; } .columns { gap: 14px; } .picker { gap: 12px; } .add { margin-top: 24px; } .name { gap: 6px; font-size: 17px; line-height: 24px; } article p { min-height: 72px; } .colors li { gap: 6px; } }
</style>
