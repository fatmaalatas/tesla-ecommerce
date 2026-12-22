<script setup lang="ts">
import { calculateTotals, SHIPPING_METHODS } from '~/utils/cart'
import { formatPrice } from '~/utils/format'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useHead({ title: 'Kargo seçimi' })
const cart = useCartStore()
const address = useState<string>('checkout-address', () => '')
if (!address.value) await navigateTo('/checkout/address')
const method = computed({ get: () => cart.shippingMethod as string, set: (id) => { cart.shippingMethod = SHIPPING_METHODS.find(m => m.id === id)?.id ?? 'standard' } })
const costs = computed(() => SHIPPING_METHODS.map(m => ({ ...m, cost: calculateTotals(cart.items, cart.campaign, m.id).shippingCost })))
</script>

<template>
  <div class="split">
    <div class="stack"><h1 class="page-title">Kargo seçimi</h1>
      <BaseRadio v-for="m in costs" :key="m.id" v-model="method" name="shipping" :value="m.id"><strong>{{ m.name }}</strong> · {{ m.cost ? formatPrice(m.cost) : 'Ücretsiz' }}<p class="form-note">{{ m.description }}</p></BaseRadio>
      <div class="actions"><BaseButton to="/checkout/address" variant="secondary">Geri</BaseButton><BaseButton to="/checkout/payment">Ödemeye devam et</BaseButton></div>
    </div>
    <CheckoutSummary show-items />
  </div>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 40px; } .stack { align-content: start; } @media (max-width: 900px) { .split { grid-template-columns: minmax(0, 1fr); } }
</style>
