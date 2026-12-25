<script setup lang="ts">
import type { Product } from '~~/types'

defineProps<{ product: Product, favorite?: boolean, plain?: boolean }>()
defineEmits<{ toggleFavorite: [], preview: [] }>()
</script>

<template>
  <article :class="['product-card', { plain }]">
    <div class="media">
      <NuxtLink :to="`/product/${product.slug}`" :aria-label="product.title"><BaseImage :src="product.images[0] ?? ''" :alt="product.title" /><BaseImage v-if="product.images[1]" class="second" :src="product.images[1]" alt="" /></NuxtLink>
      <div class="badges">
        <BaseBadge v-if="!product.inStock">Tükendi</BaseBadge>
        <BaseBadge v-else-if="product.originalPrice" tone="danger">İndirim</BaseBadge>
        <BaseBadge v-else-if="product.isNew" tone="accent">Yeni</BaseBadge>
      </div>
      <button type="button" class="round fav" :aria-pressed="favorite" :aria-label="favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="$emit('toggleFavorite')"><NavIcon name="heart" :size="18" :filled="favorite" /></button>
      <button type="button" class="round quick" aria-label="Hızlı önizleme" @click="$emit('preview')"><NavIcon name="eye" :size="18" /></button>
    </div>
    <NuxtLink :to="`/product/${product.slug}`" class="title">{{ product.title }}</NuxtLink>
    <PriceText v-if="!plain" :value="product.price" :original="product.originalPrice" />
  </article>
</template>

<style scoped>
.product-card { display: flex; flex-direction: column; gap: 2px; }
.media { position: relative; aspect-ratio: 1; overflow: hidden; background: var(--color-surface); }
.media a { display: block; height: 100%; }
.second { position: absolute; inset: 0; opacity: 0; transition: opacity var(--transition-smooth); }
@media (hover: hover) {
  .media:hover .second { opacity: 1; }
  .round:not([aria-pressed='true']) { opacity: 0; transition: opacity var(--transition-smooth); }
  .media:hover .round, .media:focus-within .round { opacity: 1; }
}
.badges { position: absolute; top: 10px; left: 10px; pointer-events: none; }
.round { position: absolute; right: 10px; width: 40px; height: 40px; border-radius: 50%; border: 0; background: var(--color-card); display: grid; place-items: center; }
.fav { top: 10px; } .fav[aria-pressed='true'] { color: var(--color-danger); }
.quick { bottom: 10px; }
.product-card :deep(.price-text) { font-size: 14px; line-height: 20px; } .product-card :deep(.now) { font-weight: 600; }
.title { font-weight: 600; font-size: 14px; line-height: 20px; color: inherit; text-decoration: none; margin-top: 12px; } .plain .title { font-weight: 400; }
.title:hover { text-decoration: underline; }
</style>
