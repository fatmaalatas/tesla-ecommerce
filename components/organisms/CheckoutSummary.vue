<script setup lang="ts">
defineProps<{ showItems?: boolean }>()
const { cart, applyCoupon } = useCart()
const code = ref('')
const error = ref('')
const pending = ref(false)

async function apply(): Promise<void> {
  if (!code.value.trim()) return
  pending.value = true
  error.value = await applyCoupon(code.value)
  if (!error.value) code.value = ''
  pending.value = false
}
</script>

<template>
  <aside class="panel stack" aria-label="Sipariş özeti">
    <h2 class="section-title">Sipariş özeti</h2>
    <ul v-if="showItems"><li v-for="item in cart.items" :key="item.id"><span>{{ item.quantity }} × {{ item.product.title }}</span><PriceText :value="item.total" /></li></ul>
    <FilterChip v-if="cart.campaign" :label="`${cart.campaign.code}: ${cart.campaign.title}`" @remove="cart.setCampaign(null)" />
    <p v-if="cart.campaign && !cart.totals.discount" class="form-note">Sepetiniz artık bu kuponun koşullarını karşılamıyor.</p>
    <form v-if="!cart.campaign" class="coupon" @submit.prevent="apply">
      <BaseInput v-model="code" placeholder="Kupon kodu" aria-label="Kupon kodu" /><BaseButton type="submit" variant="surface" :loading="pending">Uygula</BaseButton>
    </form>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <OrderTotals :totals="cart.totals" />
    <slot />
  </aside>
</template>

<style scoped>
.panel { position: sticky; top: calc(var(--nav-height) + 20px); align-self: start; }
.coupon { display: flex; gap: 8px; } li { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; padding: 6px 0; } li > :last-child { flex-shrink: 0; }
</style>
