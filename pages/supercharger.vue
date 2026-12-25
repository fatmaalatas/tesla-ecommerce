<script setup lang="ts">
useSeoMeta({
  title: 'Supercharger', description: 'Uzun yolda hızlı şarj: istasyonlar, şarj hızı, rota planlama ve maliyet.',
  ogTitle: 'Supercharger | Tesla', ogDescription: 'Uzun yolda hızlı şarj: istasyonlar, şarj hızı, rota planlama ve maliyet.', ogImage: '/images/stories/supercharger.webp'
})
const facts = [{ value: '80.000+', label: 'Global Supercharger' }, { value: '15 dk.', label: '275 km’lik şarj edin' }, { value: 'Tasarruf', label: 'Benzinden daha az' }]
const steps = [
  { title: 'Git', text: 'Varış noktanızı yazın. Trip Planner rotayı ve molaları sizin yerinize hesaplar.', image: '/images/products/model-3-ekran-koruyucu-2.webp' },
  { title: 'Şarja takın', text: 'Kabloyu takmanız yeterli. Kart okutmaz, uygulama açmazsınız; ödeme hesabınızdan yapılır.', image: '/images/stories/video-charge-port.webp', video: '/videos/charge-port.mp4' },
  { title: 'Rahatlayın', text: 'Bir kahve alın, biraz yürüyün ya da kaldığınız bölümü izleyin.', image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4' },
  { title: 'İzleyin', text: 'Bataryanın doluluğunu telefonunuzdan takip edin, bitince bildirim alın.', image: '/images/products/model-3-telefon-sarj-yuzeyi-1.webp' }
]
const sections = [
  { tag: 'Hız', title: 'Yoldan Ayrılmayın', text: 'Araç istasyona yaklaşırken bataryayı uygun sıcaklığa getirir. Böylece ilk dakikadan itibaren yüksek güçte şarj olur, molanız kısa sürer.', image: '/images/stories/garage-charging.webp', facts: [{ value: '%25', label: 'Batarya ön koşullandırma ile daha hızlı' }, { value: '250 kW', label: 'Maksimum şarj oranı' }], link: { label: 'Ek Bilgi', href: '/charging' } },
  { tag: 'Trip Planner', title: 'Varış Noktası Girin', text: 'Yokuş, hava durumu ve hızınız hesaba katılır. Nerede duracağınızı ve ne kadar bekleyeceğinizi yola çıkmadan görürsünüz.', image: '/images/stories/model-3-road.webp', facts: [], link: { label: 'Bizi bul', href: '/locations?type=charger' } },
  { tag: 'Tasarruf', title: 'Benzinden Daha Ucuz', text: 'Aynı yolu gitmek için ödediğiniz tutar çoğu zaman bir depo benzinin altında kalır. Yoğun olmayan saatleri seçerseniz fark daha da açılır.', image: '/images/stories/model-y-road.webp', facts: [], link: undefined }
]
</script>

<template>
  <div class="supercharger">
    <section class="full-hero overlay hero">
      <BaseVideo src="/videos/superchargers.mp4" poster="/images/stories/video-superchargers.webp" alt="Yan yana dizili Supercharger üniteleri" eager class="film" />
      <h1>Supercharger</h1>
      <dl><div v-for="fact in facts" :key="fact.label"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>
    </section>
    <section class="center">
      <h2>İstediğiniz Yere Gidin</h2>
      <p>Uzun yol artık hesap istemiyor. Ana güzergâhlardaki istasyonlar, alışveriş ve yemek molası verebileceğiniz yerlere kurulur.</p>
      <BaseButton to="/locations?type=charger">Bizi bul</BaseButton>
    </section>
    <section class="center"><p class="tag">Deneyim</p><h2>Seyahat Özgürlüğü</h2></section>
    <div class="steps"><StoryTabs title="Supercharger deneyimi" :items="steps" /></div>
    <section v-for="(s, i) in sections" :key="s.tag" :class="['row', { reverse: i % 2 }]">
      <BaseImage :src="s.image" alt="" class="photo" />
      <div>
        <p class="tag">{{ s.tag }}</p><h2>{{ s.title }}</h2><p>{{ s.text }}</p>
        <dl v-if="s.facts.length"><div v-for="fact in s.facts" :key="fact.label"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>
        <BaseButton v-if="s.link" variant="surface" :to="s.link.href">{{ s.link.label }}</BaseButton>
      </div>
    </section>
    <section class="center host"><h2>Bir Supercharger'a Ev Sahipliği Yapın</h2><p>İşletmenizin otoparkı uygunsa bize yazın, konumu birlikte değerlendirelim.</p><BaseButton to="/supercharger-for-business">Uygula</BaseButton></section>
  </div>
</template>

<style scoped>
.supercharger { --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); padding-bottom: 96px; }
h1 { font-size: clamp(28px, 2.8vw, 40px); line-height: 48px; } h2 { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; font-weight: 500; }
p { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .tag { color: var(--color-muted); font-weight: 500; }
dl { display: flex; gap: 48px; } dd { font-size: 24px; line-height: 32px; font-weight: 500; } dt { font-size: 14px; line-height: 20px; }
.hero { position: relative; height: 100svh; min-height: 520px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 120px 24px 48px; overflow: hidden; color: #fff; background: var(--color-night); } .hero > .film { position: absolute; inset: 0; } .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.62), transparent 46%, rgb(0 0 0 / 0.6)); } .hero > h1, .hero > dl { position: relative; z-index: 1; }
.hero dl { justify-content: center; color: #fff; text-align: center; }
.center { max-width: 640px; margin: 0 auto; padding: 96px 24px 0; text-align: center; } .center p { margin: 8px 0 20px; } .center .tag { margin: 0; } .center .base-button { min-width: 204px; }
.host h2 { font-size: clamp(28px, 2.37vw, 34px); line-height: 1.3; }
.steps { margin-top: 32px; } .steps :deep(.story-inner) { padding-inline: clamp(20px, 11.2vw, 168px); }
.row { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 64px; align-items: center; padding: 96px clamp(20px, 11.2vw, 168px) 0; } .reverse { grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); } .reverse .photo { order: 1; } .photo { aspect-ratio: 16 / 9; height: auto; border-radius: var(--radius); }
.row > div { display: grid; gap: 8px; justify-items: start; } .row .base-button { margin-top: 12px; min-width: 160px; } .row dl { margin-top: 12px; } .row dt { color: var(--color-muted); }
@media (max-width: 860px) { .center, .row { padding-top: 64px; } .row, .reverse { grid-template-columns: minmax(0, 1fr); gap: 24px; } .reverse .photo { order: 0; } dl { gap: 20px; } .hero { padding: 96px 16px 28px; } dd { font-size: 20px; } .hero dt { font-size: 12px; line-height: 16px; } }
</style>
