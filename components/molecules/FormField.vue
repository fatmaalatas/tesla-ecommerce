<script setup lang="ts">
import { useId } from 'vue'

defineProps<{ label: string, error?: string, hint?: string }>()
const id = useId()
</script>

<template>
  <div class="form-field">
    <label :for="id">{{ label }}</label>
    <slot :id="id" :invalid="Boolean(error)" :describedby="error || hint ? `${id}-note` : undefined" />
    <p v-if="error" :id="`${id}-note`" class="error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-note`" class="hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.form-field { display: grid; gap: 6px; align-content: start; }
label { font-size: 14px; font-weight: 600; }
.error { color: var(--color-danger); font-size: 13px; }
.hint { color: var(--color-muted); font-size: 13px; }
</style>
