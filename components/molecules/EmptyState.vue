<script setup lang="ts">
import type { IconName } from '~/components/atoms/NavIcon.vue'

defineProps<{ title: string, text?: string, icon?: IconName, actionLabel?: string, actionTo?: string }>()
</script>

<template>
  <div class="empty-state">
    <NavIcon :name="icon ?? 'package'" :size="40" />
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <BaseButton v-if="actionLabel && actionTo" :to="actionTo">{{ actionLabel }}</BaseButton>
  </div>
</template>

<style scoped>
.empty-state { display: grid; justify-items: center; gap: 12px; padding: 64px 16px; text-align: center; color: var(--color-muted); }
h2 { font-size: 20px; color: var(--color-ink); }
</style>
