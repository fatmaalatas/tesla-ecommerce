<script setup lang="ts">
import type { Vehicle } from '~~/types'
import { modelStories } from '~/data/modelStories'
import { modelTrims } from '~/data/modelTrims'
import { formatPrice } from '~/utils/format'
import { COLOR_NAMES, vehicleImage } from '~/utils/vehicles'

const slug = String(useRoute().params.slug)
const { fetchData } = useApi()
const { data: vehicle, error, refresh } = await useAsyncData(`model:${slug}`, () => fetchData<Vehicle>(`/vehicles/${slug}`))
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: 'Model bulunamadı', fatal: true })
const isCar = computed(() => vehicle.value?.kind === 'vehicle')
const color = ref(vehicle.value?.colors[0] ?? 'white')
const story = modelStories[slug]
/** Model Y ve Model 3'te sürüm sekmesi, diğer araçlarda renk seçimi gösterilir. */
const trims = modelTrims[slug] ?? []
const asked = useRoute().query.trim
const trimId = ref(trims.find(t => t.id === asked)?.id ?? 'base')
const trim = computed(() => trims.find(t => t.id === trimId.value))
function pickTrim(id: string): void {
  trimId.value = id
  color.value = trim.value?.color ?? vehicle.value?.colors[0] ?? 'white'
}
if (trimId.value !== 'base') pickTrim(trimId.value)
const facts = computed(() => trim.value?.facts ?? vehicle.value?.specs.slice(0, 3) ?? [])
const blocks = computed(() => trim.value?.blocks ?? story?.blocks ?? [])
const specTitle = computed(() => `${trim.value?.title ?? vehicle.value?.name ?? ''} Özellikleri`)
const [hero, ...moreHeroes] = story?.heroImages ?? []
const primary = computed(() => story?.actions?.primary ?? (isCar.value ? { label: 'Kendin Tasarla', href: `/design/${slug}` } : { label: 'Bize Ulaşın', href: '/contact' }))
const secondary = computed(() => story?.actions ? story.actions.secondary : (isCar.value ? { label: 'Test sürüşü', href: `/drive?model=${slug}` } : { label: 'Enerji Ürünleri', href: '/category/energy' }))
/** Sipariş düğmeleri yalnızca tasarlanıp denenebilen araçlarda görünür. */
const ordering = computed(() => isCar.value && !story?.actions)
const specGroups = computed(() => trim.value?.specGroups ?? [
  { title: isCar.value ? 'Sürüş' : 'Güç', specs: [...(vehicle.value?.specs ?? []), ...(vehicle.value?.basePrice ? [{ name: 'Başlangıç fiyatı', value: formatPrice(vehicle.value.basePrice) }] : [])] },
  ...(story?.specGroups ?? [])
])
const cards = computed(() => [
  { title: 'Kolaylık', text: 'Telefonunuz ve ekranınız bir arada', image: '/images/stories/interior-black.webp', href: '#kolaylik' },
  { title: 'Güvenlik', text: 'Her koltuk için koruma', image: `/images/collections/${slug}.webp`, href: '#guvenlik' },
  { title: 'Garantiler', text: 'Batarya için 8 yıl', image: '/images/campaigns/kis-hazirligi.webp', href: '#ozellikler' },
  ...(slug === 'model-y'
    ? [
        { title: 'Kullanım', text: 'Aile, iş ve hafta sonu için', image: '/images/products/model-y-camurluk-seti-1.webp', href: '#tasarim' },
        { title: 'Eğlence', text: 'Film, müzik ve oyun', image: '/images/stories/video-touchscreen.webp', href: '#kolaylik' }
      ]
    : [
        { title: 'Verimlilik', text: 'Az enerjiyle uzun yol', image: '/images/stories/supercharger.webp', href: '#ozellikler' },
        { title: 'Tasarım', text: 'Sade bir gövde, ferah bir kabin', image: '/images/stories/model-3-road.webp', href: '#tasarim' }
      ])
])
useSeoMeta({ title: () => vehicle.value?.name ?? 'Model', description: () => vehicle.value?.description, ogTitle: () => vehicle.value?.name, ogDescription: () => vehicle.value?.description, ogImage: () => vehicle.value?.sceneImage })
</script>

<template>
  <ErrorState v-if="error" @retry="refresh()" />
  <BaseSpinner v-else-if="!vehicle" />
  <div v-else>
    <EnergyHero v-if="slug === 'powerwall'" :title="vehicle.name" :subtitle="story?.subtitle" :primary="primary" />
    <HeroBanner v-else overlay :tall="story?.tallHero" :align="slug === 'roadster' ? 'left' : 'top'" :title="vehicle.name" :text="story?.subtitle" :image="hero?.src ?? vehicle.sceneImage" :mobile-image="hero?.mobile" :focus="hero?.focus" :video="hero?.video" :more="moreHeroes" :primary="primary" :secondary="secondary" />
    <nav v-if="!story?.brochure" class="subnav" :aria-label="`${vehicle.name} sayfası`">
      <strong>{{ story?.exploreTitle ?? vehicle.name }}</strong>
      <BaseButton :to="primary.href">{{ ordering ? 'Aracınızı Sipariş Edin' : primary.label }}</BaseButton>
      <NuxtLink v-if="secondary" :to="secondary.href">{{ ordering ? 'Sürüş Planla' : secondary.label }}</NuxtLink>
      <NuxtLink v-if="ordering" to="/compare" class="wide">Karşılaştır</NuxtLink>
      <NuxtLink v-if="ordering" :to="`/inventory?model=${slug}`" class="wide">Envanteri Keşfedin</NuxtLink>
    </nav>

    <template v-if="isCar && story?.exploreTitle">
      <section class="intro">
        <h2>{{ vehicle.name }} ile Tanışın</h2>
        <p class="tagline">{{ vehicle.tagline }}</p>
        <p>Her {{ vehicle.name }} ile birlikte gelen özellikleri inceleyin.</p>
      </section>
      <div class="rail"><SnapRail :label="`${vehicle.name} hakkında`"><OverlayCard v-for="card in cards" :key="card.title" v-bind="card" /></SnapRail></div>

      <section class="explore">
        <h2>{{ story.exploreTitle }}</h2>
        <div v-if="trims.length" class="tabs" role="group" aria-label="Sürüm"><button v-for="t in trims" :key="t.id" type="button" :aria-pressed="t.id === trimId" @click="pickTrim(t.id)">{{ t.name }}</button></div>
        <div v-else class="tabs" role="group" aria-label="Renk seçimi"><button v-for="c in vehicle.colors" :key="c" type="button" :aria-pressed="c === color" @click="color = c">{{ COLOR_NAMES[c] ?? c }}</button></div>
        <NuxtLink v-if="ordering" to="/compare" class="compare">Modelleri Karşılaştırın</NuxtLink>
        <div class="car"><BaseImage :src="vehicleImage(vehicle.slug, color)" :alt="`${COLOR_NAMES[color]} ${vehicle.name}`" /></div>
        <div class="facts">
          <strong>{{ trim?.title ?? vehicle.name }}</strong>
          <dl><div v-for="s in facts" :key="s.name"><dd>{{ s.value }}</dd><dt>{{ s.name }}</dt></div></dl>
        </div>
        <p v-if="trim?.note" class="trim-note">{{ trim.note }}</p>
      </section>
    </template>

    <ModelStory v-if="story" :key="trimId" :blocks="blocks" :theme="story.theme" :brochure="story.brochure" />
    <section v-if="story?.brochure && story.closing" class="cover">
      <BaseImage :src="story.closing?.image ?? vehicle.image" alt="" />
      <div><h2>{{ story.closing.title }}</h2><p v-if="story.closing.text">{{ story.closing.text }}</p><BaseButton v-if="story.closing.action" :to="story.closing.action.href">{{ story.closing.action.label }}</BaseButton></div>
    </section>
    <SpecSheet v-if="!story?.brochure && slug !== 'roadster'" id="ozellikler" :title="trim ? `${specTitle} ${trim.drive}` : specTitle" :groups="specGroups" :tabs="story?.specTabs" :image="isCar ? vehicleImage(vehicle.slug, trims.length ? color : vehicle.colors[0] ?? 'white') : undefined" note="Bu sayfa bir ders ödevidir; değerler tanıtım amaçlıdır, güncel bilgi için üreticinin sitesine bakın." />
    <section v-if="story?.closing && !story.brochure && !story.closing.text" class="cover plain">
      <BaseImage :src="story.closing.image ?? vehicle.sceneImage" alt="" />
      <div><h2>{{ story.closing.title }}</h2><span class="actions"><BaseButton :to="primary.href">{{ primary.label }}</BaseButton><BaseButton v-if="secondary" variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton></span></div>
    </section>
    <section v-else-if="story?.closing?.text && !story.brochure" :class="['closing', story.theme]">
      <div><h2>{{ story.closing.title }}</h2><p>{{ story.closing.text }}</p><div class="actions"><BaseButton :to="primary.href">{{ primary.label }}</BaseButton><BaseButton v-if="secondary" variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton></div></div>
      <span v-if="slug === 'powerwall'" class="unit" aria-hidden="true" />
      <BaseImage v-else :src="isCar ? vehicleImage(vehicle.slug, color) : story.closing.image ?? vehicle.image" alt="" />
    </section>
  </div>
</template>

<style scoped>
/* Görsel geçilince üst menünün yerini modelin kendi çubuğu alır. */
.subnav { position: sticky; top: 0; z-index: 51; height: var(--nav-height); display: flex; align-items: center; gap: 22px; padding: 0 20px; background: var(--color-surface); font-size: 12px; }
.subnav strong { margin-right: auto; font-size: 14px; font-weight: 500; } .subnav a:not(.base-button) { color: var(--color-text-secondary); text-decoration: none; font-weight: 500; } .subnav .base-button { min-height: 32px; padding: 0 12px; font-size: 12px; }
h2 { font-size: clamp(28px, 3.34vw, 48px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.17; }
.intro { text-align: center; padding: 80px 24px 40px; } .intro p { max-width: 720px; margin: 4px auto 0; font-size: 20px; line-height: 28px; color: var(--color-muted); }
.intro .tagline { font-size: clamp(20px, 2vw, 28px); line-height: 1.3; font-weight: 500; color: var(--color-ink); }
dt { color: var(--color-muted); font-size: 14px; line-height: 20px; }
.rail { padding: 0 0 0 clamp(16px, 11vw, 168px); }
/* Araç, Tesla'daki gibi beyazdan griye yumuşak geçen bir zeminde durur. */
.explore { text-align: center; margin-top: 96px; padding: 0 24px 48px; background: linear-gradient(#fff 60px, #f1f1f1 210px, #e6e6e6 46%, #f2f2f2 72%, #fff 94%); }
.tabs { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin: 28px 0 12px; padding: 4px; border-radius: var(--radius); background: rgb(0 0 0 / 0.06); }
.tabs button { min-width: clamp(96px, 11vw, 150px); height: 44px; padding: 0 16px; border: 0; border-radius: var(--radius-sm); background: none; font-weight: 500; font-size: 17px; color: var(--color-muted); } .tabs [aria-pressed='true'] { background: var(--color-card); color: var(--color-ink); box-shadow: 0 1px 4px rgb(0 0 0 / 0.14); }
.compare { display: table; margin: 0 auto; font-size: 14px; font-weight: 500; color: var(--color-muted); text-underline-offset: 4px; }
.trim-note { margin-top: 20px; font-size: 12px; color: var(--color-muted); }
.car { max-width: 860px; aspect-ratio: 15 / 8; margin: 12px auto 0; }
.facts { max-width: 1020px; margin: 8px auto 0; display: flex; align-items: center; justify-content: space-between; gap: 32px; text-align: left; } .facts strong { font-size: clamp(30px, 3.4vw, 48px); line-height: 1.17; font-weight: 500; letter-spacing: -0.02em; }
.facts dl { display: flex; } .facts dl div { display: grid; padding: 0 32px; border-left: 1px solid var(--color-border); } .facts dl div:first-child { border: 0; } .facts dl div:last-child { padding-right: 0; }
.facts dd { font-size: clamp(22px, 2.4vw, 34px); line-height: 1.3; font-weight: 500; letter-spacing: -0.02em; white-space: nowrap; }
.closing { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 48px; align-items: center; padding: 96px clamp(20px, 11.2vw, 168px); background: var(--color-surface); } .closing p { margin: 4px 0 20px; color: var(--color-muted); }
.closing.dark { background: #000; color: #fff; overflow: hidden; } .closing.dark h2 { color: #fff; } .closing.dark p { color: #d0d1d2; }
.closing .base-image { height: auto; max-height: 380px; object-fit: contain; }
.cover { position: relative; height: 100svh; min-height: 560px; overflow: hidden; color: #fff; text-align: center; } .cover > .base-image { position: absolute; inset: 0; } .cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.3), transparent 50%); }
.cover div { position: relative; z-index: 1; max-width: 900px; margin: 0 auto; padding: 120px 24px 0; } .cover h2 { font-size: clamp(36px, 4.45vw, 64px); line-height: 1; letter-spacing: -0.007em; color: #fff; } .cover p { margin: 8px 0 24px; font-size: 20px; line-height: 28px; font-weight: 500; letter-spacing: -0.035em; } .cover .base-button { width: 200px; }
.cover.plain div { padding-top: 144px; } .cover .actions { display: flex; justify-content: center; gap: 8px; margin-top: 24px; } .cover .actions > * { flex: 0 1 200px; }
.unit { justify-self: center; width: 200px; aspect-ratio: 609 / 1105; border-radius: 6px; background: linear-gradient(152deg, #fdfdfd 26%, #ededee 26.300%, #f4f4f5 60%, #dcdcde); box-shadow: 0 0 90px 10px rgb(255 158 52 / 0.36); }
@media (max-width: 760px) {
  .closing { grid-template-columns: minmax(0, 1fr); gap: 32px; padding-block: 64px; } .subnav .wide { display: none; } .tabs button { min-width: 72px; padding: 0 12px; font-size: 14px; } .intro p { font-size: 17px; line-height: 26px; }
  .facts { flex-direction: column; gap: 16px; text-align: center; } .facts dl div { padding: 0 16px; } .facts dl div:last-child { padding-right: 16px; }
}
</style>

<style>
/* Tanıtım sayfasında üst menü sayfayla birlikte kayar. */
body:has(.model-story.brochure) .site-header { position: absolute; inset: 0 0 auto; }
</style>
