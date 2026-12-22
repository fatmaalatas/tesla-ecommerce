<script setup lang="ts">
// Marka adını ana sayfa bağlantısı olarak gösterir; prop almaz.
// Harfler bu proje için çizildi: yuvarlak köşeli, geniş ve ince çizgili. Tesla'nın tescilli logosu değildir.
const LETTERS = [
  'M1 7h15M8.5 7v11',
  'M42 7H31a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h11M27 12h13',
  'M68 7H57a2.5 2.5 0 0 0 0 5h8a2.5 2.5 0 0 1 0 5H54',
  'M80 6v7a4 4 0 0 0 4 4h11',
  'M105 18v-6a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v6M105 13h14'
]
</script>

<template>
  <NuxtLink to="/" class="tesla-logo" aria-label="Tesla ana sayfa">
    <svg viewBox="0 0 120 24" width="120" height="24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true">
      <path v-for="letter in LETTERS" :key="letter" :d="letter" />
    </svg>
  </NuxtLink>
</template>

<style scoped>
.tesla-logo { display: inline-flex; color: inherit; }
</style>
