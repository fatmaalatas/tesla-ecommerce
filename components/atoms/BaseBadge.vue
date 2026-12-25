<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'accent' | 'danger' | 'success' }>(), { tone: 'neutral' })
</script>

<template>
  <span :class="['base-badge', tone]"><slot /></span>
</template>

<style scoped>
.base-badge { display: inline-flex; padding: 3px 10px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 500; }
.neutral { background: var(--color-divider); color: var(--color-text-secondary); }
.accent { background: var(--color-accent); color: #fff; }
.danger { background: var(--color-danger-soft); color: var(--color-danger); }
.success { background: var(--color-success-soft); color: var(--color-success); }
</style>
