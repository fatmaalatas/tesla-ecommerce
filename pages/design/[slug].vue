<script setup lang="ts">
import type { DesignSection } from '~/components/organisms/DesignViewer.vue'
import type { DesignTrim, Vehicle } from '~~/types'
import { EXTERIOR_PHOTOS, INTERIOR_PHOTOS, designImage, entryPrice, trimsOf } from '~/data/designOptions'
import { FUEL_DEFAULTS, SAVING_YEARS, fuelSaving, quoteCar } from '~/utils/carPrice'
import { formatPrice } from '~/utils/format'

const route = useRoute()
const slug = String(route.params.slug)
const { fetchData } = useApi()
const { data: vehicle, error, refresh } = await useAsyncData(`vehicle:${slug}`, () => fetchData<Vehicle>(`/vehicles/${slug}`))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
useSeoMeta({ title: () => `${vehicle.value?.name ?? 'Model'} tasarla`, description: 'Sürüm, renk, jant ve kabin seçeneklerinizi belirleyin, vergiler dahil fiyatı görün.', ogTitle: 'Kendin tasarla | Tesla' })

const trims = trimsOf(slug)
const groups = [...new Set(trims.map(t => t.group))].map(g => trims.filter(t => t.group === g))
const asked = String(route.query.color ?? '')
const first = trims.find(t => t.paints.some(p => p.color === asked)) ?? trims[0]
const trimId = ref(first?.id ?? '')
const paintId = ref(first?.paints.find(p => p.color === asked)?.id ?? first?.paints[0]?.id ?? '')
const wheelId = ref(first?.wheels[0]?.id ?? '')
const cabinId = ref(first?.cabins[0]?.id ?? '')
const trim = computed(() => trims.find(t => t.id === trimId.value) ?? trims[0])
const paint = computed(() => trim.value?.paints.find(p => p.id === paintId.value) ?? trim.value?.paints[0])
const wheel = computed(() => trim.value?.wheels.find(w => w.id === wheelId.value) ?? trim.value?.wheels[0])
const cabin = computed(() => trim.value?.cabins.find(c => c.id === cabinId.value) ?? trim.value?.cabins[0])
/** Yeni sürümde de varsa seçili renk ve jant korunur, yoksa o sürümün ilki seçilir. */
function pickTrim(id: string): void {
  trimId.value = id
  const next: DesignTrim | undefined = trim.value
  if (!next?.paints.some(p => p.id === paintId.value)) paintId.value = next?.paints[0]?.id ?? ''
  if (!next?.wheels.some(w => w.id === wheelId.value)) wheelId.value = next?.wheels[0]?.id ?? ''
  if (!next?.cabins.some(c => c.id === cabinId.value)) cabinId.value = next?.cabins[0]?.id ?? ''
}

const entry = computed(() => entryPrice(vehicle.value?.basePrice ?? 0, trims))
const trimPrice = computed(() => entry.value + (trim.value?.price ?? 0))
const quote = computed(() => quoteCar(trimPrice.value + (paint.value?.price ?? 0) + (wheel.value?.price ?? 0) + (cabin.value?.price ?? 0), trim.value?.taxRate ?? 0.55))
const extra = (price = 0): string => price ? `${formatPrice(price)}*` : 'Dahil'
/** Temel Model Y gibi sürümlerde her renk aynı fiyattadır; toplam bu yüzden değişmez. */
const flatPaint = computed(() => new Set(trim.value?.paints.map(p => p.price)).size === 1)
const plain = (price = 0): string => price ? formatPrice(price) : 'Dahil'

const specOf = (name: string): string => vehicle.value?.specs.find(s => s.name === name)?.value ?? '-'
const range = computed(() => trim.value?.rangeByWheel?.[wheel.value?.id ?? ''] ?? trim.value?.facts.range ?? specOf('Menzil (WLTP)'))
const facts = computed(() => [
  { label: 'Menzil', value: range.value }, { label: 'Azami Hız', value: trim.value?.facts.speed ?? specOf('Azami Hız') }, { label: '0-100 km/s', value: trim.value?.facts.accel ?? specOf('0-100 km/s') }
].map((f) => { const cut = f.value.indexOf(' '); return { label: f.label, value: cut < 0 ? f.value : f.value.slice(0, cut), unit: cut < 0 ? '' : f.value.slice(cut + 1) } }))
const seats = computed(() => specOf('Koltuklar') === '5' ? 'Beş Koltuklu İç Mekan' : `${specOf('Koltuklar')} Koltuklu İç Mekan`)
const picked = computed(() => [trim.value?.engine, paint.value?.name, wheel.value?.name, cabin.value?.name, seats.value].filter(Boolean).join(' · '))
const fullName = computed(() => [vehicle.value?.name, trim.value?.badge].filter(Boolean).join(' '))
const featuresTitle = computed(() => trim.value?.badge ? `${trim.value.badge === 'Performance' ? 'Performans' : trim.value.badge} ${trim.value.badge === 'Premium' ? 'Özellikler' : 'Özellikleri'}` : `${vehicle.value?.name} Özellikleri`)
const lines = computed(() => [
  { label: `${fullName.value} ${trim.value?.engine ?? ''}`, value: formatPrice(trimPrice.value) }, { label: `${paint.value?.name ?? ''} Boya`, value: plain(paint.value?.price) },
  { label: wheel.value?.name ?? '', value: plain(wheel.value?.price) }, { label: cabin.value?.name ?? '', value: plain(cabin.value?.price) },
  { label: seats.value, value: 'Dahil' }, { label: 'Otopilot', value: 'Dahil' }, { label: '30 Günlük Premium Bağlantı Denemesi', value: 'Dahil' }
])

const fuel = ref({ ...FUEL_DEFAULTS })
const saving = computed(() => fuelSaving(fuel.value))
const FINANCE = [{ value: 'person', label: 'Bireysel: Nakit' }, { value: 'company', label: 'Kurumsal: Nakit' }]
const finance = ref('person')
const subscribed = ref(false)
const dialog = ref<'price' | 'savings' | 'range' | 'process' | 'features' | ''>('')

const now = useState('design-now', () => Date.now())
const month = (add: number): string => { const d = new Date(now.value); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + add, 1)).toLocaleDateString('tr-TR', { month: 'short', year: 'numeric', timeZone: 'UTC' }) }
const delivery = computed(() => `Tah. Teslimat: ${month(4)} – ${month(5)}`)

/** Sağdaki bölüm ekranın ortasına gelince soldaki görsel ona göre değişir. */
const section = ref<DesignSection>('exterior')
const ordering = ref(false)
const column = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    const shown = entries.find(e => e.isIntersecting)?.target
    if (!(shown instanceof HTMLElement)) return
    section.value = shown.dataset.view === 'interior' || shown.dataset.view === 'assist' ? shown.dataset.view : 'exterior'
    ordering.value = shown.id === 'siparis'
  }, { rootMargin: '-50% 0px -49% 0px' })
  column.value?.querySelectorAll('[data-view]').forEach(el => observer?.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
const car = computed(() => designImage(slug, paint.value?.color ?? 'white'))
const lanes = computed(() => ['white', 'red', 'white'].map(c => designImage(slug, trims.some(t => t.paints.some(p => p.color === c)) ? c : trims[0]?.paints[0]?.color ?? c)))
const goOrder = (): void => document.getElementById('siparis')?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
  <div>
    <ErrorState v-if="error" @retry="refresh()" />
    <EmptyState v-else-if="vehicle && vehicle.kind !== 'vehicle'" title="Bu ürün için tasarım aracı yok" action-label="Ürüne dön" :action-to="`/models/${vehicle.slug}`" />
    <template v-else-if="vehicle && trim">
      <div class="designer">
        <div class="view"><DesignViewer :name="vehicle.name" :car="car" :alt="`${paint?.name} ${vehicle.name}`" :exterior="EXTERIOR_PHOTOS[slug] ?? []" :interior="INTERIOR_PHOTOS" :lanes="lanes" :features="trim.features" :section="section" :drive-link="`/drive?model=${vehicle.slug}`" /></div>
        <div ref="column" class="options">
          <header data-view="exterior">
            <h1>{{ vehicle.name }}</h1>
            <p>Türkiye satın alım süreci hakkında <button type="button" class="link" @click="dialog = 'process'">daha fazlasını öğren</button></p>
            <p class="delivery">{{ delivery }}</p>
          </header>
          <BaseSelect v-model="finance" class="finance" :options="FINANCE" label="Ödeme türü" />
          <section class="box trims" data-view="exterior" aria-label="Sürüm">
            <dl><div v-for="(f, i) in facts" :key="f.label"><dd>{{ f.value }}<small>{{ f.unit }}</small></dd><dt>{{ f.label }} <button v-if="!i" type="button" class="link" @click="dialog = 'range'">(WLTP)</button></dt></div></dl>
            <TrimCard v-for="g in groups" :key="g[0]?.group" :model="vehicle.name" :trims="g" :base-price="entry" :selected="trim.id" @select="pickTrim" @features="dialog = 'features'" />
            <NuxtLink to="/compare" class="compare">Modelleri Karşılaştırın <NavIcon name="chevron-right" :size="18" /></NuxtLink>
            <p class="small">*Görüntülenen fiyatlar tahminidir. ÖTV ve KDV hariçtir.</p>
            <p class="small">Fiyata {{ SAVING_YEARS }} yılda tah. {{ formatPrice(saving) }} yakıt tasarrufu dahil değildir</p>
            <button type="button" class="link small" @click="dialog = 'savings'">Tasarrufları Düzenle</button>
          </section>
          <section class="box" data-view="exterior">
            <h2>Dış</h2>
            <p class="pick"><strong>{{ paint?.name }}</strong><b>{{ extra(paint?.price) }}</b></p>
            <div class="swatches"><ColorSwatch v-for="p in trim.paints" :key="p.id" glossy :color="p.color" :label="p.name" :selected="p.id === paint?.id" @select="paintId = p.id" /></div>
            <p v-if="flatPaint" class="small">Bu sürümde bütün renkler aynı fiyattadır, renk seçimi toplamı değiştirmez.</p>
            <p class="pick"><strong>{{ wheel?.name }}</strong><b>{{ extra(wheel?.price) }}</b></p>
            <p class="small tight">Sertifikalı Menzil (WLTP): {{ range }}</p>
            <div class="swatches"><RoundOption v-for="w in trim.wheels" :key="w.id" :image="w.image" :label="w.name" :selected="w.id === wheel?.id" @select="wheelId = w.id" /></div>
            <p class="small">*Görüntülenen fiyatlar tahminidir. ÖTV ve KDV hariçtir.</p>
          </section>
          <section class="box" data-view="interior">
            <h2>İç Mekan</h2>
            <p class="pick"><strong>{{ cabin?.name }}</strong><b>{{ extra(cabin?.price) }}</b></p>
            <p v-if="trim.group === 'base' && slug === 'model-y'" class="small tight">Kumaş dekor</p>
            <div class="swatches"><RoundOption v-for="c in trim.cabins" :key="c.id" :tone="c.id" :label="c.name" :selected="c.id === cabin?.id" @select="cabinId = c.id" /></div>
            <p class="pick"><strong>{{ seats }}</strong><b>Dahil</b></p>
            <p class="small">*Görüntülenen fiyatlar tahminidir. ÖTV ve KDV hariçtir.</p>
          </section>
          <section class="box assist" data-view="assist">
            <h2>Tesla Assisted Driving Basic</h2>
            <p>Bu özellik henüz sunulmuyor. Geliştirme süreci tamamlanır ve yasal onay alınırsa ileride kullanıma açılabilir.</p>
            <p><strong>Pakette yer alan sürücü yardım özellikleri:</strong></p>
            <p>Otomatik Direksiyon, Trafiğe Duyarlı Hız Sabitleme, Şerit Değiştirme, Otomatik Direksiyonda Navigasyon, Dumb Summon, Actually Smart Summon, Otomatik Park ile Trafik Işığı ve Dur İşareti Kontrolü.</p>
            <label class="monthly"><input v-model="subscribed" type="checkbox"><span>Aylık Abonelik</span><b>₺ 4.990 /ay</b></label>
            <p class="small">Özellikler sürücünün sürekli dikkatini gerektirir, aracı otonom yapmaz. Ayrıntılar <NuxtLink to="/support">Destek</NuxtLink> sayfasındadır.</p>
          </section>
          <section id="siparis" class="order" data-view="exterior">
            <h2>{{ vehicle.name }} aracınız</h2>
            <p class="delivery">{{ delivery }}</p>
            <details>
              <summary>Fiyatlandırma Ayrıntılarını Göster <NavIcon name="chevron-down" :size="16" /></summary>
              <dl class="lines"><div v-for="l in lines" :key="l.label"><dt>{{ l.label }}</dt><dd>{{ l.value }}</dd></div>
                <div class="sum"><dt>Araç Fiyatı</dt><dd>{{ formatPrice(quote.vehicle) }}</dd></div>
                <div><dt>Özel Tüketim Vergisi %{{ Math.round(trim.taxRate * 100) }}</dt><dd>{{ formatPrice(quote.exciseTax) }}</dd></div><div><dt>Plaka, Tescil ve Ulaşım Ücreti</dt><dd>{{ formatPrice(quote.fee) }}</dd></div><div><dt>KDV</dt><dd>{{ formatPrice(quote.vat) }}</dd></div>
              </dl>
            </details>
            <p class="pay"><strong>Satın Alma Fiyatı</strong><strong>{{ formatPrice(quote.total) }}*</strong></p>
            <p v-if="subscribed" class="pay light"><span>Tesla Assisted Driving Basic</span><span>₺ 4.990 /ay</span></p>
            <p class="small">{{ formatPrice(quote.vat) }} KDV dahildir<br>*Görüntülenen fiyatlar tahminidir</p>
            <button type="button" class="link small" @click="dialog = 'price'">Finansmanı Keşfet</button>
            <OrderIntentForm :vehicle="fullName" :summary="`${picked}, ${formatPrice(quote.total)}`" />
            <p class="center">Türkiye satın alım süreci hakkında <button type="button" class="link" @click="dialog = 'process'">daha fazlasını öğren</button></p>
          </section>
        </div>
      </div>
      <div :class="['summary', { away: ordering }]" :inert="ordering">
        <div class="chosen"><strong>{{ vehicle.name }} <i v-if="trim.badge">{{ trim.badge }}</i></strong><span>{{ picked }}</span></div>
        <button type="button" class="total" aria-haspopup="dialog" @click="dialog = 'price'"><strong role="status">{{ formatPrice(quote.total) }} <NavIcon name="chevron-down" :size="20" /></strong><span>Tahmini fiyatlara ÖTV ve KDV dahildir</span></button>
        <BaseButton @click="goOrder">Ön Talep Beyanı Gönder</BaseButton>
      </div>
      <PriceDialog v-model:finance="finance" :open="dialog === 'price'" :quote="quote" :tax-rate="trim.taxRate" :saving="saving" :image="car" :alt="vehicle.name" :finance-options="FINANCE" @close="dialog = ''" @customize="dialog = 'savings'" />
      <FeaturesDialog :open="dialog === 'features'" :title="featuresTitle" :overview="trim.overview" :features="trim.features" @close="dialog = ''" />
      <SavingsDialog v-model="fuel" :open="dialog === 'savings'" @close="dialog = ''" />
      <ModalDialog :open="dialog === 'range'" title="Menzil (WLTP)" @close="dialog = ''"><p class="dialog-text">WLTP, araçların tüketim ve menzilini aynı koşullarda ölçen bir test yöntemidir. Hız, hava sıcaklığı, yük ve klima kullanımı gerçek menzili değiştirir. Seçtiğiniz jant da bu değeri etkileyebilir.</p></ModalDialog>
      <ModalDialog :open="dialog === 'process'" title="Türkiye satın alım süreci" @close="dialog = ''"><ol class="dialog-text"><li>Aracınızı tasarlayın ve ön talep beyanınızı doldurun.</li><li>Araç hazır olduğunda satış ekibi sizi arar ve son fiyatı bildirir.</li><li>Onaylarsanız sözleşme, ödeme ve tescil işlemleri yapılır.</li><li>Aracınızı teslim merkezinden alırsınız.</li></ol><p class="dialog-text">Bu site bir ödevdir; gerçek satış yapılmaz.</p></ModalDialog>
    </template>
    <BaseSpinner v-else />
  </div>
</template>

<style scoped>
.designer { display: grid; grid-template-columns: minmax(0, 1fr) 408px; gap: 48px; padding-right: 48px; }
.view { position: sticky; top: var(--nav-height); align-self: start; height: calc(100svh - var(--nav-height) - 88px); min-height: 380px; }
.options { display: grid; gap: 16px; padding: 8px 0 72px; } h1, h2 { font-weight: 500; } header { text-align: center; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } h1 { font-size: 40px; line-height: 48px; color: var(--color-ink); } header p + p, h1 + p { margin-top: 12px; } .delivery { text-align: center; font-size: 14px; color: var(--color-muted); }
.link { padding: 0; border: 0; background: none; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 4px; justify-self: start; } .link:hover { color: var(--color-ink); }
.finance.base-select { min-height: 40px; border: 0; background-color: var(--color-surface); font-size: 14px; font-weight: 500; }
.box { display: grid; gap: 12px; padding: 20px 24px 24px; border-radius: var(--radius-sm); background: var(--color-surface); } .box h2 { font-size: 24px; line-height: 32px; }
.box dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 4px; } .box dl div { display: grid; align-content: start; } dd { font-weight: 500; } .box dd { font-size: 20px; line-height: 28px; letter-spacing: -0.02em; } dd small { margin-left: 2px; font-size: 14px; } .box dt { font-size: 14px; line-height: 19px; color: var(--color-text-secondary); }
.compare { display: flex; justify-content: space-between; align-items: center; padding: 16px; border-radius: var(--radius-sm); background: var(--color-card); color: inherit; text-decoration: none; font-size: 14px; font-weight: 500; }
.small { font-size: 12px; line-height: 18px; color: var(--color-muted); } .tight { margin-top: -10px; } .pick { display: flex; justify-content: space-between; gap: 12px; margin-top: 4px; font-size: 14px; line-height: 20px; } strong, b { font-weight: 500; } .swatches { display: flex; flex-wrap: wrap; gap: 14px; padding: 5px; }
.assist p:not(.small) { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .monthly { display: flex; align-items: center; gap: 12px; padding: 13px 16px; border: 1px solid #8e8e8e; border-radius: var(--radius-sm); font-size: 14px; cursor: pointer; } .monthly:has(:checked) { border-color: var(--color-ink); background: var(--color-card); } .monthly input { width: 18px; height: 18px; accent-color: var(--color-ink); } .monthly b { margin-left: auto; }
.order { display: grid; gap: 14px; padding-top: 24px; scroll-margin-top: var(--nav-height); } .order > h2 { font-size: 28px; line-height: 36px; text-align: center; } summary { display: flex; justify-content: center; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; cursor: pointer; list-style: none; } details[open] summary .nav-icon { transform: rotate(180deg); }
.lines { display: grid; gap: 10px; margin-top: 16px; font-size: 14px; } .lines div, .pay { display: flex; justify-content: space-between; gap: 16px; } .lines dt { color: var(--color-muted); } .sum { padding-top: 10px; border-top: 1px solid var(--color-divider); } .pay { font-size: 17px; } .light { font-size: 14px; } .center { text-align: center; font-size: 14px; } .order-intent, .done { margin-top: 24px; }
.summary { position: sticky; bottom: 0; z-index: 40; display: grid; grid-template-columns: minmax(0, 1fr) 192px 200px; align-items: center; gap: 16px; min-height: 88px; padding: 12px 48px 12px 24px; background: var(--color-white); box-shadow: 0 -2px 8px rgb(0 0 0 / 0.12); transition: transform var(--transition-smooth), visibility var(--transition-smooth); } .away { transform: translateY(110%); visibility: hidden; }
.chosen strong { display: block; font-size: 20px; line-height: 28px; } i { font-weight: 300; } .summary span { font-size: 12px; line-height: 17px; color: var(--color-muted); } .total { display: grid; padding: 0; border: 0; background: none; color: inherit; text-align: left; } .total strong { font-size: 24px; line-height: 30px; white-space: nowrap; } .summary .base-button { padding: 0 12px; }
.options a:not(.compare) { color: inherit; text-underline-offset: 3px; }
.dialog-text { font-size: 14px; line-height: 22px; color: var(--color-text-secondary); } ol.dialog-text { display: grid; gap: 8px; margin-bottom: 16px; padding-left: 20px; }
@media (max-width: 960px) { .designer { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0; } .view { z-index: 5; height: 46svh; min-height: 280px; max-height: 420px; background: var(--color-white); } .options { width: min(100%, 560px); margin: 0 auto; padding: 20px 20px 56px; } .summary { grid-template-columns: minmax(0, 1fr) auto; min-height: 0; padding: 10px 20px; } .chosen { display: none; } .total span { max-width: 170px; } .total strong { font-size: 20px; } }
</style>
