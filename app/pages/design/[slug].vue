<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { formatPrice } from '~/utils/format'

const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data: vehicle, error, refresh } = await useAsyncData(`vehicle:${slug}`, () => fetchData<Vehicle>(`/vehicles/${slug}`))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
useSeoMeta({ title: () => `${vehicle.value?.name ?? 'Model'} tasarla`, description: 'Renk, jant ve kabin seçeneklerinizi belirleyin.', ogTitle: 'Kendin tasarla | VOLTA' })

const COLOR_NAMES: Record<string, string> = { white: 'Beyaz', black: 'Siyah', blue: 'Mavi', red: 'Kırmızı', graphite: 'Grafit', silver: 'Gümüş' }
const WHEELS = [{ id: '19', name: '19 inç standart jant', price: 0 }, { id: '20', name: '20 inç hafif alaşım jant', price: 85000 }]
const CABINS = [{ id: 'dark', name: 'Koyu kabin', price: 0 }, { id: 'light', name: 'Açık renk kabin', price: 55000 }]
const color = ref(vehicle.value?.colors[0] ?? 'white')
const wheel = ref('19')
const cabin = ref('dark')
const total = computed(() => (vehicle.value?.basePrice ?? 0) + (color.value === vehicle.value?.colors[0] ? 0 : 42000) + (WHEELS.find(w => w.id === wheel.value)?.price ?? 0) + (CABINS.find(c => c.id === cabin.value)?.price ?? 0))
</script>

<template>
  <div class="container">
    <ErrorState v-if="error" @retry="refresh()" />
    <EmptyState v-else-if="vehicle && vehicle.kind !== 'vehicle'" title="Bu ürün için tasarım aracı yok" action-label="Ürüne dön" :action-to="`/models/${vehicle.slug}`" />
    <div v-else-if="vehicle" class="designer">
      <div class="view"><BaseImage :src="`/images/vehicles/${vehicle.slug}-${color}.svg`" :alt="`${COLOR_NAMES[color]} ${vehicle.name}`" fit="contain" eager /></div>
      <div class="stack">
        <h1 class="page-title">{{ vehicle.name }}</h1>
        <h2>Renk: {{ COLOR_NAMES[color] }}</h2>
        <div class="actions"><ColorSwatch v-for="c in vehicle.colors" :key="c" :color="c" :label="COLOR_NAMES[c] ?? c" :selected="c === color" @select="color = c" /></div>
        <h2>Jant</h2><BaseRadio v-for="w in WHEELS" :key="w.id" v-model="wheel" name="wheel" :value="w.id">{{ w.name }} <small>{{ w.price ? `+${formatPrice(w.price)}` : 'Dahil' }}</small></BaseRadio>
        <h2>Kabin</h2><BaseRadio v-for="c in CABINS" :key="c.id" v-model="cabin" name="cabin" :value="c.id">{{ c.name }} <small>{{ c.price ? `+${formatPrice(c.price)}` : 'Dahil' }}</small></BaseRadio>
        <p class="total" role="status">{{ formatPrice(total) }}</p>
        <BaseButton to="/drive">Test sürüşü planla</BaseButton><p class="form-note">Araçlar çevrim içi satılmaz; fiyatlar örnektir.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.designer { display: grid; grid-template-columns: 1.7fr 1fr; gap: 40px; } .view { background: var(--color-surface); border-radius: var(--radius); padding: 24px; position: sticky; top: 90px; align-self: start; } h2 { font-size: 16px; } small { color: var(--color-muted); } .total { font-size: 26px; font-weight: 700; } @media (max-width: 860px) { .designer { grid-template-columns: minmax(0, 1fr); } .view { position: static; } }
</style>
