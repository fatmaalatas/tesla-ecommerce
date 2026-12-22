<script setup lang="ts">
// Marka adını ana sayfa bağlantısı olarak gösterir; prop almaz.
</script>

<template>
  <NuxtLink to="/" class="tesla-logo" aria-label="Tesla ana sayfa">TESLA</NuxtLink>
</template>

<style scoped>
/* Marka adı sitenin kendi yazı tipiyle düz metin olarak yazılır; özgün logo çizimi kullanılmaz. */
.tesla-logo { color: inherit; text-decoration: none; font-size: 17px; font-weight: 600; letter-spacing: 0.42em; line-height: 1; }
</style>
