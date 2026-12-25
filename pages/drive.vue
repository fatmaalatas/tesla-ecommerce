<script setup lang="ts">
import type { Appointment, StoreLocation, Vehicle } from '~~/types'
import { DRIVE_LINES, DRIVE_STEPS, DRIVE_TIMES, DRIVE_TRIMS, DRIVE_WINDOW_DAYS, daysFromNow } from '~/data/testDrive'
import { formatDate } from '~/utils/format'
import { vehicleImage } from '~/utils/vehicles'
import { email, phone, postalCode, required } from '~/utils/validators'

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

/** `?model=model-y` ve Tesla'daki `?selectedModel=modely` adreslerinin ikisi de açılır. */
function modelFromQuery(): string {
  if (typeof route.query.model === 'string') return route.query.model
  const selected = typeof route.query.selectedModel === 'string' ? route.query.selectedModel : ''
  return selected.replace(/^model-?(.+)$/, 'model-$1') || 'model-y'
}
const modelSlug = ref(modelFromQuery())
const model = computed(() => data.value?.vehicles.find(v => v.slug === modelSlug.value) ?? data.value?.vehicles.find(v => v.slug === 'model-y') ?? data.value?.vehicles[0])
const others = computed(() => data.value?.vehicles.filter(v => v.slug !== model.value?.slug) ?? [])
const photo = computed(() => model.value?.slug === 'model-y' ? '/images/pages/model-y-red.webp' : model.value?.sceneImage ?? '')
const cutout = computed(() => vehicleImage(model.value?.slug ?? 'model-y', model.value?.slug === 'cybertruck' ? 'silver' : 'white'))

/** Boş değer "Tercih Yok" demektir. */
const trim = ref('')
const trims = computed(() => DRIVE_TRIMS[model.value?.slug ?? ''] ?? [])
watch(modelSlug, () => { trim.value = '' })
/** Randevuya yazılan ad: tercih yoksa "Model Y", varsa "Model Y (Performance: Dört Çeker)". */
const vehicleName = computed(() => `${model.value?.name ?? ''}${trim.value ? ` (${trim.value})` : ''}`)

const address = ref('')
const stores = computed(() => {
  const words = address.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return (data.value?.stores ?? []).filter(s => words.every(w => `${s.name} ${s.city} ${s.district} ${s.address}`.toLocaleLowerCase('tr').includes(w)))
})
const storeId = ref('')
const store = computed(() => data.value?.stores.find(s => s.id === storeId.value) ?? data.value?.stores[0])
const minDate = daysFromNow(1)
const maxDate = daysFromNow(DRIVE_WINDOW_DAYS)
const date = ref(minDate)
const time = ref(DRIVE_TIMES[0] ?? '')
const times = DRIVE_TIMES.map(t => ({ value: t, label: t }))
const when = computed(() => `${formatDate(date.value)} - ${time.value}`)
const showSteps = ref(false)

const form = reactive({ firstName: '', lastName: '', email: '', phone: '', zip: '' })
const { errors, touch, validate } = useFormValidation(form, {
  firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], phone: [required('Telefon'), phone],
  zip: [value => value.trim() ? postalCode(value) : '']
})
const wantsEnergy = ref(false)
const wantsUpdates = ref(false)
const booking = ref<Appointment | null>(null)
const pending = ref(false)

/** Ülke kodu kutunun yanında yazılı olduğu için numaradan çıkarılır. */
const localPhone = (value: string): string => value.replace(/[\s()-]/g, '').replace(/^(\+?90|0)(?=5)/, '')
// Giriş yapan kullanıcının bilgileri boş alanlara yazılır.
watch(() => auth.user, (user) => {
  if (!user) return
  const words = user.displayName.trim().split(/\s+/)
  form.lastName ||= words.length > 1 ? words.pop() ?? '' : ''
  form.firstName ||= words.join(' ')
  form.email ||= user.email
  form.phone ||= localPhone(user.phoneNumber ?? '')
}, { immediate: true })

async function submit(): Promise<void> {
  if (!validate()) {
    document.getElementById('bilgiler')?.scrollIntoView({ block: 'center' })
    return
  }
  if (!model.value || !store.value || pending.value) return
  pending.value = true
  try {
    await auth.ready()
    if (!auth.isLoggedIn) {
      toast.info('Randevunuzu kaydetmek için giriş yapın, ardından yeniden deneyin.')
      ui.open('login')
      return
    }
    booking.value = await account.addAppointment({
      vehicleName: vehicleName.value, storeName: store.value.name, storeAddress: store.value.address,
      date: date.value, time: time.value, fullName: `${form.firstName.trim()} ${form.lastName.trim()}`, email: form.email.trim(), phone: `+90${localPhone(form.phone)}`
    })
    window.scrollTo({ top: 0 })
  } catch {
    toast.error('Randevu kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div>
    <div v-if="error" class="drive"><ErrorState @retry="refresh()" /></div>
    <BaseSpinner v-else-if="!data || !model" />
    <div v-else-if="booking" class="drive done">
      <NavIcon name="check" :size="48" />
      <h1>Randevunuz hazır</h1>
      <p>Randevu kodunuz <strong>{{ booking.code }}</strong></p>
      <dl><div><dt>Model</dt><dd>{{ booking.vehicleName }}</dd></div><div><dt>Mağaza</dt><dd>{{ booking.storeName }}</dd></div><div><dt>Adres</dt><dd>{{ booking.storeAddress }}</dd></div><div><dt>Zaman</dt><dd>{{ formatDate(booking.date) }}, {{ booking.time }}</dd></div><div><dt>Ad soyad</dt><dd>{{ booking.fullName }}</dd></div></dl>
      <p class="form-note">Randevu hesabınıza kaydedildi. Bu bir ders ödevidir; mağazaya iletilmez.</p>
      <div class="actions"><BaseButton to="/account/appointments">Randevularım</BaseButton><BaseButton variant="secondary" @click="booking = null">Yeni randevu</BaseButton></div>
    </div>
    <template v-else>
      <form id="randevu" class="drive" novalidate @submit.prevent="submit">
        <header><h1>{{ model.name }} Sürün</h1><p>{{ DRIVE_LINES[model.slug] }}</p><p>Bir test sürüşü planlayın, farkı direksiyonda deneyimleyin.</p></header>
        <div class="photo"><BaseImage :src="photo" :alt="model.name" eager /></div>

        <section>
          <h2>Model Tercihi</h2>
          <div class="pills" role="group" aria-label="Model Tercihi"><button type="button" :aria-pressed="!trim" @click="trim = ''">Tercih Yok</button><button v-for="t in trims" :key="t" type="button" :aria-pressed="trim === t" @click="trim = t">{{ t }}</button></div>
          <p class="small">Uygunluk durumu konuma göre farklılık gösterir. Tercihiniz mağazada yoksa benzer bir araç hazırlanır.</p>
          <p class="small others">Başka bir model: <button v-for="v in others" :key="v.id" type="button" @click="modelSlug = v.slug">{{ v.name }}</button></p>
        </section>

        <section>
          <h2>Konum ve Saat Seçin</h2>
          <p>Size yakın mağazayı seçin, ardından uygun gün ve saati belirleyin.</p>
          <div class="where">
            <div>
              <div class="find"><NavIcon name="search" :size="20" /><BaseInput v-model="address" type="search" placeholder="Adres Girin" aria-label="Adres Girin" /></div>
              <div class="stores"><LocationOption v-for="s in stores" :key="s.id" compact :location="s" :selected="s.id === store?.id" @select="storeId = s.id" /><p v-if="!stores.length" role="status">Bu adrese uyan mağaza yok. İl, ilçe veya mağaza adı yazın.</p></div>
              <div class="when">
                <FormField v-slot="field" label="Tarih"><DatePicker :id="field.id" v-model="date" :min="minDate" :max="maxDate" /></FormField>
                <FormField v-slot="field" label="Zaman"><BaseSelect :id="field.id" v-model="time" :options="times" /></FormField>
              </div>
            </div>
            <div class="side">
              <div class="map"><StoreMap :locations="stores.length ? stores : data.stores" :selected="store?.id" @select="storeId = $event" /></div>
              <div class="expect"><div><h3>Ne beklenmeli</h3><p>Aracı tanımanız, sürmeniz ve sorularınızı sormanız için yaklaşık bir saat ayırın.</p></div><BaseButton variant="secondary" @click="showSteps = true">Ek Bilgi</BaseButton></div>
            </div>
          </div>
        </section>

        <section id="bilgiler">
          <h2>Sürücü Bilgileri</h2>
          <div class="driver">
            <div>
              <div class="form-grid">
                <FormField v-slot="field" label="Adı" :error="errors.firstName"><BaseInput v-model="form.firstName" v-bind="field" autocomplete="given-name" @blur="touch('firstName')" /></FormField>
                <FormField v-slot="field" label="Soyadı" :error="errors.lastName"><BaseInput v-model="form.lastName" v-bind="field" autocomplete="family-name" @blur="touch('lastName')" /></FormField>
                <FormField v-slot="field" label="E-posta Adresi" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
                <FormField v-slot="field" label="Telefon Numarası" :error="errors.phone"><div class="phone"><span>TR +90</span><BaseInput v-model="form.phone" v-bind="field" type="tel" autocomplete="tel-national" placeholder="501 234 56 78" @blur="touch('phone')" /></div></FormField>
                <FormField v-slot="field" label="Posta Kodu" :error="errors.zip"><BaseInput v-model="form.zip" v-bind="field" autocomplete="postal-code" inputmode="numeric" @blur="touch('zip')" /></FormField>
              </div>
              <div class="wants"><BaseCheckbox v-model="wantsEnergy" label="Enerji Ürünleri hakkında bilgi alın" /><BaseCheckbox v-model="wantsUpdates" label="Tesla Güncellemelerini Al" /></div>
              <p class="small">Randevunuz hesabınıza kaydedilir; posta kodu ve bilgi tercihleri kaydedilmez. <NuxtLink to="/updates">Tesla Güncellemeleri hakkında ek bilgi</NuxtLink></p>
              <BaseButton type="submit" :loading="pending">Gönder</BaseButton>
            </div>
            <aside><BaseImage :src="cutout" alt="" /><h3>{{ vehicleName }}</h3><strong>{{ when }}</strong><p>{{ store?.name }}</p><p>{{ store?.address }}</p></aside>
          </div>
        </section>
      </form>
      <div class="summary">
        <div><strong>{{ vehicleName }}</strong><span>{{ when }} • {{ store?.name }} - {{ store?.address }}</span></div>
        <BaseButton type="submit" form="randevu" :loading="pending">Randevunuzu planla</BaseButton>
      </div>
      <ModalDialog :open="showSteps" title="Yapılacaklar" @close="showSteps = false"><ul class="steps"><li v-for="step in DRIVE_STEPS" :key="step.text"><NavIcon :name="step.icon" :size="24" />{{ step.text }}</li></ul></ModalDialog>
    </template>
  </div>
</template>

<style scoped>
.drive { max-width: 1232px; margin: 0 auto; padding: 48px 24px 96px; }
h1 { font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } h3 { font-size: 20px; font-weight: 500; line-height: 28px; }
p { color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } .small { margin-top: 16px; color: var(--color-muted); font-size: 12px; line-height: 18px; }
header { text-align: center; } section { margin-top: 64px; scroll-margin-top: 80px; } section > h2 + p { margin-top: 4px; }
.photo { aspect-ratio: 1183 / 392; min-height: 240px; width: 100%; margin-top: 32px; overflow: hidden; border-radius: var(--radius-sm); } .photo .base-image { object-position: center 72%; }
.pills { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 16px; } .pills button { min-height: 40px; padding: 8px 24px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-card); font-size: 14px; font-weight: 500; } .pills button:hover { border-color: var(--color-ink); } .pills [aria-pressed='true'] { border-color: var(--color-ink); background: var(--color-surface); }
.others { margin-top: 4px; } .others button { margin-left: 8px; padding: 0; border: 0; background: none; color: var(--color-text-secondary); font-weight: 500; text-decoration: underline; text-underline-offset: 4px; }
.where { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 24px; } .find { position: relative; } .find > svg { position: absolute; z-index: 1; left: 14px; top: 10px; } .find .base-input { padding-left: 44px; }
.drive :deep(.base-input), .drive :deep(.base-select) { min-height: 40px; border-color: transparent; background-color: var(--color-surface); font-size: 14px; } .drive :deep(.base-input.invalid) { border-color: var(--color-danger); }
.stores { display: grid; gap: 4px; min-height: 356px; align-content: start; margin-top: 16px; } .when { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 24px; }
.side { display: grid; grid-template-rows: minmax(360px, 1fr) auto; gap: 24px; } .map > * { border-radius: var(--radius-sm); } .expect { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 16px 24px; border-radius: var(--radius-sm); background: var(--color-surface); } .expect h3 { font-size: 17px; line-height: 24px; } .expect .base-button { border-color: transparent; }
.driver { display: grid; grid-template-columns: minmax(0, 560px) minmax(0, 592px); gap: 32px; margin-top: 24px; } .phone { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; border-radius: var(--radius-sm); background: var(--color-surface); font-size: 14px; } .phone span { padding-left: 14px; font-weight: 500; white-space: nowrap; }
.wants { display: grid; gap: 4px; margin-top: 24px; } .driver .base-button { width: 272px; max-width: 100%; margin-top: 24px; } .small a { color: inherit; text-underline-offset: 3px; }
aside { display: grid; justify-items: center; align-content: start; text-align: center; } aside .base-image { height: auto; aspect-ratio: 1200 / 640; object-fit: contain; } aside h3 { margin-top: 8px; } aside strong { font-size: 14px; font-weight: 600; line-height: 24px; }
.summary { position: sticky; bottom: 0; z-index: 40; display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 12px clamp(20px, 3.4vw, 48px); background: var(--color-white); box-shadow: 0 -4px 16px rgb(0 0 0 / 0.09); } .summary strong { display: block; font-size: 17px; font-weight: 500; line-height: 24px; } .summary span { color: var(--color-muted); font-size: 12px; line-height: 18px; } .summary .base-button { flex: 0 0 auto; min-width: 200px; }
.steps { display: grid; gap: 20px; padding-top: 8px; } .steps li { display: flex; gap: 16px; font-size: 14px; line-height: 20px; } .steps svg { margin-top: -2px; }
.done { display: grid; justify-items: center; gap: 16px; text-align: center; } .done > svg { color: var(--color-accent); } dl { width: min(480px, 100%); font-size: 14px; } dl div { display: flex; justify-content: space-between; gap: 20px; padding: 12px 0; border-bottom: 1px solid var(--color-divider); } dt { color: var(--color-muted); } dd { font-weight: 500; text-align: right; }
@media (max-width: 860px) { section { margin-top: 48px; } .where, .driver { grid-template-columns: minmax(0, 1fr); } .stores { min-height: 0; } aside { order: -1; } .summary .base-button { min-width: 0; padding: 0 16px; } .summary span { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1; } }
</style>
