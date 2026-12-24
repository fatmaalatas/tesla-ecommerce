<script setup lang="ts">
useSeoMeta({
  title: 'Evde Şarj', description: 'Wall Connector ile aracınız her sabah hazır. Kurulum, maliyet ve teknik özellikler.',
  ogTitle: 'Evde Şarj', ogDescription: 'Wall Connector ile aracınız her sabah hazır.', ogImage: '/images/stories/home-charging.webp'
})
const PRODUCT = '/product/duvar-tipi-sarj-unitesi'
const highlights = ['Her Mülke Uygun Tasarım', '4.000+ Sertifikalı Kurulum Uzmanı', 'İstediğiniz Zaman Şarj Edin']
const sections = [
  { tag: 'Kolaylık', title: 'İstediğiniz Zaman Şarj Edin', text: 'Akşam eve gelince kabloyu takın, gerisini unutun. Sabah aracınız gideceğiniz yola yetecek enerjiyle sizi bekler. İstasyon sırası, yol üstü molası yok.', image: '/images/stories/garage-charging.webp', more: { label: 'Ek Bilgi', href: '/charging' } },
  { tag: 'Kurulum', title: 'Hızlı ve Esnek', text: 'Müstakil evde, site otoparkında ya da iş yerinde kullanılabilir. Yetkili bir elektrikçi hattınızı inceler, üniteyi uygun güce ayarlayıp aynı gün teslim eder.', image: '/images/products/duvar-tipi-sarj-unitesi-2.webp', more: { label: 'Ek Bilgi', href: '/support/certified-installers' } },
  { tag: 'Sahip Olma Maliyeti', title: 'Tasarruflarınıza Güç Katın', text: 'Uygulamadan bir başlangıç saati seçin, ünite elektriğin uygun olduğu dilimi beklesin. Kabloyu taktığınız an ile şarjın başladığı an aynı olmak zorunda değil.', image: '/images/hero-shop.webp', more: { label: 'Ek Bilgi', href: '/category/charging' } }
]
const specs = [
  { name: 'Voltaj', value: '230 V tek faz, 230 V üç faz delta veya 400 V üç faz' }, { name: 'Güvenlik', value: 'Entegre RCD Tip A + DC 6 mA' },
  { name: 'Maksimum Akım Çıkışı', value: '32 amper' }, { name: 'Aygıt Yazılımı Güncellemeleri', value: 'Wi-Fi ile kablosuz' },
  { name: 'Güç Çıkışı', value: '7,4 kW - 22 kW' }, { name: 'Uyumluluk', value: 'Tip 2 girişli bütün elektrikli araçlar' },
  { name: 'Wi-Fi', value: '2.4 GHz 802.11 b/g/n' }, { name: 'Garanti', value: 'Kişisel kullanımda 48 ay' },
  { name: 'Boyutlar', value: '345 mm x 155 mm x 110 mm' }, { name: 'Güç Yönetimi', value: 'Otomatik yük yönetimi' },
  { name: 'Kablo Uzunluğu', value: '7,3 m' }, { name: 'Kurulum', value: 'İç/dış mekan' }
]
</script>

<template>
  <div>
    <section class="full-hero overlay hero">
      <picture><source media="(max-width: 900px) and (max-aspect-ratio: 1/1)" srcset="/images/stories/home-charging-mobile.webp"><BaseImage src="/images/stories/home-charging.webp" alt="Evin önünde duran elektrikli araç" eager /></picture>
      <h1>Wall Connector</h1>
      <div class="strip"><ul><li v-for="item in highlights" :key="item">{{ item }}</li></ul><BaseButton :to="PRODUCT">Şimdi satın al</BaseButton></div>
    </section>

    <section v-for="(section, i) in sections" :key="section.tag" :class="['row', { reverse: i % 2 }]">
      <div class="copy">
        <p class="tag">{{ section.tag }}/:</p>
        <h2>{{ section.title }}</h2>
        <p>{{ section.text }}</p>
        <div class="buttons"><BaseButton :to="PRODUCT">Şimdi satın al</BaseButton><BaseButton variant="surface" :to="section.more.href">{{ section.more.label }}</BaseButton></div>
      </div>
      <BaseImage :src="section.image" alt="" class="photo" />
    </section>

    <section class="specs">
      <BaseImage src="/images/categories/charging.webp" alt="Duvar tipi şarj üniteleri" />
      <div><h2>Wall Connector Özellikleri</h2><dl><div v-for="spec in specs" :key="spec.name"><dt>{{ spec.name }}</dt><dd>{{ spec.value }}</dd></div></dl></div>
    </section>

    <section class="order">
      <BaseImage src="/images/products/duvar-tipi-sarj-unitesi-1.webp" alt="" />
      <h2>Wall Connector Siparişi Ver</h2>
      <div><BaseButton :to="PRODUCT">Şimdi satın al</BaseButton><BaseButton variant="surface" to="/support/certified-installers">Kurulum Desteği</BaseButton></div>
    </section>
  </div>
</template>

<style scoped>
.hero { position: relative; height: 100svh; min-height: 560px; overflow: hidden; color: #fff; text-align: center; background: #6f8aa3; }
.hero picture { position: absolute; inset: 0; } .hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.42), transparent 42%, transparent 74%, rgb(0 0 0 / 0.5)); }
h1 { position: relative; z-index: 1; padding: 160px 24px 0; font-size: clamp(28px, 2.8vw, 40px); font-weight: 500; line-height: 48px; }
.strip { position: absolute; z-index: 1; inset: auto 24px 40px; display: flex; align-items: center; justify-content: center; gap: 24px; font-size: 14px; font-weight: 500; text-align: left; }
.strip ul { display: flex; gap: 24px; padding: 0; list-style: none; } .strip li { width: 160px; padding-left: 16px; border-left: 1px solid rgb(255 255 255 / 0.5); line-height: 20px; } .strip .base-button { width: 204px; }
.row { display: grid; grid-template-columns: 328px minmax(0, 1fr); gap: 24px; padding: 88px 48px 0; } .row.reverse { grid-template-columns: minmax(0, 1fr) 328px; } .reverse .copy { order: 1; }
.base-image.photo { height: auto; aspect-ratio: 984 / 700; border-radius: var(--radius); object-fit: cover; }
.copy { display: flex; flex-direction: column; } .copy .tag { font-size: 17px; line-height: 24px; color: var(--color-muted); } h2 { font-size: 28px; font-weight: 500; line-height: 36px; } .copy > p:not(.tag) { margin-top: 24px; line-height: 20px; font-size: 14px; color: var(--color-text-secondary); }
.buttons { display: grid; gap: 16px; margin-top: auto; padding-top: 32px; }
.specs { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; padding: 120px 48px 96px; } .specs > .base-image { height: auto; aspect-ratio: 1; border-radius: var(--radius); object-fit: cover; }
dl { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; max-width: 520px; font-size: 14px; line-height: 20px; } dt { font-weight: 500; } dd { color: var(--color-muted); }
.order { display: grid; justify-items: center; gap: 24px; padding: 0 24px 96px; text-align: center; } .order .base-image { width: 200px; height: 200px; object-fit: contain; } .order h2 { font-size: 20px; line-height: 28px; } .order div { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; } .order .base-button { width: 204px; }
@media (max-width: 860px) {
  .row, .row.reverse, .specs { grid-template-columns: minmax(0, 1fr); padding: 56px 24px 0; } .reverse .copy { order: 0; } .specs { padding-bottom: 56px; gap: 32px; }
  .hero::after { background: linear-gradient(rgb(0 0 0 / 0.42), transparent 42%, transparent 60%, rgb(0 0 0 / 0.78) 86%); }
  h1 { padding-top: 110px; line-height: 1.2; } .strip { flex-direction: column; inset: auto 16px 24px; gap: 16px; } .strip ul { gap: 8px; } .strip li { width: auto; flex: 1; padding-left: 10px; font-size: 12px; line-height: 16px; } .strip .base-button { width: 100%; }
}
</style>
