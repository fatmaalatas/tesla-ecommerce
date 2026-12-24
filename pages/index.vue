<script setup lang="ts">
import { energySlides, promoCards, vehicleSlides } from '~/data/homepage'

useSeoMeta({ title: 'Elektrikli araçlar, enerji ve aksesuar', description: 'Tesla elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.', ogTitle: 'Elektrikli araçlar, enerji ve aksesuar | Tesla', ogDescription: 'Tesla elektrikli modelleri, ev enerjisi çözümleri, aksesuar ve giyim ürünleri.' })
</script>

<template>
  <div>
    <HeroBanner title="Model Y" image="/images/scenes/model-y.webp" mobile-image="/images/scenes/model-y-mobile.webp" focus="center bottom" :primary="{ label: 'Kendin Tasarla', href: '/design/model-y' }" :secondary="{ label: 'Test sürüşü', href: '/drive' }" />
    <section class="band" aria-label="Modeller"><CardCarousel :slides="vehicleSlides" /></section>
    <section class="promos" aria-label="Keşfet">
      <article v-for="card in promoCards" :key="card.title">
        <div><h2>{{ card.title }}</h2><p>{{ card.text }}</p><BaseButton variant="secondary" :to="card.link.href">{{ card.link.label }}</BaseButton></div>
        <BaseImage :src="card.image" alt="" />
      </article>
    </section>
    <section class="band" aria-label="Enerji"><CardCarousel :slides="energySlides" /></section>
  </div>
</template>

<style scoped>
.band { padding-top: 48px; } .band:last-child { padding-bottom: 32px; }
.promos { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding: 48px 48px 0; }
.promos article { display: grid; grid-template-columns: 2fr 1fr; min-height: 220px; border-radius: var(--radius); overflow: hidden; background: var(--color-surface); }
.promos article > div { padding: 32px 24px 32px 48px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; } .promos article .base-button { margin-top: auto; min-width: 180px; border-color: transparent; }
.promos article > img { height: 100%; min-height: 0; }
.promos h2 { font-size: clamp(24px, 2.36vw, 34px); line-height: 1.3; font-weight: 500; letter-spacing: -0.02em; } .promos p { color: var(--color-muted); font-size: clamp(14px, 1.4vw, 20px); line-height: 1.4; }
@media (max-width: 860px) { .promos { grid-template-columns: minmax(0, 1fr); } .promos { padding: 32px 20px 0; } .promos article > div { padding: 28px 16px 28px 24px; } }
</style>
