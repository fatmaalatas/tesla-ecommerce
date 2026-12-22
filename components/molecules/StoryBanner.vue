<script setup lang="ts">
defineProps<{ title: string, text?: string, image: string, align: 'top' | 'bottom' }>()
</script>

<template>
  <section :class="['story-banner', align]">
    <BaseImage :src="image" alt="" />
    <div class="copy reveal"><h2>{{ title }}</h2><p v-if="text">{{ text }}</p></div>
  </section>
</template>

<style scoped>
.story-banner { position: relative; height: min(100svh, 62vw); min-height: 520px; overflow: hidden; color: #fff; }
.story-banner > .base-image { position: absolute; inset: 0; }
.story-banner::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#000, transparent 22%, transparent 55%, #000); }
.top::after { background: linear-gradient(#000, rgb(0 0 0 / 0.55) 22%, transparent 48%, transparent 82%, #000); }
.copy { position: absolute; z-index: 1; inset: auto clamp(20px, 11.2vw, 168px) 72px; max-width: 440px; }
.top .copy { inset: 72px 24px auto; margin: 0 auto; max-width: 720px; text-align: center; }
h2 { font-size: clamp(26px, 1.95vw, 32px); line-height: 1.28; color: #fff; }
p { margin-top: 8px; font-size: 14px; line-height: 20px; color: #eee; }
</style>
