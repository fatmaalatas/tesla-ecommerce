<script setup lang="ts">
const STEPS = ['Adres', 'Kargo', 'Ödeme']
const PATHS = ['address', 'shipping', 'payment']
const route = useRoute()
const current = computed(() => {
  const index = PATHS.findIndex(p => route.path.endsWith(p))
  return index < 0 ? STEPS.length : index
})
</script>

<template>
  <div class="layout">
    <header><TeslaLogo /><StepIndicator :steps="STEPS" :current="current" /></header>
    <main class="container"><slot /><p class="course-note">Ders ödevidir, resmî Tesla sitesi değildir. Gerçek parolanızı veya kart bilginizi girmeyin.</p></main>
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; } header { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding: 16px clamp(16px, 3vw, 40px); border-bottom: 1px solid var(--color-divider); }
</style>
