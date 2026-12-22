<script setup lang="ts">
useSeoMeta({ title: 'Tesla Desteği', description: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.', ogTitle: 'Tesla Desteği | Tesla', ogDescription: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.' })

const QUESTIONS = [
  { q: 'Kargo ne kadar sürer?', a: 'Standart kargo 2-4 iş günü, hızlı kargo ertesi iş günüdür. 10.000 TL üzerinde standart kargo ücretsizdir.' },
  { q: 'Kupon kodunu nereye yazarım?', a: 'Sepet sayfasındaki sipariş özetinde kupon alanı bulunur. Her siparişte tek kupon kullanılabilir.' },
  { q: 'Üye olmadan alışveriş yapabilir miyim?', a: 'Sepet ve favorileri misafir olarak kullanabilirsiniz; sipariş vermek için hesap gerekir.' },
  { q: 'Evde hangi şarj ünitesi uygundur?', a: 'Tesisatınızın gücüne bağlıdır. Kurulumdan önce yetkili bir elektrikçiye danışın.' },
  { q: 'Test sürüşü için ne gerekir?', a: 'Geçerli bir B sınıfı sürücü belgesi ve bir hesap yeterlidir. Mağaza ekibi aracı tanıtır, ardından kısa bir güzergâhta siz kullanırsınız.' },
  { q: 'Randevumu nasıl iptal ederim?', a: 'Hesabım bölümündeki Randevularım sayfasında randevunuzun altındaki iptal düğmesini kullanın.' },
  { q: 'Hızlı şarj istasyonunu nasıl bulurum?', a: 'Bizi Bul sayfasında Supercharger süzgecini seçin; istasyonlar haritada görünür.' },
  { q: 'Ürünü iade edebilir miyim?', a: 'Kullanılmamış ürünleri 14 gün içinde iade edebilirsiniz. Koşullar İade ve değişim sayfasındadır.' },
  { q: 'Siparişimi nasıl görürüm?', a: 'Hesabım bölümündeki Siparişlerim sayfasında bütün siparişleriniz listelenir.' }
]
const query = ref('')
const found = computed(() => {
  const words = query.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return QUESTIONS.filter(item => words.every(w => `${item.q} ${item.a}`.toLocaleLowerCase('tr').includes(w)))
})
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">Tesla Desteği</h1>
    <div class="find"><BaseInput id="destek-ara" v-model="query" type="search" placeholder="Destek Ara" aria-label="Destek Ara" /></div>
    <p v-if="!found.length" role="status">Bu aramaya uygun yanıt yok. Başka bir kelime deneyin ya da bize yazın.</p>
    <AccordionItem v-for="item in found" :key="item.q" :title="item.q">{{ item.a }}</AccordionItem>
    <section class="section"><h2>Kişiselleştirilmiş Destek Alın</h2><p>Aradığınız yanıt burada yoksa bize yazın, sorunuzu birlikte çözelim.</p><BaseButton to="/contact">Bize Ulaşın</BaseButton></section>
  </div>
</template>

<style scoped>
h1 { margin-bottom: 24px; text-align: center; } .find { max-width: 480px; margin: 0 auto 32px; } h2 { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; } section p { margin: 8px 0 20px; font-size: 14px; color: var(--color-text-secondary); } section .base-button { width: 204px; }
</style>
