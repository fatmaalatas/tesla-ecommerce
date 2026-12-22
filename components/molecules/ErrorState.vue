<script setup lang="ts">
withDefaults(defineProps<{ message?: string }>(), { message: 'Veriler şu anda yüklenemiyor.' })
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <h2>Bir sorun oluştu</h2>
    <p>{{ message }}</p>
    <BaseButton variant="secondary" @click="$emit('retry')">Tekrar dene</BaseButton>
  </div>
</template>

<style scoped>
.error-state { display: grid; justify-items: center; gap: 12px; padding: 64px 16px; text-align: center; }
h2 { font-size: 20px; } p { color: var(--color-muted); }
</style>
