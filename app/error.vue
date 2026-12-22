<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)
useHead({ title: () => missing.value ? 'Sayfa bulunamadı' : 'Bir hata oluştu' })
</script>

<template>
  <NuxtLayout name="default">
    <div class="container error-page">
      <p class="code">{{ error.statusCode }}</p><h1 class="page-title">{{ missing ? 'Aradığınız sayfa burada değil' : 'Beklenmeyen bir hata oluştu' }}</h1>
      <p>{{ missing ? 'Bağlantı değişmiş veya sayfa kaldırılmış olabilir.' : 'Lütfen biraz sonra tekrar deneyin.' }}</p>
      <div class="actions"><BaseButton @click="clearError({ redirect: '/' })">Ana sayfa</BaseButton><BaseButton variant="secondary" @click="clearError({ redirect: '/shop' })">Mağaza</BaseButton></div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.error-page { display: grid; justify-items: center; gap: 16px; text-align: center; padding-block: 80px; } .code { font-size: 72px; font-weight: 700; color: var(--color-accent); }
</style>
