<script setup lang="ts">
import type { Product, ProductListResponse } from '~~/types'
import { sectionId } from '~/utils/format'

const props = defineProps<{ data: ProductListResponse | null | undefined, pending: boolean, failed: boolean, query: Record<string, string>, hideCategory?: boolean, hideCollection?: boolean, title?: string, sections?: string[] }>()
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
/** Filtre veya sıralama seçilmemişse ürünler Tesla mağazasındaki gibi alt bölümlere ayrılır. */
const groups = computed<{ title: string, items: Product[] }[]>(() => {
  const items = props.data?.items ?? []
  return [
    { title: 'En Çok Satanlar', items: items.filter(p => p.isFeatured) },
    ...(props.sections ?? []).map(title => ({ title, items: items.filter(p => p.section === title) }))
  ].filter(g => g.items.length)
})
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
    <div class="results">
      <div class="toolbar">
        <h1 v-if="title">{{ title }}</h1>
        <p role="status" :class="{ 'sr-only': title && sections }">{{ data ? `${data.total} ürün` : 'Yükleniyor' }}</p>
        <BaseButton variant="secondary" class="filter-button" @click="drawerOpen = true"><NavIcon name="filter" :size="18" /> Filtrele</BaseButton>
        <SortSelect :model-value="query.sort" @update:model-value="emit('change', { sort: $event })" />
      </div>
      <div v-if="chips.length" class="chips"><FilterChip v-for="chip in chips" :key="chip.key + chip.id" :label="chip.label" @remove="removeChip(chip.key, chip.id)" /></div>
      <ProductGrid v-if="pending && !data" :products="[]" loading :columns="3" />
      <EmptyState v-else-if="data && !data.items.length" icon="search" title="Uygun ürün bulunamadı" text="Filtreleri azaltmayı veya başka bir kelime aramayı deneyin." />
      <template v-else-if="data && sections">
        <section v-for="group in groups" :id="sectionId(group.title)" :key="group.title" :class="['group', { dim: pending }]"><h2>{{ group.title }}</h2><ProductGrid :products="group.items" :columns="3" /></section>
        <p class="all"><BaseButton variant="surface" @click="goTo(1)">Tüm Ürünleri Listele</BaseButton></p>
      </template>
      <ProductGrid v-else-if="data" :products="data.items" :columns="3" :class="{ dim: pending }" />
      <PaginationNav v-if="data && !sections" :page="data.page" :total-pages="data.totalPages" @change="goTo" />
    </div>
    <DrawerPanel v-if="data" :open="drawerOpen" title="Filtrele" side="left" @close="drawerOpen = false">
      <FilterSidebar :facets="data.facets" :query="query" :hide-category="hideCategory" :hide-collection="hideCollection" @change="emit('change', $event)" @clear="emit('clear')" />
      <template #footer><BaseButton block @click="drawerOpen = false">{{ data.total }} ürünü göster</BaseButton></template>
    </DrawerPanel>
  </div>
</template>

<style scoped>
.listing { margin-top: 32px; scroll-margin-top: calc(var(--nav-height) + 16px); }
.toolbar { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; } .toolbar h1 { margin-right: auto; font-size: 24px; font-weight: 700; line-height: 32px; } .toolbar h1 + p { margin-right: 8px; }
.group { margin-top: 48px; scroll-margin-top: calc(var(--nav-height) + 16px); } .group h2 { margin-bottom: 30px; font-size: 22px; font-weight: 400; line-height: 42px; } .toolbar + .group { margin-top: 24px; }
.all { margin-top: 48px; text-align: center; }
.toolbar p { margin-right: auto; color: var(--color-muted); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; } .dim { opacity: 0.5; }
@media (max-width: 640px) { .toolbar { flex-wrap: wrap; } .toolbar p, .toolbar h1 { width: 100%; } .toolbar > :last-child { margin-left: auto; } }
</style>
