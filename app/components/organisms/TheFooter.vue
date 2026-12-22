<script setup lang="ts">
import { footerLinks } from '~/data/homepage'
</script>

<template>
  <footer class="site-footer">
    <nav aria-label="Alt menü">
      <span>VOLTA © 2026</span>
      <NuxtLink v-for="link in footerLinks" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
    </nav>
    <p><strong>Bu site bir ders ödevidir.</strong> VOLTA kurgusal bir markadır, gerçek satış yapılmaz. Sayfa düzeni eğitim amacıyla Tesla’nın sitesinden esinlenmiştir; Tesla ile bir bağlantısı yoktur.</p>
  </footer>
</template>

<style scoped>
.site-footer { margin-top: auto; padding: 32px 24px; text-align: center; font-size: 13px; color: var(--color-muted); }
nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 22px; font-weight: 500; }
nav a { color: inherit; text-decoration: none; } nav a:hover { color: var(--color-ink); text-decoration: underline; }
p { max-width: 720px; margin: 18px auto 0; } strong { color: var(--color-ink); }
</style>
