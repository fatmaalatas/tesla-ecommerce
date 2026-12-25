<script setup lang="ts">
import type { ServicePartner } from '~~/types'

/** Konumla aranan atölye ve uzman listesi; liste ve harita görünümü vardır. */
const props = defineProps<{ kind: 'body' | 'installer', placeholder: string }>()
const { fetchData } = useApi()
const { data, status, error, refresh } = await useAsyncData(`partners:${props.kind}`, () => fetchData<ServicePartner[]>('/partners', { kind: props.kind }))
const query = ref('')
const view = ref<'list' | 'map'>('list')
const selected = ref('')
const found = computed(() => {
  const words = query.value.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean)
  return (data.value ?? []).filter(p => words.every(w => `${p.name} ${p.address}`.toLocaleLowerCase('tr').includes(w)))
})
</script>

<template>
  <div class="partner-finder">
    <div class="bar">
      <div class="find"><NavIcon name="search" :size="20" /><BaseInput v-model="query" type="search" :placeholder="placeholder" :aria-label="placeholder" /></div>
      <div class="views" role="group" aria-label="Görünüm"><button type="button" :aria-pressed="view === 'map'" @click="view = 'map'"><NavIcon name="pin" :size="20" /> Harita</button><button type="button" :aria-pressed="view === 'list'" @click="view = 'list'"><NavIcon name="menu" :size="20" /> Liste</button></div>
    </div>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending' && !data" />
    <EmptyState v-else-if="!found.length" icon="pin" title="Bu konumda sonuç yok" />
    <div v-else-if="view === 'map'" class="map"><StoreMap :locations="found" :selected="selected" @select="selected = $event" /></div>
    <ul v-if="found.length"><li v-for="p in found" :key="p.id"><PartnerCard :partner="p" :selected="p.id === selected" @select="selected = p.id; view = 'map'" /></li></ul>
    <p class="form-note">Listedeki işletmeler bu ödev için uydurulmuş örneklerdir.</p>
  </div>
</template>

<style scoped>
.bar { display: flex; gap: 16px; align-items: center; margin: 24px 0; } .find { position: relative; flex: 1; } .find > svg { position: absolute; z-index: 1; top: 13px; left: 18px; color: var(--color-muted); } .find :deep(.base-input) { padding-left: 50px; border-radius: 23px; border-color: transparent; background: var(--color-surface); }
.views { display: flex; padding: 4px; border-radius: var(--radius-sm); background: var(--color-surface); } .views button { display: flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 12px; border: 0; border-radius: var(--radius-sm); background: none; font-size: 14px; font-weight: 500; } .views [aria-pressed='true'] { background: var(--color-card); }
.map { height: 420px; margin-bottom: 16px; } .form-note { margin-top: 20px; }
@media (max-width: 600px) { .bar { flex-direction: column; align-items: stretch; } .views button { flex: 1; justify-content: center; } }
</style>
