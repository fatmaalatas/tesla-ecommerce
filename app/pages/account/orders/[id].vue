<script setup lang="ts">
import { formatDate, ORDER_STATUS } from '~/utils/format'

useHead({ title: 'Sipariş detayı' })
const id = String(useRoute().params.id)
const account = useAccountStore()
const order = computed(() => account.orders.find(o => o.id === id))
</script>

<template>
  <BaseSpinner v-if="account.isLoading && !order" />
  <EmptyState v-else-if="!order" title="Sipariş bulunamadı" action-label="Siparişlerim" action-to="/account/orders" />
  <div v-else class="stack">
    <BreadcrumbNav :items="[{ label: 'Siparişlerim', to: '/account/orders' }, { label: order.orderNumber }]" />
    <h1 class="page-title">{{ order.orderNumber }}</h1><p>{{ formatDate(order.createdAt) }} · {{ ORDER_STATUS[order.status] }}</p>
    <ul class="panel"><li v-for="item in order.items" :key="item.id"><div class="thumb"><BaseImage :src="item.image" alt="" /></div><div><NuxtLink :to="`/product/${item.product.slug}`">{{ item.product.title }}</NuxtLink><p class="form-note">{{ item.quantity }} adet {{ item.selectedOptions?.map(o => o.value).join(', ') }}</p></div><PriceText :value="item.total" /></li></ul>
    <div class="two"><div class="panel"><h2>Teslimat</h2><AddressCard :address="order.shippingAddress" readonly /></div><div class="panel"><h2>Ödeme</h2><p>{{ order.paymentMethod === 'credit_card' ? `Kart •••• ${order.cardLast4}` : 'Kapıda ödeme' }}</p><OrderTotals :totals="order" /></div></div>
  </div>
</template>

<style scoped>
li { display: grid; grid-template-columns: 80px 1fr auto; gap: 16px; align-items: center; padding: 10px 0; } .thumb { aspect-ratio: 4 / 3; border-radius: 8px; overflow: hidden; } .two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; } h2 { font-size: 16px; margin-bottom: 10px; } a { color: inherit; font-weight: 600; } @media (max-width: 700px) { .two { grid-template-columns: 1fr; } }
</style>
