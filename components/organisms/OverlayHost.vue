<script setup lang="ts">
/**
 * Ortak pencereler. Kodları ve stilleri ilk açıldıklarında yüklenir; böylece hiç açılmayan
 * bir pencere sayfanın ilk açılışını yavaşlatmaz.
 */
const ui = useUiStore()
const used = reactive({ cart: false, menu: false, search: false, login: false, region: false, preview: false })
watch(() => ui.overlay, (name) => { if (name) used[name] = true })
watch(() => ui.quickViewProduct, (product) => { if (product) used.preview = true })
</script>

<template>
  <div>
    <LazyMiniCart v-if="used.cart" />
    <LazyMobileMenu v-if="used.menu" />
    <LazySearchModal v-if="used.search" />
    <LazyLoginModal v-if="used.login" />
    <LazyRegionModal v-if="used.region" />
    <LazyQuickViewModal v-if="used.preview" />
  </div>
</template>
