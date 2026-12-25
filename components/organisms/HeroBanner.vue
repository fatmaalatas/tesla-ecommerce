<script setup lang="ts">
interface HeroLink { label: string, href: string }
interface HeroImage { src: string, mobile?: string, focus?: string, video?: string, title?: string, text?: string, primary?: HeroLink }
const props = withDefaults(defineProps<{ title: string, text?: string, image: string, mobileImage?: string, video?: string, primary: HeroLink, secondary?: HeroLink, align?: 'top' | 'bottom' | 'left', focus?: string, overlay?: boolean, tall?: boolean, more?: HeroImage[] }>(), { align: 'top', focus: 'center', more: () => [] })

const images = computed<HeroImage[]>(() => [{ src: props.image, mobile: props.mobileImage, focus: props.focus, video: props.video }, ...props.more])
const active = ref(0)
/** Görselin kendi yazısı varsa o, yoksa ortak yazı gösterilir. */
const copy = computed(() => {
  const own = images.value[active.value]
  return own?.title ? { title: own.title, text: own.text, primary: own.primary ?? props.primary } : props
})
/** Dikey fotoğrafta araç kareyi doldurur; yatay kaydırma yalnızca yatay ekranda uygulanır. */
const focusOf = (item: HeroImage) => ({ '--focus': item.focus ?? 'center', '--focus-portrait': (item.focus ?? 'center').replace(/^\S+/, 'center') })
/** Öteki görseller, ilki rahatça yüklensin diye birkaç saniye sonra ya da istenince yüklenir. */
const ready = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
let later: ReturnType<typeof setTimeout> | undefined
const stop = (): void => clearInterval(timer)
const show = (index: number): void => { active.value = (index + images.value.length) % images.value.length }
function choose(index: number): void {
  stop()
  ready.value = true
  show(index)
}
onMounted(() => {
  later = setTimeout(() => { ready.value = true }, 4000)
  if (images.value.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(active.value + 1), 7000)
})
onBeforeUnmount(() => {
  stop()
  clearTimeout(later)
})
</script>

<template>
  <section :class="['full-hero', align, { overlay, tall }]">
    <template v-for="(item, i) in images" :key="item.src">
      <BaseVideo v-if="item.video" :src="item.video" :poster="item.src" eager :paused="i !== active" :class="['film', { on: i === active }]" :style="{ objectPosition: item.focus ?? 'center' }" />
      <picture v-else-if="i === 0 || ready" :class="{ on: i === active }">
        <!-- Dikey fotoğraf yalnızca dikey ekranda kullanılır; yatay pencerede araç kesilir. -->
        <source v-if="item.mobile" media="(max-width: 900px) and (max-aspect-ratio: 1/1)" :srcset="item.mobile">
        <BaseImage :src="item.src" alt="" eager :priority="i === 0" sizes="max(100vw, 178vh)" :style="focusOf(item)" />
      </picture>
    </template>
    <div class="copy">
      <h1>{{ copy.title }}</h1>
      <p v-if="copy.text">{{ copy.text }}</p>
      <div class="cta">
        <BaseButton :to="copy.primary.href">{{ copy.primary.label }}</BaseButton>
        <BaseButton v-if="secondary" variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton>
      </div>
    </div>
    <template v-if="images.length > 1">
      <button type="button" class="arrow prev" aria-label="Önceki görsel" @click="choose(active - 1)"><NavIcon name="chevron-left" :size="20" /></button>
      <button type="button" class="arrow next" aria-label="Sonraki görsel" @click="choose(active + 1)"><NavIcon name="chevron-right" :size="20" /></button>
      <div class="dots"><button v-for="(item, i) in images" :key="item.src" type="button" :aria-label="`${i + 1}. görsel`" :aria-current="i === active" @click="choose(i)" /></div>
    </template>
  </section>
</template>

<style scoped>
.full-hero { position: relative; height: calc(100svh - 222px); min-height: 480px; display: flex; justify-content: center; color: #fff; overflow: hidden; background: #2b3038; }
.overlay { height: calc(100svh - 198px); min-height: 520px; }
.overlay.bottom, .overlay.left, .overlay.tall { height: 100svh; } .overlay.tall .copy { padding-top: 120px; }
picture { position: absolute; inset: 0; opacity: 0; transition: opacity 0.9s ease; } picture.on { opacity: 1; }
picture .base-image { object-position: var(--focus); }
@media (max-width: 900px) and (max-aspect-ratio: 1/1) { picture .base-image { object-position: var(--focus-portrait); } }
.full-hero > .film { position: absolute; inset: 0; opacity: 0; transition: opacity 0.9s ease; } .full-hero > .film.on { opacity: 1; }
.film :deep(button) { z-index: 3; bottom: 24px; left: 24px; }
/* Tesla'daki gibi fotoğraf aydınlık kalır; yalnızca yazının arkası hafifçe koyulaşır. */
.full-hero::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(rgb(0 0 0 / 0.26), transparent 42%); }
.overlay::after { background: linear-gradient(rgb(0 0 0 / 0.42), rgb(0 0 0 / 0.2) 32%, transparent 56%); }
.bottom::after { background: linear-gradient(rgb(0 0 0 / 0.32), transparent 20%, transparent 60%, rgb(0 0 0 / 0.5)); }
.left::after { background: linear-gradient(90deg, #000 12%, rgb(0 0 0 / 0.55) 46%, rgb(0 0 0 / 0.15) 75%), linear-gradient(rgb(0 0 0 / 0.7), transparent 30%, transparent 62%, #000); }
.copy { position: relative; z-index: 1; pointer-events: none; width: 100%; padding: 48px 24px 56px; display: flex; flex-direction: column; align-items: center; gap: 0; text-align: center; }
.overlay .copy { padding-top: 76px; }
.bottom .copy { justify-content: flex-end; }
h1 { font-size: clamp(40px, 4vw, 56px); font-weight: 500; line-height: 1; letter-spacing: -0.02em; }
.tall h1 { font-size: clamp(40px, 4.45vw, 64px); letter-spacing: -0.007em; }
p { margin-top: 8px; font-size: 20px; font-weight: 500; line-height: 28px; letter-spacing: -0.035em; }
.cta { pointer-events: auto; display: flex; gap: 8px; margin-top: 24px; width: 100%; justify-content: center; }
.cta > * { flex: 0 1 200px; border: 0; }
.left .copy { align-items: flex-start; justify-content: center; padding: 0 clamp(20px, 11.2vw, 168px); text-align: left; } .left .cta { justify-content: flex-start; }
.left h1 { font-size: clamp(44px, 5vw, 76px); letter-spacing: 0.06em; text-transform: uppercase; font-style: italic; background: linear-gradient(100deg, #8d7446, #f4e3bb 45%, #b7975c 70%, #f1dfb6); background-clip: text; color: transparent; padding-right: 0.1em; }
.bottom .base-button { background: #fff; color: #393c41; } .bottom .base-button:hover { background: var(--color-divider); }
.left .base-button { background: rgb(255 255 255 / 0.12); color: #fff; } .left .base-button:hover { background: rgb(255 255 255 / 0.22); }
.arrow { position: absolute; z-index: 2; top: 50%; width: 40px; height: 40px; margin-top: -20px; display: grid; place-items: center; border: 0; border-radius: var(--radius-sm); background: rgb(255 255 255 / 0.8); color: var(--color-night); } .arrow:hover { background: #fff; }
.prev { left: 48px; } .next { right: 48px; }
.dots { position: absolute; z-index: 2; bottom: 14px; left: 50%; display: flex; transform: translateX(-50%); } .dots button { width: 24px; height: 24px; padding: 0; border: 0; background: radial-gradient(circle, rgb(255 255 255 / 0.55) 5px, transparent 6px); } .dots [aria-current='true'] { background: radial-gradient(circle, #fff 5px, transparent 6px); }
@media (max-width: 900px) { .full-hero:not(.overlay) .copy { padding-top: 76px; } }
@media (max-width: 700px) { .cta > * { flex: 1 1 0; padding: 0 12px; } .arrow { display: none; } .left::after { background: linear-gradient(rgb(0 0 0 / 0.6), transparent 45%, rgb(0 0 0 / 0.8)); } .left .copy { justify-content: flex-start; padding-top: 120px; } }
</style>
