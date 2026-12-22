<script setup lang="ts">
const route = useRoute()
const visible = computed(() => route.path === '/' || route.path.startsWith('/models'))
</script>

<template>
  <NuxtLink v-if="visible" to="/drive" class="drive-pill"><NavIcon name="steering-wheel" :size="20" /> Test sürüşü</NuxtLink>
</template>

<style scoped>
.drive-pill { position: fixed; right: 20px; bottom: 20px; z-index: 40; display: flex; align-items: center; gap: 8px; padding: 12px 20px; border-radius: 999px; background: var(--color-ink); color: #fff; text-decoration: none; font-weight: 600; font-size: 14px; box-shadow: 0 8px 24px rgb(0 0 0 / 0.2); }
</style>
