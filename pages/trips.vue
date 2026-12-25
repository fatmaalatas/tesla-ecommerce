<script setup lang="ts">
import type { StoreLocation } from '~~/types'
import { CITIES } from '~/data/cities'
import type { TripPlan } from '~/utils/trip'
import { planTrip } from '~/utils/trip'
import { vehicleImage } from '~/utils/vehicles'

const description = 'Başlangıç ve varış noktanızı girin; molaları, şarj süresini ve varış doluluğunu görün.'
useSeoMeta({ title: 'Trip Planner', description, ogTitle: 'Trip Planner | Tesla', ogDescription: description })

/** Menziller WLTP değerleridir; kışın ısıtma nedeniyle azaltılır. */
const CARS = [
  { value: 'model-y', label: 'Model Y', trim: 'Premium Long Range Arkadan Çekiş', range: 603 }, { value: 'model-3', label: 'Model 3', trim: 'Premium Long Range Dört Çeker', range: 660 },
  { value: 'model-s', label: 'Model S', trim: 'Dört Çeker', range: 744 }, { value: 'model-x', label: 'Model X', trim: 'Dört Çeker', range: 649 }
]
/** Otoyol hızında gerçek menzil, WLTP değerinin altında kalır. */
const HIGHWAY = 0.8
const WINTER = 0.8
const { fetchData } = useApi()
const { data, error, refresh } = await useAsyncData('trip-chargers', () => fetchData<StoreLocation[]>('/locations', { type: 'charger' }))

const carId = ref('model-y')
const changing = ref(false)
const winter = ref(false)
const from = ref('')
const to = ref('')
const startCharge = ref(100)
const endCharge = ref(20)
const showChargers = ref(true)
const problem = ref('')
const plan = ref<TripPlan | null>(null)
const car = computed(() => CARS.find(c => c.value === carId.value) ?? CARS[0])
const chargers = computed(() => showChargers.value ? data.value ?? [] : [])
const same = (a: string, b: string): boolean => a.trim().toLocaleLowerCase('tr') === b.toLocaleLowerCase('tr')
const cityOf = (name: string) => CITIES.find(c => same(name, c.name))
const route = computed(() => {
  const start = cityOf(from.value)
  const end = cityOf(to.value)
  return plan.value && start && end ? [start, ...plan.value.stops, end] : []
})
const duration = (minutes: number): string => `${Math.floor(minutes / 60) ? `${Math.floor(minutes / 60)} sa ` : ''}${minutes % 60} dk`

function submit(): void {
  plan.value = null
  problem.value = ''
  const start = cityOf(from.value)
  const end = cityOf(to.value)
  if (!start || !end) problem.value = 'Başlangıç ve varış için listeden bir şehir seçin.'
  else if (start === end) problem.value = 'Başlangıç ve varış farklı olmalı.'
  else {
    plan.value = planTrip({ from: start, to: end, range: (car.value?.range ?? 500) * HIGHWAY * (winter.value ? WINTER : 1), startCharge: startCharge.value, endCharge: endCharge.value, chargers: data.value ?? [] })
    if (!plan.value) problem.value = 'Bu ayarlarla rota bulunamadı. Başlangıç şarjını artırın ya da varış şarjını düşürün.'
  }
}
// Ayar değişince eski sonuç ekranda kalmaz.
watch([carId, winter, from, to, startCharge, endCharge], () => { plan.value = null; problem.value = '' })
</script>

<template>
  <div class="trips">
    <div class="map"><StoreMap :locations="chargers" :route="route" /></div>
    <form class="planner" novalidate @submit.prevent="submit">
      <div class="car"><BaseImage :src="vehicleImage(carId, carId === 'model-y' ? 'red' : 'white')" alt="" /><div><strong>{{ car?.label }}</strong><span>{{ car?.trim }}</span><span>{{ car?.range }} km (WLTP)</span></div><button type="button" class="text-link" :aria-expanded="changing" @click="changing = !changing">Değiştir</button></div>
      <BaseSelect v-if="changing" v-model="carId" :options="CARS" label="Araç" />
      <h1>Trip Planner</h1>
      <div class="season" role="group" aria-label="Seyahat Mevsimi"><span>Seyahat Mevsimi</span><button type="button" :aria-pressed="!winter" @click="winter = false">Yaz</button><button type="button" :aria-pressed="winter" @click="winter = true">Kış</button></div>
      <ErrorState v-if="error" @retry="refresh()" />
      <FormField v-slot="field" label="Başlangıç Adresi"><BaseInput v-model="from" v-bind="field" list="sehirler" placeholder="Şehir girin" autocomplete="off" /></FormField>
      <FormField v-slot="field" :label="`Başlangıç Şarjını Ayarla: %${startCharge}`"><BaseRange :id="field.id" v-model="startCharge" :min="20" :max="100" /></FormField>
      <FormField v-slot="field" label="Varış Noktası Adresi"><BaseInput v-model="to" v-bind="field" list="sehirler" placeholder="Şehir girin" autocomplete="off" /></FormField>
      <FormField v-slot="field" :label="`Tercih Edilen Varış Şarjını Ayarla: %${endCharge}`"><BaseRange :id="field.id" v-model="endCharge" :min="10" :max="80" /></FormField>
      <datalist id="sehirler"><option v-for="c in CITIES" :key="c.name" :value="c.name" /></datalist>
      <BaseCheckbox v-model="showChargers" label="Supercharger'ları haritada göster" />
      <BaseButton type="submit" block>Rotayı Planla</BaseButton>
      <p v-if="problem" class="form-error" role="alert">{{ problem }}</p>
      <div v-if="plan" class="result" role="status">
        <strong>{{ duration(plan.driveMinutes + plan.chargeMinutes) }} · {{ plan.distance }} km</strong><span>{{ duration(plan.driveMinutes) }} sürüş, {{ duration(plan.chargeMinutes) }} şarj</span>
        <ol><li>{{ from }}<small>%{{ startCharge }}</small></li><li v-for="s in plan.stops" :key="s.name">{{ s.name }}<small>%{{ s.arrive }} → %{{ s.leave }}, {{ s.minutes }} dk</small></li><li>{{ to }}<small>%{{ plan.arrive }}</small></li></ol>
      </div>
      <p class="form-note">Sonuçlar yaklaşıktır: mesafe kuş uçuşundan hesaplanır, istasyon listesi örnektir. Yolda aracın navigasyonunu izleyin.</p>
    </form>
  </div>
</template>

<style scoped>
.trips { position: relative; height: calc(100svh - var(--nav-height)); min-height: 640px; } .map { position: absolute; inset: 0; } .map > * { border-radius: 0; } .map :deep(.leaflet-left) { left: auto; right: 12px; } 
.planner { position: absolute; z-index: 5; top: 24px; left: 24px; display: grid; gap: 14px; width: 380px; max-height: calc(100% - 48px); padding: 20px 24px; overflow-y: auto; border-radius: var(--radius); background: var(--color-card); box-shadow: 0 4px 24px rgb(0 0 0 / 0.16); }
.car { display: grid; grid-template-columns: 110px minmax(0, 1fr) auto; gap: 12px; align-items: center; font-size: 12px; line-height: 16px; } .car .base-image { height: auto; aspect-ratio: 1200 / 640; object-fit: contain; } .car strong { display: block; font-size: 17px; font-weight: 500; line-height: 22px; } .car span { display: block; color: var(--color-muted); }
h1 { font-size: 24px; font-weight: 500; line-height: 32px; } .season { display: flex; align-items: center; gap: 8px; font-size: 14px; } .season span { margin-right: auto; font-weight: 500; } .season button { min-height: 32px; padding: 0 16px; border: 1px solid var(--color-border); border-radius: 16px; background: var(--color-card); font-size: 14px; } .season [aria-pressed='true'] { border-color: var(--color-ink); background: var(--color-surface); }
.planner :deep(.base-input) { min-height: 40px; border-color: transparent; background: var(--color-surface); } .result { display: grid; gap: 2px; padding: 16px; border-radius: var(--radius-sm); background: var(--color-surface); font-size: 14px; } .result > strong { font-size: 17px; font-weight: 500; } .result > span { color: var(--color-muted); }
ol { display: grid; gap: 10px; margin-top: 12px; padding-left: 16px; border-left: 2px solid var(--color-accent); } ol small { display: block; color: var(--color-muted); font-size: 12px; }
@media (max-width: 860px) { .trips { height: auto; min-height: 0; } .map { position: relative; height: 340px; } .planner { position: static; width: auto; max-height: none; box-shadow: none; } }
</style>
