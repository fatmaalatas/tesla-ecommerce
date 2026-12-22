<script setup lang="ts">
// Ana şablon: üst menü, içerik, alt bilgi ve ortak pencereler. Veri içermez.
</script>

<template>
  <div class="layout">
    <a href="#icerik" class="skip">İçeriğe geç</a>
    <TheHeader />
    <main id="icerik"><slot /></main>
    <TheFooter />
    <FloatingTestDriveBar />
    <MiniCart />
    <MobileMenu />
    <SearchModal />
    <LoginModal />
    <RegionModal />
    <QuickViewModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; } main { flex: 1; }
.skip { position: absolute; left: -999px; } .skip:focus { left: 12px; top: 12px; z-index: 99; background: #fff; padding: 10px; }
</style>
