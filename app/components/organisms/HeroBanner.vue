<script setup lang="ts">
interface HeroLink { label: string, href: string }
withDefaults(defineProps<{ title: string, text?: string, image: string, mobileImage?: string, primary: HeroLink, secondary?: HeroLink, align?: 'top' | 'bottom', focus?: string }>(), { align: 'top', focus: 'center' })
</script>

<template>
  <section :class="['full-hero', align]">
    <picture>
      <source v-if="mobileImage" media="(max-width: 700px)" :srcset="mobileImage">
      <BaseImage :src="image" alt="" eager :style="{ objectPosition: focus }" />
    </picture>
    <div class="copy">
      <h1>{{ title }}</h1>
      <p v-if="text">{{ text }}</p>
      <div class="cta">
        <BaseButton :to="primary.href">{{ primary.label }}</BaseButton>
        <BaseButton v-if="secondary" variant="secondary" :to="secondary.href">{{ secondary.label }}</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.full-hero { position: relative; height: calc(100svh - 120px); min-height: 520px; display: flex; justify-content: center; color: #fff; overflow: hidden; background: #2b3038; }
picture { position: absolute; inset: 0; }
.full-hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.42), transparent 45%); }
.bottom::after { background: linear-gradient(rgb(0 0 0 / 0.4), transparent 25%, transparent 50%, rgb(0 0 0 / 0.65)); }
.copy { position: relative; z-index: 1; width: 100%; padding: calc(var(--nav-height) + 28px) 24px 48px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; }
.bottom .copy { justify-content: flex-end; }
h1 { font-size: clamp(38px, 4.4vw, 56px); font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; }
p { font-size: 17px; font-weight: 500; }
.cta { display: flex; gap: 12px; margin-top: 10px; width: 100%; justify-content: center; }
.cta > * { flex: 0 1 220px; border: 0; }
@media (max-width: 700px) { .cta > * { flex: 1 1 0; padding: 0 12px; } }
</style>
