<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Giriş yap' })
const route = useRoute()
// Yalnızca site içi yollara dönülür (açık yönlendirme koruması).
const target = computed(() => {
  const r = route.query.redirect
  return typeof r === 'string' && /^\/(?![/\\])/.test(r) ? r : '/account'
})
</script>

<template>
  <div class="stack"><h1 class="page-title">Giriş yap</h1><LoginForm @success="navigateTo(target)" /></div>
</template>
