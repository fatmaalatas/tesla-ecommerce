<script setup lang="ts">
const description = 'Otel, restoran ve otoparklardaki Wall Connector noktaları: gittiğiniz yerde şarj edin.'
useSeoMeta({ title: 'Destination Charging', description, ogTitle: 'Destination Charging | Tesla', ogDescription: description, ogImage: '/images/stories/garage-charging.webp' })

const facts = [
  { value: 'Oteller, restoranlar ve otoparklar', label: 'Destination Charging tesislerindeki Wall Connector\'lar' },
  { value: 'Şarja takın', label: 'Şarj edin ve rahatlayın' }
]
const steps = [
  { title: 'Ara', text: 'Dokunmatik ekrandan konaklayacağınız yeri seçin, yola çıkmadan planınızı yapın.', image: '/images/products/model-3-ekran-koruyucu-2.webp' },
  { title: 'Şarja takın', text: 'Otoparka girince kabloyu bağlayın. Araç, siz valizi indirirken şarja başlar.', image: '/images/stories/garage-charging.webp' },
  { title: 'Rahatlayın', text: 'Yemeğinizi yiyin, uyuyun ya da çevreyi gezin. Araç bu sırada dolar.', image: '/images/stories/house-palm.webp' },
  { title: 'İzleyin', text: 'Doluluğu ve kalan süreyi telefonunuzdan takip edin.', image: '/images/products/model-3-telefon-sarj-yuzeyi-1.webp' }
]
</script>

<template>
  <div class="landing">
    <section class="landing-hero">
      <BaseImage src="/images/stories/garage-charging.webp" alt="Kapalı otoparkta şarj olan araçlar" eager />
      <h1>Destination Charging</h1>
      <dl><div v-for="fact in facts" :key="fact.value"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>
    </section>
    <section class="landing-center">
      <p class="tag">Rahatlık</p><h2>Konaklamanızın Keyfini Çıkarın</h2>
      <p>Geceyi geçirdiğiniz yerde şarj ettiğinizde sabah dolu bataryayla yola çıkarsınız. Ayrıca bir istasyona uğramanız gerekmez.</p>
      <BaseButton to="/locations?type=charger">Bizi bul</BaseButton>
    </section>
    <section class="landing-center"><p class="tag">Deneyim</p><h2>Seyahat Özgürlüğü</h2></section>
    <div class="landing-steps"><StoryTabs title="Destination Charging deneyimi" :items="steps" /></div>
    <section class="landing-center">
      <p class="tag">Bizi Bulun</p><h2>Şarjsız Kalmayın</h2>
      <p>Haritadan size yakın noktaları görün. Uzun yolda kısa mola için Supercharger, uzun konaklama için Destination Charging uygundur.</p>
      <div class="landing-actions"><BaseButton to="/locations?type=charger">Bizi bul</BaseButton><BaseButton variant="surface" to="/supercharger">Supercharger</BaseButton></div>
    </section>
  </div>
</template>
