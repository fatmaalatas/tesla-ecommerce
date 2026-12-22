<script setup lang="ts">
defineProps<{ title: string, image: string, href: string, text?: string }>()
</script>

<template>
  <NuxtLink :to="href" class="overlay-card">
    <BaseImage :src="image" alt="" />
    <span class="copy"><strong>{{ title }}</strong><span v-if="text">{{ text }}</span></span>
  </NuxtLink>
</template>

<style scoped>
.overlay-card { position: relative; display: block; aspect-ratio: 5 / 6; border-radius: var(--radius); overflow: hidden; color: #fff; text-decoration: none; }
.overlay-card img { transition: transform 0.5s ease; } .overlay-card:hover img { transform: scale(1.04); }
.copy { position: absolute; inset: auto 0 0; display: grid; gap: 4px; padding: 96px 24px 28px; background: linear-gradient(transparent, rgb(0 0 0 / 0.72)); font-size: 17px; line-height: 1.35; }
strong { font-size: clamp(24px, 2.4vw, 34px); line-height: 1.2; font-weight: 500; }
</style>
