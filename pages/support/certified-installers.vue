<script setup lang="ts">
const description = 'Wall Connector ve Powerwall kurulumu için bölgenizdeki sertifikalı uzmanlar.'
useSeoMeta({ title: 'Tesla Sertifikalı Kurulum Uzmanı Bulun', description, ogTitle: 'Tesla Sertifikalı Kurulum Uzmanı Bulun', ogDescription: description, ogImage: '/images/pages/house-red-car.webp' })
</script>

<template>
  <div class="installers">
    <div class="panel-left">
      <h1>Tesla Sertifikalı Kurulum Uzmanı Bulun</h1>
      <p>Şarj ünitenizi ve Powerwall'unuzu, bu ürünlerin eğitimini almış bir ekip kursun. Adresinizi yazın, size yakın uzmanları görün.</p>
      <PartnerFinder kind="installer" placeholder="Posta kodu veya adres" />
    </div>
    <BaseImage src="/images/pages/house-red-car.webp" alt="Önünde kırmızı Model Y duran beyaz ev" eager />
  </div>
</template>

<style scoped>
.installers { display: grid; grid-template-columns: minmax(0, 480px) minmax(0, 1fr); gap: 48px; padding: 48px clamp(20px, 3.4vw, 48px) 72px; align-items: start; } h1 { font-size: clamp(26px, 2.36vw, 34px); font-weight: 500; line-height: 1.25; } p { margin-top: 12px; color: var(--color-text-secondary); font-size: 14px; line-height: 20px; }
.installers > .base-image { position: sticky; top: 80px; height: auto; aspect-ratio: 857 / 620; border-radius: var(--radius); } @media (max-width: 900px) { .installers { grid-template-columns: minmax(0, 1fr); } .installers > .base-image { position: static; order: -1; } }
</style>
