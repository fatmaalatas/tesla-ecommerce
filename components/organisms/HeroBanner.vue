<script setup lang="ts">
interface HeroLink { label: string, href: string }
withDefaults(defineProps<{ title: string, text?: string, image: string, mobileImage?: string, primary: HeroLink, secondary?: HeroLink, align?: 'top' | 'bottom', focus?: string, overlay?: boolean }>(), { align: 'top', focus: 'center' })
</script>

<template>
  <section :class="['full-hero', align, { overlay }]">
    <picture>
      <source v-if="mobileImage" media="(max-width: 900px)" :srcset="mobileImage">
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
.full-hero { position: relative; height: calc(100svh - 222px); min-height: 480px; display: flex; justify-content: center; color: #fff; overflow: hidden; background: #2b3038; }
.overlay { height: calc(100svh - 198px); min-height: 520px; }
.overlay.bottom { height: 100svh; }
picture { position: absolute; inset: 0; }
/* Tesla'daki gibi fotoğraf aydınlık kalır; yalnızca yazının arkası hafifçe koyulaşır. */
.full-hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgb(0 0 0 / 0.26), transparent 42%); }
.overlay::after { background: linear-gradient(rgb(0 0 0 / 0.42), rgb(0 0 0 / 0.2) 32%, transparent 56%); }
.bottom::after { background: linear-gradient(rgb(0 0 0 / 0.32), transparent 20%, transparent 60%, rgb(0 0 0 / 0.5)); }
.copy { position: relative; z-index: 1; width: 100%; padding: 48px 24px 56px; display: flex; flex-direction: column; align-items: center; gap: 0; text-align: center; }
.overlay .copy { padding-top: 76px; }
.bottom .copy { justify-content: flex-end; }
h1 { font-size: clamp(40px, 4vw, 56px); font-weight: 500; line-height: 1; letter-spacing: -0.02em; }
p { margin-top: 8px; font-size: 20px; line-height: 28px; }
.cta { display: flex; gap: 8px; margin-top: 24px; width: 100%; justify-content: center; }
.cta > * { flex: 0 1 200px; border: 0; }
@media (max-width: 700px) { .cta > * { flex: 1 1 0; padding: 0 12px; } }
</style>
