<script setup lang="ts">
useHead({ title: 'Yorumlarım' })
const account = useAccountStore()
const toast = useToast()
async function remove(id: string): Promise<void> {
  try {
    await account.removeReview(id)
    toast.success('Yorum silindi.')
  } catch {
    toast.error('Yorum silinemedi.')
  }
}
</script>

<template>
  <div><h1 class="page-title">Yorumlarım</h1><BaseSpinner v-if="account.isLoading && !account.reviews.length" /><EmptyState v-else-if="!account.reviews.length" icon="star" title="Henüz yorum yazmadınız" /><div v-for="r in account.reviews" :key="r.id"><ReviewItem :review="r" removable @remove="remove(r.id)" /><NuxtLink :to="`/product/${r.productId}`" class="text-link">Ürüne git</NuxtLink></div></div>
</template>
