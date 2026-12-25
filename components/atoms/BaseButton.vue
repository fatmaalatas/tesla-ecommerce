<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'surface' | 'danger'
  to?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}>(), {
  variant: 'primary',
  to: undefined,
  type: 'button'
})

defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="['base-button', variant, { block }]" @click="$emit('click', $event)">
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :class="['base-button', variant, { block }]"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="dot" aria-hidden="true" />
    <slot />
  </button>
</template>

<style scoped>
.base-button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 24px; border-radius: var(--radius-sm); font-size: 14px; font-weight: 500; letter-spacing: -0.01em; line-height: 1.2; white-space: nowrap; text-decoration: none; border: 1px solid transparent; transition: background-color var(--transition-smooth), opacity var(--transition-smooth); }
.base-button.block { width: 100%; }
.base-button:disabled { opacity: 0.55; }
.primary { background: var(--color-accent); color: #fff; }
.primary:hover:not(:disabled) { background: var(--color-accent-hover); }
.secondary { background: var(--color-card); color: var(--color-text-secondary); border-color: var(--color-border); }
.secondary:hover:not(:disabled), .surface:hover:not(:disabled) { background: var(--color-divider); }
.surface { background: var(--color-surface); color: var(--color-text-secondary); }
.danger { background: var(--color-card); color: var(--color-danger); border-color: var(--color-danger); }
.dot { width: 14px; height: 14px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
