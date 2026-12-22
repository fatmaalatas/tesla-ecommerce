<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'accent' | 'danger' | 'success' }>(), { tone: 'neutral' })
</script>

<template>
  <span :class="['base-badge', tone]"><slot /></span>
</template>

<style scoped>
.base-badge { display: inline-flex; padding: 3px 10px; border-radius: var(--radius-sm); font-size: 12px; font-weight: 600; }
.neutral { background: var(--color-divider); color: var(--color-text-secondary); }
.accent { background: var(--color-accent); color: #fff; }
.danger { background: #FBE9E7; color: var(--color-danger); }
.success { background: #E3F4E9; color: var(--color-success); }
</style>
