<script setup lang="ts">
import { email, required } from '~/utils/validators'

useSeoMeta({ title: 'Güncellemeleri Al', description: 'İlgilendiğiniz Tesla ürünlerini seçin, haberleri e-postayla alın.', ogTitle: 'Güncellemeleri Al | Tesla', ogDescription: 'İlgilendiğiniz Tesla ürünlerini seçin.' })
const INTERESTS = ['Model S', 'Model 3', 'Model X', 'Model Y', 'Roadster', 'Megapack', 'Powerwall', 'Tesla Optimus']
const toast = useToast()
const empty = { firstName: '', lastName: '', email: '', zip: '' }
const form = reactive({ ...empty })
const interests = reactive<Record<string, boolean>>({})
const consent = ref(false)
const tried = ref(false)
const { errors, touch, validate, reset } = useFormValidation(form, { firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], zip: [] })
function submit(): void {
  tried.value = true
  if (!validate() || !consent.value) return
  Object.assign(form, empty)
  INTERESTS.forEach((name) => { interests[name] = false })
  consent.value = false
  tried.value = false
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için bilgiler gönderilmedi.')
}
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">Güncellemeleri Al</h1>
    <p class="lead">Yeni ürünlerden, etkinliklerden ve haberlerden önce sizin haberiniz olsun.</p>
    <form novalidate @submit.prevent="submit">
      <div class="form-grid">
        <FormField v-slot="field" label="Adı" :error="errors.firstName"><BaseInput v-model="form.firstName" v-bind="field" autocomplete="given-name" @blur="touch('firstName')" /></FormField>
        <FormField v-slot="field" label="Soyadı" :error="errors.lastName"><BaseInput v-model="form.lastName" v-bind="field" autocomplete="family-name" @blur="touch('lastName')" /></FormField>
        <FormField v-slot="field" label="E-posta Adresi" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
        <FormField v-slot="field" label="Posta Kodu"><BaseInput v-model="form.zip" v-bind="field" autocomplete="postal-code" inputmode="numeric" /></FormField>
      </div>
      <fieldset><legend>İlgi Alanlarını Seç</legend><BaseCheckbox v-for="name in INTERESTS" :key="name" v-model="interests[name]" :label="name" /></fieldset>
      <BaseCheckbox v-model="consent" label="Bilgilerimin bu istek için kullanılmasını kabul ediyorum" />
      <p v-if="tried && !consent" class="form-error" role="alert">Devam etmek için onay verin.</p>
      <BaseButton type="submit">Gönder</BaseButton>
      <p class="form-note">Bu form ödevin bir parçasıdır; yazdıklarınız hiçbir yere gönderilmez ve saklanmaz. Ayrıntılar: <NuxtLink to="/privacy">Gizlilik ve Mevzuat</NuxtLink></p>
    </form>
  </div>
</template>

<style scoped>
.lead { margin: 8px 0 32px; color: var(--color-text-secondary); } form { display: grid; gap: 20px; } form .base-button { justify-self: start; min-width: 204px; }
fieldset { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; margin: 0; padding: 0; border: 0; } legend { margin-bottom: 14px; font-size: 17px; font-weight: 500; }
</style>
