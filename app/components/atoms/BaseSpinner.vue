<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Yükleniyor' })
</script>

<template>
  <div class="base-spinner" role="status"><span class="sr-only">{{ label }}</span></div>
</template>

<style scoped>
.base-spinner { width: 36px; height: 36px; margin: 48px auto; border: 3px solid var(--color-divider); border-top-color: var(--color-accent); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
