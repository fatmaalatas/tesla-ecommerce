<script setup lang="ts">
import type { SearchSuggestion } from '~~/types'

defineProps<{ suggestions?: SearchSuggestion[] }>()
const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ search: [query: string], navigate: [] }>()

function submit(): void {
  const query = model.value.trim()
  if (query) emit('search', query)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="submit">
    <div class="row">
      <BaseInput v-model="model" type="search" placeholder="Ürün, kategori veya seri ara" aria-label="Arama" />
      <BaseButton type="submit">Ara</BaseButton>
    </div>
    <ul v-if="suggestions?.length" class="suggestions">
      <li v-for="item in suggestions" :key="item.href">
        <NuxtLink :to="item.href" @click="$emit('navigate')">
          {{ item.label }}
          <small>{{ { product: 'Ürün', category: 'Kategori', collection: 'Seri' }[item.type] }}</small>
        </NuxtLink>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.row { display: flex; gap: 10px; }
.suggestions { margin-top: 12px; }
.suggestions a { display: flex; justify-content: space-between; padding: 10px 14px; border-radius: var(--radius-sm); color: inherit; text-decoration: none; }
.suggestions a:hover { background: var(--color-surface); }
small { color: var(--color-muted); }
</style>
