<script setup lang="ts">
defineProps<{ dark: boolean }>()
defineEmits<{ toggle: [] }>()
</script>

<template>
  <button type="button" class="theme-toggle" @click="$emit('toggle')"><NavIcon :name="dark ? 'sun' : 'moon'" :size="14" />{{ dark ? 'Açık Tema' : 'Karanlık Tema' }}</button>
</template>

<style scoped>
.theme-toggle { display: inline-flex; align-items: center; gap: 5px; padding: 0; border: 0; background: none; color: inherit; font-weight: 500; line-height: 20px; } .theme-toggle:hover { color: var(--color-ink); text-decoration: underline; }
</style>
