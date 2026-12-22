<script setup lang="ts">
const route = useRoute()
const visible = computed(() => route.path === '/' || route.path.startsWith('/models'))
</script>

<template>
  <div v-if="visible" class="drive-bar">
    <NuxtLink to="/drive"><NavIcon name="steering-wheel" :size="22" /> Test sürüşü planla</NuxtLink>
  </div>
</template>

<style scoped>
/* Sayfanın sonunda yer aldığı için altbilgiyi örtmez. */
.drive-bar { position: sticky; bottom: 0; z-index: 40; display: flex; justify-content: center; padding: 10px 24px; background: #fff; border-top: 1px solid var(--color-divider); }
a { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 42px; min-width: 240px; padding: 0 24px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-text-secondary); text-decoration: none; font-weight: 500; font-size: 14px; }
a:hover { background: var(--color-divider); } svg { color: var(--color-accent); }
@media (max-width: 700px) { a { width: 100%; } }
</style>
