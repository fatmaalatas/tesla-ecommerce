<script setup lang="ts">
import type { Banner } from '~~/types'

/** Mağaza sayfasındaki tam genişlikte kategori bandı. */
defineProps<{ banner: Banner }>()
</script>

<template>
  <section class="shop-band">
    <picture>
      <source v-if="banner.mobileImageUrl" media="(max-width: 640px)" :srcset="banner.mobileImageUrl">
      <BaseImage :src="banner.imageUrl" alt="" sizes="max(100vw, 160vh)" />
    </picture>
    <div>
      <h2>{{ banner.title }}</h2>
      <BaseButton variant="secondary" :to="banner.ctaLink ?? '/shop'" :aria-label="`${banner.title}: ${banner.ctaText}`">{{ banner.ctaText }}</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.shop-band { position: relative; height: 95svh; min-height: 480px; max-height: 1100px; display: flex; align-items: flex-end; justify-content: center; padding: 0 24px 97px; overflow: hidden; color: #fff; text-align: center; background: var(--color-night); }
.base-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shop-band::after { content: ''; position: absolute; inset: 60% 0 0; background: linear-gradient(transparent, rgb(0 0 0 / 0.34)); }
div { position: relative; z-index: 1; display: grid; justify-items: center; gap: 24px; width: 100%; }
h2 { font-size: 34px; font-weight: 600; letter-spacing: -0.01em; line-height: 44px; } .base-button { width: min(283px, 100%); border-color: transparent; background: #f4f4f4; color: #393c41; } .base-button:hover { background: #fff; }
@media (max-width: 640px) { .shop-band { height: 600px; padding-bottom: 48px; } h2 { font-size: 24px; line-height: 28px; } .base-button { width: 100%; } }
</style>
