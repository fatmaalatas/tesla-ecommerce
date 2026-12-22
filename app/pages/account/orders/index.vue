<script setup lang="ts">
useHead({ title: 'Siparişlerim' })
const account = useAccountStore()
</script>

<template>
  <div class="stack"><h1 class="page-title">Siparişlerim</h1><BaseSpinner v-if="account.isLoading && !account.orders.length" /><EmptyState v-else-if="!account.orders.length" title="Henüz siparişiniz yok" action-label="Mağazaya git" action-to="/shop" /><OrderCard v-for="order in account.orders" :key="order.id" :order="order" /></div>
</template>
