<script setup lang="ts">
import { heroData, vehicleSlides, promoCards, energySlides } from '~/data/homepage'

useHead({
  title: 'Elektrikli Araçlar, Solar ve Temiz Enerji | Tesla Türkiye'
})
</script>

<template>
  <main class="homepage">
    <HeroBanner :data="heroData" />
    <section id="araclar-karusel" class="homepage-section">
      <CardCarousel :slides="vehicleSlides" />
    </section>
    <section id="promo-kartlar" class="homepage-section">
      <PromoSplitCards :cards="promoCards" />
    </section>
    <section id="enerji-karusel" class="homepage-section">
      <CardCarousel :slides="energySlides" />
    </section>
  </main>
</template>

<style scoped>
.homepage {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
}

.homepage-section {
  width: 100%;
}
</style>
