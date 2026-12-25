<script setup lang="ts">
import { email, phone, postalCode, required } from '~/utils/validators'

/** Ön talep formu. Kimlik numarası istenmez; bilgiler yalnızca tarayıcıda denetlenir. */
defineProps<{ vehicle: string, summary: string }>()
const kind = ref<'person' | 'company'>('person')
const sent = ref(false)
const form = reactive({ company: '', firstName: '', lastName: '', email: '', confirm: '', phone: '', zip: '' })
const { errors, touch, validate } = useFormValidation(form, {
  company: [value => kind.value === 'company' ? required('Şirket adı')(value) : ''],
  firstName: [required('Ad')], lastName: [required('Soyad')], email: [required('E-posta'), email],
  confirm: [value => value.trim() === form.email.trim() ? '' : 'E-posta adresleri aynı olmalıdır.'],
  phone: [required('Telefon'), phone], zip: [required('Posta kodu'), postalCode]
})
type Key = keyof typeof form
const FIELDS: Array<{ key: Key, label: string, type?: 'email' | 'tel', autocomplete?: string, hint?: string }> = [
  { key: 'firstName', label: 'Adı', autocomplete: 'given-name' }, { key: 'lastName', label: 'Soyadı', autocomplete: 'family-name' },
  { key: 'email', label: 'E-posta Adresi', type: 'email', autocomplete: 'email' }, { key: 'confirm', label: 'E-posta Adresini Onayla', type: 'email', hint: 'Size istenmeyen e-posta gönderilmez.' },
  { key: 'phone', label: 'Telefon numarası', type: 'tel', autocomplete: 'tel' }, { key: 'zip', label: 'Kayıt Posta Kodu', autocomplete: 'postal-code' }
]
const fields = computed(() => kind.value === 'company' ? [{ key: 'company' as const, label: 'Şirket Adı', type: undefined, autocomplete: 'organization', hint: undefined }, ...FIELDS] : FIELDS)
function send(): void { if (validate()) sent.value = true }
</script>

<template>
  <div v-if="sent" class="done" role="status"><NavIcon name="check" :size="28" /><h2>Ön talep beyanınız hazır</h2><p>{{ vehicle }}: {{ summary }}</p><p class="note">Bu site bir ödev olduğu için bilgileriniz gönderilmedi ve saklanmadı.</p><BaseButton variant="surface" @click="sent = false">Bilgileri Düzenle</BaseButton></div>
  <form v-else class="order-intent" novalidate @submit.prevent="send">
    <h2>Hesap Ayrıntılarını Gir</h2>
    <div class="kinds" role="group" aria-label="Müşteri türü"><button type="button" :aria-pressed="kind === 'person'" @click="kind = 'person'">Bireysel</button><button type="button" :aria-pressed="kind === 'company'" @click="kind = 'company'">Kurumsal</button></div>
    <FormField v-for="f in fields" :key="f.key" v-slot="field" :label="f.label" :error="errors[f.key]" :hint="f.hint"><BaseInput v-model="form[f.key]" v-bind="field" :type="f.type ?? 'text'" :inputmode="f.key === 'zip' ? 'numeric' : undefined" :autocomplete="f.autocomplete" @blur="touch(f.key)" /></FormField>
    <h3>Ön Talep Beyanı</h3>
    <p class="note">Bu beyan bir rezervasyon değildir; yalnızca ileride araç almayı düşündüğünüzü belirtir. Sizi de satıcıyı da bir borç altına sokmaz. Ayrıntılar <NuxtLink to="/privacy">Gizlilik ve Yasal Hususlar</NuxtLink> sayfasındadır.</p>
    <BaseButton type="submit" block>Ön Talep Beyanı Gönder</BaseButton>
    <p class="note">Bu form ödevin bir parçasıdır; yazdıklarınız gönderilmez ve saklanmaz.</p>
  </form>
</template>

<style scoped>
.order-intent, .done { display: grid; gap: 20px; } h2 { font-size: 24px; font-weight: 500; text-align: center; } h3 { font-size: 14px; font-weight: 500; }
.kinds { display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: var(--radius-sm); background: var(--color-surface); } .kinds button { padding: 8px; border: 0; border-radius: var(--radius-sm); background: none; color: var(--color-muted); font-size: 14px; font-weight: 500; } .kinds [aria-pressed='true'] { background: var(--color-card); color: var(--color-ink); box-shadow: 0 1px 3px rgb(0 0 0 / 0.14); }
.order-intent :deep(.base-input) { min-height: 40px; border-color: transparent; background: var(--color-surface); } .order-intent :deep(.invalid) { border-color: var(--color-danger); }
.note { color: var(--color-muted); font-size: 12px; line-height: 18px; } .done { justify-items: center; padding: 32px 0; text-align: center; font-size: 14px; }
</style>
