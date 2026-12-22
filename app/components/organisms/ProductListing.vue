<script setup lang="ts">
import type { ProductListResponse } from '~~/types'

const props = defineProps<{ data: ProductListResponse | null | undefined, pending: boolean, failed: boolean, query: Record<string, string>, hideCategory?: boolean, hideCollection?: boolean }>()
const emit = defineEmits<{ change: [changes: Record<string, string>], clear: [], retry: [] }>()

const catalog = useCatalogStore()
const drawerOpen = ref(false)
const listing = ref<HTMLElement | null>(null)
const chips = computed(() => [
  ...(props.query.category ?? '').split(',').filter(Boolean).map(id => ({ key: 'category', id, label: catalog.categoryName(id) })),
  ...(props.query.collection ?? '').split(',').filter(Boolean).map(id => ({ key: 'collection', id, label: catalog.collectionName(id) })),
  ...(props.query.inStock ? [{ key: 'inStock', id: 'true', label: 'Stokta' }] : []),
  ...(props.query.discounted ? [{ key: 'discounted', id: 'true', label: 'İndirimde' }] : []),
  ...(props.query.minPrice ? [{ key: 'minPrice', id: props.query.minPrice, label: `En az ${props.query.minPrice} TL` }] : []),
  ...(props.query.maxPrice ? [{ key: 'maxPrice', id: props.query.maxPrice, label: `En çok ${props.query.maxPrice} TL` }] : [])
])
const removeChip = (key: string, id: string): void =>
  emit('change', { [key]: (props.query[key] ?? '').split(',').filter(v => v !== id).join(',') })
function goTo(page: number): void {
  emit('change', { page: String(page) })
  listing.value?.scrollIntoView()
}
</script>

<template>
  <ErrorState v-if="failed" @retry="emit('retry')" />
  <div v-else ref="listing" class="listing">
    <aside v-if="data" class="side" aria-label="Filtreler"><FilterSidebar :facets="data.facets" :query="query" :hide-category="hideCategory" :hide-collection="hideCollection" @change="emit('change', $event)" @clear="emit('clear')" /></aside>
    <div class="results">
      <div class="toolbar">
        <p role="status">{{ data ? `${data.total} ürün` : 'Yükleniyor' }}</p>
        <BaseButton variant="secondary" class="filter-button" @click="drawerOpen = true"><NavIcon name="filter" :size="18" /> Filtrele</BaseButton>
        <SortSelect :model-value="query.sort" @update:model-value="emit('change', { sort: $event })" />
      </div>
      <div v-if="chips.length" class="chips"><FilterChip v-for="chip in chips" :key="chip.key + chip.id" :label="chip.label" @remove="removeChip(chip.key, chip.id)" /></div>
      <ProductGrid v-if="pending && !data" :products="[]" loading :columns="3" />
      <EmptyState v-else-if="data && !data.items.length" icon="search" title="Uygun ürün bulunamadı" text="Filtreleri azaltmayı veya başka bir kelime aramayı deneyin." />
      <ProductGrid v-else-if="data" :products="data.items" :columns="3" :class="{ dim: pending }" />
      <PaginationNav v-if="data" :page="data.page" :total-pages="data.totalPages" @change="goTo" />
    </div>
    <DrawerPanel v-if="data" :open="drawerOpen" title="Filtrele" side="left" @close="drawerOpen = false">
      <FilterSidebar :facets="data.facets" :query="query" :hide-category="hideCategory" :hide-collection="hideCollection" @change="emit('change', $event)" @clear="emit('clear')" />
      <template #footer><BaseButton block @click="drawerOpen = false">{{ data.total }} ürünü göster</BaseButton></template>
    </DrawerPanel>
  </div>
</template>

<style scoped>
.listing { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 40px; margin-top: 32px; scroll-margin-top: calc(var(--nav-height) + 16px); }
.results:only-child { grid-column: 1 / -1; }
.toolbar { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; } .toolbar p { margin-right: auto; color: var(--color-muted); }
.toolbar .filter-button { display: none; } .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; } .dim { opacity: 0.5; }
@media (max-width: 900px) { .listing { grid-template-columns: minmax(0, 1fr); } .side { display: none; } .toolbar { flex-wrap: wrap; } .toolbar .filter-button { display: inline-flex; } .toolbar p { width: 100%; } }
</style>
