<script setup lang="ts">
import type { CatalogFacets, FacetOption } from '~~/types'

const props = defineProps<{ facets: CatalogFacets, query: Record<string, string>, hideCategory?: boolean, hideCollection?: boolean }>()
const emit = defineEmits<{ change: [changes: Record<string, string>], clear: [] }>()

const min = ref(props.query.minPrice ?? '')
const max = ref(props.query.maxPrice ?? '')
watch(() => [props.query.minPrice, props.query.maxPrice], ([a, b]) => { min.value = a ?? ''; max.value = b ?? '' })

const groups = computed(() => [
  { key: 'category', title: 'Kategori', options: props.facets.categories, hidden: props.hideCategory },
  { key: 'collection', title: 'Seri', options: props.facets.collections, hidden: props.hideCollection }
].filter(g => !g.hidden && g.options.length > 0))

const selected = (key: string): string[] => (props.query[key] ?? '').split(',').filter(Boolean)
function toggle(key: string, option: FacetOption): void {
  const ids = selected(key)
  emit('change', { [key]: (ids.includes(option.id) ? ids.filter(i => i !== option.id) : [...ids, option.id]).join(',') })
}
</script>

<template>
  <div class="filters">
    <section>
      <BaseCheckbox label="Yalnızca stoktakiler" :model-value="query.inStock === 'true'" @update:model-value="emit('change', { inStock: $event ? 'true' : '' })" />
      <BaseCheckbox label="İndirimdekiler" :model-value="query.discounted === 'true'" @update:model-value="emit('change', { discounted: $event ? 'true' : '' })" />
    </section>
    <section v-for="group in groups" :key="group.key">
      <h3>{{ group.title }}</h3>
      <BaseCheckbox v-for="option in group.options" :key="option.id" :label="option.name" :count="option.count" :model-value="selected(group.key).includes(option.id)" @update:model-value="toggle(group.key, option)" />
    </section>
    <form @submit.prevent="emit('change', { minPrice: min.replace(/\D/g, ''), maxPrice: max.replace(/\D/g, '') })">
      <h3>Fiyat (TL)</h3>
      <div class="prices">
        <BaseInput v-model="min" inputmode="numeric" :placeholder="String(facets.minPrice)" aria-label="En düşük fiyat" />
        <BaseInput v-model="max" inputmode="numeric" :placeholder="String(facets.maxPrice)" aria-label="En yüksek fiyat" />
      </div>
      <BaseButton type="submit" variant="surface" block>Uygula</BaseButton>
    </form>
    <button type="button" class="text-link" @click="emit('clear')">Filtreleri temizle</button>
  </div>
</template>

<style scoped>
.filters { display: grid; gap: 24px; } h3 { font-size: 15px; margin-bottom: 8px; }
.prices { display: flex; gap: 8px; margin-bottom: 10px; } .text-link { justify-self: start; }
</style>
