<script setup lang="ts">
import type { Banner } from '~~/types'

/** Mağaza sayfasındaki tam genişlikte kategori bandı. */
defineProps<{ banner: Banner }>()
</script>

<template>
  <section class="shop-band">
    <BaseImage :src="banner.imageUrl" alt="" />
    <div>
      <h2>{{ banner.title }}</h2>
      <BaseButton variant="secondary" :to="banner.ctaLink ?? '/shop'" :aria-label="`${banner.title}: ${banner.ctaText}`">{{ banner.ctaText }}</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.shop-band { position: relative; height: 770px; max-height: 95svh; min-height: 480px; display: flex; align-items: flex-end; justify-content: center; padding: 0 24px 60px; overflow: hidden; color: #fff; text-align: center; background: var(--color-ink); }
.base-image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.shop-band::after { content: ''; position: absolute; inset: 55% 0 0; background: linear-gradient(transparent, rgb(0 0 0 / 0.5)); }
div { position: relative; z-index: 1; display: grid; justify-items: center; gap: 24px; width: 100%; }
h2 { font-size: 34px; font-weight: 500; line-height: 44px; } .base-button { width: min(283px, 100%); border-color: transparent; }
@media (max-width: 640px) { .shop-band { height: 600px; } h2 { font-size: 24px; line-height: 28px; } .base-button { width: 100%; } }
</style>
