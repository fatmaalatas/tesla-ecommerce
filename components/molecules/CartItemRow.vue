<script setup lang="ts">
import type { CartItem } from '~~/types'

defineProps<{ item: CartItem, compact?: boolean }>()
defineEmits<{ update: [quantity: number], remove: [], navigate: [] }>()
</script>

<template>
  <article :class="['cart-item', { compact }]">
    <NuxtLink :to="`/product/${item.product.slug}`" class="thumb" @click="$emit('navigate')">
      <BaseImage :src="item.image" :alt="item.product.title" />
    </NuxtLink>
    <div class="info">
      <NuxtLink :to="`/product/${item.product.slug}`" class="title" @click="$emit('navigate')">{{ item.product.title }}</NuxtLink>
      <p v-if="item.selectedOptions?.length" class="options">{{ item.selectedOptions.map(o => `${o.name}: ${o.value}`).join(' · ') }}</p>
      <div class="controls">
        <QuantitySelector :model-value="item.quantity" :max="item.product.stockCount" @update:model-value="$emit('update', $event)" />
        <button type="button" class="remove" :aria-label="`${item.product.title} ürününü sepetten çıkar`" @click="$emit('remove')"><NavIcon name="trash" :size="18" /></button>
      </div>
    </div>
    <PriceText :value="item.total" />
  </article>
</template>

<style scoped>
.cart-item { display: grid; grid-template-columns: 120px 1fr auto; gap: 18px; padding: 18px 0; border-bottom: 1px solid var(--color-divider); }
.compact { grid-template-columns: 76px 1fr auto; gap: 12px; font-size: 14px; }
.thumb { aspect-ratio: 4 / 3; border-radius: var(--radius-sm); overflow: hidden; align-self: start; }
.title { font-weight: 600; color: inherit; text-decoration: none; }
.options { color: var(--color-muted); font-size: 13px; }
.controls { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.remove { background: none; border: 0; padding: 9px; color: var(--color-muted); }
@media (max-width: 640px) { .cart-item { grid-template-columns: 76px 1fr; } .cart-item > :last-child { grid-column: 2; } }
</style>
