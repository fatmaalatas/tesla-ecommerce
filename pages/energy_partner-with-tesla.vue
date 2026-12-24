<script setup lang="ts">
import { energyPartnerForm } from '~/data/brochures/energy'

const description = 'Powerwall ve şarj ürünlerinin sertifikalı kurulum iş ortağı olun.'
useSeoMeta({ title: 'Tesla ile Ortaklık Yapın', description, ogTitle: 'Tesla ile Ortaklık Yapın', ogDescription: description, ogImage: '/images/pages/house-red-car.webp' })
</script>

<template>
  <div class="partner">
    <BaseImage src="/images/pages/house-red-car.webp" alt="Önünde kırmızı Model Y duran beyaz ev" eager />
    <div><h1 class="sr-only">Tesla ile Ortaklık Yapın</h1><LeadForm v-bind="energyPartnerForm" /></div>
  </div>
</template>

<style scoped>
.partner { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); } .partner > .base-image { position: sticky; top: var(--nav-height); height: calc(100svh - var(--nav-height)); } .partner > div { padding: 48px 0 72px; } .partner :deep(.lead-form) { width: min(400px, 100% - 48px); }
@media (max-width: 1000px) { .partner { grid-template-columns: minmax(0, 1fr); } .partner > .base-image { position: static; height: 46svh; } }
</style>
