<script setup lang="ts">
import type { Toast } from '~~/types'

defineProps<{ toast: Toast }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <div :class="['toast', toast.type]" :role="toast.type === 'error' ? 'alert' : 'status'">
    <span>{{ toast.message }}</span>
    <button type="button" aria-label="Bildirimi kapat" @click="$emit('close')"><NavIcon name="close" :size="16" /></button>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 18px; border-radius: var(--radius-sm); background: var(--color-solid); color: #fff; font-size: 14px; border-left: 4px solid var(--color-accent); }
.error { border-color: #F2A19B; } span { flex: 1; } button { background: none; border: 0; padding: 6px; color: inherit; }
</style>
