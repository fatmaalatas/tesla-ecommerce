<script setup lang="ts">
withDefaults(defineProps<{
  id?: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'search'
  placeholder?: string
  autocomplete?: string
  inputmode?: 'text' | 'numeric' | 'tel' | 'email'
  maxlength?: number
  invalid?: boolean
  describedby?: string
}>(), { type: 'text' })

const model = defineModel<string>({ default: '' })
defineEmits<{ blur: [] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :inputmode="inputmode"
    :maxlength="maxlength"
    :aria-invalid="invalid || undefined"
    :aria-describedby="describedby"
    :class="['base-input', { invalid }]"
    @blur="$emit('blur')"
  >
</template>

<style scoped>
.base-input { width: 100%; min-height: 46px; padding: 10px 14px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); background: var(--color-card); }
.base-input.invalid { border-color: var(--color-danger); }
</style>
