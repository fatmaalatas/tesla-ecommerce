<script setup lang="ts">
import { email, minLength, required } from '~/utils/validators'

useSeoMeta({ title: 'İletişim', description: 'Sorularınız ve önerileriniz için bize ulaşın.', ogTitle: 'İletişim | Tesla', ogDescription: 'Sorularınız ve önerileriniz için bize ulaşın.' })
const toast = useToast()
const form = reactive({ name: '', email: '', message: '' })
const { errors, touch, validate, reset } = useFormValidation(form, { name: [required('Ad soyad')], email: [required('E-posta'), email], message: [required('Mesaj'), minLength(10, 'Mesaj')] })
function submit(): void {
  if (!validate()) return
  Object.assign(form, { name: '', email: '', message: '' })
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için mesaj gönderilmedi.')
}
</script>

<template>
  <div class="container container-narrow">
    <h1 class="page-title">İletişim</h1><p class="page-lead">Sorularınız ve önerileriniz için formu doldurun.</p>
    <form class="panel stack section" novalidate @submit.prevent="submit">
      <FormField v-slot="field" label="Ad soyad" :error="errors.name"><BaseInput v-model="form.name" v-bind="field" autocomplete="name" @blur="touch('name')" /></FormField>
      <FormField v-slot="field" label="E-posta" :error="errors.email"><BaseInput v-model="form.email" v-bind="field" type="email" autocomplete="email" @blur="touch('email')" /></FormField>
      <FormField v-slot="field" label="Mesaj" :error="errors.message"><BaseTextarea v-model="form.message" v-bind="field" @blur="touch('message')" /></FormField>
      <BaseButton type="submit">Gönder</BaseButton>
    </form>
  </div>
</template>
