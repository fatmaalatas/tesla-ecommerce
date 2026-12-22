<script setup lang="ts">
useSeoMeta({
  title: 'Evde Şarj', description: 'Duvar tipi şarj ünitesiyle aracınız her sabah hazır. Kurulum, tarife ve teknik özellikler.',
  ogTitle: 'Evde Şarj', ogDescription: 'Duvar tipi şarj ünitesiyle aracınız her sabah hazır.', ogImage: '/images/stories/home-charging.webp'
})
const PRODUCT = '/product/duvar-tipi-sarj-unitesi'
const highlights = ['Garaja ve Bahçeye Uygun', 'Tek Ünite, Birçok Araç', 'Saatini Siz Belirleyin']
const sections = [
  { tag: 'Kolaylık', title: 'Uyurken Dolsun', text: 'Akşam eve gelince kabloyu takın, gerisini unutun. Sabah aracınız gideceğiniz yola yetecek enerjiyle sizi bekler. İstasyon sırası, yol üstü molası yok.', image: '/images/stories/garage-charging.webp', more: { label: 'Şarj Noktaları', href: '/locations?type=charger' } },
  { tag: 'Kurulum', title: 'Duvarda Yerini Bulur', text: 'Müstakil evde, site otoparkında ya da iş yerinde kullanılabilir. Yetkili bir elektrikçi hattınızı inceler, üniteyi uygun güce ayarlayıp aynı gün teslim eder.', image: '/images/products/duvar-tipi-sarj-unitesi-2.webp', more: { label: 'Bize Ulaşın', href: '/contact' } },
  { tag: 'Maliyet', title: 'Ucuz Saatte Şarj Edin', text: 'Uygulamadan bir başlangıç saati seçin, ünite elektriğin uygun olduğu dilimi beklesin. Kabloyu taktığınız an ile şarjın başladığı an aynı olmak zorunda değil.', image: '/images/hero-shop.webp', more: { label: 'Şarj Ürünleri', href: '/category/charging' } }
]
const specs = [
  { name: 'Gerilim', value: '230 V tek faz veya üç faz' }, { name: 'Koruma', value: 'Dahili kaçak akım koruması' },
  { name: 'En yüksek akım', value: '32 amper' }, { name: 'Güncelleme', value: 'Kablosuz ağ üzerinden' },
  { name: 'Güç çıkışı', value: '7,4 kW - 22 kW' }, { name: 'Uyumluluk', value: 'Tip 2 girişli elektrikli araçlar' },
  { name: 'Kablo uzunluğu', value: '2,6 m veya 7,3 m' }, { name: 'Garanti', value: '4 yıl' },
  { name: 'Kullanım yeri', value: 'İç ve dış mekân' }, { name: 'Güç yönetimi', value: 'Birden çok ünite arasında paylaşım' }
]
</script>

<template>
  <div>
    <section class="full-hero overlay hero">
      <picture><source media="(max-width: 900px)" srcset="/images/stories/home-charging-mobile.webp"><BaseImage src="/images/stories/home-charging.webp" alt="Evin önünde duran elektrikli araç" eager /></picture>
      <h1>Duvar Tipi Şarj Ünitesi</h1>
      <div class="strip"><ul><li v-for="item in highlights" :key="item">{{ item }}</li></ul><BaseButton :to="PRODUCT">Şimdi Satın Al</BaseButton></div>
    </section>

    <section v-for="(section, i) in sections" :key="section.tag" :class="['row', { reverse: i % 2 }]">
      <div class="copy">
        <p class="tag">{{ section.tag }}/:</p>
        <h2>{{ section.title }}</h2>
        <p>{{ section.text }}</p>
        <div class="buttons"><BaseButton :to="PRODUCT">Şimdi Satın Al</BaseButton><BaseButton variant="surface" :to="section.more.href">{{ section.more.label }}</BaseButton></div>
      </div>
      <BaseImage :src="section.image" alt="" class="photo" />
    </section>

    <section class="specs">
      <BaseImage src="/images/categories/charging.webp" alt="Duvar tipi şarj üniteleri" />
      <div><h2>Teknik Özellikler</h2><dl><div v-for="spec in specs" :key="spec.name"><dt>{{ spec.name }}</dt><dd>{{ spec.value }}</dd></div></dl><p class="form-note">Değerler bu ödev için hazırlanmış örnek verilerdir.</p></div>
    </section>
  </div>
</template>

<style scoped>
.hero { position: relative; height: 100svh; min-height: 560px; overflow: hidden; color: #fff; text-align: center; background: #6f8aa3; }
.hero picture { position: absolute; inset: 0; } .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.42), transparent 42%, transparent 74%, rgb(0 0 0 / 0.5)); }
h1 { position: relative; z-index: 1; padding: 160px 24px 0; font-size: clamp(32px, 2.8vw, 40px); font-weight: 500; line-height: 48px; }
.strip { position: absolute; z-index: 1; inset: auto 24px 40px; display: flex; align-items: center; justify-content: center; gap: 24px; font-size: 14px; font-weight: 500; text-align: left; }
.strip ul { display: flex; gap: 24px; padding: 0; list-style: none; } .strip li { width: 160px; padding-left: 16px; border-left: 1px solid rgb(255 255 255 / 0.5); line-height: 20px; } .strip .base-button { width: 204px; }
.row { display: grid; grid-template-columns: 328px minmax(0, 1fr); gap: 24px; padding: 88px 48px 0; } .row.reverse { grid-template-columns: minmax(0, 1fr) 328px; } .reverse .copy { order: 1; }
.base-image.photo { height: auto; aspect-ratio: 984 / 700; border-radius: var(--radius); object-fit: cover; }
.copy { display: flex; flex-direction: column; } .copy .tag { font-size: 17px; line-height: 24px; color: var(--color-muted); } h2 { font-size: 28px; font-weight: 500; line-height: 36px; } .copy > p:not(.tag) { margin-top: 24px; line-height: 20px; font-size: 14px; color: var(--color-text-secondary); }
.buttons { display: grid; gap: 16px; margin-top: auto; padding-top: 32px; }
.specs { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; padding: 120px 48px 96px; } .specs > .base-image { height: auto; aspect-ratio: 1; border-radius: var(--radius); object-fit: cover; }
dl { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; max-width: 520px; font-size: 14px; line-height: 20px; } dt { font-weight: 500; } dd { color: var(--color-muted); }
@media (max-width: 860px) {
  .row, .row.reverse, .specs { grid-template-columns: minmax(0, 1fr); padding: 56px 24px 0; } .reverse .copy { order: 0; } .specs { padding-bottom: 56px; gap: 32px; }
  .hero::after { background: linear-gradient(rgb(0 0 0 / 0.42), transparent 42%, transparent 60%, rgb(0 0 0 / 0.78) 86%); }
  h1 { padding-top: 110px; line-height: 1.2; } .strip { flex-direction: column; inset: auto 16px 24px; gap: 16px; } .strip ul { gap: 8px; } .strip li { width: auto; flex: 1; padding-left: 10px; font-size: 12px; line-height: 16px; } .strip .base-button { width: 100%; }
}
</style>
