<script setup lang="ts">
import type { Order, PaymentMethod } from '~~/types'
import { cardExpiry, cardNumber, cvc, minLength, required } from '~/utils/validators'
import { formatPrice } from '~/utils/format'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useHead({ title: 'Ödeme' })
const cart = useCartStore()
const auth = useAuthStore()
const account = useAccountStore()
const addressId = useState<string>('checkout-address', () => '')
if (!addressId.value) await navigateTo('/checkout/address')

const method = ref<string>('credit_card')
const accepted = ref(false)
const pending = ref(false)
const failure = ref('')
const form = reactive({ holder: '', number: '', expiry: '', cvc: '' })
const { errors, touch, validate } = useFormValidation(form, { holder: [required('Kart üzerindeki ad'), minLength(4, 'Kart üzerindeki ad')], number: [cardNumber], expiry: [cardExpiry()], cvc: [cvc] })

watch(() => form.number, (value) => { form.number = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})(?=.)/g, '$1 ') })
watch(() => form.expiry, (value, old) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  form.expiry = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits.length === 2 && value.length > (old ?? '').length ? `${digits}/` : digits
})

async function pay(): Promise<void> {
  failure.value = ''
  const isCard = method.value === 'credit_card'
  if (isCard && !validate()) return
  if (!accepted.value) { failure.value = 'Devam etmek için kullanım koşullarını kabul edin.'; return }
  await account.load()
  const address = account.addresses.find(a => a.id === addressId.value)
  if (!address || !auth.user) { failure.value = 'Teslimat adresi bulunamadı. Adres adımına dönün.'; return }

  pending.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 900)) // Banka yanıtı simülasyonu
    const { subtotal, discount, tax, shippingCost, total } = cart.totals
    const order: Order = {
      id: crypto.randomUUID(),
      userId: auth.user.uid,
      orderNumber: `TSL-${Date.now().toString(36).toUpperCase()}`,
      // Proxy yerine düz kopya: sipariş, sonraki sepet değişikliklerinden etkilenmez.
      items: JSON.parse(JSON.stringify(cart.items)) as Order['items'],
      shippingAddress: { ...address }, billingAddress: { ...address },
      status: 'processing', paymentStatus: isCard ? 'paid' : 'pending', paymentMethod: method.value as PaymentMethod,
      ...(isCard ? { cardLast4: form.number.slice(-4) } : {}),
      ...(cart.campaign && discount ? { couponCode: cart.campaign.code } : {}),
      shippingMethod: cart.shippingMethod, subtotal, discount, tax, shippingCost, total, createdAt: new Date().toISOString()
    }
    await account.addOrder(order)
    await navigateTo(`/checkout/success/${order.id}`, { replace: true })
    cart.clear()
  } catch {
    failure.value = 'Sipariş kaydedilemedi. Sepetiniz duruyor, tekrar deneyebilirsiniz.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="split">
    <form class="stack" novalidate @submit.prevent="pay">
      <h1 class="page-title">Ödeme</h1>
      <p class="form-note">Bu adım simülasyondur, para çekilmez. Gerçek kart bilginizi girmeyin; deneme için 4242 4242 4242 4242 kullanabilirsiniz.</p>
      <BaseRadio v-model="method" name="payment" value="credit_card">Banka veya kredi kartı</BaseRadio>
      <div v-if="method === 'credit_card'" class="panel form-grid">
        <FormField v-slot="field" class="full" label="Kart üzerindeki ad" :error="errors.holder"><BaseInput v-model="form.holder" v-bind="field" autocomplete="off" @blur="touch('holder')" /></FormField>
        <FormField v-slot="field" class="full" label="Kart numarası" :error="errors.number"><BaseInput v-model="form.number" v-bind="field" inputmode="numeric" autocomplete="off" :maxlength="19" @blur="touch('number')" /></FormField>
        <FormField v-slot="field" label="Son kullanma (AA/YY)" :error="errors.expiry"><BaseInput v-model="form.expiry" v-bind="field" inputmode="numeric" autocomplete="off" :maxlength="5" @blur="touch('expiry')" /></FormField>
        <FormField v-slot="field" label="CVC" :error="errors.cvc"><BaseInput v-model="form.cvc" v-bind="field" inputmode="numeric" autocomplete="off" :maxlength="4" @blur="touch('cvc')" /></FormField>
      </div>
      <BaseRadio v-model="method" name="payment" value="cash_on_delivery">Kapıda ödeme</BaseRadio>
      <BaseCheckbox v-model="accepted" label="Kullanım ve iade koşullarını kabul ediyorum." />
      <p v-if="failure" class="form-error" role="alert">{{ failure }}</p>
      <div class="actions"><BaseButton to="/checkout/shipping" variant="secondary">Geri</BaseButton><BaseButton type="submit" :loading="pending">{{ formatPrice(cart.totals.total) }} - Siparişi tamamla</BaseButton></div>
    </form>
    <CheckoutSummary show-items />
  </div>
</template>

<style scoped>
.split { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 40px; } .stack { align-content: start; } @media (max-width: 900px) { .split { grid-template-columns: minmax(0, 1fr); } }
</style>
