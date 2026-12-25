<script setup lang="ts">
withDefaults(defineProps<{ id?: string, rows?: number, placeholder?: string, invalid?: boolean, describedby?: string }>(), { rows: 4 })
const model = defineModel<string>({ default: '' })
defineEmits<{ blur: [] }>()
</script>

<template>
  <textarea
    :id="id"
    v-model="model"
    :rows="rows"
    :placeholder="placeholder"
    :aria-invalid="invalid || undefined"
    :aria-describedby="describedby"
    :class="['base-textarea', { invalid }]"
    @blur="$emit('blur')"
  />
</template>

<style scoped>
.base-textarea { width: 100%; min-height: 46px; padding: 10px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-card); }
.base-textarea.invalid { border-color: var(--color-danger); }
</style>
