<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" aria-live="polite"><ToastItem v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @close="ui.removeToast(toast.id)" /></div>
</template>

<style scoped>
.toasts { position: fixed; left: 20px; bottom: 20px; z-index: 100; display: grid; gap: 10px; width: min(360px, calc(100vw - 40px)); }
</style>
