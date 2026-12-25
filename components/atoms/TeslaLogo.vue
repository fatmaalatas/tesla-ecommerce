<script setup lang="ts">
// Marka adını ana sayfa bağlantısı olarak gösterir; prop almaz.
// Harfler bu proje için elle çizildi: E üç ayrı çizgi, A'nın üst çizgisi ayrık, uçlar eğik, köşeler pahlı.
// Tesla'nın tescilli logosunun çizimi değildir.
const LETTERS = [
  'M0 6H18L16 8.6H10.3V18H7.7V8.6H2Z',
  'M26 6H43L41 8.6H28ZM26 10.7H43L41 13.3H28ZM26 15.4H43L41 18H28Z',
  'M68 6L66 8.6H53.6V10.7H66.5L68 12.2V16.5L66.5 18H51L53 15.4H65.4V13.3H52.5L51 11.8V7.5L52.5 6Z',
  'M77 6H79.6V15.4H93L91 18H78.5L77 16.5Z',
  'M102 6H119L117 8.6H104ZM102 18V12.2L103.5 10.7H117.5L119 12.2V18H116.4V13.3H104.6V18Z'
]
</script>

<template>
  <NuxtLink to="/" class="tesla-logo" aria-label="Tesla ana sayfa">
    <svg viewBox="0 0 120 24" width="120" height="24" fill="currentColor" aria-hidden="true">
      <path v-for="letter in LETTERS" :key="letter" :d="letter" />
    </svg>
  </NuxtLink>
</template>

<style scoped>
.tesla-logo { display: inline-flex; color: inherit; }
</style>
