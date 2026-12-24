<script setup lang="ts">
import { searchQuestions } from '~/data/support'

useSeoMeta({ title: 'Tesla Desteği', description: 'Araç, şarj, sipariş ve hesap konularında destek.', ogTitle: 'Tesla Desteği', ogDescription: 'Araç, şarj, sipariş ve hesap konularında destek.' })
const TOPICS = [{ label: 'Tesla\'nızla Tanışın', href: '/support/meet-your-tesla' }, { label: 'Kaporta Atölyesi Desteği', href: '/support/body-shop-support' }, { label: 'Sertifikalı Kurulum Uzmanı', href: '/support/certified-installers' }, { label: 'Sık Sorulan Sorular', href: '/faq' }, { label: 'İade ve değişim', href: '/returns' }]
const query = ref('')
/** Yazmaya başlanınca yanıtlar kutunun altında açılır. */
const found = computed(() => query.value.trim() ? searchQuestions(query.value) : [])
</script>

<template>
  <div class="support">
    <h1>Tesla Desteği</h1>
    <div class="find">
      <NavIcon name="search" :size="22" /><BaseInput v-model="query" type="search" placeholder="Destek Ara" aria-label="Destek Ara" />
      <p v-if="query.trim() && !found.length" role="status">Bu aramaya uygun yanıt yok. Başka bir kelime deneyin.</p>
      <div v-if="found.length" class="answers"><AccordionItem v-for="item in found" :key="item.q" :title="item.q">{{ item.a }}</AccordionItem></div>
    </div>
    <section><h2>Kişiselleştirilmiş Destek Alın</h2><p>Aradığınızı bulamadıysanız sorunuzu bize yazın, birlikte çözelim.</p><BaseButton variant="surface" to="/contact">Bize Ulaşın</BaseButton></section>
    <nav aria-label="Destek konuları"><NuxtLink v-for="t in TOPICS" :key="t.href" :to="t.href">{{ t.label }}</NuxtLink></nav>
  </div>
</template>

<style scoped>
.support { max-width: 848px; margin: 0 auto; padding: 152px 24px 96px; text-align: center; } h1 { font-size: clamp(32px, 3.34vw, 48px); font-weight: 500; line-height: 1.15; }
.find { position: relative; margin-top: 48px; text-align: left; } .find > svg { position: absolute; top: 15px; left: 18px; z-index: 1; color: var(--color-muted); } .find :deep(.base-input) { min-height: 52px; padding-left: 54px; border-color: transparent; background: var(--color-surface); } .find > p { margin-top: 16px; font-size: 14px; } .answers { margin-top: 12px; }
section { margin-top: 96px; } h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } section p { margin: 8px 0 24px; color: var(--color-text-secondary); font-size: 14px; } section .base-button { width: 264px; max-width: 100%; }
nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 28px; margin-top: 72px; font-size: 14px; } nav a { color: var(--color-muted); text-underline-offset: 4px; }
@media (max-width: 860px) { .support { padding-top: 72px; } section { margin-top: 64px; } }
</style>
