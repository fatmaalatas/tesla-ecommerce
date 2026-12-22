<script setup lang="ts">
import type { CartItemOption, Product } from '~~/types'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ color: [image: string] }>()
const { addToCart } = useCart()
const quantity = ref(1)
const defaults = (): CartItemOption[] => (props.product.options ?? []).map(o => ({ name: o.name, value: o.values[0] ?? '' }))
const options = ref<CartItemOption[]>(defaults())

watch(options, (value) => {
  const color = value.find(o => o.name === 'Renk')?.value
  const index = props.product.options?.find(o => o.name === 'Renk')?.values.indexOf(color ?? '') ?? -1
  if (index >= 0) emit('color', props.product.images[index] ?? '')
})
</script>

<template>
  <div class="stack">
    <VariantPicker v-if="product.options?.length" v-model="options" :options="product.options" />
    <p v-if="!product.inStock" class="form-error">Bu ürün şu anda stokta yok.</p>
    <p v-else-if="product.stockCount <= 10" class="form-note">Son {{ product.stockCount }} ürün</p>
    <div class="buy">
      <span class="label">Miktar</span>
      <QuantitySelector v-model="quantity" :max="Math.max(1, product.stockCount)" />
      <BaseButton :disabled="!product.inStock" @click="addToCart(product, quantity, options)">{{ product.inStock ? 'Sepete Ekle' : 'Tükendi' }}</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.buy { display: grid; justify-items: start; gap: 8px; } .label { font-size: 14px; font-weight: 500; line-height: 20px; }
.buy .base-button { width: 100%; max-width: 288px; margin-top: 12px; }
</style>
