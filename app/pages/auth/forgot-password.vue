<script setup lang="ts">
import { email, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Parola sıfırlama' })
const { resetPassword, isPending, error } = useAuth()
const isDemo = useNuxtApp().$backend?.isDemo ?? false
const sent = ref(false)
const form = reactive({ email: '' })
const { errors, touch, validate } = useFormValidation(form, { email: [required('E-posta'), email] })
async function submit(): Promise<void> {
  if (validate()) sent.value = await resetPassword(form.email)
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h1 class="page-title">Parola sıfırlama</h1>
    <p v-if="sent" role="status">{{ isDemo ? 'Demo modunda e-posta gönderilmez. Firebase bağlandığında sıfırlama bağlantısı gönderilir.' : 'Bu adrese ait bir hesap varsa sıfırlama bağlantısı gönderildi.' }}</p>
    <template v-else><FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField><p v-if="error" class="form-error" role="alert">{{ error }}</p><BaseButton type="submit" block :loading="isPending">Bağlantı gönder</BaseButton></template>
    <NuxtLink to="/auth/login" class="text-link">Girişe dön</NuxtLink>
  </form>
</template>
