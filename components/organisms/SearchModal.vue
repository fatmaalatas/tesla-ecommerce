<script setup lang="ts">
import type { SearchSuggestion } from '~~/types'

const ui = useUiStore()
const { get } = useApi()
const query = ref('')
const debounced = useDebounce(query)
const suggestions = ref<SearchSuggestion[]>([])

watch(debounced, async (q) => {
  const response = q.trim().length < 2 ? undefined : await get<SearchSuggestion[]>('/search/suggestions', { query: { q } })
  // Yavaş gelen eski yanıt, yeni aramanın önerilerini ezmesin.
  if (q === debounced.value) suggestions.value = response?.data ?? []
})
function search(q: string): void {
  ui.close()
  void navigateTo({ path: '/search', query: { q } })
}
</script>

<template>
  <ModalDialog :open="ui.overlay === 'search'" title="Ne aramıştınız?" @close="ui.close()">
    <SearchBar v-model="query" :suggestions="suggestions" @search="search" @navigate="ui.close()" />
  </ModalDialog>
</template>
