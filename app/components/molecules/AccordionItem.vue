<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <details class="accordion">
    <summary>{{ title }}<NavIcon name="chevron-down" :size="18" /></summary>
    <div class="body"><slot /></div>
  </details>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--color-divider); }
summary { display: flex; justify-content: space-between; gap: 12px; padding: 18px 0; font-weight: 600; cursor: pointer; list-style: none; }
details[open] summary svg { transform: rotate(180deg); }
.body { padding-bottom: 18px; color: var(--color-text-secondary); }
</style>
