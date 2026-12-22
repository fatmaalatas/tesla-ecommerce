<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
useHead({ title: 'Siparişiniz alındı' })
const id = String(useRoute().params.id)
const account = useAccountStore()
onMounted(() => account.load())
const order = computed(() => account.orders.find(o => o.id === id))
</script>

<template>
  <BaseSpinner v-if="account.isLoading && !order" />
  <div v-else-if="order" class="success">
    <NavIcon name="check" :size="48" /><h1 class="page-title">Siparişiniz alındı</h1><p>Sipariş numaranız <strong>{{ order.orderNumber }}</strong></p>
    <div class="panel totals"><OrderTotals :totals="order" /></div>
    <div class="actions"><BaseButton :to="`/account/orders/${order.id}`">Siparişi görüntüle</BaseButton><BaseButton to="/shop" variant="secondary">Alışverişe devam et</BaseButton></div>
  </div>
  <EmptyState v-else title="Sipariş bulunamadı" action-label="Siparişlerim" action-to="/account/orders" />
</template>

<style scoped>
.success { display: grid; justify-items: center; gap: 16px; padding: 32px 0; text-align: center; color: var(--color-ink); } .success > svg { color: var(--color-accent); } .totals { width: 100%; max-width: 420px; text-align: left; }
</style>
