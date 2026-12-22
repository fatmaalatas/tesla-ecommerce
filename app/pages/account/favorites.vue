<script setup lang="ts">
import type { Product } from '~~/types'

useHead({ title: 'Favorilerim' })
const favorites = useFavoritesStore()
favorites.hydrate()
const { get } = useApi()
const products = ref<Product[]>([])
const pending = ref(true)
const failed = ref(false)
async function load(): Promise<void> {
  pending.value = true
  const missing = favorites.ids.filter(id => !products.value.some(p => p.id === id))
  const responses = await Promise.all(missing.map(id => get<Product>(`/products/${id}`)))
  // Liste yüklenirken yeniden değişmiş olabilir; aynı ürün iki kez eklenmez.
  const loaded = responses.flatMap(r => r.data ?? [])
  products.value.push(...loaded.filter(p => !products.value.some(x => x.id === p.id)))
  // Katalogdan kalkmış ürün (404) hata sayılmaz.
  failed.value = responses.some(r => !r.success && r.statusCode !== 404)
  pending.value = false
}
watch(() => favorites.ids, load, { immediate: true })
const visible = computed(() => products.value.filter(p => favorites.has(p.id)))
</script>

<template>
  <div class="stack"><h1 class="page-title">Favorilerim</h1><ErrorState v-if="failed" @retry="load" /><ProductGrid v-else-if="pending && !visible.length" :products="[]" loading :columns="3" /><EmptyState v-else-if="!visible.length" icon="heart" title="Favori ürününüz yok" action-label="Ürünlere göz at" action-to="/shop" /><ProductGrid v-else :products="visible" :columns="3" /></div>
</template>
