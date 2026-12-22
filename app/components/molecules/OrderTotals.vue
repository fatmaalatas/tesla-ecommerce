<script setup lang="ts">
import type { CartTotals } from '~~/types'
import { formatPrice } from '~/utils/format'

defineProps<{ totals: CartTotals }>()
</script>

<template>
  <dl class="totals">
    <div><dt>Ara toplam</dt><dd>{{ formatPrice(totals.subtotal) }}</dd></div>
    <div v-if="totals.discount" class="discount"><dt>İndirim</dt><dd>-{{ formatPrice(totals.discount) }}</dd></div>
    <div><dt>Kargo</dt><dd>{{ totals.shippingCost ? formatPrice(totals.shippingCost) : 'Ücretsiz' }}</dd></div>
    <div class="total"><dt>Toplam</dt><dd>{{ formatPrice(totals.total) }}</dd></div>
    <p>Toplama {{ formatPrice(totals.tax) }} KDV dahildir.</p>
  </dl>
</template>

<style scoped>
.totals { display: grid; gap: 10px; font-size: 15px; } .totals div { display: flex; justify-content: space-between; }
.discount { color: var(--color-success); } .total { font-size: 18px; font-weight: 700; padding-top: 12px; border-top: 1px solid var(--color-divider); }
p { font-size: 12px; color: var(--color-muted); }
</style>
