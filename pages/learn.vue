<script setup lang="ts">
useSeoMeta({ title: 'Öğren', description: 'Araçlar, güvenlik ve enerji üzerine kısa yazılar.', ogTitle: 'Öğren | Tesla', ogDescription: 'Araçlar, güvenlik ve enerji üzerine kısa yazılar.' })
const STORIES = [
  { title: 'Yeni Model Y ile Tanışın', date: '27 Ekim 2025', text: 'Işık çizgisi, daha sessiz bir kabin ve arka sıra ekranı: yenilenen SUV’da nelerin değiştiğine bakın.', image: '/images/scenes/model-y.webp', href: '/models/model-y' },
  { title: 'Herkes İçin Güvenlik Amacıyla Tasarlandı', date: '27 Ekim 2025', text: 'Alçak ağırlık merkezi, güçlü gövde ve çevreyi izleyen kameralar bir kazada nasıl birlikte çalışır?', image: '/images/stories/video-drive-assist.webp', href: '/models/model-3#guvenlik' },
  { title: 'Model S ve Model X Sürüşünü Çok Daha Eğlenceli Hale Getiriyoruz', date: '27 Ekim 2025', text: 'Yenilenen süspansiyon, uyarlanan farlar ve daha uzun menzil iki büyük modelde buluştu.', image: '/images/stories/model-s-road.webp', href: '/models/model-s' },
  { title: 'Dünya Çapında 1 Milyon Powerwall Kuruldu', date: '27 Ekim 2025', text: 'Garaj duvarındaki bir bataryadan bir milyon eve uzanan on yılın kısa öyküsü.', image: '/images/carousel-powerwall.webp', href: '/models/powerwall' }
]
</script>

<template>
  <div class="container">
    <h1 class="page-title">Öğren</h1>
    <ul class="stories"><li v-for="story in STORIES" :key="story.title"><NuxtLink :to="story.href"><BaseImage :src="story.image" alt="" /><h2>{{ story.title }}</h2><time>{{ story.date }}</time><p>{{ story.text }}</p></NuxtLink></li></ul>
  </div>
</template>

<style scoped>
.stories { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 48px 24px; margin-top: 32px; } a { display: block; color: inherit; text-decoration: none; } a:hover h2 { text-decoration: underline; text-underline-offset: 5px; }
.base-image { aspect-ratio: 16 / 9; height: auto; border-radius: var(--radius); } h2 { margin: 16px 0 6px; font-size: 17px; line-height: 20px; font-weight: 500; } time { display: block; margin-bottom: 8px; color: var(--color-muted); font-size: 12px; line-height: 18px; } p { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); }
@media (max-width: 760px) { .stories { grid-template-columns: minmax(0, 1fr); gap: 36px; } }
</style>
