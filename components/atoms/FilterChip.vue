<script setup lang="ts">
defineProps<{ label: string }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <button type="button" class="filter-chip" :aria-label="`${label} filtresini kaldır`" @click="$emit('remove')">
    {{ label }} <span aria-hidden="true">×</span>
  </button>
</template>

<style scoped>
.filter-chip { border: 1px solid var(--color-border); background: var(--color-card); border-radius: var(--radius-sm); padding: 6px 12px; font-size: 13px; }
</style>
