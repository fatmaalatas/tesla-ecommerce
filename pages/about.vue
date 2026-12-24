<script setup lang="ts">
useSeoMeta({ title: 'Hakkımızda', description: 'Tesla’nın elektrikli araç, batarya ve güneş enerjisi çalışmalarına kısa bir bakış. Bu sayfa bir ders ödevidir.', ogTitle: 'Hakkımızda | Tesla', ogDescription: 'Elektrikli araç, batarya ve güneş enerjisi çalışmalarına kısa bir bakış.' })
const facts = [{ value: '100.000+', label: 'Çalışanlar' }, { value: '1', label: 'Tek Görev' }, { value: '20,4 Mt', label: '2023’te Kaçınılan CO2e Miktarı' }]
const energy = [
  { title: 'Solar', text: 'Çatıya düşen güneşi elektriğe çevirin.', image: '/images/collections/tesla-energy.webp' },
  { title: 'Bataryalar', text: 'Üretilen enerjiyi gece için saklayın.', image: '/images/stories/megapack-field.webp' },
  { title: 'Elektrikli Araçlar', text: 'Saklanan enerjiyle sessizce yol alın.', image: '/images/stories/model-3-road.webp' }
]
const chapters = [
  { title: 'Acayip Eğlenceli Hale Getirin', text: 'Elektrikli bir araca geçmek fedakârlık gibi hissettirmemeli. Hızlı, güvenli ve kullanması keyifli olduğunda insanlar onu yalnızca çevre için değil, daha iyi olduğu için seçer. Ekrandaki oyunlardan ani hızlanmaya kadar pek çok ayrıntı bu düşünceden doğar.', image: '/images/campaigns/hosgeldin.webp' },
  { title: 'Makineyi İnşa Eden Makine', text: 'Fabrika da bir üründür. Hücreden gövdeye kadar parçaların aynı çatı altında üretilmesi, bir hatadan alınan dersin ertesi gün hatta uygulanmasını sağlar. Robotlar ağır ve tekrarlı işi üstlenir, insanlar geliştirmeye odaklanır.', image: '/images/stories/video-megapack-factory.webp', video: '/videos/megapack-factory.mp4' },
  { title: 'Tesla Ekibi', text: 'Mühendisler, tasarımcılar, üretim ve servis çalışanları aynı hedefe bakar: temiz enerjiye geçişi hızlandırmak. Küçük ekipler hızlı dener, sonucu ölçer ve yeniden dener.', image: '/images/stories/video-megapack-crew.webp', video: '/videos/megapack-crew.mp4' }
]
</script>

<template>
  <article class="about">
    <header><h1>Hakkımızda</h1><p>Temiz enerjiyi herkes için ulaşılır kılmak</p></header>
    <BaseVideo src="/videos/solar-carport.mp4" poster="/images/stories/video-solar-carport.webp" alt="Güneş panelli otoparkın üstten görünümü" class="cover" eager />
    <dl><div v-for="fact in facts" :key="fact.label"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>

    <section class="two"><h2>Gelecek Sürdürülebilirdir</h2><div><p>Güneşten üretilen, bataryada saklanan ve yolda kullanılan enerji. Bu üç halka birleştiğinde fosil yakıta duyulan ihtiyaç azalır; şehirler sessizleşir, hava temizlenir.</p><BaseButton to="/models/megapack">Etkiyi Keşfet</BaseButton></div></section>
    <section class="two"><h3>Dünyaya Güç Verin</h3><p>Tek bir ürün yetmez. Çatıdaki panel gündüz üretir, duvardaki batarya geceye taşır, garajdaki araç bu enerjiyle yola çıkar. Aynı fikir büyüdüğünde koca bir şehrin şebekesi de güneş ve rüzgârla çalışabilir.</p></section>
    <div class="energy"><StoryTabs title="Dünyaya Güç Verin" :items="energy" /></div>

    <section v-for="chapter in chapters" :key="chapter.title" class="chapter">
      <BaseVideo v-if="chapter.video" :src="chapter.video" :poster="chapter.image" class="photo" /><BaseImage v-else :src="chapter.image" alt="" class="photo" />
      <div class="two"><h3>{{ chapter.title }}</h3><p>{{ chapter.text }}</p></div>
    </section>

    <section class="join"><h2>Bize Katılın</h2><p>Temiz enerjiye geçişte pay sahibi olmak isterseniz bize yazın.</p><BaseButton to="/contact">İşleri Gör</BaseButton></section>
    <section class="project">
      <h2>Bu site hakkında</h2>
      <p>Web programlama dersi için hazırlanmış bir arayüz çalışmasıdır; Tesla ile bağlantısı yoktur. Arayüz Nuxt ve Vue ile, katalog servisi Express ile yazıldı; kullanıcı verileri Firebase’de tutulur. Fotoğraf ve videolar özgür lisanslıdır, kaynakları <NuxtLink to="/credits">görsel kaynakları</NuxtLink> sayfasındadır. Tesla adı ve model adları sahiplerine aittir. Harita verisi OpenStreetMap katkıcılarına aittir.</p>
    </section>
  </article>
</template>

<style scoped>
.about { max-width: 1104px; margin: 0 auto; padding: 72px 24px 96px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); }
header { text-align: center; } h1 { font-size: clamp(28px, 2.8vw, 40px); line-height: 48px; color: var(--color-ink); } h2 { font-size: 28px; line-height: 36px; color: var(--color-ink); } h3 { font-size: 24px; line-height: 28px; color: var(--color-ink); }
.cover { display: block; width: 100%; height: auto; aspect-ratio: 16 / 7; margin-top: 40px; border-radius: var(--radius); object-fit: cover; }
dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin: 40px 0 0; text-align: center; } dd { font-size: 28px; font-weight: 500; line-height: 36px; color: var(--color-ink); } dt { font-weight: 500; }
.two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); gap: 24px 48px; margin-top: 96px; } .two .base-button { width: 204px; margin-top: 20px; }
.energy { --story-ink: var(--color-ink); --story-muted: var(--color-muted); --story-line: var(--color-border); margin-top: 48px; }
.chapter { margin-top: 96px; } .chapter .two { margin-top: 32px; } .photo { height: auto; aspect-ratio: 2; border-radius: var(--radius); object-fit: cover; }
.join { margin-top: 112px; text-align: center; } .join p { margin: 4px 0 20px; } .join .base-button { width: 204px; } .project { margin-top: 96px; padding: 32px; border-radius: var(--radius); background: var(--color-surface); } .project h2 { font-size: 17px; line-height: 20px; margin-bottom: 8px; } a:not(.base-button) { color: inherit; font-weight: 500; }
@media (max-width: 760px) { .two { grid-template-columns: minmax(0, 1fr); margin-top: 64px; } .about { padding-top: 40px; } dd { font-size: 20px; } }
</style>
