<script setup lang="ts">
import { email, required } from '~/utils/validators'

const emit = defineEmits<{ success: [], navigate: [] }>()
const { login, isPending, error } = useAuth()
const form = reactive({ email: '', password: '' })
const { errors, touch, validate } = useFormValidation(form, { email: [required('E-posta'), email], password: [required('Parola')] })

async function submit(): Promise<void> {
  if (validate() && await login(form.email, form.password)) emit('success')
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
    <FormField v-slot="field" label="Parola" :error="errors.password"><BaseInput v-model="form.password" v-bind="field" type="password" autocomplete="current-password" @blur="touch('password')" /></FormField>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <BaseButton type="submit" block :loading="isPending">Giriş yap</BaseButton>
    <div class="links"><NuxtLink to="/auth/forgot-password" class="text-link" @click="emit('navigate')">Parolamı unuttum</NuxtLink><NuxtLink to="/auth/register" class="text-link" @click="emit('navigate')">Hesap oluştur</NuxtLink></div>
  </form>
</template>

<style scoped>
.links { display: flex; justify-content: space-between; }
</style>
