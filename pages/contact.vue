<script setup lang="ts">
import { email, minLength, required } from '~/utils/validators'

useSeoMeta({ title: 'İletişim', description: 'Sorularınız ve önerileriniz için bize ulaşın.', ogTitle: 'İletişim | Tesla', ogDescription: 'Sorularınız ve önerileriniz için bize ulaşın.' })
const TOPICS = [
  { title: 'Satış', text: 'Bir aracı yakından görmek için size en yakın mağazayı bulun ya da test sürüşü planlayın.', links: [{ label: 'Konumlar', href: '/locations?type=store' }, { label: 'Test sürüşü', href: '/drive' }] },
  { title: 'Müşteri Desteği ve Yol Yardımı', text: 'Sipariş, kargo ve hesap sorularının yanıtları destek sayfasında.', links: [{ label: 'Cevaplara ulaşın', href: '/support' }] },
  { title: 'Servis', text: 'Bakım ve onarım için servis noktalarını haritada görün.', links: [{ label: 'Servis noktaları', href: '/locations?type=service' }] },
  { title: 'Araç Geri Çağırmaları', text: 'Aracınızla ilgili açık bir işlem olup olmadığını servis ekibine sorabilirsiniz.', links: [{ label: 'Geri çağırma bilgileri', href: '/support' }] },
  { title: 'Kariyer', text: 'Ekiplerde açık olan rollere göz atın.', links: [{ label: 'Kariyer fırsatları', href: '/careers' }] },
  { title: 'Kaporta Onarımı', text: 'Kaza sonrası onarım için onaylı atölyeleri ve onarım rehberini görün.', links: [{ label: 'Kaporta atölyesi desteği', href: '/support/body-shop-support' }] },
  { title: 'İade ve Değişim', text: 'Mağazadan aldığınız ürünü geri göndermeden önce koşulları okuyun.', links: [{ label: 'İade koşulları', href: '/returns' }] }
]
const OFFICES = [
  { name: 'Tesla Genel Merkezi - Gigafactory Texas', address: ['1 Tesla Road', 'Austin, Teksas 78725'] }, { name: 'Tesla Mühendislik Genel Merkezi', address: ['1501 Page Mill Road', 'Palo Alto, CA 94304'] },
  { name: 'Tesla Fabrikası', address: ['45500 Fremont Boulevard', 'Fremont, Kaliforniya 94538'] }, { name: 'Tesla Gigafactory', address: ['Electric Avenue', 'Sparks, Nevada 89434'] },
  { name: 'Gigafactory New York', address: ['1339 South Park Ave', 'Buffalo, New York 14220'] }, { name: 'Gigafactory Berlin-Brandenburg', address: ['Tesla Straße 1', '15537 Grünheide'] }, { name: 'Gigafactory Shanghai', address: ['5000 Jiangshan Road', 'Pudong, Shanghai'] }
]
const toast = useToast()
const form = reactive({ name: '', email: '', message: '' })
const { errors, touch, validate, reset } = useFormValidation(form, { name: [required('Ad soyad')], email: [required('E-posta'), email], message: [required('Mesaj'), minLength(10, 'Mesaj')] })
// Tasarım sayfasından gelindiyse seçilen araç mesaja yazılır. Sayfa önceden üretildiği için adres tarayıcıda okunur.
const route = useRoute()
onMounted(() => { if (typeof route.query.konu === 'string') form.message = route.query.konu.slice(0, 300) })
function submit(): void {
  if (!validate()) return
  Object.assign(form, { name: '', email: '', message: '' })
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için mesaj gönderilmedi.')
}
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">İletişim</h1>
    <section v-for="topic in TOPICS" :key="topic.title" class="topic"><h2>{{ topic.title }}</h2><p>{{ topic.text }}</p><p><NuxtLink v-for="link in topic.links" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink></p></section>
    <h2 class="section-title big">Bize Yazın</h2>
    <form class="panel stack" novalidate @submit.prevent="submit">
      <FormField v-slot="field" label="Ad soyad" :error="errors.name"><BaseInput v-model="form.name" v-bind="field" autocomplete="name" @blur="touch('name')" /></FormField>
      <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
      <FormField v-slot="field" label="Mesaj" :error="errors.message"><BaseTextarea v-model="form.message" v-bind="field" @blur="touch('message')" /></FormField>
      <BaseButton type="submit">Gönder</BaseButton>
    </form>
    <h2 class="section-title big">Tüm Dünyada Ofisler</h2>
    <ul class="offices"><li v-for="office in OFFICES" :key="office.name"><strong>{{ office.name }}</strong><span v-for="line in office.address" :key="line">{{ line }}</span><a :href="`https://www.openstreetmap.org/search?query=${encodeURIComponent(office.address.join(', '))}`" target="_blank" rel="noopener">Talimatlar</a></li></ul>
  </div>
</template>

<style scoped>
.topic { margin-top: 24px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .topic h2 { font-size: 14px; line-height: 20px; color: var(--color-ink); letter-spacing: 0; } .topic a { margin-right: 16px; color: inherit; font-weight: 500; text-underline-offset: 4px; }
.big { margin: 56px 0 20px; } .offices { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr)); gap: 28px 24px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .offices strong, .offices span { display: block; } .offices strong { font-weight: 500; color: var(--color-ink); }
.offices a { display: inline-block; margin-top: 6px; color: inherit; font-weight: 500; text-underline-offset: 4px; }
</style>
