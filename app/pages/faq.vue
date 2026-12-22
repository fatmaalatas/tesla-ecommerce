<script setup lang="ts">
useSeoMeta({ title: 'Sık sorulan sorular', description: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.', ogTitle: 'Sık sorulan sorular | Tesla', ogDescription: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.' })

const QUESTIONS = [
  { q: 'Kargo ne kadar sürer?', a: 'Standart kargo 2-4 iş günü, hızlı kargo ertesi iş günüdür. 10.000 TL üzerinde standart kargo ücretsizdir.' },
  { q: 'Kupon kodunu nereye yazarım?', a: 'Sepet sayfasındaki sipariş özetinde kupon alanı bulunur. Her siparişte tek kupon kullanılabilir.' },
  { q: 'Üye olmadan alışveriş yapabilir miyim?', a: 'Sepet ve favorileri misafir olarak kullanabilirsiniz; sipariş vermek için hesap gerekir.' },
  { q: 'Evde hangi şarj ünitesi uygundur?', a: 'Tesisatınızın gücüne bağlıdır. Kurulumdan önce yetkili bir elektrikçiye danışın.' },
  { q: 'Siparişimi nasıl görürüm?', a: 'Hesabım bölümündeki Siparişlerim sayfasında bütün siparişleriniz listelenir.' }
]
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">Sık sorulan sorular</h1>
    <AccordionItem v-for="item in QUESTIONS" :key="item.q" :title="item.q">{{ item.a }}</AccordionItem>
    <p class="section">Yanıtı bulamadınız mı? <NuxtLink to="/contact" class="text-link">Bize yazın</NuxtLink></p>
  </div>
</template>
