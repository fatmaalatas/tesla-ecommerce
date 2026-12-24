<script setup lang="ts">
import { searchQuestions } from '~/data/support'

useSeoMeta({ title: 'Sık Sorulan Sorular', description: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.', ogTitle: 'Sık Sorulan Sorular | Tesla', ogDescription: 'Sipariş, kargo, şarj ve hesap hakkında yanıtlar.' })
const query = ref('')
const found = computed(() => searchQuestions(query.value))
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">Sık Sorulan Sorular</h1>
    <div class="find"><BaseInput id="destek-ara" v-model="query" type="search" placeholder="Destek Ara" aria-label="Destek Ara" /></div>
    <p v-if="!found.length" role="status">Bu aramaya uygun yanıt yok. Başka bir kelime deneyin ya da bize yazın.</p>
    <AccordionItem v-for="item in found" :key="item.q" :title="item.q">{{ item.a }}</AccordionItem>
    <section class="section"><h2>Kişiselleştirilmiş Destek Alın</h2><p>Aradığınız yanıt burada yoksa bize yazın, sorunuzu birlikte çözelim.</p><BaseButton to="/contact">Bize Ulaşın</BaseButton></section>
  </div>
</template>

<style scoped>
h1 { margin-bottom: 24px; text-align: center; } .find { max-width: 480px; margin: 0 auto 32px; } h2 { font-size: clamp(24px, 1.95vw, 28px); line-height: 36px; } section p { margin: 8px 0 20px; font-size: 14px; color: var(--color-text-secondary); } section .base-button { width: 204px; }
</style>
