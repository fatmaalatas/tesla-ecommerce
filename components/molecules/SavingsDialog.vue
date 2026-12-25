<script setup lang="ts">
import type { FuelInput } from '~~/types'
import { FUEL_DEFAULTS, SAVING_YEARS, fuelSaving } from '~/utils/carPrice'
import { formatPrice } from '~/utils/format'

defineProps<{ open: boolean }>()
defineEmits<{ close: [] }>()
const model = defineModel<FuelInput>({ required: true })

const FIELDS: Array<{ key: keyof FuelInput, label: string }> = [
  { key: 'consumption', label: 'Yakıt tüketimi (L/100 km)' }, { key: 'distance', label: 'Yıllık mesafe (km)' },
  { key: 'fuelPrice', label: 'Benzin fiyatı (₺/L)' }, { key: 'electricityPrice', label: 'Elektrik fiyatı (₺/kWh)' }
]
const show = (value: number): string => value.toLocaleString('tr-TR', { maximumFractionDigits: 2 })
/** "15.000" ve "7,63" biçimindeki Türkçe sayıları okur; geçersiz yazılan değer yok sayılır. */
function update(key: keyof FuelInput, text: string): void {
  const value = Number(text.replace(/\./g, '').replace(',', '.'))
  if (text.trim() && Number.isFinite(value) && value >= 0) model.value = { ...model.value, [key]: value }
}
</script>

<template>
  <ModalDialog :open="open" title="Tasarrufları Düzenle" @close="$emit('close')">
    <p class="intro">Benzinli bir araçla {{ SAVING_YEARS }} yılda yapacağınız yakıt masrafını kendi kullanımınıza göre hesaplayın.</p>
    <div class="fields">
      <FormField v-for="f in FIELDS" :key="f.key" v-slot="field" :label="f.label"><BaseInput v-bind="field" :model-value="show(model[f.key])" inputmode="numeric" @update:model-value="update(f.key, $event)" /></FormField>
    </div>
    <p class="result" role="status"><span>{{ SAVING_YEARS }} yılda tahmini tasarruf</span><strong>{{ formatPrice(fuelSaving(model)) }}</strong></p>
    <template #footer><div class="actions"><BaseButton variant="surface" @click="model = { ...FUEL_DEFAULTS }">Sıfırla</BaseButton><BaseButton @click="$emit('close')">Tamam</BaseButton></div></template>
  </ModalDialog>
</template>

<style scoped>
.intro { margin-bottom: 20px; font-size: 14px; line-height: 20px; color: var(--color-text-secondary); } .fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.result { display: flex; justify-content: space-between; align-items: baseline; margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--color-divider); font-size: 14px; } .result strong { font-size: 24px; font-weight: 500; }
.actions { display: flex; justify-content: flex-end; gap: 12px; } @media (max-width: 480px) { .fields { grid-template-columns: 1fr; } }
</style>
