<script setup lang="ts">
// Marka adını ana sayfa bağlantısı olarak gösterir; prop almaz.
// Harfler bu proje için çizildi: köşeleri pahlı, geniş ve eşit kalınlıkta. Tesla'nın tescilli logosu değildir.
const LETTERS = [
  'M0 7.5h17M8.5 7.5V18',
  'M43 7.5H29.5l-2 2v6l2 2H43M27.5 12.5H41',
  'M70 7.5H56.5l-1.5 1.5v2l1.5 1.5h12l1.5 1.5v2l-1.5 1.5H55',
  'M81.5 6v9.5l2 2H97',
  'M104 18v-7.5l3-3h9l3 3V18M104 13.5h15'
]
</script>

<template>
  <NuxtLink to="/" class="tesla-logo" aria-label="Tesla ana sayfa">
    <svg viewBox="0 0 120 24" width="120" height="24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">
      <path v-for="letter in LETTERS" :key="letter" :d="letter" />
    </svg>
  </NuxtLink>
</template>

<style scoped>
.tesla-logo { display: inline-flex; color: inherit; }
</style>
