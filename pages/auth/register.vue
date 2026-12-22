<script setup lang="ts">
import { email, minLength, password, required } from '~/utils/validators'

definePageMeta({ layout: 'auth', middleware: 'guest' })
useHead({ title: 'Hesap oluştur' })
const { register, isPending, error } = useAuth()
const form = reactive({ name: '', email: '', password: '', confirm: '' })
const { errors, touch, validate } = useFormValidation(form, {
  name: [required('Ad soyad'), minLength(3, 'Ad soyad')], email: [required('E-posta'), email], password: [password],
  confirm: [value => value === form.password && value ? '' : 'Parolalar eşleşmiyor.']
})
async function submit(): Promise<void> {
  if (validate() && await register(form.name, form.email, form.password)) await navigateTo('/account')
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h1 class="page-title">Hesap oluştur</h1>
    <FormField v-slot="field" label="Ad soyad" :error="errors.name"><BaseInput v-model="form.name" v-bind="field" autocomplete="name" @blur="touch('name')" /></FormField>
    <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
    <FormField v-slot="field" label="Parola" :error="errors.password" hint="En az 8 karakter, harf ve rakam"><BaseInput v-model="form.password" v-bind="field" type="password" autocomplete="new-password" @blur="touch('password')" /></FormField>
    <FormField v-slot="field" label="Parola (tekrar)" :error="errors.confirm"><BaseInput v-model="form.confirm" v-bind="field" type="password" autocomplete="new-password" @blur="touch('confirm')" /></FormField>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <BaseButton type="submit" block :loading="isPending">Kayıt ol</BaseButton>
    <p>Hesabınız var mı? <NuxtLink to="/auth/login" class="text-link">Giriş yapın</NuxtLink></p>
  </form>
</template>
