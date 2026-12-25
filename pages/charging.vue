<script setup lang="ts">
const description = 'Evde, şehirde ve uzun yolda elektrikli aracınızı şarj etmenin yolları.'
useSeoMeta({ title: 'Şarj', description, ogTitle: 'Şarj | Tesla', ogDescription: description, ogImage: '/images/stories/video-charge-port.webp' })

const trip = [
  { title: 'Rotayı Optimize Eder', text: 'Hava, eğim ve hızı hesaba katarak varışta ne kadar enerji kalacağını söyler.', image: '/images/products/model-3-ekran-koruyucu-2.webp' },
  { title: 'Bataryayı Ölçer', text: 'Sürüşünüze bakarak kalan enerjiyi anlık günceller, gerekirse molanızı öne çeker.', image: '/images/stories/video-touchscreen.webp', video: '/videos/touchscreen.mp4' },
  { title: 'Şarj Cihazları Önerir', text: 'Yol üzerindeki boş istasyonları gösterir, dolu olanı atlar.', image: '/images/products/model-3-ekran-koruyucu-1.webp' }
]
</script>

<template>
  <div class="charging">
    <VideoHero title="Şarj" subtitle="İstediğiniz Yere Gidin, Her Yerde Şarj Edin" image="/images/stories/video-charge-port.webp" video="/videos/charge-port.mp4" alt="Şarj kablosu takılı elektrikli araç">
      <BaseButton to="/drive" class="outline">Test sürüşü</BaseButton>
    </VideoHero>

    <section class="inner intro">
      <h2>Fişi Takın, Şarj Edin ve Gidin</h2>
      <p>Aracınızı nerede bıraktıysanız orada şarj edin: evde gece boyunca, işte ya da alışverişte park ettiğinizde ve uzun yolda kısa bir molada.</p>
      <ul>
        <li><h3>Uyurken</h3><p>Akşam kabloyu takın, sabah dolu bataryayla çıkın. Evdeki priz de olur, <NuxtLink to="/home-charging">Wall Connector</NuxtLink> ise gece bitmeden işi tamamlar.</p></li>
        <li><h3>Gün İçinde</h3><p>Otel, restoran ve alışveriş merkezlerindeki <NuxtLink to="/destination-charging">Destination Charging</NuxtLink> noktalarında siz işinizi görürken menzil kazanın.</p></li>
        <li><h3>Yol Gezilerinde</h3><p>Güzergâhınızdaki bir <NuxtLink to="/supercharger">Supercharger</NuxtLink>'da 15 dakikada 275 km'ye kadar menzil ekleyin.<sup>1</sup></p></li>
      </ul>
    </section>

    <section class="inner home">
      <BaseImage src="/images/pages/house-red-car.webp" alt="Beyaz bir evin önünde duran kırmızı Model Y" />
      <div class="two"><div><h2>Güne Dolu Bataryayla Başlayın</h2><BaseButton variant="secondary" to="/home-charging">Ek Bilgi</BaseButton></div><p>Evde şarj, telefonunuzu şarja takmak kadar kolaydır. Eve gelince kabloyu bağlayın; araç, belirlediğiniz saatte ve elektriğin ucuz olduğu dilimde şarj olsun.</p></div>
    </section>

    <section class="freedom always-light">
      <BaseImage src="/images/pages/superchargers-day.webp" alt="Yan yana duran Supercharger üniteleri" />
      <div><h2>İstediğiniz Yere Gitme Özgürlüğü</h2><p>Dünya genelinde 80.000'den fazla Supercharger, sevilen güzergâhların üzerinde ve günün her saatinde açık. Kabloyu takın, gerisini araç halleder.</p><div class="buttons"><BaseButton variant="secondary" to="/locations?type=charger">Bizi bul</BaseButton><BaseButton variant="surface" to="/supercharger">Ek Bilgi</BaseButton></div></div>
    </section>

    <section id="rota" class="trip">
      <div class="inner"><h2>Varış Noktanızı Girmeniz Yeterli</h2><p>Trip Planner yolu, molaları ve şarj sürelerini sizin için hesaplar. <NuxtLink to="/trips">Rotanızı planlayın</NuxtLink></p></div>
      <StoryTabs title="Rota planlama" :items="trip" />
    </section>

    <section class="skip">
      <BaseImage src="/images/pages/superchargers-night.webp" alt="Gece ışıkları altında dizilmiş Supercharger üniteleri" />
      <div class="inner"><h2>Benzin İstasyonunu Geçin</h2><p>Enerjinin büyük bölümünü evde alırsınız. Akaryakıt fiyatını izlemek, haftalık depo masrafı ve pompa sırası geride kalır.</p></div>
    </section>

    <section class="inner battery">
      <BaseImage src="/images/pages/battery-cells.webp" alt="Batarya hücrelerinin yakın çekimi" />
      <div><h2>Batarya Bakımı Gerekmez</h2><p>Bataryanın sıcaklığını ve şarj düzeyini araç kendisi yönetir. Sizin yapmanız gereken tek şey kabloyu takmaktır; 8 yıllık batarya garantisi de yanınızdadır.</p></div>
    </section>

    <section class="last">
      <BaseImage src="/images/pages/model-y-red.webp" alt="Dağ gölü kıyısındaki yolda kırmızı Model Y" />
      <div class="dark"><h2>İstediğiniz Yere Gidin</h2><p>Yola çıkmadan önce kendiniz deneyin.</p><BaseButton to="/drive" class="outline">Test sürüşü</BaseButton></div>
    </section>
    <p class="inner foot"><sup>1</sup> Şarj hızı modele, batarya durumuna ve sıcaklığa göre değişir.</p>
  </div>
</template>

<style scoped>
h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } h3 { font-size: 20px; font-weight: 500; line-height: 28px; } p { font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } p a { color: inherit; font-weight: 500; text-underline-offset: 4px; } sup { font-size: 10px; line-height: 0; }
.inner { padding-inline: clamp(20px, 11.2vw, 161px); }
.intro { padding-top: 96px; text-align: center; } .intro > p { max-width: 695px; margin: 8px auto 0; } .intro ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 48px; text-align: left; } .intro li { min-height: 220px; padding: 32px; border-radius: var(--radius); background: var(--color-surface); } .intro li p { margin-top: 8px; }
.home { padding-top: 96px; } .home > .base-image { height: auto; aspect-ratio: 1103 / 690; border-radius: var(--radius); } .two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-top: 32px; } .two .base-button { width: 264px; max-width: 100%; margin-top: 16px; } .two p { padding-top: 8px; }
.freedom { position: relative; margin-top: 96px; aspect-ratio: 1425 / 801; min-height: 640px; width: 100%; overflow: hidden; background: #fff; } .freedom > .base-image { position: absolute; inset: auto 0 0; height: 74%; object-position: center 45%; } .freedom::after { content: ''; position: absolute; inset: 25% 0 auto; height: 22%; background: linear-gradient(#fff 10%, transparent); }
.freedom > div { position: relative; z-index: 1; max-width: 640px; margin: 0 auto; padding: 48px 24px 0; text-align: center; } .freedom p { margin-top: 8px; } .buttons { display: flex; justify-content: center; flex-wrap: wrap; gap: 16px; margin-top: 24px; } .buttons > * { width: 204px; }
.trip { padding-top: 96px; scroll-margin-top: 0; --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); } .trip p { margin: 4px 0 32px; } .trip :deep(.story-inner) { padding-inline: clamp(20px, 11.2vw, 161px); }
.skip { padding-top: 96px; } .skip > .base-image { height: auto; aspect-ratio: 1425 / 610; } .skip .inner { padding-top: 32px; } .skip p { max-width: 540px; margin-top: 8px; }
.battery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: center; padding-top: 96px; } .battery > .base-image { height: auto; aspect-ratio: 540 / 404; border-radius: var(--radius); } .battery > div { padding-left: clamp(0px, 5vw, 72px); } .battery p { margin-top: 8px; }
.last { padding-top: 96px; } .last > .base-image { height: auto; aspect-ratio: 1425 / 760; object-position: 46% center; } .dark { padding: 72px 24px 88px; background: #000; color: #fff; text-align: center; } .dark p { margin: 4px 0 24px; color: #fff; } .dark .base-button { width: 264px; border: 2px solid #fff; background: transparent; } .dark .base-button:hover { background: #fff; color: var(--color-night); }
.foot { padding-block: 32px 16px; color: var(--color-muted); font-size: 12px; }
@media (max-width: 860px) { .intro, .home, .trip, .skip, .battery, .last { padding-top: 64px; } .freedom { display: flex; flex-direction: column; margin-top: 64px; aspect-ratio: auto; min-height: 0; } .freedom > .base-image { position: static; order: 1; height: 320px; margin-top: 32px; } .freedom > div { width: 100%; } .freedom::after { display: none; } .intro ul, .two, .battery { grid-template-columns: minmax(0, 1fr); } .intro li { min-height: 0; padding: 24px; } .battery > div { padding: 0; } .skip > .base-image, .last > .base-image { aspect-ratio: 4 / 3; } }
</style>
