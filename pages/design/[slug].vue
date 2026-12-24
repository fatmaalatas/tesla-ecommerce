<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { PAINT_NAMES, optionsFor, type DesignOption } from '~/data/designOptions'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data: vehicle, error, refresh } = await useAsyncData(`vehicle:${slug}`, () => fetchData<Vehicle>(`/vehicles/${slug}`))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
useSeoMeta({ title: () => `${vehicle.value?.name ?? 'Model'} tasarla`, description: 'Renk, jant ve kabin seçeneklerinizi belirleyin.', ogTitle: 'Kendin tasarla | Tesla' })

const { trims: PACKS, wheels: WHEELS, cabins: CABINS } = optionsFor(slug)
const COLOR_PRICE = 42000
const colors = computed(() => vehicle.value?.colors ?? [])
/** Fiyata dahil olan renk; sayfa bu renkle açılır. */
const included = computed(() => colors.value.includes('graphite') ? 'graphite' : colors.value[0] ?? 'white')
const asked = useRoute().query.color
const color = ref(typeof asked === 'string' && colors.value.includes(asked) ? asked : included.value)
const pack = ref('base')
const wheel = ref(WHEELS[0]?.id ?? '')
const cabin = ref(CABINS[0]?.id ?? '')
const subscribed = ref(false)
const pick = (list: DesignOption[], id: string): DesignOption => list.find(o => o.id === id) ?? { id: '', name: '', price: 0 }
const choices = computed(() => [pick(PACKS, pack.value), pick(WHEELS, wheel.value), pick(CABINS, cabin.value)])
const facts = computed(() => ['Menzil (WLTP)', 'Azami Hız', '0-100 km/s'].flatMap(name => vehicle.value?.specs.filter(s => s.name === name) ?? []))
const colorPrice = computed(() => color.value === included.value ? 0 : COLOR_PRICE)
const total = computed(() => (vehicle.value?.basePrice ?? 0) + colorPrice.value + choices.value.reduce((sum, o) => sum + o.price, 0))
const summary = computed(() => [choices.value[0]?.note, PAINT_NAMES[color.value], ...choices.value.slice(1).map(o => o.name)].filter(Boolean).join(' · '))
const chosenName = computed(() => PACKS.length && choices.value[0]?.name.startsWith(vehicle.value?.name ?? '-') ? choices.value[0].name : vehicle.value?.name ?? '')
const requestLink = computed(() => `/contact?konu=${encodeURIComponent(`Ön talep: ${chosenName.value} (${summary.value}), ${formatPrice(total.value)}`)}`)
const extra = (price: number): string => price ? `+${formatPrice(price)}` : 'Dahil'
function shiftColor(step: number): void {
  const count = colors.value.length
  color.value = colors.value[(colors.value.indexOf(color.value) + step + count) % count] ?? color.value
}
</script>

<template>
  <div>
    <ErrorState v-if="error" @retry="refresh()" />
    <EmptyState v-else-if="vehicle && vehicle.kind !== 'vehicle'" title="Bu ürün için tasarım aracı yok" action-label="Ürüne dön" :action-to="`/models/${vehicle.slug}`" />
    <template v-else-if="vehicle">
      <div class="designer">
        <div class="view">
          <div class="car"><BaseImage :src="vehicleImage(vehicle.slug, color)" :alt="`${COLOR_NAMES[color]} ${vehicle.name}`" eager /></div>
          <div class="pager">
            <button type="button" aria-label="Önceki renk" @click="shiftColor(-1)"><NavIcon name="chevron-left" :size="18" /></button>
            <span class="dots" aria-hidden="true"><i v-for="c in colors" :key="c" :class="{ on: c === color }" /></span>
            <button type="button" aria-label="Sonraki renk" @click="shiftColor(1)"><NavIcon name="chevron-right" :size="18" /></button>
          </div>
        </div>
        <div class="options">
          <h1 class="page-title">{{ vehicle.name }}</h1>
          <p class="lead">{{ vehicle.tagline }}</p>
          <div class="box">
            <dl><div v-for="s in facts" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
            <BaseRadio v-for="o in PACKS" :key="o.id" v-model="pack" name="pack" :value="o.id"><span class="row"><span>{{ o.name }}<small v-if="o.note">{{ o.note }}</small></span> <b>{{ formatPrice(vehicle.basePrice + o.price) }}</b></span></BaseRadio>
            <NuxtLink to="/compare" class="compare">Modelleri Karşılaştırın <NavIcon name="chevron-right" :size="16" /></NuxtLink>
          </div>
          <section><h2>Dış</h2><div class="swatches"><ColorSwatch v-for="c in colors" :key="c" :color="c" :label="PAINT_NAMES[c] ?? c" :selected="c === color" @select="color = c" /></div><p class="picked">{{ PAINT_NAMES[color] }} <b>{{ extra(colorPrice) }}</b></p></section>
          <section><h2>Jantlar</h2><BaseRadio v-for="o in WHEELS" :key="o.id" v-model="wheel" name="wheel" :value="o.id"><span class="row">{{ o.name }} <b>{{ extra(o.price) }}</b></span></BaseRadio></section>
          <section><h2>İç Mekan</h2><BaseRadio v-for="o in CABINS" :key="o.id" v-model="cabin" name="cabin" :value="o.id"><span class="row">{{ o.name }} <b>{{ extra(o.price) }}</b></span></BaseRadio></section>
          <section><h2>Tesla Assisted Driving Basic</h2><p class="assist">Şeridi ve hızı korumaya, şerit değiştirmeye ve park etmeye yardım eden özellikler. Türkiye'de henüz sunulmuyor; açıldığında yasal onaya bağlı olacak ve sürücünün dikkati yine gerekecek.</p><BaseCheckbox v-model="subscribed" label="Aylık Abonelik - ₺ 4.990 /ay" /></section>
          <p class="form-note">Araçlar çevrim içi satılmaz; fiyatlar ve seçenekler örnektir.</p>
        </div>
      </div>
      <div class="summary">
        <div class="chosen"><strong>{{ chosenName }}</strong><span>{{ summary }}</span></div>
        <div class="total" role="status"><strong>{{ formatPrice(total) }}</strong><span>Örnek fiyat</span></div>
        <BaseButton variant="surface" :to="`/drive?model=${vehicle.slug}`">Test Sürüşü</BaseButton><BaseButton :to="requestLink">Ön Talep Beyanı Gönder</BaseButton>
      </div>
    </template>
    <BaseSpinner v-else />
  </div>
</template>

<style scoped>
.designer { display: grid; grid-template-columns: minmax(0, 1fr) 400px; gap: 48px; padding: 0 48px 56px; }
.view { position: sticky; top: var(--nav-height); align-self: start; height: calc(100svh - var(--nav-height) - 84px); min-height: 380px; display: flex; flex-direction: column; justify-content: center; gap: 40px; }
.car { width: 100%; flex: 0 1 auto; min-height: 0; aspect-ratio: 15 / 8; }
.pager { display: flex; justify-content: center; align-items: center; gap: 14px; } .pager button { width: 38px; height: 38px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: var(--color-surface); }
.dots { display: flex; gap: 8px; } .dots i { width: 8px; height: 8px; border-radius: 50%; background: #b8b9bc; } .dots .on { background: var(--color-ink); }
.options { padding-top: 32px; display: grid; gap: 32px; } .options h1, .lead { text-align: center; } .lead { margin-top: -28px; color: var(--color-muted); }
.box { display: grid; gap: 12px; padding: 24px; border-radius: var(--radius); background: var(--color-surface); } .box :deep(.base-radio) { background: #fff; }
dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 8px; } dl div { display: grid; align-content: start; } dd { font-size: 20px; letter-spacing: -0.02em; font-weight: 500; } dt { font-size: 12px; color: var(--color-muted); }
.options section { display: grid; gap: 12px; } h2 { font-size: 28px; letter-spacing: -0.02em; font-weight: 500; text-align: center; }
.row { display: flex; justify-content: space-between; gap: 12px; font-size: 14px; font-weight: 500; } b { font-weight: 500; color: var(--color-muted); }
.compare { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-radius: var(--radius); background: #fff; color: inherit; text-decoration: none; font-size: 14px; font-weight: 500; }
.swatches { display: flex; justify-content: center; gap: 14px; } .picked { text-align: center; font-size: 14px; font-weight: 500; }
.summary { position: sticky; bottom: 0; z-index: 40; display: flex; align-items: center; gap: 32px; padding: 14px 48px; background: #fff; box-shadow: 0 -2px 8px rgb(0 0 0 / 0.1); }
.chosen { margin-right: auto; min-width: 0; } .summary strong { display: block; font-size: 18px; font-weight: 500; } .summary span { font-size: 12px; color: var(--color-muted); }
@media (max-width: 960px) { .designer { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0 20px 40px; } .view { position: static; height: auto; min-height: 0; gap: 20px; padding: 28px 0 0; } .summary { padding: 12px 20px; gap: 16px; } .chosen span { display: none; } }
@media (max-width: 480px) { .chosen { display: none; } .total { margin-right: auto; } }
.row small { display: block; font-size: 12px; font-weight: 400; color: var(--color-muted); } .assist { margin-bottom: 14px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); }
</style>
