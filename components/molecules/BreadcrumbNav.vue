<script setup lang="ts">
defineProps<{ items: Array<{ label: string, to?: string }> }>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Gezinti yolu">
    <ol>
      <li v-for="item in items" :key="item.label">
        <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol { display: flex; flex-wrap: wrap; gap: 6px; font-size: 13px; color: var(--color-muted); margin-bottom: 18px; }
li:not(:last-child)::after { content: '/'; margin-left: 6px; }
a { color: inherit; }
</style>
