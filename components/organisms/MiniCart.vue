<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <DrawerPanel :open="ui.overlay === 'cart'" :title="`Sepetim (${cart.totalItems})`" @close="ui.close()">
    <EmptyState v-if="!cart.items.length" icon="cart" title="Sepetiniz boş" text="Beğendiğiniz ürünler burada görünür." />
    <CartItemRow v-for="item in cart.items" :key="item.id" :item="item" compact @update="cart.updateQuantity(item.id, $event)" @remove="cart.remove(item.id)" @navigate="ui.close()" />
    <template v-if="cart.items.length" #footer>
      <p class="sum"><span>Ara toplam</span><PriceText :value="cart.totals.subtotal" /></p>
      <div class="stack"><BaseButton to="/checkout/address" block @click="ui.close()">Ödemeye geç</BaseButton><BaseButton to="/cart" variant="secondary" block @click="ui.close()">Sepete git</BaseButton></div>
    </template>
  </DrawerPanel>
</template>

<style scoped>
.sum { display: flex; justify-content: space-between; margin-bottom: 14px; }
</style>
