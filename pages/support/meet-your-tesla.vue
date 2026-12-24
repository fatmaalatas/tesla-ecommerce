<script setup lang="ts">
import { vehicleImage } from '~/utils/vehicles'

const description = 'Aracınızı seçin; ekran, sürüş ve şarj için kısa video kılavuzlarını izleyin.'
useSeoMeta({ title: 'Tesla\'nızla Tanışın', description, ogTitle: 'Tesla\'nızla Tanışın', ogDescription: description, ogImage: '/images/stories/video-touchscreen.webp' })
const CARS = [{ name: 'Model S', slug: 'model-s', color: 'white' }, { name: 'Model 3', slug: 'model-3', color: 'red' }, { name: 'Model X', slug: 'model-x', color: 'silver' }, { name: 'Model Y', slug: 'model-y', color: 'black' }]
const GUIDES = [
  { title: 'Dokunmatik Ekran', text: 'Klima, navigasyon ve medya aynı ekranda. Sık kullandıklarınızı alt çubuğa sürükleyin.', video: 'touchscreen' },
  { title: 'Direksiyon ve Sürüş', text: 'Direksiyonu ve pedal tepkisini ayarlayın; ayağınızı çektiğinizde araç yavaşlarken enerji kazanır.', video: 'steering' },
  { title: 'Sürüş Desteği', text: 'Şerit ve hız desteğini açın. Eller direksiyonda, gözler yolda kalmalıdır.', video: 'drive-assist' },
  { title: 'Şarj Etme', text: 'Kapağa dokunun, kabloyu takın. Işık yeşile dönünce şarj başlamıştır.', video: 'charge-port' }
]
const active = ref(CARS[3]?.slug ?? '')
const car = computed(() => CARS.find(c => c.slug === active.value))
</script>

<template>
  <div class="meet">
    <h1>Tesla'nızla Tanışın</h1>
    <p>Kılavuzları görmek için aracınızı seçin.</p>
    <ul class="cars"><li v-for="c in CARS" :key="c.slug"><button type="button" :aria-pressed="c.slug === active" @click="active = c.slug"><BaseImage :src="vehicleImage(c.slug, c.color)" alt="" /><strong>{{ c.name }}</strong></button></li></ul>
    <h2 aria-live="polite">{{ car?.name }} Video Kılavuzları</h2>
    <ul class="guides"><li v-for="g in GUIDES" :key="g.title"><BaseVideo :src="`/videos/${g.video}.mp4`" :poster="`/images/stories/video-${g.video}.webp`" /><h3>{{ g.title }}</h3><p>{{ g.text }}</p></li></ul>
    <BaseButton variant="surface" :to="`/models/${active}`">{{ car?.name }} hakkında ek bilgi</BaseButton>
  </div>
</template>

<style scoped>
.meet { max-width: 1232px; margin: 0 auto; padding: 72px 24px 96px; text-align: center; } h1 { font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; } p { color: var(--color-text-secondary); font-size: 14px; line-height: 20px; }
.cars { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin: 48px 0 72px; } .cars button { width: 100%; padding: 16px 12px 20px; border: 1px solid transparent; border-radius: var(--radius); background: none; } .cars button:hover { background: var(--color-surface); } .cars [aria-pressed='true'] { border-color: var(--color-ink); background: var(--color-surface); } .cars .base-image { height: auto; aspect-ratio: 1200 / 640; object-fit: contain; } strong { font-size: 17px; font-weight: 500; }
h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } .guides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; margin: 24px 0 56px; text-align: left; } .guides .base-video { aspect-ratio: 16 / 9; border-radius: var(--radius); } h3 { margin: 16px 0 4px; font-size: 20px; font-weight: 500; line-height: 28px; }
@media (max-width: 760px) { .meet { padding-top: 40px; } .cars, .guides { grid-template-columns: repeat(2, minmax(0, 1fr)); } .guides { grid-template-columns: minmax(0, 1fr); } }
</style>
