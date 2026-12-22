<script setup lang="ts">
import { email, phone, required } from '~/utils/validators'

const description = 'İşletmeniz için Supercharger: nasıl çalışır, teknik özellikler ve sipariş formu.'
useSeoMeta({ title: 'İşletmeler İçin Supercharger', description, ogTitle: 'İşletmeler İçin Supercharger | Tesla', ogDescription: description, ogImage: '/images/categories/charging.webp' })

const facts = [{ value: '80.000+', label: 'Dünya Çapında Supercharger\'lar' }, { value: '%99+', label: 'Çalışma Süresi' }, { value: '60 milyon+', label: 'Yollardaki EV\'ler' }]
const owners = [
  { title: 'Tam Donanımlı', text: 'Üniteyi, kurulumu ve bakımı tek elden alırsınız; ayrı ayrı firmalarla uğraşmazsınız.' },
  { title: 'Daha Fazla Ziyaretçi', text: 'Konumunuz aracın haritasında görünür. Şarj için duran sürücü bu sürede size uğrar.' },
  { title: 'Güvenilir Hizmet', text: 'İstasyon uzaktan izlenir, bir sorun çoğu zaman siz fark etmeden giderilir.' }
]
const drivers = [
  { title: 'Yolculuk Planlama', text: 'Trip Planner uygun olduğunda sürücüyü istasyonunuza yönlendirir.' },
  { title: 'Hızlı Şarj', text: 'Kısa bir mola, yolun kalanı için yeterli menzili kazandırır.' },
  { title: 'Evrensel Olarak Uyumlu', text: 'Farklı markaların elektrikli araçları da aynı üniteyi kullanabilir.' }
]
const steps = [
  { title: 'Sipariş', text: 'Aşağıdaki formu doldurun, konumunuzu birlikte değerlendirelim.' },
  { title: 'Kurulum', text: 'Proje, izin ve saha çalışmaları tamamlanır, üniteler yerine konur.' },
  { title: 'Yönet', text: 'Fiyatı siz belirler, kullanımı ve geliri tek ekrandan izlersiniz.' }
]
const technology = [
  { title: 'Sürekli İyileştirme', text: 'Yeni özellikler yazılım güncellemesiyle gelir.' },
  { title: 'Evrensel Erişim', text: 'Uzun kablo, şarj girişi nerede olursa olsun araca yetişir.' },
  { title: 'Gerçek Zamanlı Görünürlük', text: 'Boş yer sayısı sürücünün haritasında anlık görünür.' },
  { title: 'Bataryayı Önceden Isıtma', text: 'Araç yoldayken bataryasını şarja hazırlar.' },
  { title: 'Verimli Tasarım', text: 'Az yer kaplar, sessiz çalışır.' }
]
const specs = [
  { title: 'V4 Supercharger Yeri', rows: [['Maksimum Çıkış Gücü', 'Binek araçlar için 500 kW, Semi için 1,2 MW'], ['Sürekli Akım', '615 A'], ['Voltaj Aralığı', '0-1.000 VDC'], ['Kablo Uzunluğu', '3 m'], ['İletişim', 'ISO 15118-2, OCPI'], ['Ödeme Terminali', 'İsteğe bağlı'], ['Şarj Standartları', 'NACS, CCS1, CCS2, GB/T, MCS']] },
  { title: 'V4 Kabin', rows: [['Maksimum DC Çıkış', '1.200 kW (8 şarj yeri arasında paylaşılır)'], ['Çıkış Voltaj Aralığı (DC)', '180-1.000 VDC'], ['Kabin-Şarj Yeri Kablo Mesafesi', '100 m\'ye kadar'], ['Verimlilik', '>%96'], ['Soğutma', 'Düşük gürültü, havalandırma gerekmez']] }
]
const SITES = ['Otel', 'Restoran', 'Alışveriş merkezi', 'Akaryakıt istasyonu', 'Otopark', 'Diğer'].map(name => ({ value: name, label: name }))

const toast = useToast()
const empty = { company: '', count: '4', firstName: '', lastName: '', email: '', phone: '', site: 'Otel', address: '', notes: '' }
const form = reactive({ ...empty })
const { errors, touch, validate, reset } = useFormValidation(form, {
  company: [required('Şirket adı')], count: [value => /^[1-9]\d{0,2}$/.test(value.trim()) ? '' : '1 ile 999 arasında bir sayı girin.'],
  firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], phone: [required('Telefon'), phone], site: [], address: [required('Adres')], notes: []
})
function submit(): void {
  if (!validate()) return
  Object.assign(form, empty)
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için bilgiler gönderilmedi.')
}
</script>

<template>
  <div class="landing">
    <section class="landing-hero">
      <BaseImage src="/images/categories/charging.webp" alt="Yan yana duran iki şarj ünitesi" eager />
      <div class="top"><h1>İşletmeler İçin Supercharger</h1><p>İşletmeniz İçin Hızlı Şarj Satın Alın</p><BaseButton to="#siparis">Bize Ulaşın</BaseButton></div>
      <dl><div v-for="fact in facts" :key="fact.label"><dd>{{ fact.value }}</dd><dt>{{ fact.label }}</dt></div></dl>
    </section>
    <section class="landing-center"><h2>Dünyanın En Büyük Hızlı Şarj Ağına Katılın</h2><p>Otoparkınıza kurulan üniteler, sürücülerin zaten kullandığı haritada yerini alır.</p></section>
    <section class="block"><h2>İşletme Sahipleri için Tasarlandı</h2><ul class="grid"><li v-for="item in owners" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></li></ul></section>
    <section class="block"><h2>Sürücüler İçin Tasarlandı</h2><ul class="grid"><li v-for="item in drivers" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></li></ul></section>
    <section class="block"><h2>Nasıl Çalışır?</h2><ol class="grid"><li v-for="(item, i) in steps" :key="item.title"><h3>{{ i + 1 }}. {{ item.title }}</h3><p>{{ item.text }}</p></li></ol></section>
    <section class="block"><h2>Tüm Teknoloji</h2><ul class="grid"><li v-for="item in technology" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></li></ul></section>
    <section id="siparis" class="block order">
      <div><h2>Gelişmiş Güç</h2><p>Bilgilerinizi yazın, işletmenize uygun kurulumu konuşalım.</p><BaseImage src="/images/menu/supercharger-business.webp" alt="" /></div>
      <form novalidate @submit.prevent="submit">
        <div class="form-grid">
          <FormField v-slot="field" label="Şirket Adı" :error="errors.company"><BaseInput v-model="form.company" v-bind="field" autocomplete="organization" @blur="touch('company')" /></FormField>
          <FormField v-slot="field" label="Supercharger Sayısı" :error="errors.count"><BaseInput v-model="form.count" v-bind="field" inputmode="numeric" @blur="touch('count')" /></FormField>
          <FormField v-slot="field" label="Adı" :error="errors.firstName"><BaseInput v-model="form.firstName" v-bind="field" autocomplete="given-name" @blur="touch('firstName')" /></FormField>
          <FormField v-slot="field" label="Soyadı" :error="errors.lastName"><BaseInput v-model="form.lastName" v-bind="field" autocomplete="family-name" @blur="touch('lastName')" /></FormField>
          <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
          <FormField v-slot="field" label="Telefon Numarası" :error="errors.phone"><BaseInput v-model="form.phone" v-bind="field" type="tel" autocomplete="tel" @blur="touch('phone')" /></FormField>
          <FormField v-slot="field" label="Tesis Türü"><BaseSelect :id="field.id" v-model="form.site" :options="SITES" /></FormField>
          <FormField v-slot="field" label="Adres" :error="errors.address"><BaseInput v-model="form.address" v-bind="field" autocomplete="street-address" @blur="touch('address')" /></FormField>
        </div>
        <FormField v-slot="field" label="Ek Yorumlar"><BaseTextarea v-model="form.notes" v-bind="field" /></FormField>
        <BaseButton type="submit">Gönder</BaseButton>
        <p class="form-note">Bu form ödevin bir parçasıdır; yazdıklarınız gönderilmez ve saklanmaz.</p>
      </form>
    </section>
    <section class="block"><h2>Teknik Özellikler</h2><div class="specs"><div v-for="group in specs" :key="group.title"><h3>{{ group.title }}</h3><dl><div v-for="row in group.rows" :key="row[0]"><dt>{{ row[0] }}</dt><dd>{{ row[1] }}</dd></div></dl></div></div></section>
    <section class="landing-center"><h2>Şarj Etmeye Başlayın</h2><div class="landing-actions"><BaseButton to="#siparis">Bize Ulaşın</BaseButton><BaseButton variant="surface" to="/supercharger">Supercharger</BaseButton></div></section>
  </div>
</template>

<style scoped>
.landing-hero > .base-image { opacity: 0.5; } .top { display: grid; justify-items: center; gap: 8px; text-align: center; } .landing-hero .top p { color: #fff; } .top .base-button { margin-top: 12px; min-width: 204px; }
.block { padding: 96px clamp(20px, 11.2vw, 168px) 0; scroll-margin-top: 0; } h3 { font-size: 17px; line-height: 24px; font-weight: 500; }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px 40px; margin-top: 24px; } .grid li { padding-top: 16px; border-top: 1px solid var(--color-divider); } .grid p { margin-top: 4px; }
.order { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: 64px; } .order .base-image { height: auto; aspect-ratio: 210 / 118; margin-top: 24px; } form { display: grid; gap: 20px; } form .base-button { justify-self: start; min-width: 204px; }
.specs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 64px; margin-top: 24px; } .specs dl > div { display: flex; justify-content: space-between; gap: 24px; padding: 12px 0; border-bottom: 1px solid var(--color-divider); font-size: 14px; line-height: 20px; } .specs dt { color: var(--color-muted); } .specs dd { text-align: right; font-weight: 500; }
@media (max-width: 860px) { .block { padding-top: 64px; } .grid, .order, .specs { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
</style>
