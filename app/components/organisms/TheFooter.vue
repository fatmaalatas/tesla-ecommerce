<script setup lang="ts">
import { footerGroups } from '~/data/homepage'
</script>

<template>
  <footer class="site-footer">
    <div class="inner">
      <div class="about"><VoltaLogo /><p>Eğitim amaçlı hazırlanmış kurgusal bir elektrikli araç mağazasıdır. Gerçek satış yapılmaz.</p></div>
      <nav v-for="group in footerGroups" :key="group.title" :aria-label="group.title">
        <h2>{{ group.title }}</h2>
        <NuxtLink v-for="link in group.links" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer { background: var(--color-surface); margin-top: auto; }
.inner { max-width: 1280px; margin: 0 auto; padding: 48px 24px; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 32px; font-size: 14px; }
.about p { color: var(--color-muted); max-width: 300px; margin-top: 12px; }
nav { display: grid; gap: 8px; align-content: start; } h2 { font-size: 14px; }
nav a { color: var(--color-text-secondary); text-decoration: none; } nav a:hover { text-decoration: underline; }
@media (max-width: 760px) { .inner { grid-template-columns: 1fr 1fr; } .about { grid-column: 1 / -1; } }
</style>
