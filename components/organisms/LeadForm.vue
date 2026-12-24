<script setup lang="ts">
import type { LeadField, LeadFormConfig } from '~~/types'
import type { Rule } from '~/utils/validators'
import { email, phone, postalCode, required } from '~/utils/validators'

const props = defineProps<LeadFormConfig>()
const toast = useToast()
const inputs = props.fields.filter(f => f.kind !== 'heading' && f.kind !== 'checkbox')
const initial = (): Record<string, string> => Object.fromEntries(inputs.map(f => [f.key, '']))
const form = reactive<Record<string, string>>(initial())
const checks = reactive<Record<string, boolean>>({})

const FORMAT: Partial<Record<NonNullable<LeadField['kind']>, Rule>> = {
  email, tel: phone, zip: postalCode, number: value => /^\d{1,6}$/.test(value.trim()) ? '' : 'Yalnızca sayı girin.'
}
/** Zorunlu olmayan alan boş bırakılabilir, doldurulursa biçimi denetlenir. */
const rulesOf = (field: LeadField): Rule[] => {
  const format = FORMAT[field.kind ?? 'text']
  if (field.optional) return format ? [value => value.trim() ? format(value) : ''] : []
  return [required(field.label), ...(format ? [format] : [])]
}
const { errors, touch, validate, reset } = useFormValidation(form, Object.fromEntries(inputs.map(f => [f.key, rulesOf(f)])))

type InputType = 'text' | 'email' | 'tel'
const typeOf = (field: LeadField): InputType => field.kind === 'email' || field.kind === 'tel' ? field.kind : 'text'
const optionsOf = (field: LeadField) => [{ value: '', label: 'Seçin' }, ...(field.options ?? []).map(o => ({ value: o, label: o }))]

function send(): void {
  if (!validate()) return
  Object.assign(form, initial())
  Object.keys(checks).forEach((key) => { checks[key] = false })
  reset()
  toast.info('Form doğrulandı. Bu bir demo olduğu için bilgiler gönderilmedi.')
}
</script>

<template>
  <form id="form" :class="['lead-form', { large }]" novalidate @submit.prevent="send">
    <header><h2>{{ title }}</h2><p v-if="text">{{ text }}</p></header>
    <template v-for="f in fields" :key="f.key">
      <h3 v-if="f.kind === 'heading'" class="wide">{{ f.label }}</h3>
      <div v-else-if="f.kind === 'checkbox'" class="wide"><BaseCheckbox :model-value="checks[f.key] ?? false" :label="f.label" @update:model-value="checks[f.key] = $event" /></div>
      <FormField v-else v-slot="field" :label="f.optional ? `${f.label} (isteğe bağlı)` : f.label" :error="errors[f.key]" :class="{ wide: f.wide || f.kind === 'textarea' }">
        <BaseSelect v-if="f.kind === 'select'" :id="field.id" v-model="form[f.key]" :options="optionsOf(f)" :class="{ invalid: field.invalid }" :aria-describedby="field.describedby" @change="touch(f.key)" />
        <BaseTextarea v-else-if="f.kind === 'textarea'" v-model="form[f.key]" v-bind="field" />
        <BaseInput v-else v-model="form[f.key]" v-bind="field" :type="typeOf(f)" :inputmode="f.kind === 'zip' || f.kind === 'number' ? 'numeric' : undefined" :autocomplete="f.autocomplete" @blur="touch(f.key)" />
      </FormField>
    </template>
    <div class="wide end"><BaseButton type="submit">{{ props.submit ?? 'Gönder' }}</BaseButton><p class="note">Bu form ödevin bir parçasıdır. Yazdıklarınız yalnızca tarayıcınızda denetlenir; gönderilmez ve saklanmaz.</p></div>
  </form>
</template>

<style scoped>
.lead-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px; width: min(600px, 100% - 40px); margin: 0 auto; scroll-margin-top: 88px; }
header, .wide { grid-column: 1 / -1; } h2 { font-size: clamp(24px, 1.95vw, 28px); font-weight: 500; line-height: 36px; } .large h2 { font-size: clamp(28px, 3.34vw, 48px); line-height: 1.17; } header p { margin-top: 8px; color: var(--color-text-secondary); font-size: 14px; line-height: 20px; } h3 { margin-top: 8px; font-size: 17px; font-weight: 500; line-height: 24px; }
.lead-form :deep(.base-input), .lead-form :deep(.base-select), .lead-form :deep(.base-textarea) { min-height: 40px; border-color: transparent; background-color: var(--color-surface); } .lead-form :deep(.invalid) { border-color: var(--color-danger); }
.end { display: grid; gap: 16px; } .end .base-button { width: 264px; max-width: 100%; } .note { color: var(--color-muted); font-size: 12px; line-height: 18px; }
@media (max-width: 600px) { .lead-form { grid-template-columns: minmax(0, 1fr); } }
</style>
