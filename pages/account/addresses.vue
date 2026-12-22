<script setup lang="ts">
import type { Address } from '~~/types'

useHead({ title: 'Adreslerim' })
const account = useAccountStore()
const toast = useToast()
const open = ref(false)
const editing = ref<Address | null>(null)
function edit(address: Address | null): void {
  editing.value = address
  open.value = true
}
async function remove(id: string): Promise<void> {
  try {
    await account.removeAddress(id)
    toast.success('Adres silindi.')
  } catch {
    toast.error('Adres silinemedi.')
  }
}
</script>

<template>
  <div class="stack"><div class="section-head"><h1 class="page-title">Adreslerim</h1><BaseButton @click="edit(null)">Yeni adres</BaseButton></div><BaseSpinner v-if="account.isLoading && !account.addresses.length" /><EmptyState v-else-if="!account.addresses.length" icon="pin" title="Kayıtlı adresiniz yok" /><div v-for="a in account.addresses" :key="a.id" class="panel"><AddressCard :address="a" @edit="edit(a)" @remove="remove(a.id)" /></div><AddressFormModal :open="open" :address="editing" @close="open = false" /></div>
</template>
