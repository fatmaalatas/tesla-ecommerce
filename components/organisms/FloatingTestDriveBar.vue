<script setup lang="ts">
const route = useRoute()
/** Enerji ürünlerinde ve henüz satışta olmayan Roadster'da test sürüşü yoktur. */
const visible = computed(() => route.path === '/' || (route.path.startsWith('/models') && !/powerwall|megapack|roadster/.test(route.path)))
/** Araç sayfasındaysa randevu o modelle açılır. */
const target = computed(() => route.params.slug ? `/drive?model=${String(route.params.slug)}` : '/drive')
</script>

<template>
  <div v-if="visible" class="drive-bar">
    <NuxtLink :to="target"><NavIcon name="steering-wheel" :size="22" /> Test Sürüşü Planlayın</NuxtLink>
  </div>
</template>

<style scoped>
/* Sayfanın sonunda yer aldığı için altbilgiyi örtmez. */
.drive-bar { position: sticky; bottom: 0; z-index: 40; display: flex; justify-content: center; padding: 10px 24px; background: var(--color-white); box-shadow: 0 -2px 8px rgb(0 0 0 / 0.1); }
a { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 40px; min-width: 236px; padding: 0 24px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-text-secondary); text-decoration: none; font-weight: 500; font-size: 14px; }
a:hover { background: var(--color-divider); } svg { color: var(--color-accent); }
@media (max-width: 700px) { a { width: 100%; } }
</style>
