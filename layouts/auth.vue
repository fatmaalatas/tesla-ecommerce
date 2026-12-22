<script setup lang="ts">
// Giriş ve kayıt sayfalarının sade şablonu. Veri içermez.
</script>

<template>
  <div class="layout">
    <header><TeslaLogo /></header>
    <main><div class="box panel"><slot /></div><p class="course-note">Ders ödevidir, resmî Tesla sitesi değildir. Gerçek parolanızı veya kart bilginizi girmeyin.</p></main>
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; background: var(--color-surface); } header { padding: 20px 28px; }
main { display: grid; place-items: center; padding: 32px 16px 72px; } .box { width: 100%; max-width: 440px; padding: 32px; }
</style>
