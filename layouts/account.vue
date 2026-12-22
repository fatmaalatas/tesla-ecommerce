<script setup lang="ts">
// Hesap sayfalarının yan menülü şablonu. Veri içermez.
</script>

<template>
  <div class="layout">
    <a href="#icerik" class="skip">İçeriğe geç</a>
    <TheHeader />
    <div class="container account"><AccountSidebar /><main id="icerik"><slot /></main></div>
    <TheFooter />
    <MiniCart />
    <MobileMenu />
    <SearchModal />
    <LoginModal />
    <QuickViewModal />
    <ToastContainer />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; } main { flex: 1; }
.skip { position: absolute; left: -999px; } .skip:focus { left: 12px; top: 12px; z-index: 99; background: #fff; padding: 10px; }
.account { display: grid; grid-template-columns: 230px minmax(0, 1fr); gap: 40px; flex: 1; align-content: start; } @media (max-width: 860px) { .account { grid-template-columns: minmax(0, 1fr); gap: 20px; } }
</style>
