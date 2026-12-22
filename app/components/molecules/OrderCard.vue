<script setup lang="ts">
import type { Order } from '~~/types'
import { formatDate, ORDER_STATUS } from '~/utils/format'

defineProps<{ order: Order }>()
</script>

<template>
  <NuxtLink :to="`/account/orders/${order.id}`" class="order-card panel">
    <div><strong>{{ order.orderNumber }}</strong><p>{{ formatDate(order.createdAt) }} · {{ order.items.length }} ürün</p></div>
    <BaseBadge tone="success">{{ ORDER_STATUS[order.status] }}</BaseBadge>
    <PriceText :value="order.total" />
  </NuxtLink>
</template>

<style scoped>
.order-card { display: flex; align-items: center; gap: 20px; color: inherit; text-decoration: none; flex-wrap: wrap; }
.order-card:hover { border-color: var(--color-accent); }
.order-card > div { flex: 1; min-width: 180px; } p { font-size: 13px; color: var(--color-muted); }
</style>
