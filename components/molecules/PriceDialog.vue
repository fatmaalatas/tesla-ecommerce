<script setup lang="ts">
import type { CarQuote } from '~~/types'
import { formatPrice } from '~/utils/format'

const props = defineProps<{ open: boolean, quote: CarQuote, taxRate: number, saving: number, image: string, alt: string, financeOptions: Array<{ value: string, label: string }> }>()
defineEmits<{ close: [], customize: [] }>()
const finance = defineModel<string>('finance', { default: '' })
const withSaving = ref(false)
const shown = computed(() => props.quote.total - (withSaving.value ? props.saving : 0))
</script>

<template>
  <ModalDialog :open="open" title="Finansman Seçenekleri" wide @close="$emit('close')">
    <div class="price-dialog">
      <BaseImage :src="image" :alt="alt" />
      <div>
        <BaseSelect v-model="finance" :options="financeOptions" label="Ödeme türü" />
        <p class="total" role="status">{{ formatPrice(shown) }}</p>
        <div class="row"><BaseCheckbox v-model="withSaving" label="Tah. Benzin Tasarrufu Dahildir" /><span>-{{ formatPrice(saving) }}</span></div>
        <button type="button" class="text" @click="$emit('customize')">Özelleştir</button>
        <h3>Dahildir</h3>
        <dl><div><dt>KDV</dt><dd>{{ formatPrice(quote.vat) }}</dd></div><div><dt>Özel Tüketim Vergisi %{{ Math.round(taxRate * 100) }}</dt><dd>{{ formatPrice(quote.exciseTax) }}</dd></div><div><dt>Plaka, Tescil ve Ulaşım Ücreti</dt><dd>{{ formatPrice(quote.fee) }}</dd></div></dl>
      </div>
    </div>
  </ModalDialog>
</template>

<style scoped>
.price-dialog { display: grid; grid-template-columns: 1.1fr 1fr; gap: 32px; align-items: center; } .base-image { height: auto; aspect-ratio: 2 / 1; object-fit: contain; }
.total { margin: 16px 0; font-size: 28px; font-weight: 500; line-height: 36px; } .row, dl div { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px; line-height: 24px; }
.text { margin-left: 28px; padding: 0; border: 0; background: none; color: var(--color-muted); font-size: 12px; text-decoration: underline; text-underline-offset: 3px; } h3 { margin: 24px 0 8px; font-size: 14px; font-weight: 500; } dt { color: var(--color-muted); }
@media (max-width: 700px) { .price-dialog { grid-template-columns: minmax(0, 1fr); gap: 16px; } }
</style>
