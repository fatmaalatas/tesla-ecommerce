<script setup lang="ts">
import type { Address } from '~~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useHead({ title: 'Teslimat adresi' })
const account = useAccountStore()
const selected = useState<string>('checkout-address', () => '')
const modalOpen = ref(false)
const editing = ref<Address | null>(null)
onMounted(() => account.load())
watch(() => account.addresses, (list) => {
  if (!list.some(a => a.id === selected.value)) selected.value = list[0]?.id ?? ''
}, { immediate: true })
function edit(address: Address | null): void {
  editing.value = address
  modalOpen.value = true
}
</script>

<template>
  <div class="split">
    <div class="stack">
      <h1 class="page-title">Teslimat adresi</h1>
      <BaseSpinner v-if="account.isLoading && !account.addresses.length" /><ErrorState v-else-if="account.error" :message="account.error" @retry="account.load(true)" />
      <template v-else>
        <EmptyState v-if="!account.addresses.length" icon="pin" title="Kayıtlı adresiniz yok" text="Devam etmek için bir teslimat adresi ekleyin." />
        <BaseRadio v-for="a in account.addresses" :key="a.id" v-model="selected" name="address" :value="a.id"><AddressCard :address="a" @edit="edit(a)" @remove="account.removeAddress(a.id)" /></BaseRadio>
        <div class="actions"><BaseButton variant="secondary" @click="edit(null)">Yeni adres ekle</BaseButton><BaseButton :disabled="!selected" @click="navigateTo('/checkout/shipping')">Kargoya devam et</BaseButton></div>
      </template>
      <AddressFormModal :open="modalOpen" :address="editing" @close="modalOpen = false" @saved="selected = $event" />
    </div>
    <CheckoutSummary show-items />
  </div>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 40px; } .stack { align-content: start; } @media (max-width: 900px) { .split { grid-template-columns: minmax(0, 1fr); } }
</style>
