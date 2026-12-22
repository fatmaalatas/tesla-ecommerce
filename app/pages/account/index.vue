<script setup lang="ts">
import { minLength, phone, required } from '~/utils/validators'

useHead({ title: 'Profilim' })
const auth = useAuthStore()
const toast = useToast()
const { run, isPending, error } = useAuth()
const form = reactive({ displayName: auth.user?.displayName ?? '', phoneNumber: auth.user?.phoneNumber ?? '' })
const { errors, touch, validate } = useFormValidation(form, { displayName: [required('Ad soyad'), minLength(3, 'Ad soyad')], phoneNumber: [value => value ? phone(value) : ''] })
async function submit(): Promise<void> {
  if (validate() && await run(() => auth.updateProfile({ ...form }))) toast.success('Profiliniz güncellendi.')
}
</script>

<template>
  <form class="stack profile" novalidate @submit.prevent="submit">
    <h1 class="page-title">Profilim</h1><p>{{ auth.user?.email }}</p>
    <FormField v-slot="field" label="Ad soyad" :error="errors.displayName"><BaseInput v-model="form.displayName" v-bind="field" autocomplete="name" @blur="touch('displayName')" /></FormField>
    <FormField v-slot="field" label="Telefon (isteğe bağlı)" :error="errors.phoneNumber"><BaseInput v-model="form.phoneNumber" v-bind="field" type="tel" autocomplete="tel" @blur="touch('phoneNumber')" /></FormField>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p><div><BaseButton type="submit" :loading="isPending">Kaydet</BaseButton></div>
  </form>
</template>

<style scoped>
.profile { max-width: 460px; }
</style>
