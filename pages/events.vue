<script setup lang="ts">
import { EVENTS } from '~/data/events'

const description = 'Yakınınızdaki test sürüşü buluşmaları, atölyeler ve sahipler için etkinlikler.'
useSeoMeta({ title: 'Etkinlikler', description, ogTitle: 'Etkinlikler | Tesla', ogDescription: description, ogImage: '/images/pages/robots-event.webp' })
const query = ref('')
const found = computed(() => {
  const words = query.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return EVENTS.filter(e => words.every(w => `${e.title} ${e.city} ${e.place}`.toLocaleLowerCase('tr').includes(w)))
})
</script>

<template>
  <div>
    <section class="full-hero overlay cover"><BaseImage src="/images/pages/robots-event.webp" alt="Bir teknoloji etkinliğinde robotlar ve ziyaretçiler" eager /><h1>Etkinlikler</h1></section>
    <div class="events">
      <h2>Türkiye yakınında</h2>
      <p>Yeni etkinliklerden <NuxtLink to="/updates">haberdar olun</NuxtLink> ya da güncel <NuxtLink to="/campaigns">kampanyalara</NuxtLink> göz atın.</p>
      <div class="find"><NavIcon name="search" :size="20" /><BaseInput v-model="query" type="search" placeholder="Konuma göre arayın" aria-label="Konuma göre arayın" /></div>
      <EmptyState v-if="!found.length" icon="calendar" title="Bu konumda etkinlik yok" />
      <ul><li v-for="e in found" :key="e.title"><NuxtLink :to="e.link.href"><h3>{{ e.title }} <NavIcon name="chevron-right" :size="18" /></h3><strong>{{ e.when }}</strong><span>{{ e.place }}, {{ e.city }}</span><p>{{ e.text }}</p><em>{{ e.link.label }}</em></NuxtLink></li></ul>
      <p class="form-note">Etkinlikler bu ödev için yazılmış örneklerdir.</p>
    </div>
  </div>
</template>

<style scoped>
.cover { position: relative; display: grid; place-items: end center; height: 400px; padding-bottom: 64px; overflow: hidden; color: #fff; background: var(--color-ink); } .cover .base-image { position: absolute; inset: 0; } .cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.35)); } h1 { position: relative; z-index: 1; font-size: clamp(36px, 3.34vw, 48px); font-weight: 500; }
.events { max-width: 848px; margin: 0 auto; padding: 64px 24px 96px; } h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } p { color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } .events > p a { color: inherit; font-weight: 500; text-underline-offset: 4px; }
.find { position: relative; margin: 24px 0 16px; } .find > svg { position: absolute; z-index: 1; top: 13px; left: 16px; color: var(--color-muted); } .find :deep(.base-input) { padding-left: 46px; border-color: transparent; background: var(--color-surface); }
li a { display: grid; gap: 2px; padding: 28px 0; border-bottom: 1px solid var(--color-divider); color: inherit; font-size: 14px; line-height: 20px; text-decoration: none; } h3 { display: flex; align-items: center; gap: 6px; font-size: 20px; font-weight: 500; line-height: 28px; } li a:hover h3 { text-decoration: underline; text-underline-offset: 5px; } strong { font-weight: 500; } span { color: var(--color-muted); } li p { margin-top: 8px; } em { margin-top: 8px; color: var(--color-accent-hover); font-style: normal; font-weight: 500; } .form-note { margin-top: 24px; }
</style>
