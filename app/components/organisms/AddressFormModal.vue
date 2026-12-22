<script setup lang="ts">
import type { Address } from '~~/types'
import { minLength, phone, postalCode, required } from '~/utils/validators'

const props = defineProps<{ open: boolean, address: Address | null }>()
const emit = defineEmits<{ close: [], saved: [id: string] }>()
const account = useAccountStore()
const toast = useToast()
const empty = { title: '', fullName: '', phone: '', addressLine1: '', state: '', city: '', postalCode: '' }
const form = reactive({ ...empty })
const isDefault = ref(false)
const saving = ref(false)
const { errors, touch, validate, reset } = useFormValidation(form, {
  title: [required('Adres başlığı')], fullName: [required('Ad soyad'), minLength(4, 'Ad soyad')], phone: [required('Telefon'), phone],
  addressLine1: [required('Adres'), minLength(10, 'Adres')], state: [required('İlçe')], city: [required('İl')], postalCode: [required('Posta kodu'), postalCode]
})

watch(() => props.open, (open) => {
  if (!open) return
  const a = props.address
  Object.assign(form, a ? { title: a.title, fullName: a.fullName, phone: a.phone, addressLine1: a.addressLine1, state: a.state, city: a.city, postalCode: a.postalCode } : empty)
  isDefault.value = a?.isDefault ?? false
  reset()
})

async function submit(): Promise<void> {
  if (!validate()) return
  saving.value = true
  const id = props.address?.id ?? crypto.randomUUID()
  try {
    await account.saveAddress({ ...form, id, userId: '', country: 'Türkiye', isDefault: isDefault.value })
    toast.success('Adres kaydedildi.')
    emit('saved', id)
    emit('close')
  } catch {
    toast.error('Adres kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <ModalDialog :open="open" :title="address ? 'Adresi düzenle' : 'Yeni adres'" @close="emit('close')">
    <form class="form-grid" novalidate @submit.prevent="submit">
      <FormField v-slot="field" class="full" label="Adres başlığı" :error="errors.title"><BaseInput v-model="form.title" v-bind="field" placeholder="Ev, iş..." @blur="touch('title')" /></FormField>
      <FormField v-slot="field" label="Ad soyad" :error="errors.fullName"><BaseInput v-model="form.fullName" v-bind="field" autocomplete="name" @blur="touch('fullName')" /></FormField>
      <FormField v-slot="field" label="Telefon" :error="errors.phone"><BaseInput v-model="form.phone" v-bind="field" type="tel" autocomplete="tel" placeholder="05XX XXX XX XX" @blur="touch('phone')" /></FormField>
      <FormField v-slot="field" class="full" label="Açık adres" :error="errors.addressLine1"><BaseTextarea v-model="form.addressLine1" v-bind="field" :rows="2" @blur="touch('addressLine1')" /></FormField>
      <FormField v-slot="field" label="İlçe" :error="errors.state"><BaseInput v-model="form.state" v-bind="field" @blur="touch('state')" /></FormField>
      <FormField v-slot="field" label="İl" :error="errors.city"><BaseInput v-model="form.city" v-bind="field" @blur="touch('city')" /></FormField>
      <FormField v-slot="field" label="Posta kodu" :error="errors.postalCode"><BaseInput v-model="form.postalCode" v-bind="field" inputmode="numeric" :maxlength="5" @blur="touch('postalCode')" /></FormField>
      <BaseCheckbox v-model="isDefault" class="full" label="Varsayılan adresim olsun" />
      <BaseButton type="submit" class="full" :loading="saving">Kaydet</BaseButton>
    </form>
  </ModalDialog>
</template>
