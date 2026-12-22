<script setup lang="ts">
useSeoMeta({
  title: 'Şarj', description: 'Evde, şehirde ve uzun yolda elektrikli aracınızı şarj etmenin yolları.',
  ogTitle: 'Şarj', ogDescription: 'Evde, şehirde ve uzun yolda elektrikli aracınızı şarj etmenin yolları.', ogImage: '/images/stories/supercharger.webp'
})
const moments = [
  { title: 'Uyurken', text: 'Evdeki prize ya da duvardaki üniteye takın, sabah dolu bataryayla çıkın.', image: '/images/stories/home-charging.webp', link: { label: 'Evde şarj', href: '/home-charging' } },
  { title: 'Gün İçinde', text: 'Alışveriş veya spor yaparken yakındaki bir istasyonda menzil kazanın.', image: '/images/stories/supercharger.webp', link: { label: 'Supercharger', href: '/supercharger' } },
  { title: 'Yol Gezilerinde', text: 'Otelde ya da restoranda park ettiğiniz süre, şarj süreniz olsun.', image: '/images/scenes/model-x.webp', link: { label: 'Konumlar', href: '/locations' } }
]
const trip = [
  { title: 'Rotayı Optimize Eder', text: 'Hava, eğim ve hızı hesaba katarak varışta ne kadar enerji kalacağını söyler.', image: '/images/products/model-3-ekran-koruyucu-2.webp' },
  { title: 'Bataryayı Ölçer', text: 'Sürüşünüze bakarak kalan enerjiyi anlık günceller, gerekirse molanızı öne çeker.', ...{ image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4' } },
  { title: 'Şarj Cihazları Önerir', text: 'Yol üzerindeki boş istasyonları gösterir, dolu olanı atlar.', image: '/images/products/model-3-ekran-koruyucu-1.webp' }
]
const reasons = [
  { title: 'Benzin İstasyonunu Geçin', text: 'Enerjinin büyük bölümünü evde alırsınız. Akaryakıt fiyatını takip etmek, haftalık depo masrafı ve pompa sırası geride kalır.', image: '/images/stories/garage-charging.webp' },
  { title: 'Batarya Bakımı Gerekmez', text: 'Bataryanın sıcaklığını ve şarj düzeyini araç kendisi yönetir. Sizin yapmanız gereken tek şey kabloyu takmaktır; 8 yıllık garanti de yanınızdadır.', image: '/images/stories/video-cabin-open-road.webp', video: '/videos/cabin-open-road.mp4' }
]
</script>

<template>
  <div class="charging">
    <section class="full-hero overlay hero">
      <BaseImage src="/images/stories/supercharger.webp" alt="Hızlı şarj istasyonunda duran elektrikli araç" eager />
      <h1>Şarj</h1>
      <p class="tagline">İstediğiniz Yere Gidin, Her Yerde Şarj Edin</p>
      <BaseButton variant="secondary" to="/drive">Test sürüşü</BaseButton>
    </section>

    <section class="inner">
      <h2 class="center">Fişi Takın, Şarj Edin ve Gidin</h2>
      <ul class="moments"><li v-for="m in moments" :key="m.title"><BaseImage :src="m.image" alt="" /><h3>{{ m.title }}</h3><p>{{ m.text }} <NuxtLink :to="m.link.href">{{ m.link.label }}</NuxtLink></p></li></ul>
    </section>

    <section class="inner pair">
      <article><h2>Güne Dolu Bataryayla Başlayın</h2><p>Akşam kabloyu takın, gerisini Wall Connector’a bırakın.</p><BaseButton variant="surface" to="/home-charging">Ek Bilgi</BaseButton></article>
      <article><h2>İstediğiniz Yere Gitme Özgürlüğü</h2><p>Dünya genelinde 80.000’den fazla hızlı şarj noktası var.</p><BaseButton variant="surface" to="/locations?type=charger">Bizi bul</BaseButton></article>
    </section>

    <h2 id="rota" class="center">Varış Noktanızı Girmeniz Yeterli</h2>
    <div class="trip"><StoryTabs title="Rota planlama" :items="trip" /></div>

    <section v-for="(reason, i) in reasons" :key="reason.title" :class="['inner', 'reason', { reverse: i % 2 }]">
      <BaseVideo v-if="reason.video" :src="reason.video" :poster="reason.image" class="photo" /><BaseImage v-else :src="reason.image" alt="" class="photo" />
      <div><h2>{{ reason.title }}</h2><p>{{ reason.text }}</p></div>
    </section>

    <section class="last">
      <BaseImage src="/images/stories/model-y-road.webp" alt="" />
      <div><h2>İstediğiniz Yere Gidin</h2><p>Yola çıkmadan önce kendiniz deneyin.</p><BaseButton to="/drive">Test sürüşü</BaseButton></div>
    </section>
  </div>
</template>

<style scoped>
.hero { position: relative; height: 100svh; min-height: 520px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 120px 24px 56px; overflow: hidden; color: #fff; background: var(--color-ink); }
.hero > .base-image, .last > .base-image { position: absolute; inset: 0; } .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.62), transparent 46%); } .hero > h1, .hero > .base-button { position: relative; z-index: 1; }
.hero .tagline { position: relative; z-index: 1; color: #fff; font-weight: 500; text-align: center; } #rota { scroll-margin-top: 80px; }
h1 { font-size: clamp(28px, 2.8vw, 40px); line-height: 48px; } .hero .base-button { width: 204px; border-color: transparent; }
h2 { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; } h3 { font-size: clamp(17px, 1.4vw, 20px); line-height: 28px; } p { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); }
.inner { padding: 96px clamp(20px, 11.2vw, 168px) 0; } .center { text-align: center; } h2.center { margin: 0 24px 40px; } .charging > h2.center { margin-top: 96px; }
.moments { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; } .moments .base-image { height: auto; aspect-ratio: 3 / 2; margin-bottom: 16px; border-radius: var(--radius); object-fit: cover; } .moments h3 { margin-bottom: 4px; } .moments a { color: inherit; text-underline-offset: 4px; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; } .pair article { display: grid; justify-items: start; gap: 8px; } .pair .base-button { width: 204px; margin-top: 16px; }
.trip { --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); } .trip :deep(.story-inner) { padding-inline: clamp(20px, 11.2vw, 168px); }
.reason { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 48px; align-items: center; } .reverse { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); } .reverse .photo { order: 1; } .photo { height: auto; aspect-ratio: 16 / 9; border-radius: var(--radius); object-fit: cover; } .reason p { margin-top: 8px; }
.last { position: relative; height: 80svh; min-height: 480px; margin-top: 96px; overflow: hidden; color: #fff; text-align: center; } .last::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.45), transparent 60%); } .last div { position: relative; z-index: 1; padding-top: 80px; } .last p { margin: 4px 0 20px; color: #fff; } .last .base-button { width: 204px; }
@media (max-width: 860px) { .inner { padding-top: 64px; } .moments, .pair, .reason, .reverse { grid-template-columns: minmax(0, 1fr); } .pair { gap: 48px; } .reason { gap: 24px; } .reverse .photo { order: 0; } }
</style>
