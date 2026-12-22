<script setup lang="ts">
withDefaults(defineProps<{ height?: string, width?: string }>(), { height: '16px', width: '100%' })
</script>

<template>
  <span class="base-skeleton" :style="{ height, width }" aria-hidden="true" />
</template>

<style scoped>
.base-skeleton { display: block; border-radius: var(--radius-sm); background: var(--color-divider); animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: 0.5; } }
</style>
