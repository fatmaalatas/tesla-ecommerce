<script setup lang="ts">
import { email, required } from '~/utils/validators'

defineProps<{ title: string }>()
const toast = useToast()
const empty = { firstName: '', lastName: '', email: '', company: '', role: '' }
const form = reactive({ ...empty })
const { errors, touch, validate, reset } = useFormValidation(form, { firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email], company: [], role: [] })
function submit(): void {
  if (!validate()) return
  Object.assign(form, empty)
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için bilgiler gönderilmedi.')
}
</script>

<template>
  <form class="updates-form" novalidate @submit.prevent="submit">
    <h2 class="title">{{ title }}</h2>
    <FormField v-slot="field" label="Adı" :error="errors.firstName"><BaseInput v-model="form.firstName" v-bind="field" autocomplete="given-name" @blur="touch('firstName')" /></FormField>
    <FormField v-slot="field" label="Soyadı" :error="errors.lastName"><BaseInput v-model="form.lastName" v-bind="field" autocomplete="family-name" @blur="touch('lastName')" /></FormField>
    <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
    <FormField v-slot="field" label="Şirket"><BaseInput v-model="form.company" v-bind="field" autocomplete="organization" /></FormField>
    <FormField v-slot="field" label="Görevi"><BaseInput v-model="form.role" v-bind="field" autocomplete="organization-title" /></FormField>
    <BaseButton type="submit">Gönder</BaseButton>
    <p>Bu form ödevin bir parçasıdır. Yazdıklarınız yalnızca tarayıcınızda denetlenir; hiçbir yere gönderilmez ve saklanmaz. Ayrıntılar için <NuxtLink to="/privacy">Gizlilik</NuxtLink> sayfasına bakabilirsiniz.</p>
  </form>
</template>

<style scoped>
.updates-form { width: min(427px, 100% - 40px); margin: 0 auto; display: grid; gap: 24px; }
.updates-form.updates-form h2.title { font-size: 28px; line-height: 36px; }
.updates-form :deep(.base-input) { min-height: 40px; border-color: transparent; background: var(--color-surface); } .updates-form :deep(.base-input.invalid) { border-color: var(--color-danger); }
.base-button { width: 204px; margin-top: 24px; } p { color: var(--color-muted); font-size: 12px; line-height: 18px; } a { color: inherit; font-weight: 500; }
</style>
