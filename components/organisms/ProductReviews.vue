<script setup lang="ts">
import type { Product, Review } from '~~/types'
import { minLength, required } from '~/utils/validators'

const props = defineProps<{ product: Product, reviews: Review[] }>()
const auth = useAuthStore()
const account = useAccountStore()
const ui = useUiStore()
const toast = useToast()

const userReviews = ref<Review[]>([])
const all = computed(() => [...userReviews.value, ...props.reviews])
const form = reactive({ rating: '5', title: '', comment: '' })
const { errors, touch, validate, reset } = useFormValidation(form, { title: [required('Başlık')], comment: [required('Yorum'), minLength(10, 'Yorum')] })
const saving = ref(false)
const RATINGS = ['5', '4', '3', '2', '1'].map(value => ({ value, label: `${value} yıldız` }))

// Kullanıcı yorumları Firestore'dadır; örnek yorumlar SSR ile gelir, bunlar sonradan eklenir.
onMounted(async () => {
  try {
    userReviews.value = await useNuxtApp().$backend.productReviews(props.product.id)
  } catch {
    toast.error('Kullanıcı yorumları yüklenemedi.')
  }
})

async function submit(): Promise<void> {
  if (!validate() || !auth.user) return
  saving.value = true
  try {
    await account.load()
    const review: Review = {
      id: `${auth.user.uid}_${props.product.id}`,
      productId: props.product.id,
      userId: auth.user.uid,
      userName: auth.user.displayName,
      rating: Number(form.rating),
      title: form.title.trim(),
      comment: form.comment.trim(),
      verifiedPurchase: account.orders.some(o => o.items.some(i => i.productId === props.product.id)),
      createdAt: new Date().toISOString()
    }
    await account.addReview(review)
    userReviews.value = [review, ...userReviews.value.filter(r => r.id !== review.id)]
    Object.assign(form, { rating: '5', title: '', comment: '' })
    reset()
    toast.success('Yorumunuz yayınlandı.')
  } catch {
    toast.error('Yorum kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="section" aria-labelledby="yorumlar">
    <h2 id="yorumlar" class="related">Yorumlar ({{ all.length }})</h2>
    <RatingStars :value="product.rating" :count="product.reviewCount" />
    <div class="columns">
      <div>
        <p v-if="!all.length" class="form-note">Henüz yorum yok. İlk yorumu siz yazın.</p>
        <ReviewItem v-for="review in all" :key="review.id" :review="review" />
      </div>
      <form v-if="auth.isLoggedIn" class="panel stack" novalidate @submit.prevent="submit">
        <h3>Yorum yaz</h3>
        <FormField v-slot="field" label="Puan"><BaseSelect :id="field.id" v-model="form.rating" :options="RATINGS" /></FormField>
        <FormField v-slot="field" label="Başlık" :error="errors.title"><BaseInput v-model="form.title" v-bind="field" :maxlength="80" @blur="touch('title')" /></FormField>
        <FormField v-slot="field" label="Yorum" :error="errors.comment"><BaseTextarea v-model="form.comment" v-bind="field" @blur="touch('comment')" /></FormField>
        <BaseButton type="submit" :loading="saving">Gönder</BaseButton>
      </form>
      <div v-else class="panel stack"><h3>Deneyiminizi paylaşın</h3><p>Yorum yazmak için giriş yapın.</p><BaseButton variant="secondary" @click="ui.open('login')">Giriş yap</BaseButton></div>
    </div>
  </section>
</template>

<style scoped>
.related { margin-bottom: 8px; font-size: 28px; line-height: 36px; }
.columns { display: grid; grid-template-columns: 1.6fr 1fr; gap: 40px; align-items: start; margin-top: 12px; } @media (max-width: 800px) { .columns { grid-template-columns: 1fr; } }
</style>
