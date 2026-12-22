<script setup lang="ts">
useHead({ title: 'Sepetim' })
const cart = useCartStore()
cart.hydrate()
</script>

<template>
  <div class="container">
    <h1 class="page-title">Sepetim</h1>
    <EmptyState v-if="!cart.items.length" icon="cart" title="Sepetiniz boş" text="Mağazaya göz atıp beğendiklerinizi ekleyin." action-label="Alışverişe başla" action-to="/shop" />
    <div v-else class="split"><div><CartItemRow v-for="item in cart.items" :key="item.id" :item="item" @update="cart.updateQuantity(item.id, $event)" @remove="cart.remove(item.id)" /></div><CheckoutSummary><BaseButton to="/checkout/address" block>Ödemeye geç</BaseButton></CheckoutSummary></div>
  </div>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 40px; margin-top: 20px; } @media (max-width: 900px) { .split { grid-template-columns: minmax(0, 1fr); } }
</style>
