<script setup lang="ts">
import type { Appointment, StoreLocation, Vehicle } from '~~/types'
import { availableTimeSlots, getUpcomingDriveDates } from '~/data/testDrive'
import { formatDate } from '~/utils/format'
import { email, phone, required } from '~/utils/validators'

useSeoMeta({ title: 'Test sürüşü planla', description: 'Modelinizi, mağazanızı ve saatinizi seçerek test sürüşü randevusu oluşturun.', ogTitle: 'Test sürüşü planla | Tesla', ogDescription: 'Model, mağaza ve saat seçerek test sürüşü planlayın.' })

const route = useRoute()
const { fetchData } = useApi()
const auth = useAuthStore()
const account = useAccountStore()
const ui = useUiStore()
const toast = useToast()
const { data, error, refresh } = await useAsyncData('drive', async () => {
  const [vehicles, stores] = await Promise.all([fetchData<Vehicle[]>('/vehicles', { kind: 'vehicle' }), fetchData<StoreLocation[]>('/locations', { type: 'store' })])
  return { vehicles: vehicles.filter(v => v.slug !== 'roadster'), stores }
})

const dates = getUpcomingDriveDates(10)
const modelSlug = ref(typeof route.query.model === 'string' ? route.query.model : 'model-y')
const storeId = ref('')
const date = ref(dates[0]?.iso ?? '')
const time = ref('')
const model = computed(() => data.value?.vehicles.find(v => v.slug === modelSlug.value) ?? data.value?.vehicles[0])
const store = computed(() => data.value?.stores.find(s => s.id === storeId.value) ?? data.value?.stores[0])
const dateLabel = computed(() => dates.find(d => d.iso === date.value)?.fullLabel ?? '')

const form = reactive({ name: '', email: '', phone: '' })
const { errors, touch, validate } = useFormValidation(form, { name: [required('Ad soyad')], email: [required('E-posta'), email], phone: [required('Telefon'), phone] })
const licensed = ref(false)
const tried = ref(false)
const booking = ref<Appointment | null>(null)
const pending = ref(false)

// Giriş yapan kullanıcının bilgileri boş alanlara yazılır.
watch(() => auth.user, (user) => {
  if (!user) return
  form.name ||= user.displayName
  form.email ||= user.email
  form.phone ||= user.phoneNumber ?? ''
}, { immediate: true })

async function submit(): Promise<void> {
  tried.value = true
  const valid = validate()
  if (!time.value) document.getElementById('saat')?.scrollIntoView({ block: 'center' })
  else if (!valid || !licensed.value) document.getElementById('bilgiler')?.scrollIntoView({ block: 'center' })
  if (!valid || !licensed.value || !time.value || !model.value || !store.value || pending.value) return
  pending.value = true
  try {
    await auth.ready()
    if (!auth.isLoggedIn) {
      toast.info('Randevunuzu kaydetmek için giriş yapın, ardından yeniden deneyin.')
      ui.open('login')
      return
    }
    booking.value = await account.addAppointment({
      vehicleName: model.value.name, storeName: store.value.name, storeAddress: store.value.address,
      date: date.value, time: time.value, fullName: form.name.trim(), email: form.email.trim(), phone: form.phone.trim()
    })
    window.scrollTo({ top: 0 })
  } catch {
    toast.error('Randevu kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.')
  } finally {
    pending.value = false
  }
}
function restart(): void {
  booking.value = null
  tried.value = false
  time.value = ''
}
</script>

<template>
  <div>
    <div v-if="error" class="drive"><ErrorState @retry="refresh()" /></div>
    <BaseSpinner v-else-if="!data || !model" />
    <div v-else-if="booking" class="drive done">
      <NavIcon name="check" :size="48" />
      <h1 class="page-title">Randevunuz hazır</h1>
      <p>Randevu kodunuz <strong>{{ booking.code }}</strong></p>
      <dl><div><dt>Model</dt><dd>{{ booking.vehicleName }}</dd></div><div><dt>Mağaza</dt><dd>{{ booking.storeName }}</dd></div><div><dt>Adres</dt><dd>{{ booking.storeAddress }}</dd></div><div><dt>Zaman</dt><dd>{{ formatDate(booking.date) }}, {{ booking.time }}</dd></div><div><dt>Ad soyad</dt><dd>{{ booking.fullName }}</dd></div></dl>
      <p class="form-note">Randevu hesabınıza kaydedildi. Bu bir ders ödevidir; mağazaya iletilmez.</p>
      <div class="actions"><BaseButton to="/account/appointments">Randevularım</BaseButton><BaseButton variant="secondary" @click="restart">Yeni randevu</BaseButton></div>
    </div>
    <template v-else>
      <form id="randevu" class="drive" novalidate @submit.prevent="submit">
        <header><h1 class="page-title">{{ model.name }} ile test sürüşü</h1><p>{{ model.description }}</p></header>
        <div class="photo"><BaseImage :src="model.sceneImage" :alt="model.name" eager /></div>

        <section>
          <h2>Model tercihi</h2>
          <div class="pills" role="group" aria-label="Model"><button v-for="v in data.vehicles" :key="v.id" type="button" :aria-pressed="v.slug === model.slug" @click="modelSlug = v.slug">{{ v.name }}</button></div>
        </section>

        <section>
          <h2>Konum ve saat seçin</h2>
          <p class="hint">Listeden veya haritadan bir mağaza seçin.</p>
          <div class="where">
            <div class="stores"><LocationOption v-for="s in data.stores" :key="s.id" :location="s" :selected="s.id === store?.id" @select="storeId = s.id" /></div>
            <StoreMap :locations="data.stores" :selected="store?.id" @select="storeId = $event" />
          </div>
          <h3>Tarih</h3>
          <div class="pills dates" role="group" aria-label="Tarih"><button v-for="d in dates" :key="d.iso" type="button" :aria-pressed="d.iso === date" @click="date = d.iso"><small>{{ d.dayShort }}</small>{{ Number(d.dayNum) }} {{ d.monthShort }}</button></div>
          <h3 id="saat">Saat</h3>
          <div class="pills" role="group" aria-label="Saat"><button v-for="s in availableTimeSlots" :key="s.time" type="button" :disabled="!s.available" :aria-pressed="s.time === time" @click="time = s.time">{{ s.time }}</button></div>
          <p v-if="tried && !time" class="form-error" role="alert">Bir saat seçin.</p>
        </section>

        <section id="bilgiler">
          <h2>İletişim bilgileri</h2>
          <div class="form-grid">
            <FormField v-slot="field" class="full" label="Ad soyad" :error="errors.name"><BaseInput v-model="form.name" v-bind="field" autocomplete="name" @blur="touch('name')" /></FormField>
            <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
            <FormField v-slot="field" label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" v-bind="field" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX" @blur="touch('phone')" /></FormField>
          </div>
          <BaseCheckbox v-model="licensed" label="Geçerli bir B sınıfı sürücü belgem var." />
          <p v-if="tried && !licensed" class="form-error" role="alert">Test sürüşü için sürücü belgesi gerekir.</p>
        </section>

        <section class="steps">
          <h2>Sizi neler bekliyor?</h2>
          <ol><li><strong>Tanışma</strong>Aracın ekranını ve temel kullanımını birlikte inceleriz.</li><li><strong>Sürüş</strong>Seçtiğiniz modeli yaklaşık yarım saat kullanırsınız.</li><li><strong>Sorular</strong>Şarj, teslimat ve donanım sorularınızı yanıtlarız.</li></ol>
        </section>
      </form>
      <div class="summary">
        <div><strong>{{ model.name }}</strong><span>{{ dateLabel }}{{ time ? `, ${time}` : '' }} · {{ store?.name }}</span></div>
        <BaseButton type="submit" form="randevu" :loading="pending">Randevu oluştur</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.drive { max-width: 1120px; margin: 0 auto; padding: 48px 24px 72px; }
header { text-align: center; } header p { max-width: 620px; margin: 10px auto 0; color: var(--color-text-secondary); font-size: 15px; }
.photo { height: clamp(220px, 40vw, 440px); margin-top: 36px; overflow: hidden; border-radius: var(--radius); } .photo img { object-position: center 78%; }
section { margin-top: 48px; } h2 { font-size: 26px; font-weight: 500; margin-bottom: 16px; } h3 { font-size: 16px; font-weight: 500; margin: 28px 0 12px; } .hint { margin: -8px 0 16px; color: var(--color-muted); font-size: 14px; }
.pills { display: flex; flex-wrap: wrap; gap: 10px; }
.pills button { padding: 11px 20px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: #fff; font-size: 14px; font-weight: 500; } .pills button:hover:not(:disabled) { border-color: var(--color-ink); }
.pills [aria-pressed='true'] { border-color: var(--color-ink); box-shadow: inset 0 0 0 1px var(--color-ink); } .pills :disabled { color: #a3a5a8; background: var(--color-surface); text-decoration: line-through; }
.dates button { min-width: 78px; padding: 9px 12px; } .dates small { display: block; color: var(--color-muted); font-weight: 400; }
.where { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 20px; } .stores { display: grid; gap: 10px; align-content: start; }
.steps ol { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; } .steps li { font-size: 14px; color: var(--color-text-secondary); } .steps strong { display: block; font-size: 17px; color: var(--color-ink); margin-bottom: 4px; }
.summary { position: sticky; bottom: 0; z-index: 40; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 14px clamp(20px, 3.6vw, 48px); background: #fff; box-shadow: 0 -4px 16px rgb(0 0 0 / 0.09); } .summary strong { display: block; font-size: 18px; font-weight: 500; } .summary span { font-size: 13px; color: var(--color-muted); }
.done { display: grid; justify-items: center; gap: 16px; text-align: center; } .done > svg { color: var(--color-accent); } dl { width: min(480px, 100%); } dl div { display: flex; justify-content: space-between; gap: 20px; padding: 12px 0; border-bottom: 1px solid var(--color-divider); } dt { color: var(--color-muted); } dd { font-weight: 500; text-align: right; }
@media (max-width: 860px) { .where, .steps ol { grid-template-columns: minmax(0, 1fr); } .where > :last-child { height: 380px; } }
</style>
