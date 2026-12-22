<script setup lang="ts">
defineProps<{ title: string, text: string, image: string, primary: { label: string, href: string }, secondary?: { label: string, href: string } }>()
</script>

<template>
  <section class="hero">
    <div class="copy">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
      <div class="actions">
        <BaseButton :to="primary.href">{{ primary.label }}</BaseButton>
        <BaseButton v-if="secondary" variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton>
      </div>
    </div>
    <div class="art"><BaseImage :src="image" :alt="title" eager fit="contain" /></div>
  </section>
</template>

<style scoped>
.hero { display: grid; grid-template-columns: 5fr 7fr; align-items: center; gap: 24px; background: var(--color-accent-soft); border-radius: 0 0 40px 40px; padding: 56px clamp(24px, 6vw, 96px); min-height: 480px; }
.copy { display: grid; gap: 18px; }
h1 { font-size: clamp(36px, 5vw, 64px); line-height: 1.05; letter-spacing: -0.03em; }
p { font-size: 18px; color: var(--color-text-secondary); max-width: 440px; }
@media (max-width: 860px) { .hero { grid-template-columns: 1fr; padding: 36px 20px; } .art { order: -1; } }
</style>
